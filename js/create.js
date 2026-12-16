document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('stadium-form').addEventListener('submit', handleCreateSubmit);
});

function handleCreateSubmit(event) {
    event.preventDefault();
    const form = event.target;
    hideFormError();

    if (!form.checkValidity()) {
        showFormError(describeFieldError(form.querySelector(':invalid')));
        return;
    }

    createStadium({
        name: form.name.value.trim(),
        spectators: Number(form.spectators.value),
        lighting: Number(form.lighting.value),
    });
    window.location.href = 'index.html';
}
