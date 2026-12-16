class Stadium {
    constructor(id, name, spectators, lighting, updatedAt) {
        this.id = id;
        this.name = name;
        this.spectators = spectators;
        this.lighting = lighting;
        this.updatedAt = updatedAt || Date.now();
    }
}

function formatRelativeTime(timestamp) {
    const minutes = Math.floor((Date.now() - timestamp) / 60000);

    if (minutes < 1) return 'щойно';
    if (minutes < 60) return `${minutes} хв тому`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} год тому`;

    return `${Math.floor(hours / 24)} дн тому`;
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
