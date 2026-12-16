const API_URL = '/api/stadiums';

async function request(url, options) {
    let response;
    try {
        response = await fetch(url, options);
    } catch (e) {
        throw new Error('Не вдалося зв\'язатися з сервером. Перевірте, чи він запущений.');
    }

    if (!response.ok) {
        let message = `Помилка сервера (${response.status})`;
        try {
            const data = await response.json();
            if (data.error) message = data.error;
        } catch (e) {}
        throw new Error(message);
    }

    return response.status === 204 ? null : response.json();
}

function apiGetStadiums({ search = '', sort = '', order = 'asc' } = {}) {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (sort) {
        params.set('sort', sort);
        params.set('order', order);
    }
    const query = params.toString();
    return request(query ? `${API_URL}?${query}` : API_URL);
}

function apiGetTotal(search = '') {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return request(`${API_URL}/total${query}`);
}

function apiGetStadium(id) {
    return request(`${API_URL}/${id}`);
}

function apiCreateStadium(data) {
    return request(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
}

function apiUpdateStadium(id, data) {
    return request(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
}

function apiDeleteStadium(id) {
    return request(`${API_URL}/${id}`, { method: 'DELETE' });
}
