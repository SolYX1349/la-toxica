/**
 * Módulo Cargador de Menú & Botellas desde JSON - La Tóxica
 * Permite la gestión fácil y descentralizada de precios, secciones y productos.
 */

export async function fetchMenuData() {
    try {
        const response = await fetch('./js/data/menu.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return {
            menuData: data.menuData || [],
            bottlesData: data.bottlesData || []
        };
    } catch (error) {
        console.error('Error al cargar el archivo de datos del menú (menu.json):', error);
        return { menuData: [], bottlesData: [] };
    }
}