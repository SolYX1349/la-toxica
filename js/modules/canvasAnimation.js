export class SpriteFactory {
    static createNeonSprites(colors, spriteSize = 32) {
        const sprites = {};
        colors.forEach(color => {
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
        return sprites;
    }
}

export class ParticleSystem {
    constructor(count, width, height, colors) {
        this.width = width;
        this.height = height;
        this.colors = colors;
        this.particles = this.createParticles(count);
    }

    createParticles(count) {
        return Array.from({ length: count }, () => ({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            radius: Math.random() * 2.5 + 1,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4 - 0.2,
            alpha: Math.random() * 0.6 + 0.2,
            pulseSpeed: Math.random() * 0.02 + 0.005
        }));
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
    }

    updateAndDraw(ctx, sprites) {
        ctx.clearRect(0, 0, this.width, this.height);

        const now = Date.now();
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha += Math.sin(now * p.pulseSpeed) * 0.005;

            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            if (p.y < 0) p.y = this.height;
            if (p.y > this.height) p.y = 0;

            const sprite = sprites[p.color];
            if (sprite) {
                const currentAlpha = Math.max(0.1, Math.min(0.8, p.alpha));
                ctx.globalAlpha = currentAlpha;
                const drawSize = p.radius * 6;
                ctx.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
            }
        });
    }
}

export function initCanvasAnimation(options = {}) {
    const canvas = options.canvas || document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const neonColors = options.colors || [
        '#F2055C',
        '#F205CB',
        '#A6038B',
        '#FF005F',
        '#6089F0'
    ];

    const sprites = SpriteFactory.createNeonSprites(neonColors, 32);
    const particleSystem = new ParticleSystem(45, width, height, neonColors);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particleSystem.resize(width, height);
    }, { passive: true });

    let isVisible = true;
    let animationFrameId = null;

    function animate() {
        if (!isVisible) return;
        particleSystem.updateAndDraw(ctx, sprites);
        animationFrameId = requestAnimationFrame(animate);
    }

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
}
