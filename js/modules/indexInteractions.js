class InfiniteStrip {
    constructor(track) {
        this.track = track;
        this.container = track.parentElement;
        if (!this.container) return;

        this.originalElements = Array.from(track.children);
        this.originalCount = this.originalElements.length;
        if (this.originalCount === 0) return;

        const isRight = track.classList.contains('direction-right');
        this.baseSpeed = isRight ? 45 : -45;

        this.cycleWidth = 0;
        this.x = 0;
        this.velocity = 0;
        this.isDragging = false;
        this.isHovered = false;
        this.pointerDown = false;
        this.hasMoved = false;

        this.startX = 0;
        this.startY = 0;
        this.lastX = 0;
        this.lastPointerTime = 0;
        this.activePointerId = null;

        this.lastFrameTime = performance.now();
        this.rafId = null;
        this.resizeTimer = null;

        this.init();
    }

    init() {
        this.populateClones();
        this.measureCycle();

        this.x = -1.5 * this.cycleWidth;
        this.normalizeX();
        this.updateTransform();

        this.bindEvents();
        this.startLoop();

        requestAnimationFrame(() => {
            this.measureCycle();
            this.normalizeX();
            this.updateTransform();
        });
    }

    populateClones() {
        const screenW = window.innerWidth || 1920;
        const approxCardWidth = 320;
        const approxSetWidth = this.originalCount * approxCardWidth;
        const setsNeeded = Math.max(6, Math.ceil((screenW * 3.5) / approxSetWidth) + 3);

        this.track.innerHTML = '';
        const fragment = document.createDocumentFragment();

        for (let s = 0; s < setsNeeded; s++) {
            this.originalElements.forEach((item, idx) => {
                const clone = item.cloneNode(true);
                clone.setAttribute('data-clone-set', s.toString());
                clone.setAttribute('data-card-index', idx.toString());
                fragment.appendChild(clone);
            });
        }

        this.track.appendChild(fragment);
    }

    measureCycle() {
        if (this.track.children.length > this.originalCount) {
            const first = this.track.children[0];
            const nextSetFirst = this.track.children[this.originalCount];
            const dist = nextSetFirst.offsetLeft - first.offsetLeft;
            if (dist > 50) {
                this.cycleWidth = dist;
                return;
            }
        }

        const firstCard = this.track.children[0];
        if (firstCard) {
            const rect = firstCard.getBoundingClientRect();
            const cardW = rect.width || 280;
            this.cycleWidth = this.originalCount * (cardW + 18);
        } else {
            this.cycleWidth = this.originalCount * 318;
        }
    }

    bindEvents() {
        this.container.addEventListener('pointerdown', (e) => this.onPointerDown(e));

        window.addEventListener('pointermove', (e) => this.onPointerMove(e), { passive: false });
        window.addEventListener('pointerup', (e) => this.onPointerUp(e));
        window.addEventListener('pointercancel', (e) => this.onPointerUp(e));

        this.container.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'mouse') {
                this.isHovered = true;
            }
        });
        this.container.addEventListener('pointerleave', (e) => {
            if (e.pointerType === 'mouse') {
                this.isHovered = false;
            }
        });

        this.container.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });

        this.track.addEventListener('click', (e) => {
            if (this.hasMoved) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);

        window.addEventListener('resize', () => {
            clearTimeout(this.resizeTimer);
            this.resizeTimer = setTimeout(() => {
                this.measureCycle();
                this.normalizeX();
                this.updateTransform();
            }, 100);
        });

        window.addEventListener('load', () => {
            this.measureCycle();
            this.normalizeX();
            this.updateTransform();
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.lastFrameTime = null;
            } else {
                this.lastFrameTime = performance.now();
            }
        });
    }

    onPointerDown(e) {
        if (e.button !== 0 && e.pointerType === 'mouse') return;

        this.pointerDown = true;
        this.hasMoved = false;
        this.isDragging = false;
        this.activePointerId = e.pointerId;

        this.startX = e.clientX;
        this.startY = e.clientY;
        this.lastX = e.clientX;
        this.lastPointerTime = performance.now();
        this.velocity = 0;
    }

    onPointerMove(e) {
        if (!this.pointerDown || e.pointerId !== this.activePointerId) return;

        const deltaX = e.clientX - this.startX;
        const deltaY = e.clientY - this.startY;

        if (!this.isDragging) {
            if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 7) {
                this.pointerDown = false;
                this.activePointerId = null;
                return;
            }

            if (Math.abs(deltaX) > 6) {
                this.isDragging = true;
                this.hasMoved = true;
                this.container.classList.add('is-dragging');
                try {
                    this.track.setPointerCapture(e.pointerId);
                } catch (_) {}
            }
        }

        if (this.isDragging) {
            if (e.cancelable) e.preventDefault();

            const now = performance.now();
            const dx = e.clientX - this.lastX;
            const dt = (now - this.lastPointerTime) / 1000;

            this.x += dx;

            if (dt > 0.005) {
                const instantV = dx / dt;
                this.velocity = this.velocity * 0.35 + instantV * 0.65;
                this.lastPointerTime = now;
            }

            this.lastX = e.clientX;

            this.normalizeX();
            this.updateTransform();
        }
    }

    onPointerUp(e) {
        if (!this.pointerDown || (this.activePointerId !== null && e.pointerId !== this.activePointerId)) return;

        const timeSinceLastMove = performance.now() - this.lastPointerTime;
        this.pointerDown = false;
        this.activePointerId = null;

        if (this.isDragging) {
            this.isDragging = false;
            this.container.classList.remove('is-dragging');
            try {
                if (this.track.hasPointerCapture(e.pointerId)) {
                    this.track.releasePointerCapture(e.pointerId);
                }
            } catch (_) {}

            if (timeSinceLastMove > 75) {
                this.velocity = 0;
            } else {
                const maxV = 2000;
                if (this.velocity > maxV) this.velocity = maxV;
                if (this.velocity < -maxV) this.velocity = -maxV;
            }

            this.lastFrameTime = performance.now();
        }
    }

    onWheel(e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();
            this.x -= e.deltaX;
            this.normalizeX();
            this.updateTransform();
            this.lastFrameTime = performance.now();
        }
    }

    normalizeX() {
        if (this.cycleWidth <= 0) return;

        while (this.x <= -2 * this.cycleWidth) {
            this.x += this.cycleWidth;
        }
        while (this.x >= -this.cycleWidth) {
            this.x -= this.cycleWidth;
        }
    }

    updateTransform() {
        this.track.style.transform = `translate3d(${this.x.toFixed(2)}px, 0, 0)`;
    }

    startLoop() {
        const tick = (now) => {
            if (!this.lastFrameTime) {
                this.lastFrameTime = now;
            }
            const dt = Math.min((now - this.lastFrameTime) / 1000, 0.1);
            this.lastFrameTime = now;

            if (!this.isDragging) {
                if (Math.abs(this.velocity) > 6) {
                    this.x += this.velocity * dt;
                    this.velocity *= Math.pow(0.93, dt * 60);
                } else {
                    this.velocity = 0;
                    if (!this.isHovered) {
                        this.x += this.baseSpeed * dt;
                    }
                }

                this.normalizeX();
                this.updateTransform();
            }

            this.rafId = requestAnimationFrame(tick);
        };

        this.rafId = requestAnimationFrame(tick);
    }

    destroy() {
        if (this.rafId) cancelAnimationFrame(this.rafId);
    }
}

export function duplicateInfiniteTrack(track) {
    return new InfiniteStrip(track);
}

export function initIndexInteractions(selector = '.infinite-strip-track') {
    const tracks = document.querySelectorAll(selector);
    const instances = [];
    tracks.forEach(track => {
        if (!track.dataset.infiniteInitialized) {
            track.dataset.infiniteInitialized = 'true';
            instances.push(new InfiniteStrip(track));
        }
    });
    return instances;
}
