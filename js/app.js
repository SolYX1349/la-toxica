import { initCanvasAnimation } from './modules/canvasAnimation.js';
import { initHeroScroll } from './modules/heroScroll.js';
import { initNavigation } from './modules/navigation.js';
import { initMenuFilter } from './modules/menuFilter.js';
import { initIndexInteractions } from './modules/indexInteractions.js';

function safeInit(moduleName, initFn) {
    try {
        initFn();
    } catch (error) {
        console.error(`Error al inicializar el módulo ${moduleName}:`, error);
    }
}

function initApp() {
    safeInit('Navigation', initNavigation);
    safeInit('CanvasAnimation', initCanvasAnimation);
    safeInit('HeroScroll', initHeroScroll);
    safeInit('MenuFilter', initMenuFilter);
    safeInit('IndexInteractions', initIndexInteractions);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
