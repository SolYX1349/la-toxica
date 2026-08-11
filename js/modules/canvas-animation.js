/**
 * Módulo de Animaciones con HTML5 Canvas (Ultra Optimizado)
 * Renderiza partículas flotantes con destellos neón usando sprites pre-calculados (sin costo de shadowBlur).
 */

export function initCanvasAnimation() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }, { passive: true });

    // Colores de la paleta neón del cliente
    const neonColors = [
        '#F2055C', // Hot Pink
        '#F205CB', // Magenta Vibrante
        '#A6038B', // Púrpura Deep
        '#FF005F', // Rosa Eléctrico
        '#6089F0'  // Azul Ciber
    ];

    // Pre-crear sprites neón con gradientes radiales fuera de pantalla para eliminar shadowBlur de 60FPS
    const spriteSize = 32;
    const sprites = {};

    neonColors.forEach(color => {
        const offscreen = document.createElement('canvas');
        offscreen.width = spriteSize;
        offscreen.height = spriteSize;
        const octx = offscreen.getContext('2d');

        const center = spriteSize / 2;
        const grad = octx.createRadialGradient(center, center, 0, center, center, center);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.3, color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        octx.fillStyle = grad;
        octx.beginPath();
        octx.arc(center, center, center, 0, Math.PI * 2);
        octx.fill();

        sprites[color] = offscreen;
    });

    const particles = Array.from({ length: 45 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 1,
        color: neonColors[Math.floor(Math.random() * neonColors.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.2, // Flotar lentamente hacia arriba
        alpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005
    }));

    let isVisible = true;
    let animationFrameId = null;

    function animate() {
        if (!isVisible) return;

        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;

            // Reciclar partículas al salir de pantalla
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            const sprite = sprites[p.color];
            if (sprite) {
                const currentAlpha = Math.max(0.1, Math.min(0.8, p.alpha));
                ctx.globalAlpha = currentAlpha;
                const drawSize = p.radius * 6; // Tamaño de brillo expandido perfecto
                ctx.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
            }
        });

        animationFrameId = requestAnimationFrame(animate);
    }

    // Pausar animación si la pestaña está oculta o si el canvas sale del viewport
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            isVisible = false;
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        } else {
            if (!isVisible) {
                isVisible = true;
                animate();
            }
        }
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !document.hidden) {
                if (!isVisible) {
                    isVisible = true;
                    animate();
                }
            } else {
                isVisible = false;
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
            }
        }, { threshold: 0.01 });

        observer.observe(canvas);
    } else {
        animate();
    }

    console.log('Canvas Particle Animation (GPU Hardware Accelerated Sprites) Initialized 🌌✨');
}
