/**
 * Módulo de Interacciones para la Página Principal (La Tóxica)
 * Movimiento continuo 100% CSS Acelerado por GPU sin huecos visuales
 */

export function initIndexInteractions() {
    document.querySelectorAll('.infinite-strip-track').forEach(track => {
        if (!track.dataset.duplicated) {
            // Asegurar suficientes tarjetas para llenar cualquier resolución de pantalla (4K/Ultrawide)
            const initialHTML = track.innerHTML;
            while (track.children.length < 10) {
                track.innerHTML += initialHTML;
            }
            // Duplicar para el loop infinito continuo de -50% en CSS
            track.innerHTML += track.innerHTML;
            track.dataset.duplicated = 'true';
        }
    });
}
