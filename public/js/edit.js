let editingStadiumId = null;

document.addEventListener('DOMContentLoaded', async () => {
    editingStadiumId = Number(new URLSearchParams(window.location.search).get('id'));
    const form = document.getElementById('stadium-form');

    try {
        const stadium = await apiGetStadium(editingStadiumId);
        form.name.value = stadium.name;
        form.spectators.value = stadium.spectators;
        form.lighting.value = stadium.lighting;
        form.addEventListener('submit', handleEditSubmit);
    } catch (error) {
        showFormError(`${error.message} Зараз вас поверне до списку.`);
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
});

async function handleEditSubmit(event) {
    event.preventDefault();
    const form = event.target;
    hideFormError();

    if (!form.checkValidity()) {
        showFormError(describeFieldError(form.querySelector(':invalid')));
        return;
    }

    const data = {
        name: form.name.value.trim(),
        spectators: Number(form.spectators.value),
        lighting: Number(form.lighting.value),
    };

    try {
        await apiUpdateStadium(editingStadiumId, data);
        window.location.href = 'index.html';
    } catch (error) {
        showFormError(error.message);
    }
}
