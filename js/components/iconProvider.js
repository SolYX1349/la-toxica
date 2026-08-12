export class IconProvider {
    constructor() {
        this.iconRegistry = new Map();
        this.initDefaultIcons();
    }

    registerIcon(badgeColors, svgMarkup) {
        const keys = Array.isArray(badgeColors) ? badgeColors : [badgeColors];
        keys.forEach(key => this.iconRegistry.set(key.toLowerCase(), svgMarkup));
    }

    getCategoryIcon(badgeColor) {
        const key = (badgeColor || '').toLowerCase();
        if (this.iconRegistry.has(key)) {
            return this.iconRegistry.get(key);
        }
        return this.getDefaultIcon();
    }

    getDefaultIcon() {
        return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 4h10l1 7c0 3.3-2.7 6-6 6s-6-2.7-6-6l1-7z"></path>
            <path d="M7.5 9h9"></path>
            <path d="M12 17v4"></path>
            <path d="M8 21h8"></path>
        </svg>`;
    }

    initDefaultIcons() {
        this.registerIcon('chelas', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 11h1a3 3 0 0 1 0 6h-1"></path>
            <path d="M9 12v6"></path>
            <path d="M13 12v6"></path>
            <path d="M5 6h12v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z"></path>
            <path d="M5 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"></path>
        </svg>`);

        this.registerIcon(['tequila', 'mezcal'], `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L9.5 15h5z"></path>
            <path d="M7.5 6.5L3.5 16h5z"></path>
            <path d="M16.5 6.5l4 9.5h-5z"></path>
            <path d="M4 11.5L1 18.5h5z"></path>
            <path d="M20 11.5l3 7h-5z"></path>
            <path d="M2 19.5c5 2.5 15 2.5 20 0"></path>
        </svg>`);

        this.registerIcon('vodka', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 2h4v3.5l2 2.5v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-2.5V2z"></path>
            <line x1="8" y1="13" x2="16" y2="13"></line>
        </svg>`);

        this.registerIcon(['brandi', 'cognac', 'ron'], `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 4h10l1 7c0 3.3-2.7 6-6 6s-6-2.7-6-6l1-7z"></path>
            <path d="M7.5 9h9"></path>
            <path d="M12 17v4"></path>
            <path d="M8 21h8"></path>
        </svg>`);

        this.registerIcon('whisky', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 5h14l-1.5 14a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2L5 5z"></path>
            <path d="M7 10h10"></path>
            <path d="M9 13.5l1.5-1.5 1.5 1.5 1.5-1.5"></path>
        </svg>`);

        this.registerIcon('vino', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 3h8l-1.5 8a4.5 4.5 0 0 1-9 0L8 3z"></path>
            <path d="M12 15.5v5.5"></path>
            <path d="M8 21h8"></path>
        </svg>`);

        this.registerIcon('ginebra', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 15l-7-9h14l-7 9z"></path>
            <path d="M12 15v6"></path>
            <path d="M8 21h8"></path>
        </svg>`);

        this.registerIcon('mojitos', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 4h10l-1 14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 4z"></path>
            <line x1="6" y1="9" x2="18" y2="9"></line>
            <path d="M15 2l-3 7"></path>
        </svg>`);

        this.registerIcon('cocteleria', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 15l-7-9h14l-7 9z"></path>
            <path d="M12 15v6"></path>
            <path d="M8 21h8"></path>
            <circle cx="12" cy="7" r="1.5" fill="currentColor"></circle>
        </svg>`);

        this.registerIcon('sin-alcohol', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 7h10l-1 12a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 7z"></path>
            <line x1="6" y1="7" x2="18" y2="7"></line>
            <path d="M14 2l-4 7"></path>
        </svg>`);

        this.registerIcon('snacks', `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 10.5c0-4.2 4-7.5 9-7.5s9 3.3 9 7.5H3z"></path>
            <path d="M7.5 6.5h.01M12 5h.01M16.5 6.5h.01"></path>
            <path d="M2 13.5c1 0 1.5.8 2.5.8s1.5-.8 2.5-.8 1.5.8 2.5.8 1.5-.8 2.5-.8 1.5.8 2.5.8"></path>
            <path d="M3 16.5h18"></path>
            <path d="M4 19.5h16c0 1.5-3.5 2.5-8 2.5s-8-1-8-2.5z"></path>
        </svg>`);
    }
}
