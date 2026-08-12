export function closeMobileMenu(hamburgerBtn, navLinks) {
    if (!hamburgerBtn || !navLinks) return;
    hamburgerBtn.classList.remove('is-active');
    navLinks.classList.remove('is-active');
    document.body.style.overflow = '';
}

export function toggleMobileMenu(hamburgerBtn, navLinks) {
    if (!hamburgerBtn || !navLinks) return;
    const isActive = hamburgerBtn.classList.toggle('is-active');
    navLinks.classList.toggle('is-active');
    document.body.style.overflow = isActive ? 'hidden' : '';
}

export function setupSmoothScroll(onNavigateCallback) {
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href) return;

            const hashIndex = href.indexOf('#');
            if (hashIndex === -1) return;

            const hash = href.substring(hashIndex);
            if (!hash || hash === '#') return;

            const targetElement = document.querySelector(hash);
            if (targetElement) {
                const currentPath = window.location.pathname;
                const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '';
                const targetIsIndex = !href.includes('.html') || href.startsWith('index.html');

                if (isIndex && targetIsIndex) {
                    e.preventDefault();
                    if (typeof onNavigateCallback === 'function') {
                        onNavigateCallback();
                    }

                    const navbar = document.querySelector('.navbar');
                    const headerHeight = navbar ? navbar.offsetHeight : 80;
                    const offsetBuffer = 24;
                    const targetY = targetElement.getBoundingClientRect().top + window.pageYOffset - (headerHeight + offsetBuffer);

                    window.scrollTo({
                        top: targetY,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

export function initNavigation(options = {}) {
    const hamburgerBtn = options.hamburgerBtn || document.getElementById('hamburger-btn');
    const navLinks = options.navLinks || document.getElementById('nav-links');

    if (!hamburgerBtn || !navLinks) return;

    hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu(hamburgerBtn, navLinks);
    });

    setupSmoothScroll(() => {
        closeMobileMenu(hamburgerBtn, navLinks);
    });

    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('is-active') && !navLinks.contains(e.target) && !hamburgerBtn.contains(e.target)) {
            closeMobileMenu(hamburgerBtn, navLinks);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-active')) {
            closeMobileMenu(hamburgerBtn, navLinks);
        }
    });
}
