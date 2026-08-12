/**
 * Módulo de Renderizado del Menú Digital & Botellas - La Tóxica
 * Lectura Ultra Limpia & Alto Contraste
 */

import { fetchMenuData } from '../data/menu.js';

export async function initMenuFilter() {
    const menuContainer = document.getElementById('menu-container');
    const bottlesContainer = document.getElementById('bottles-container');
    const tabsContainer = document.getElementById('menu-tabs');
    const searchInput = document.getElementById('menu-search-input');
    const btnCocktails = document.getElementById('btn-view-cocktails');
    const btnBottles = document.getElementById('btn-view-bottles');

    if (!menuContainer) return;

    const { menuData, bottlesData } = await fetchMenuData();

    let currentCategory = 'all';
    let currentView = 'cocktails'; // 'cocktails' | 'bottles'
    let searchQuery = '';

    // Función auxiliar para renderizar una fila de ítem del menú de coctelería
    function createItemRow(item) {
        const row = document.createElement('div');
        row.className = 'menu-item-row';

        const descHtml = item.description
            ? `<p class="menu-item-desc">${item.description}</p>`
            : '';

        row.innerHTML = `
            <div class="menu-item-header">
                <span class="menu-item-name">${item.name}</span>
                <span class="menu-item-dots"></span>
                <span class="menu-item-price">$${item.price}</span>
            </div>
            ${descHtml}
        `;
        return row;
    }

    // Función auxiliar para obtener el ícono neón por categoría
    function getCategoryIcon(badgeColor) {
        switch (badgeColor) {
            case 'chelas':
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 11h1a3 3 0 0 1 0 6h-1"></path>
                    <path d="M9 12v6"></path>
                    <path d="M13 12v6"></path>
                    <path d="M5 6h12v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z"></path>
                    <path d="M5 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"></path>
                </svg>`;
            case 'tequila':
            case 'mezcal':
                // Ícono Maguey / Agave Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2L9.5 15h5z"></path>
                    <path d="M7.5 6.5L3.5 16h5z"></path>
                    <path d="M16.5 6.5l4 9.5h-5z"></path>
                    <path d="M4 11.5L1 18.5h5z"></path>
                    <path d="M20 11.5l3 7h-5z"></path>
                    <path d="M2 19.5c5 2.5 15 2.5 20 0"></path>
                </svg>`;
            case 'vodka':
                // Ícono Botella de Vodka Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10 2h4v3.5l2 2.5v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-2.5V2z"></path>
                    <line x1="8" y1="13" x2="16" y2="13"></line>
                </svg>`;
            case 'brandi':
            case 'cognac':
            case 'ron':
                // Ícono Copa Balón / Snifter Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 4h10l1 7c0 3.3-2.7 6-6 6s-6-2.7-6-6l1-7z"></path>
                    <path d="M7.5 9h9"></path>
                    <path d="M12 17v4"></path>
                    <path d="M8 21h8"></path>
                </svg>`;
            case 'whisky':
                // Ícono Vaso de Whisky / Tumbler con Hielos Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 5h14l-1.5 14a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2L5 5z"></path>
                    <path d="M7 10h10"></path>
                    <path d="M9 13.5l1.5-1.5 1.5 1.5 1.5-1.5"></path>
                </svg>`;
            case 'vino':
                // Ícono Copa de Vino Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M8 3h8l-1.5 8a4.5 4.5 0 0 1-9 0L8 3z"></path>
                    <path d="M12 15.5v5.5"></path>
                    <path d="M8 21h8"></path>
                </svg>`;
            case 'ginebra':
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 15l-7-9h14l-7 9z"></path>
                    <path d="M12 15v6"></path>
                    <path d="M8 21h8"></path>
                </svg>`;
            case 'mojitos':
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 4h10l-1 14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 4z"></path>
                    <line x1="6" y1="9" x2="18" y2="9"></line>
                    <path d="M15 2l-3 7"></path>
                </svg>`;
            case 'cocteleria':
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 15l-7-9h14l-7 9z"></path>
                    <path d="M12 15v6"></path>
                    <path d="M8 21h8"></path>
                    <circle cx="12" cy="7" r="1.5" fill="currentColor"></circle>
                </svg>`;
            case 'sin-alcohol':
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 7h10l-1 12a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 7z"></path>
                    <line x1="6" y1="7" x2="18" y2="7"></line>
                    <path d="M14 2l-4 7"></path>
                </svg>`;
            case 'snacks':
                // Ícono Hamburguesa Neón
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 10.5c0-4.2 4-7.5 9-7.5s9 3.3 9 7.5H3z"></path>
                    <path d="M7.5 6.5h.01M12 5h.01M16.5 6.5h.01"></path>
                    <path d="M2 13.5c1 0 1.5.8 2.5.8s1.5-.8 2.5-.8 1.5.8 2.5.8 1.5-.8 2.5-.8 1.5.8 2.5.8 1.5-.8 2.5-.8"></path>
                    <path d="M3 16.5h18"></path>
                    <path d="M4 19.5h16c0 1.5-3.5 2.5-8 2.5s-8-1-8-2.5z"></path>
                </svg>`;
            default:
                return `<svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 4h10l1 7c0 3.3-2.7 6-6 6s-6-2.7-6-6l1-7z"></path>
                    <path d="M7.5 9h9"></path>
                    <path d="M12 17v4"></path>
                    <path d="M8 21h8"></path>
                </svg>`;
        }
    }

    // Normalizador de texto para búsquedas (sin acentos, minúsculas, sin caracteres especiales)
    function normText(str) {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s]/g, " ")
            .trim();
    }

    // Mapa de términos genéricos / categorías principales
    const GENERIC_KEYWORDS = {
        chelas: ['chela', 'chelas', 'cerveza', 'cervezas', 'michelada', 'micheladas', 'helada', 'heladas', 'refresco', 'agua', 'coronas', 'victorias'],
        tequila: ['tequila', 'tequilas', 'cantarito', 'paloma', 'charro negro'],
        vodka: ['vodka', 'vodkas', 'azulito', 'rojito', 'smirnoff', 'absolut'],
        mojitos: ['mojito', 'mojitos'],
        cocteleria: ['coctel', 'cocteles', 'cocteleria', 'trago', 'tragos', 'cocteles preparados'],
        'sin-alcohol': ['sin alcohol', 'limonada', 'mocktail'],
        snacks: ['comida', 'comidas', 'snack', 'snacks', 'alita', 'alitas', 'botana', 'botanas', 'hamburguesa', 'hotdog', 'papas', 'nachos'],
        bottles: ['botella', 'botellas', 'copeo', 'copa', 'copas', 'licor', 'licores', 'servicio de botellas'],
        whisky: ['whisky', 'whiskey', 'buchanans', 'chivas', 'jack daniels'],
        brandi: ['brandi', 'brandy', 'torres'],
        ron: ['ron', 'rones', 'bacardi', 'capitan morgan'],
        mezcal: ['mezcal', '400 conejos'],
        vino: ['vino', 'vinos'],
        ginebra: ['ginebra', 'gin', 'bombay'],
        cognac: ['cognac', 'coñac', 'martell']
    };

    // Mapa de equivalencias y sinónimos para términos específicos
    const SYNONYMS = {
        '70': ['70', 'setenta'],
        'setenta': ['70', 'setenta'],
        '1800': ['1800', 'mil ochocientos'],
        'bbq': ['bbq', 'barbacoa'],
        'chela': ['chela', 'cerveza'],
        'chelas': ['chela', 'chelas', 'cerveza', 'cervezas'],
        'cerveza': ['chela', 'cerveza'],
        'cervezas': ['chelas', 'cervezas'],
        'michelada': ['michelada'],
        'micheladas': ['michelada', 'micheladas'],
        'alita': ['alita', 'alitas'],
        'alitas': ['alita', 'alitas'],
        'comida': ['comida', 'snack', 'alitas', 'hamburguesa', 'hotdog', 'papas', 'nachos'],
        'snack': ['comida', 'snack'],
        'snacks': ['comida', 'snacks'],
        'botella': ['botella', 'botellas', 'copeo', 'copa'],
        'botellas': ['botella', 'botellas', 'copeo', 'copas'],
        '10': ['10', 'diez'],
        '15': ['15', 'quince']
    };

    // Comprobar si una búsqueda es intención genérica para una categoría
    function isGenericMatch(qNorm, categoryId, categoryName) {
        const catNameNorm = normText(categoryName);
        const catIdNorm = normText(categoryId);

        if (catNameNorm.includes(qNorm) || catIdNorm.includes(qNorm) || qNorm.includes(catIdNorm)) {
            return true;
        }

        const keywords = GENERIC_KEYWORDS[categoryId] || [];
        return keywords.some(kw => qNorm === kw || qNorm.includes(kw));
    }

    // Comprobar si un ítem o variante coincide con los términos específicos de búsqueda
    function matchSpecificItem(qNorm, fieldsText) {
        const targetNorm = normText(fieldsText);
        const tokens = qNorm.split(/\s+/).filter(Boolean);

        return tokens.every(token => {
            if (targetNorm.includes(token)) return true;
            const syns = SYNONYMS[token];
            if (syns && syns.some(s => targetNorm.includes(s))) return true;
            return false;
        });
    }

    // Renderizar categorías y productos de coctelería
    // Construir la tarjeta DOM de bebidas normales de una categoría
    function buildNormalCategoryCard(cat, qRaw, qNorm, forceTitleSuffix = false) {
        const themeClass = cat.badgeColor ? `theme-${cat.badgeColor}` : 'theme-cocteleria';
        const iconHtml = getCategoryIcon(cat.badgeColor);
        const isCatGenericMatch = qRaw !== '' && isGenericMatch(qNorm, cat.category, cat.categoryName);

        let cardTitle = cat.categoryName;
        if (forceTitleSuffix) {
            cardTitle = `${cat.categoryName} (BEBIDAS)`;
        }

        if (cat.hasSubcategories && Array.isArray(cat.subcategories)) {
            let subcategoryBlocks = [];
            let categoryTotalItems = 0;

            cat.subcategories.forEach(sub => {
                const itemsList = Array.isArray(sub.items) ? sub.items : [];
                const filteredItems = (qRaw === '' || isCatGenericMatch)
                    ? itemsList
                    : itemsList.filter(item => {
                        const combinedText = `${cat.categoryName} ${sub.subName} ${item.name} ${item.description || ''} ${item.tag || ''}`;
                        return matchSpecificItem(qNorm, combinedText);
                    });

                if (filteredItems.length > 0) {
                    categoryTotalItems += filteredItems.length;

                    const subCol = document.createElement('div');
                    subCol.className = 'menu-subcat-card';

                    const subBadge = document.createElement('div');
                    subBadge.className = `subcat-divider-wrapper ${themeClass}`;
                    subBadge.innerHTML = `
                        <span class="subcat-line"></span>
                        <span class="subcat-badge-text">${sub.subName}</span>
                        <span class="subcat-line"></span>
                    `;
                    subCol.appendChild(subBadge);

                    const listContainer = document.createElement('div');
                    listContainer.className = 'menu-list-container';

                    filteredItems.forEach(item => {
                        listContainer.appendChild(createItemRow(item));
                    });

                    subCol.appendChild(listContainer);
                    subcategoryBlocks.push(subCol);
                }
            });

            if (categoryTotalItems > 0) {
                const block = document.createElement('div');
                block.className = `menu-category-card ${themeClass} card-slide`;

                const header = document.createElement('div');
                header.className = 'category-header-banner';
                header.innerHTML = `
                    ${iconHtml}
                    <h3 class="category-header-title">${cardTitle}</h3>
                `;
                block.appendChild(header);

                const gridContainer = document.createElement('div');
                gridContainer.className = 'menu-subcats-grid';
                subcategoryBlocks.forEach(subCol => gridContainer.appendChild(subCol));

                block.appendChild(gridContainer);
                return block;
            }
        } else {
            const itemsList = Array.isArray(cat.items) ? cat.items : [];
            const filteredItems = (qRaw === '' || isCatGenericMatch)
                ? itemsList
                : itemsList.filter(item => {
                    const combinedText = `${cat.categoryName} ${item.name} ${item.description || ''} ${item.tag || ''}`;
                    return matchSpecificItem(qNorm, combinedText);
                });

            if (filteredItems.length > 0) {
                const block = document.createElement('div');
                block.className = `menu-category-card ${themeClass} card-slide`;

                const header = document.createElement('div');
                header.className = 'category-header-banner';
                header.innerHTML = `
                    ${iconHtml}
                    <h3 class="category-header-title">${cardTitle}</h3>
                `;
                block.appendChild(header);

                const innerCard = document.createElement('div');
                innerCard.className = 'menu-subcat-card';

                const listContainer = document.createElement('div');
                listContainer.className = 'menu-list-container single-cat-list';

                filteredItems.forEach(item => {
                    listContainer.appendChild(createItemRow(item));
                });

                innerCard.appendChild(listContainer);
                block.appendChild(innerCard);
                return block;
            }
        }
        return null;
    }

    // Construir la tarjeta DOM de botellas de una categoría
    function buildBottleCategoryCard(cat, qRaw, qNorm, forceTitleSuffix = false) {
        const themeClass = `theme-${cat.badgeColor || 'cocteleria'}`;
        const iconHtml = getCategoryIcon(cat.badgeColor);
        const isCatGenericMatch = qRaw !== '' && isGenericMatch(qNorm, cat.category, cat.categoryName);

        let matchingBrands = [];
        cat.brands.forEach(brand => {
            const filteredVariants = (qRaw === '' || isCatGenericMatch)
                ? brand.variants
                : brand.variants.filter(v => {
                    const combinedText = `${cat.categoryName} ${cat.category} ${brand.brandName} ${v.name || ''}`;
                    return matchSpecificItem(qNorm, combinedText);
                });

            if (filteredVariants.length > 0) {
                matchingBrands.push({
                    brandName: brand.brandName,
                    variants: filteredVariants
                });
            }
        });

        if (matchingBrands.length === 0) return null;

        let cardTitle = cat.categoryName;
        if (forceTitleSuffix) {
            cardTitle = `BOTELLAS DE ${cat.categoryName}`;
        }

        const card = document.createElement('div');
        card.className = `menu-category-card bottle-card ${themeClass} card-slide`;

        const header = document.createElement('div');
        header.className = 'category-header-banner';
        header.innerHTML = `
            ${iconHtml}
            <h3 class="category-header-title">${cardTitle}</h3>
        `;
        card.appendChild(header);

        const colHeaders = document.createElement('div');
        colHeaders.className = 'bottle-col-headers';
        colHeaders.innerHTML = `
            <span class="col-head-label">MARCA / PRODUCTO</span>
            <div class="col-head-prices">
                <span class="col-head col-head-copa">COPA</span>
                <span class="col-head col-head-botella">BOTELLA</span>
            </div>
        `;
        card.appendChild(colHeaders);

        const brandsContainer = document.createElement('div');
        brandsContainer.className = 'bottle-brands-container';

        matchingBrands.forEach((brand, idx) => {
            const brandBlock = document.createElement('div');
            brandBlock.className = 'bottle-brand-block';

            const isUnnamedSingleVariant = brand.variants.length === 1 && (!brand.variants[0].name || brand.variants[0].name.trim() === '');

            if (!isUnnamedSingleVariant) {
                const brandTitle = document.createElement('div');
                brandTitle.className = 'brand-title-header';
                brandTitle.textContent = brand.brandName;
                brandBlock.appendChild(brandTitle);
            }

            brand.variants.forEach(variant => {
                const row = document.createElement('div');
                row.className = 'bottle-variant-row';

                const displayName = isUnnamedSingleVariant ? brand.brandName : variant.name;
                const variantSpan = displayName
                    ? `<span class="variant-name">${displayName}</span>`
                    : `<span class="variant-name-empty"></span>`;

                row.innerHTML = `
                    <div class="variant-name-box">
                        ${variantSpan}
                        <span class="variant-dots"></span>
                    </div>
                    <span class="price-copa">$${variant.copaPrice.toLocaleString()}</span>
                    <span class="price-botella">$${variant.botellaPrice.toLocaleString()}</span>
                `;
                brandBlock.appendChild(row);
            });

            brandsContainer.appendChild(brandBlock);

            if (idx < matchingBrands.length - 1) {
                const divider = document.createElement('div');
                divider.className = 'bottle-dotted-divider';
                brandsContainer.appendChild(divider);
            }
        });

        card.appendChild(brandsContainer);
        return card;
    }

    // Construir bloque de Licores & Copeo Especial combinados (Vino, Ginebra, Mezcal, Cognac)
    function buildCombinedSingleBottlesCard(singleCatsData, qRaw, qNorm) {
        let validCats = [];

        singleCatsData.forEach(cat => {
            let matchingBrands = [];
            const isCatGenericMatch = qRaw !== '' && isGenericMatch(qNorm, cat.category, cat.categoryName);

            cat.brands.forEach(brand => {
                const filteredVariants = (qRaw === '' || isCatGenericMatch)
                    ? brand.variants
                    : brand.variants.filter(v => {
                        const combinedText = `${cat.categoryName} ${cat.category} ${brand.brandName} ${v.name || ''}`;
                        return matchSpecificItem(qNorm, combinedText);
                    });

                if (filteredVariants.length > 0) {
                    matchingBrands.push({
                        brandName: brand.brandName,
                        variants: filteredVariants
                    });
                }
            });

            if (matchingBrands.length > 0) {
                validCats.push({
                    cat: cat,
                    matchingBrands: matchingBrands
                });
            }
        });

        if (validCats.length === 0) return null;

        const combinedCard = document.createElement('div');
        combinedCard.className = 'menu-category-card bottle-card theme-cocteleria combined-bottles-card card-slide';

        const header = document.createElement('div');
        header.className = 'category-header-banner';
        header.innerHTML = `
            <svg class="category-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 15l-7-9h14l-7 9z"></path>
                <path d="M12 15v6"></path>
                <path d="M8 21h8"></path>
            </svg>
            <h3 class="category-header-title">LICORES & COPEO ESPECIAL</h3>
        `;
        combinedCard.appendChild(header);

        const colHeaders = document.createElement('div');
        colHeaders.className = 'bottle-col-headers';
        colHeaders.innerHTML = `
            <span class="col-head-label">MARCA / PRODUCTO</span>
            <div class="col-head-prices">
                <span class="col-head col-head-copa">COPA</span>
                <span class="col-head col-head-botella">BOTELLA</span>
            </div>
        `;
        combinedCard.appendChild(colHeaders);

        const combinedContainer = document.createElement('div');
        combinedContainer.className = 'combined-bottle-sections';

        validCats.forEach((itemObj, idx) => {
            const cat = itemObj.cat;
            const matchingBrands = itemObj.matchingBrands;

            const subSection = document.createElement('div');
            subSection.className = `bottle-subsection theme-${cat.badgeColor || 'cocteleria'}`;

            const iconHtml = getCategoryIcon(cat.badgeColor);

            matchingBrands.forEach(brand => {
                const isUnnamedSingleVariant = brand.variants.length === 1 && (!brand.variants[0].name || brand.variants[0].name.trim() === '');

                if (!isUnnamedSingleVariant) {
                    const subHeader = document.createElement('div');
                    subHeader.className = 'subsection-header';
                    subHeader.innerHTML = `
                        ${iconHtml}
                        <span class="subsection-title">${cat.categoryName} <span class="subsection-sep">&bull;</span> <span class="subsection-brand">${brand.brandName}</span></span>
                    `;
                    subSection.appendChild(subHeader);
                }

                const brandBlock = document.createElement('div');
                brandBlock.className = 'bottle-brand-block';

                brand.variants.forEach(variant => {
                    const row = document.createElement('div');
                    row.className = 'bottle-variant-row';

                    const displayName = isUnnamedSingleVariant ? `${cat.categoryName} - ${brand.brandName}` : variant.name;
                    const variantSpan = displayName
                        ? `<span class="variant-name">${displayName}</span>`
                        : `<span class="variant-name-empty"></span>`;

                    row.innerHTML = `
                        <div class="variant-name-box">
                            ${variantSpan}
                            <span class="variant-dots"></span>
                        </div>
                        <span class="price-copa">$${variant.copaPrice.toLocaleString()}</span>
                        <span class="price-botella">$${variant.botellaPrice.toLocaleString()}</span>
                    `;
                    brandBlock.appendChild(row);
                });

                subSection.appendChild(brandBlock);
            });

            combinedContainer.appendChild(subSection);

            if (idx < validCats.length - 1) {
                const divider = document.createElement('div');
                divider.className = 'bottle-dotted-divider';
                combinedContainer.appendChild(divider);
            }
        });

        combinedCard.appendChild(combinedContainer);
        return combinedCard;
    }

    // Renderizar la estructura unificada del Menú (Tarjetas lado a lado y deslizables en móvil)
    function updateDisplay() {
        if (!menuContainer) return;

        if (bottlesContainer) {
            bottlesContainer.style.display = 'none';
            bottlesContainer.innerHTML = '';
        }

        const qRaw = searchQuery.trim();
        const qNorm = normText(qRaw);

        menuContainer.innerHTML = '';
        menuContainer.style.display = 'flex';
        let totalBlocksCreated = 0;

        const singleBottleCatKeys = ['vino', 'ginebra', 'mezcal', 'cognac'];

        // Determinar categorías a procesar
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
                const combinedEl = buildCombinedSingleBottlesCard(singleCatsData, qRaw, qNorm);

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

            // Si hay búsqueda activa y el filtro no es "bottles", busca en normal
            const normalEl = normalCat ? buildNormalCategoryCard(normalCat, qRaw, qNorm, !!(normalCat && bottleCat)) : null;
            // Si el filtro no es exclusivo de bebidas sin botella (o hay búsqueda activa)
            const bottleEl = bottleCat ? buildBottleCategoryCard(bottleCat, qRaw, qNorm, !!(normalCat && bottleCat)) : null;

            // Si ambos existen (ej. Tequila, Vodka) o al menos uno existe
            if (normalEl || bottleEl) {
                totalBlocksCreated++;
                const duoWrapper = document.createElement('div');
                duoWrapper.className = 'category-duo-wrapper';

                const track = document.createElement('div');

                if (normalEl && bottleEl) {
                    track.className = 'cards-slider-track duo-cards';
                    track.appendChild(normalEl);
                    track.appendChild(bottleEl);

                    // Flecha lateral sutil en el costado
                    const sideArrow = document.createElement('button');
                    sideArrow.className = 'card-side-arrow next';
                    sideArrow.setAttribute('aria-label', 'Siguiente tarjeta');
                    sideArrow.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    `;

                    // Puntitos indicadores debajo de la tarjeta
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
            menuContainer.innerHTML = `
                <div class="menu-empty-msg" style="text-align:center; padding: 50px 20px; color:#cbd5e1; font-family:var(--font-heading);">
                    <div style="font-size: 2.8rem; margin-bottom: 14px;">🍸🔍</div>
                    <h4 style="font-size: 1.3rem; color: #ff005f; margin-bottom: 10px; font-weight:700;">No encontramos resultados para "${searchQuery}"</h4>
                    <p style="color: #94a3b8; font-size: 0.95rem; max-width: 480px; margin: 0 auto; line-height: 1.6;">
                        Intenta buscar secciones o productos como <strong>"Tequila"</strong>, <strong>"Alitas"</strong>, <strong>"Azulito"</strong>, <strong>"Don Julio"</strong>, <strong>"Cerveza"</strong> o <strong>"Botellas"</strong>.
                    </p>
                </div>
            `;
        }
    }

    // Manejo de pestañas de filtrado de categoría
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

    // Búsqueda en tiempo real
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            updateDisplay();
        });
    }

    // Detección de parámetro de URL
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

    // Inicializar renderizado
    updateDisplay();
}


