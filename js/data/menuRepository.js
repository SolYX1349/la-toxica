export class MenuRepository {
    constructor(dataSourceUrl = './js/data/menu.json') {
        this.dataSourceUrl = dataSourceUrl;
        this.cachedData = null;
    }

    async getMenuData() {
        if (this.cachedData) {
            return this.cachedData;
        }

        try {
            const response = await fetch(this.dataSourceUrl);
            if (!response.ok) {
                throw new Error(`Error de red HTTP: ${response.status}`);
            }
            const data = await response.json();
            this.cachedData = {
                menuData: data.menuData || [],
                bottlesData: data.bottlesData || []
            };
            return this.cachedData;
        } catch (error) {
            console.error('Error en MenuRepository al cargar los datos:', error);
            return { menuData: [], bottlesData: [] };
        }
    }

    clearCache() {
        this.cachedData = null;
    }
}
