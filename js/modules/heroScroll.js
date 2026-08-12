export function calculatePortalState(scrollY, viewportWidth, viewportHeight) {
    const isMobile = viewportWidth <= 576;
    const maxScroll = viewportHeight * (isMobile ? 0.25 : 0.35);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    const scale = 1 + progress * (isMobile ? 4 : 5);
    const opacity = Math.max(0, 1 - Math.pow(progress, 1.4));
    const scrollIndicatorOpacity = Math.max(0, 1 - progress * 2.5);
    const pointerEvents = progress > 0.4 ? 'none' : 'auto';

    return {
        scale,
        opacity: Number(opacity.toFixed(2)),
        scrollIndicatorOpacity: Number(scrollIndicatorOpacity.toFixed(2)),
        pointerEvents
    };
}

export function initHeroScroll(options = {}) {
    const heroWrapper = options.heroWrapper || document.querySelector('.hero-wrapper');
    const heroContent = options.heroContent || document.querySelector('.hero-portal-content');
    const heroBg = options.heroBg || document.querySelector('.hero-bg-image');
    const scrollIndicator = options.scrollIndicator || document.querySelector('.scroll-indicator');

    if (!heroWrapper || !heroContent || !heroBg) return;

    let ticking = false;

    function updatePortal() {
        const state = calculatePortalState(window.scrollY, window.innerWidth, window.innerHeight);

        if (scrollIndicator) {
            scrollIndicator.style.opacity = state.scrollIndicatorOpacity;
        }

        heroContent.style.transform = `scale3d(${state.scale}, ${state.scale}, 1)`;
        heroContent.style.opacity = state.opacity;
        heroContent.style.pointerEvents = state.pointerEvents;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updatePortal);
            ticking = true;
        }
    }, { passive: true });
}
