const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;
const DELAY_MS = Number(process.env.DELAY_MS ?? 600);
const DATA_FILE = path.join(__dirname, 'data', 'stadiums.json');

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
        { id: 7, name: 'Динамо ім. Лобановського, Київ', spectators: 16873, lighting: 1500, updatedAt: ago(60) },
        { id: 8, name: 'Ювілейний, Суми', spectators: 25830, lighting: 1400, updatedAt: ago(240) },
        { id: 9, name: 'Арена Буковина, Чернівці', spectators: 12000, lighting: 1300, updatedAt: ago(1440) },
        { id: 10, name: 'Центральний, Миколаїв', spectators: 16100, lighting: 1250, updatedAt: ago(2880) },
        { id: 11, name: 'Колос, Ковалівка', spectators: 5000, lighting: 1200, updatedAt: ago(30) },
        { id: 12, name: 'Поділля, Хмельницький', spectators: 7500, lighting: 1100, updatedAt: ago(4320) },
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
const SIZES = ['small', 'medium', 'large'];

function getSize(spectators) {
    if (spectators < 20000) return 'small';
    if (spectators <= 50000) return 'medium';
    return 'large';
}

function filterBySize(stadiums, size) {
    return stadiums.filter((s) => getSize(s.spectators) === size);
}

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

function setCorsHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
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
            const size = params.get('size');

            if (size && !SIZES.includes(size)) {
                return sendError(res, 400, `Розмір може бути лише: ${SIZES.join(', ')}.`);
            }

            if (sortField && !SORT_FIELDS.includes(sortField)) {
                return sendError(res, 400, `Сортувати можна лише за: ${SORT_FIELDS.join(', ')}.`);
            }
            if (order !== 'asc' && order !== 'desc') {
                return sendError(res, 400, 'Параметр order має бути asc або desc.');
            }

            let result = searchStadiums(readStadiums(), search);
            if (size) result = filterBySize(result, size);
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

const server = http.createServer(async (req, res) => {
    const { pathname, searchParams } = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    setCorsHeaders(res);

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    try {
        if (pathname.startsWith('/api/')) {
            if (DELAY_MS > 0) await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
            await handleApi(req, res, pathname, searchParams);
        } else {
            sendError(res, 404, 'Маршрут не знайдено');
        }
    } catch (error) {
        console.error(error);
        if (!res.headersSent) sendError(res, 500, 'Внутрішня помилка сервера');
    }
});

server.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});
