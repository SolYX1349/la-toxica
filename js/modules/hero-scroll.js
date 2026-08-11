/**
 * Módulo de Animación Scroll Zoom Portal (Optimizado para Touch & Mobile)
 * Renderizado fluido 3D en smartphones y computadoras.
 */

export function initHeroScroll() {
    const heroWrapper = document.querySelector('.hero-wrapper');
    const heroContent = document.querySelector('.hero-portal-content');
    const heroBg = document.querySelector('.hero-bg-image');

    if (!heroWrapper || !heroContent || !heroBg) return;

    let ticking = false;

    const scrollIndicator = document.querySelector('.scroll-indicator');

    function updatePortal() {
        const scrollY = window.scrollY;
        const isMobile = window.innerWidth <= 576;
        const maxScroll = window.innerHeight * (isMobile ? 0.25 : 0.35);
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

        // Efecto Zoom en las letras centrales (1x a 6x)
        const scale = 1 + progress * (isMobile ? 4 : 5);
        // Transparencia rápida al hacer scroll
        const opacity = Math.max(0, 1 - Math.pow(progress, 1.4));

        // Ocultar suavemente el indicador de scroll
        if (scrollIndicator) {
            scrollIndicator.style.opacity = Math.max(0, 1 - progress * 2.5).toFixed(2);
        }

        // Transformaciones GPU aceleradas en el texto
        heroContent.style.transform = `scale3d(${scale}, ${scale}, 1)`;
        heroContent.style.opacity = opacity.toFixed(2);

        heroContent.style.pointerEvents = progress > 0.4 ? 'none' : 'auto';
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updatePortal);
            ticking = true;
        }
    }, { passive: true });
}
