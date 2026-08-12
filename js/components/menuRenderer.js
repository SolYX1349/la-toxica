export class MenuRenderer {
    constructor(iconProvider, searchEngine) {
        this.iconProvider = iconProvider;
        this.searchEngine = searchEngine;
    }

    createItemRow(item) {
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

    buildNormalCategoryCard(cat, qRaw, qNorm, forceTitleSuffix = false) {
        const themeClass = cat.badgeColor ? `theme-${cat.badgeColor}` : 'theme-cocteleria';
        const iconHtml = this.iconProvider.getCategoryIcon(cat.badgeColor);
        const isCatGenericMatch = qRaw !== '' && this.searchEngine.isGenericMatch(qNorm, cat.category, cat.categoryName);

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
                        return this.searchEngine.matchSpecificItem(qNorm, combinedText);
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
                        listContainer.appendChild(this.createItemRow(item));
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
                    return this.searchEngine.matchSpecificItem(qNorm, combinedText);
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
                    listContainer.appendChild(this.createItemRow(item));
                });

                innerCard.appendChild(listContainer);
                block.appendChild(innerCard);
                return block;
            }
        }
        return null;
    }

    buildBottleCategoryCard(cat, qRaw, qNorm, forceTitleSuffix = false) {
        const themeClass = `theme-${cat.badgeColor || 'cocteleria'}`;
        const iconHtml = this.iconProvider.getCategoryIcon(cat.badgeColor);
        const isCatGenericMatch = qRaw !== '' && this.searchEngine.isGenericMatch(qNorm, cat.category, cat.categoryName);

        let matchingBrands = [];
        cat.brands.forEach(brand => {
            const filteredVariants = (qRaw === '' || isCatGenericMatch)
                ? brand.variants
                : brand.variants.filter(v => {
                    const combinedText = `${cat.categoryName} ${cat.category} ${brand.brandName} ${v.name || ''}`;
                    return this.searchEngine.matchSpecificItem(qNorm, combinedText);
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

    buildCombinedSingleBottlesCard(singleCatsData, qRaw, qNorm) {
        let validCats = [];

        singleCatsData.forEach(cat => {
            let matchingBrands = [];
            const isCatGenericMatch = qRaw !== '' && this.searchEngine.isGenericMatch(qNorm, cat.category, cat.categoryName);

            cat.brands.forEach(brand => {
                const filteredVariants = (qRaw === '' || isCatGenericMatch)
                    ? brand.variants
                    : brand.variants.filter(v => {
                        const combinedText = `${cat.categoryName} ${cat.category} ${brand.brandName} ${v.name || ''}`;
                        return this.searchEngine.matchSpecificItem(qNorm, combinedText);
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

            const iconHtml = this.iconProvider.getCategoryIcon(cat.badgeColor);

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

    renderEmptyStateHtml(searchQuery) {
        return `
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
