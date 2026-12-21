/*
 * Direction arrows along the track (option arrows="true"): a small white chevron every ~100 px of track, pointing
 * the way the track was recorded. MapLibre and Mapbox draw them with a symbol layer on the 'route' source,
 * Leaflet with markers placed again when the map is zoomed or moved.
 */

const ARROW_IMAGE = 'wpgpxmaps-arrow';
const ARROW_LAYER = 'wpgpxmaps-arrows';
/* Screen distance between two arrows */
const SPACING_PX = 100;

/* White chevron pointing right (the direction of the line in a symbol layer), with a dark outline */
function arrowImage(size: number): ImageData | null {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return null;
    }
    const s = size / 24;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(8 * s, 5 * s);
    ctx.lineTo(16 * s, 12 * s);
    ctx.lineTo(8 * s, 19 * s);
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 6 * s;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3 * s;
    ctx.stroke();
    return ctx.getImageData(0, 0, size, size);
}

/*
 * MapLibre / Mapbox: symbol layer above the 'route' line layer. Call it after the route layer has been added
 * (on every 'style.load', since changing the style removes the layers and images).
 */
export function addGlArrows(map: any): void {
    if (!map.getSource('route') || map.getLayer(ARROW_LAYER)) {
        return;
    }
    if (!map.hasImage(ARROW_IMAGE)) {
        const image = arrowImage(48);
        if (!image) {
            return;
        }
        map.addImage(ARROW_IMAGE, image, { pixelRatio: 2 });
    }
    map.addLayer({
        'id': ARROW_LAYER,
        'type': 'symbol',
        'source': 'route',
        'layout': {
            'symbol-placement': 'line',
            'symbol-spacing': SPACING_PX,
            'icon-image': ARROW_IMAGE,
            'icon-size': 0.75,
            'icon-rotation-alignment': 'map',
            'icon-pitch-alignment': 'map',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'icon-keep-upright': false
        }
    });
}

const ARROW_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M8 5l8 7-8 7" stroke="rgba(0,0,0,0.55)" stroke-width="6"/>'
    + '<path d="M8 5l8 7-8 7" stroke="#fff" stroke-width="3"/></svg>';

/*
 * Leaflet: one marker every SPACING_PX of track, only in the visible part of the map, placed again after
 * every zoom or move. Segments (null in mapData) are followed separately.
 */
export function addLeafletArrows(L: any, map: any, segments: Array<Array<[number, number]>>): void {

    const layer = L.layerGroup().addTo(map);

    const draw = () => {
        layer.clearLayers();
        const zoom = map.getZoom();
        const view = map.getPixelBounds().pad(0.2);
        let count = 0;
        for (const points of segments) {
            let carry = SPACING_PX / 2;
            let prev = points.length ? map.project(points[0], zoom) : null;
            for (let i = 1; i < points.length && prev; i++) {
                const next = map.project(points[i], zoom);
                const dx = next.x - prev.x;
                const dy = next.y - prev.y;
                const len = Math.sqrt(dx * dx + dy * dy);
                while (len > 0 && carry <= len) {
                    const t = carry / len;
                    const p = L.point(prev.x + dx * t, prev.y + dy * t);
                    if (view.contains(p)) {
                        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                        const icon = L.divIcon({
                            className: 'wpgpxmaps-arrow',
                            html: `<span style="display:block;transform:rotate(${angle.toFixed(1)}deg)">${ARROW_SVG}</span>`,
                            iconSize: [18, 18],
                            iconAnchor: [9, 9]
                        });
                        L.marker(map.unproject(p, zoom), { icon, interactive: false, keyboard: false }).addTo(layer);
                        if (++count > 2000) {
                            return;
                        }
                    }
                    carry += SPACING_PX;
                }
                carry -= len;
                prev = next;
            }
        }
    };

    map.on('zoomend moveend', draw);
    draw();
}
