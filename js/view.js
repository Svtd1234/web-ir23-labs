let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('search-btn').addEventListener('click', handleSearch);
    document.getElementById('search-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    document.getElementById('clear-btn').addEventListener('click', handleClear);
    document.getElementById('sort-toggle').addEventListener('change', render);
    document.getElementById('count-btn').addEventListener('click', handleCount);

    render();
});

function getVisibleStadiums() {
    const query = currentSearchQuery.toLowerCase();
    const result = loadStadiums().filter((s) => s.name.toLowerCase().includes(query));

    if (document.getElementById('sort-toggle').checked) {
        result.sort((a, b) => b.spectators - a.spectators);
    }
    return result;
}

function render() {
    const grid = document.getElementById('stadium-grid');
    const stadiums = getVisibleStadiums();
    grid.innerHTML = '';

    if (stadiums.length === 0) {
        grid.innerHTML = '<p class="empty-state">Нічого не знайдено.</p>';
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

function handleSearch() {
    currentSearchQuery = document.getElementById('search-input').value.trim();
    render();
}

function handleClear() {
    currentSearchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('total-expenses').textContent = '-';
    render();
}

function handleRemove(id) {
    deleteStadium(id);
    document.getElementById('total-expenses').textContent = '-';
    render();
}

function handleCount() {
    const total = getVisibleStadiums().reduce((sum, s) => sum + s.spectators, 0);
    document.getElementById('total-expenses').textContent = total.toLocaleString('uk-UA');
}
