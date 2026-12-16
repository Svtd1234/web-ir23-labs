let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('search-btn').addEventListener('click', handleSearch);
    document.getElementById('search-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    document.getElementById('clear-btn').addEventListener('click', handleClear);
    document.getElementById('sort-toggle').addEventListener('change', loadAndRender);
    document.getElementById('count-btn').addEventListener('click', handleCount);

    loadAndRender();
});

async function loadAndRender() {
    const grid = document.getElementById('stadium-grid');
    grid.innerHTML = '<p class="empty-state">Завантаження...</p>';

    const sortByMostSpectators = document.getElementById('sort-toggle').checked;

    try {
        const stadiums = await apiGetStadiums({
            search: currentSearchQuery,
            sort: sortByMostSpectators ? 'spectators' : '',
            order: 'desc',
        });
        renderCards(stadiums);
    } catch (error) {
        grid.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
    }
}

function handleSearch() {
    currentSearchQuery = document.getElementById('search-input').value.trim();
    loadAndRender();
}

function handleClear() {
    currentSearchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('total-expenses').textContent = '-';
    loadAndRender();
}

function renderCards(stadiums) {
    const grid = document.getElementById('stadium-grid');
    grid.innerHTML = '';

    if (stadiums.length === 0) {
        grid.insertAdjacentHTML('beforeend', '<p class="empty-state">Нічого не знайдено.</p>');
        return;
    }

    stadiums.forEach((s) => {
        grid.insertAdjacentHTML(
            'beforeend',
            `<article class="stadium-card">
                <div class="stadium-card__image">🏟️</div>
                <h3 class="stadium-card__title">${escapeHtml(s.name)}</h3>
                <p class="stadium-card__text">
                    Кількість глядачів: ${s.spectators.toLocaleString('uk-UA')}<br>
                    Потужність освітлення: ${s.lighting.toLocaleString('uk-UA')} лк
                </p>
                <p class="stadium-card__meta">Востаннє оновлено ${formatRelativeTime(s.updatedAt)}</p>
                <div class="stadium-card__actions">
                    <a href="edit.html?id=${s.id}" class="btn btn-edit">Редагувати</a>
                    <button type="button" class="btn btn-remove" data-id="${s.id}">Видалити</button>
                </div>
            </article>`
        );
    });

    grid.querySelectorAll('.btn-remove').forEach((btn) => {
        btn.addEventListener('click', () => handleRemove(Number(btn.dataset.id)));
    });
}

async function handleRemove(id) {
    try {
        await apiDeleteStadium(id);
        document.getElementById('total-expenses').textContent = '-';
        loadAndRender();
    } catch (error) {
        alert(error.message);
    }
}

async function handleCount() {
    try {
        const { totalSpectators } = await apiGetTotal(currentSearchQuery);
        document.getElementById('total-expenses').textContent = totalSpectators.toLocaleString('uk-UA');
    } catch (error) {
        alert(error.message);
    }
}
