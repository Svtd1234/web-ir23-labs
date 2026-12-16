let editingStadiumId = null;

document.addEventListener('DOMContentLoaded', () => {
    editingStadiumId = Number(new URLSearchParams(window.location.search).get('id'));
    const form = document.getElementById('stadium-form');
    const stadium = getStadium(editingStadiumId);

    if (!stadium) {
        showFormError('Стадіон не знайдено. Зараз вас поверне до списку.');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }

    form.name.value = stadium.name;
    form.spectators.value = stadium.spectators;
    form.lighting.value = stadium.lighting;
    form.addEventListener('submit', handleEditSubmit);
});

function handleEditSubmit(event) {
    event.preventDefault();
    const form = event.target;
    hideFormError();

    if (!form.checkValidity()) {
        showFormError(describeFieldError(form.querySelector(':invalid')));
        return;
    }

    updateStadium(editingStadiumId, {
        name: form.name.value.trim(),
        spectators: Number(form.spectators.value),
        lighting: Number(form.lighting.value),
    });
    window.location.href = 'index.html';
}
