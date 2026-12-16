const STADIUM_FIELD_LABELS = {
    name: 'Назва стадіону',
    spectators: 'Кількість глядачів',
    lighting: 'Потужність освітлення',
};

function describeFieldError(field) {
    if (!field) {
        return 'Перевірте правильність заповнення форми та спробуйте ще раз.';
    }

    const label = STADIUM_FIELD_LABELS[field.name] || field.name;
    const v = field.validity;

    if (v.valueMissing) return `Поле «${label}» обов'язкове для заповнення.`;
    if (v.tooShort) return `Поле «${label}» закоротке - мінімум ${field.minLength} символи.`;
    if (v.tooLong) return `Поле «${label}» задовге - максимум ${field.maxLength} символів.`;
    if (v.rangeUnderflow) return `Поле «${label}» має бути не меншим за ${field.min}.`;
    if (v.rangeOverflow) return `Поле «${label}» має бути не більшим за ${field.max}.`;
    if (v.patternMismatch) return `Поле «${label}» містить недопустимі символи.`;
    if (v.badInput || v.typeMismatch) return `Поле «${label}» має містити коректне число.`;

    return `Поле «${label}» заповнене некоректно. Змініть кілька полів і спробуйте ще раз.`;
}

function showFormError(message) {
    const alertBox = document.getElementById('form-alert');
    if (!alertBox) {
        alert(message);
        return;
    }
    document.getElementById('form-alert-message').textContent = message;
    alertBox.classList.remove('hidden');
}

function hideFormError() {
    const alertBox = document.getElementById('form-alert');
    if (alertBox) alertBox.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('form-alert-close');
    if (closeBtn) closeBtn.addEventListener('click', hideFormError);
});
