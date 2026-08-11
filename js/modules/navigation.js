/**
 * Módulo de Navegación Móvil Adaptativa (UX Avanzada)
 * Controla la apertura/cierre del menú móvil hamburguesa, eventos táctiles y teclado.
 */

export function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    if (!hamburgerBtn || !navLinks) return;

    function toggleMenu() {
        const isActive = hamburgerBtn.classList.toggle('is-active');
        navLinks.classList.toggle('is-active');
        document.body.style.overflow = isActive ? 'hidden' : '';
    }

    function closeMenu() {
        hamburgerBtn.classList.remove('is-active');
        navLinks.classList.remove('is-active');
        document.body.style.overflow = '';
    }

    // Toggle hamburguesa
    hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Smooth scroll con desplazamiento exacto compensando la barra superior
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
                    closeMenu();

                    const navbar = document.querySelector('.navbar');
                    const headerHeight = navbar ? navbar.offsetHeight : 80;
                    const offsetBuffer = 24; // Espacio de aire para centrar perfectamente
                    const targetY = targetElement.getBoundingClientRect().top + window.pageYOffset - (headerHeight + offsetBuffer);

                    window.scrollTo({
                        top: targetY,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('is-active') && !navLinks.contains(e.target) && !hamburgerBtn.contains(e.target)) {
            closeMenu();
        }
    });

    // Cerrar al presionar la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-active')) {
            closeMenu();
        }
    });
}
