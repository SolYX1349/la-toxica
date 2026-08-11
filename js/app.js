/**
 * Punto de entrada principal (App initialization)
 * La Tóxica
 */

import { initCanvasAnimation } from './modules/canvas-animation.js';
import { initHeroScroll } from './modules/hero-scroll.js';
import { initNavigation } from './modules/navigation.js';
import { initMenuFilter } from './modules/menu-filter.js';
import { initIndexInteractions } from './modules/index-interactions.js';

function initApp() {
    // Inicializar navegación móvil
    initNavigation();

    // Inicializar animación de fondo Canvas (partículas y luces)
    initCanvasAnimation();

    // Inicializar efecto 3D Portal Scroll Zoom en el Hero
    initHeroScroll();

    // Inicializar Menú Digital Interactivo
    initMenuFilter();

    // Inicializar interacción de Galería, Promos & Modales
    initIndexInteractions();

    console.log('App La Tóxica cargada con éxito (Modo Responsivo Activo) 🍸📱');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
