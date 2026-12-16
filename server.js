const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'data', 'stadiums.json');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
};

function defaultStadiums() {
    const now = Date.now();
    const ago = (m) => now - m * 60 * 1000;
    return [
        { id: 1, name: 'НСК «Олімпійський», Київ', spectators: 70050, lighting: 2200, updatedAt: ago(12) },
        { id: 2, name: 'Арена Львів', spectators: 34915, lighting: 1800, updatedAt: ago(45) },
        { id: 3, name: 'Донбас Арена, Донецьк', spectators: 52187, lighting: 2000, updatedAt: ago(5) },
        { id: 4, name: 'Чорноморець, Одеса', spectators: 34164, lighting: 1600, updatedAt: ago(130) },
        { id: 5, name: 'Металіст, Харків', spectators: 40003, lighting: 1750, updatedAt: ago(3) },
        { id: 6, name: 'Дніпро-Арена, Дніпро', spectators: 31003, lighting: 1900, updatedAt: ago(20) },
    ];
}

function writeStadiums(stadiums) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(stadiums, null, 2), 'utf8');
}

function readStadiums() {
    if (!fs.existsSync(DATA_FILE)) {
        writeStadiums(defaultStadiums());
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function validateStadium(body) {
    const errors = [];
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const spectators = Number(body.spectators);
    const lighting = Number(body.lighting);

    if (name.length < 2 || name.length > 60) {
        errors.push('Назва має містити від 2 до 60 символів.');
    }
    if (!Number.isInteger(spectators) || spectators < 100 || spectators > 200000) {
        errors.push('Кількість глядачів - ціле число від 100 до 200000.');
    }
    if (!Number.isInteger(lighting) || lighting < 50 || lighting > 5000) {
        errors.push('Потужність освітлення - ціле число від 50 до 5000 лк.');
    }

    return { errors, value: { name, spectators, lighting } };
}

const SORT_FIELDS = ['name', 'spectators', 'lighting'];

function searchStadiums(stadiums, search) {
    const query = search.trim().toLowerCase();
    return stadiums.filter((s) => s.name.toLowerCase().includes(query));
}

function sortStadiums(stadiums, field, order) {
    const direction = order === 'desc' ? -1 : 1;
    return [...stadiums].sort((a, b) => {
        const diff = field === 'name'
            ? a.name.localeCompare(b.name, 'uk')
            : a[field] - b[field];
        return diff * direction;
    });
}

function totalSpectators(stadiums) {
    return stadiums.reduce((sum, s) => sum + s.spectators, 0);
}

function sendJson(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

function sendError(res, status, message) {
    sendJson(res, status, { error: message });
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', (chunk) => {
            raw += chunk;
            if (raw.length > 1e6) {
                reject(new Error('too large'));
                req.destroy();
            }
        });
        req.on('end', () => {
            try {
                resolve(raw ? JSON.parse(raw) : {});
            } catch (e) {
                reject(new Error('bad json'));
            }
        });
        req.on('error', reject);
    });
}

async function handleApi(req, res, pathname, params) {
    const match = pathname.match(/^\/api\/stadiums(?:\/(\d+|total))?\/?$/);
    if (!match) return sendError(res, 404, 'Маршрут не знайдено');

    const method = req.method;
    const search = params.get('search') || '';

    if (match[1] === 'total') {
        if (method !== 'GET') {
            res.setHeader('Allow', 'GET');
            return sendError(res, 405, 'Метод не підтримується');
        }
        const found = searchStadiums(readStadiums(), search);
        return sendJson(res, 200, { count: found.length, totalSpectators: totalSpectators(found) });
    }

    const id = match[1] ? Number(match[1]) : null;

    if (id === null) {
        if (method === 'GET') {
            const sortField = params.get('sort');
            const order = params.get('order') || 'asc';

            if (sortField && !SORT_FIELDS.includes(sortField)) {
                return sendError(res, 400, `Сортувати можна лише за: ${SORT_FIELDS.join(', ')}.`);
            }
            if (order !== 'asc' && order !== 'desc') {
                return sendError(res, 400, 'Параметр order має бути asc або desc.');
            }

            let result = searchStadiums(readStadiums(), search);
            if (sortField) result = sortStadiums(result, sortField, order);
            return sendJson(res, 200, result);
        }

        if (method === 'POST') {
            let body;
            try { body = await readJsonBody(req); }
            catch (e) { return sendError(res, 400, 'Некоректний JSON у запиті'); }

            const { errors, value } = validateStadium(body);
            if (errors.length) return sendError(res, 400, errors.join(' '));

            const stadiums = readStadiums();
            const nextId = stadiums.reduce((max, s) => Math.max(max, s.id), 0) + 1;
            const created = { id: nextId, ...value, updatedAt: Date.now() };

            stadiums.push(created);
            writeStadiums(stadiums);
            return sendJson(res, 201, created);
        }

        res.setHeader('Allow', 'GET, POST');
        return sendError(res, 405, 'Метод не підтримується');
    }

    const stadiums = readStadiums();
    const index = stadiums.findIndex((s) => s.id === id);
    if (index === -1) return sendError(res, 404, 'Стадіон не знайдено');

    if (method === 'GET') {
        return sendJson(res, 200, stadiums[index]);
    }

    if (method === 'PUT') {
        let body;
        try { body = await readJsonBody(req); }
        catch (e) { return sendError(res, 400, 'Некоректний JSON у запиті'); }

        const { errors, value } = validateStadium(body);
        if (errors.length) return sendError(res, 400, errors.join(' '));

        stadiums[index] = { ...stadiums[index], ...value, updatedAt: Date.now() };
        writeStadiums(stadiums);
        return sendJson(res, 200, stadiums[index]);
    }

    if (method === 'DELETE') {
        writeStadiums(stadiums.filter((s) => s.id !== id));
        res.writeHead(204);
        return res.end();
    }

    res.setHeader('Allow', 'GET, PUT, DELETE');
    return sendError(res, 405, 'Метод не підтримується');
}

function serveStatic(req, res, pathname) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        return sendError(res, 405, 'Метод не підтримується');
    }

    let relative;
    try {
        relative = decodeURIComponent(pathname);
    } catch (e) {
        return sendError(res, 400, 'Некоректна адреса');
    }
    if (relative === '/') relative = '/index.html';

    const filePath = path.join(PUBLIC_DIR, relative);
    if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
        return sendError(res, 403, 'Доступ заборонено');
    }

    fs.readFile(filePath, (err, content) => {
        if (err) return sendError(res, 404, 'Файл не знайдено');
        const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': type });
        res.end(req.method === 'HEAD' ? undefined : content);
    });
}

const server = http.createServer(async (req, res) => {
    const { pathname, searchParams } = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    try {
        if (pathname.startsWith('/api/')) {
            await handleApi(req, res, pathname, searchParams);
        } else {
            serveStatic(req, res, pathname);
        }
    } catch (error) {
        console.error(error);
        if (!res.headersSent) sendError(res, 500, 'Внутрішня помилка сервера');
    }
});

server.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});
