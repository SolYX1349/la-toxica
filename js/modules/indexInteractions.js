export function duplicateInfiniteTrack(track, minChildren = 10) {
    if (!track || track.dataset.duplicated) return;

    const initialHTML = track.innerHTML;
    while (track.children.length < minChildren) {
        track.innerHTML += initialHTML;
    }
    track.innerHTML += track.innerHTML;
    track.dataset.duplicated = 'true';
}

export function initIndexInteractions(selector = '.infinite-strip-track') {
    const tracks = document.querySelectorAll(selector);
    tracks.forEach(track => duplicateInfiniteTrack(track));
}
