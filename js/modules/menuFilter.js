import { MenuRepository } from '../data/menuRepository.js';
import { SearchEngine } from '../services/searchEngine.js';
import { IconProvider } from '../components/iconProvider.js';
import { MenuRenderer } from '../components/menuRenderer.js';

export async function initMenuFilter(options = {}) {
    const menuContainer = options.menuContainer || document.getElementById('menu-container');
    const bottlesContainer = options.bottlesContainer || document.getElementById('bottles-container');
    const tabsContainer = options.tabsContainer || document.getElementById('menu-tabs');
    const searchInput = options.searchInput || document.getElementById('menu-search-input');

    if (!menuContainer) return;

    const repository = options.repository || new MenuRepository();
    const searchEngine = options.searchEngine || new SearchEngine();
    const iconProvider = options.iconProvider || new IconProvider();
    const renderer = options.renderer || new MenuRenderer(iconProvider, searchEngine);

    const { menuData, bottlesData } = await repository.getMenuData();

    let currentCategory = 'all';
    let searchQuery = '';

    const singleBottleCatKeys = ['vino', 'ginebra', 'mezcal', 'cognac'];

    function updateDisplay() {
        if (!menuContainer) return;

        if (bottlesContainer) {
            bottlesContainer.style.display = 'none';
            bottlesContainer.innerHTML = '';
        }

        const qRaw = searchQuery.trim();
        const qNorm = searchEngine.normText(qRaw);

        menuContainer.innerHTML = '';
        menuContainer.style.display = 'flex';
        let totalBlocksCreated = 0;

        let categoryOrder = [];

        if (currentCategory === 'all') {
            categoryOrder = [
                'chelas',
                'tequila',
                'vodka',
                'mojitos',
                'cocteleria',
                'ron',
                'brandi',
                'whisky',
                'sin-alcohol',
                'snacks',
                'licores-especiales'
            ];
        } else if (currentCategory === 'bottles') {
            categoryOrder = [
                'vodka',
                'ron',
                'brandi',
                'tequila',
                'whisky',
                'licores-especiales'
            ];
        } else {
            categoryOrder = [currentCategory];
        }

        categoryOrder.forEach(catKey => {
            if (catKey === 'licores-especiales') {
                const singleCatsData = bottlesData.filter(c => singleBottleCatKeys.includes(c.category));
                const combinedEl = renderer.buildCombinedSingleBottlesCard(singleCatsData, qRaw, qNorm);

                if (combinedEl) {
                    totalBlocksCreated++;
                    const duoWrapper = document.createElement('div');
                    duoWrapper.className = 'category-duo-wrapper';

                    const track = document.createElement('div');
                    track.className = 'cards-slider-track single-card';
                    track.appendChild(combinedEl);

                    duoWrapper.appendChild(track);
                    menuContainer.appendChild(duoWrapper);
                }
                return;
            }

            const normalCat = menuData.find(c => c.category === catKey);
            const bottleCat = bottlesData.find(c => c.category === catKey);

            const normalEl = normalCat ? renderer.buildNormalCategoryCard(normalCat, qRaw, qNorm, !!(normalCat && bottleCat)) : null;
            const bottleEl = bottleCat ? renderer.buildBottleCategoryCard(bottleCat, qRaw, qNorm, !!(normalCat && bottleCat)) : null;

            if (normalEl || bottleEl) {
                totalBlocksCreated++;
                const duoWrapper = document.createElement('div');
                duoWrapper.className = 'category-duo-wrapper';

                const track = document.createElement('div');

                if (normalEl && bottleEl) {
                    track.className = 'cards-slider-track duo-cards';
                    track.appendChild(normalEl);
                    track.appendChild(bottleEl);

                    const sideArrow = document.createElement('button');
                    sideArrow.className = 'card-side-arrow next';
                    sideArrow.setAttribute('aria-label', 'Siguiente tarjeta');
                    sideArrow.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    `;

                    const dotsContainer = document.createElement('div');
                    dotsContainer.className = 'card-pagination-dots';
                    dotsContainer.innerHTML = `
                        <span class="page-dot active" data-index="0" title="Ver Bebidas Normales"></span>
                        <span class="page-dot" data-index="1" title="Ver Botellas"></span>
                    `;

                    duoWrapper.appendChild(track);
                    duoWrapper.appendChild(sideArrow);
                    duoWrapper.appendChild(dotsContainer);

                    const dots = dotsContainer.querySelectorAll('.page-dot');

                    function updateNavState() {
                        const maxScroll = track.scrollWidth - track.clientWidth;
                        if (maxScroll <= 0) return;
                        const isSecondCard = track.scrollLeft > maxScroll / 2;

                        dots.forEach((dot, idx) => {
                            if ((idx === 0 && !isSecondCard) || (idx === 1 && isSecondCard)) {
                                dot.classList.add('active');
                            } else {
                                dot.classList.remove('active');
                            }
                        });

                        if (isSecondCard) {
                            sideArrow.classList.add('prev');
                            sideArrow.setAttribute('aria-label', 'Tarjeta anterior');
                            sideArrow.innerHTML = `
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="15 18 9 12 15 6"></polyline>
                                </svg>
                            `;
                        } else {
                            sideArrow.classList.remove('prev');
                            sideArrow.setAttribute('aria-label', 'Siguiente tarjeta');
                            sideArrow.innerHTML = `
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            `;
                        }
                    }

                    track.addEventListener('scroll', updateNavState, { passive: true });

                    sideArrow.addEventListener('click', () => {
                        const maxScroll = track.scrollWidth - track.clientWidth;
                        const isSecondCard = track.scrollLeft > maxScroll / 2;
                        if (isSecondCard) {
                            track.scrollTo({ left: 0, behavior: 'smooth' });
                        } else {
                            track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
                        }
                    });

                    dots.forEach((dot, idx) => {
                        dot.addEventListener('click', () => {
                            const targetLeft = idx === 0 ? 0 : track.scrollWidth;
                            track.scrollTo({ left: targetLeft, behavior: 'smooth' });
                        });
                    });
                } else if (normalEl) {
                    track.className = 'cards-slider-track single-card';
                    track.appendChild(normalEl);
                    duoWrapper.appendChild(track);
                } else if (bottleEl) {
                    track.className = 'cards-slider-track single-card';
                    track.appendChild(bottleEl);
                    duoWrapper.appendChild(track);
                }

                menuContainer.appendChild(duoWrapper);
            }
        });

        if (totalBlocksCreated === 0) {
            menuContainer.style.display = 'block';
            menuContainer.innerHTML = renderer.renderEmptyStateHtml(searchQuery);
        }
    }

    if (tabsContainer) {
        tabsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.tab-btn');
            if (btn) {
                tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.getAttribute('data-category');
                updateDisplay();
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            updateDisplay();
        });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const targetItemName = urlParams.get('item') || urlParams.get('search');

    if (targetItemName) {
        const cleanTarget = targetItemName.trim().toLowerCase();
        for (const cat of menuData) {
            let found = false;
            if (cat.hasSubcategories && Array.isArray(cat.subcategories)) {
                for (const sub of cat.subcategories) {
                    if (sub.items && sub.items.some(i => i.name.toLowerCase() === cleanTarget)) {
                        currentCategory = cat.category;
                        found = true;
                        break;
                    }
                }
            } else if (cat.items && cat.items.some(i => i.name.toLowerCase() === cleanTarget)) {
                currentCategory = cat.category;
                found = true;
            }
            if (found) break;
        }

        if (tabsContainer) {
            tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
                if (btn.getAttribute('data-category') === currentCategory) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
    }

    updateDisplay();
}
