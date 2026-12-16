const STORAGE_KEY = 'stadiums';

function defaultStadiums() {
    const minutesAgo = (m) => Date.now() - m * 60 * 1000;
    return [
        new Stadium(1, 'НСК «Олімпійський», Київ', 70050, 2200, minutesAgo(12)),
        new Stadium(2, 'Арена Львів', 34915, 1800, minutesAgo(45)),
        new Stadium(3, 'Донбас Арена, Донецьк', 52187, 2000, minutesAgo(5)),
        new Stadium(4, 'Чорноморець, Одеса', 34164, 1600, minutesAgo(130)),
        new Stadium(5, 'Металіст, Харків', 40003, 1750, minutesAgo(3)),
    ];
}

function loadStadiums() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        const initial = defaultStadiums();
        saveStadiums(initial);
        return initial;
    }
    return JSON.parse(saved).map(
        (s) => new Stadium(s.id, s.name, s.spectators, s.lighting, s.updatedAt)
    );
}

function saveStadiums(stadiums) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stadiums));
}

function getStadium(id) {
    return loadStadiums().find((s) => s.id === id);
}

function createStadium(data) {
    const stadiums = loadStadiums();
    const nextId = stadiums.reduce((max, s) => Math.max(max, s.id), 0) + 1;
    stadiums.push(new Stadium(nextId, data.name, data.spectators, data.lighting));
    saveStadiums(stadiums);
}

function updateStadium(id, data) {
    const stadiums = loadStadiums();
    const stadium = stadiums.find((s) => s.id === id);
    Object.assign(stadium, data, { updatedAt: Date.now() });
    saveStadiums(stadiums);
}

function deleteStadium(id) {
    saveStadiums(loadStadiums().filter((s) => s.id !== id));
}
