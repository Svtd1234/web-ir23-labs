document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('stadium-form').addEventListener('submit', handleCreateSubmit);
});

async function handleCreateSubmit(event) {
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
        await apiCreateStadium(data);
        window.location.href = 'index.html';
    } catch (error) {
        showFormError(error.message);
    }
}
