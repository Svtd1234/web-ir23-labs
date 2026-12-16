document.addEventListener('DOMContentLoaded', function () {
    var hamburger = document.querySelector('.hero__hamburger');
    var navWrapper = document.querySelector('.hero__nav-wrapper');

    if (!hamburger || !navWrapper) return;

    function closeMenu() {
        navWrapper.classList.remove('is-open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', function () {
        var isOpen = navWrapper.classList.toggle('is-open');
        hamburger.classList.toggle('is-active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navWrapper.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 960) {
            closeMenu();
        }
    });
});
