import { WPGPXMAPS } from '../Utils/Utils';
import { addGlArrows } from '../Utils/Arrows';
import mapboxgl, { ControlPosition, GeoJSONSource, IControl, LngLatBounds, Map, Marker } from 'mapbox-gl';
import * as turf from '@turf/turf';
import { fallbackWithoutBaseMap, styleMenu, wheelZoomInFullscreen } from '../Utils/MapControls';

import { CURRENT_POSITION_ICON, WAYPOINT_ICON } from '../Utils/Icons';
import 'mapbox-gl/dist/mapbox-gl.css';

class AnumationControl implements IControl {

    container: HTMLElement;

    start: number = 0.0;
    animationDuration: number = 80000;
    cameraAltitude: number = 1000;

    targetRoute: Array<number[]> = [];
    cameraRoute: Array<number[]> = [];

    map: Map;

    iconDefault: string;
    iconStop: string;

    routeDistance: number = 0.0;
    cameraRouteDistance: number = 0.0;

    isPlaying: boolean = false;

    constructor(pluginUrl: string) {
        // pluginUrl is plugins_url(): works also when WordPress is installed in a subfolder
        this.iconDefault = pluginUrl + '/wp-gpx-maps/img/map-play-svgrepo-com.svg';
        this.iconStop = pluginUrl + '/wp-gpx-maps/img/stop-svgrepo-com.svg';
    }

    onAdd(map: Map): HTMLElement {

        this.map = map;

        this.container = document.createElement('div');
        this.container.className = 'mapboxgl-ctrl mapboxgl-ctrl-group mapboxgl-wp-gpx-maps';
        this.container.innerHTML = `<button type='button' style='background: url(${this.iconDefault}) center / 70% no-repeat;'>&nbsp;</button>`;
        this.container.onclick = () => {
            // Your custom logic here

            if (this.isPlaying == false) {
                this.isPlaying = true;
                this._playAnimation();
            }
            else {
                this.isPlaying = false;
            }
        };
        return this.container;
    }

    _animationFrame(time) {

        if (this.isPlaying == false) {
            this.start = 0.0;
            return;
        }

        if (!this.start) this.start = time;
        // phase determines how far through the animation we are
        const phase = (time - this.start) / this.animationDuration;

        // phase is normalized between 0 and 1
        // when the animation is finished, reset start to loop the animation
        if (phase > 1) {
            // wait 1.5 seconds before looping
            setTimeout(() => {
                this.start = 0.0;
            }, 1500);
        }

        // use the phase to get a point that is the appropriate distance along the route
        // this approach syncs the camera and route positions ensuring they move
        // at roughly equal rates even if they don't contain the same number of points
        const alongRoute = turf.along(
            turf.lineString(this.targetRoute),
            this.routeDistance * phase
        ).geometry.coordinates;

        const alongCamera = turf.along(
            turf.lineString(this.cameraRoute),
            this.cameraRouteDistance * phase
        ).geometry.coordinates;

        const camera = this.map.getFreeCameraOptions();

        // set the position and altitude of the camera
        camera.position = mapboxgl.MercatorCoordinate.fromLngLat(
            {
                lng: alongCamera[0],
                lat: alongCamera[1]
            },
            this.cameraAltitude
        );

        // tell the camera to look at a point along the route
        camera.lookAtPoint({
            lng: alongRoute[0],
            lat: alongRoute[1]
        });

        this.map.setFreeCameraOptions(camera);

        window.requestAnimationFrame((time) => this._animationFrame(time));
    }

    _stopAnimation() {

    }

    _playAnimation() {

        this.cameraRouteDistance = turf.lineDistance(
            turf.lineString(this.cameraRoute)
        );

        this.routeDistance = turf.lineDistance(
            turf.lineString(this.targetRoute)
        );

        window.requestAnimationFrame((time) => this._animationFrame(time));
    }

    onRemove(map: Map) {
        this.container.remove();
    }

    getDefaultPosition?: () => ControlPosition;
    _setLanguage?: (language?: string | string[]) => void;


}

export class MapBoxMapEngine implements MapEngine<Map> {

    map: Map;
    Bounds: Array<number[]> = [];
    EventSelectChart: null | Function = null;
    CurrentLocationMarker: mapboxgl.Marker | null = null;

    animationControl: AnumationControl | null = null;
    otherParams: any;
    markersAdded: boolean = false;

    animateLineOptions: any = {
        SpeedFactor: 30, // number of frames per longitude degree
        Animation: null, // to store and cancel the animation
        StartTime: 0,
        Progress: 0, // progress = timestamp - startTime
        ResetTime: false // indicator of whether time reset is needed for the animation
    }

    init(targetElement: HTMLElement, mapType: string, scrollWheelZoom: boolean, TFApiKey: string | null | undefined, otherParams: any): void {

        this.otherParams = otherParams;

        // Default style from the plugin settings: custom style URL first, then one of the Mapbox styles
        let style = 'mapbox://styles/mapbox/streets-v11';
        if (otherParams?.MapBoxMapCustomType) {
            style = otherParams.MapBoxMapCustomType;
        } else if (otherParams?.MapBoxMapType) {
            style = 'mapbox://styles/mapbox/' + otherParams.MapBoxMapType;
        }

        this.map = new mapboxgl.Map({
            container: targetElement,
            style: style,
            // The 4th argument is the Thunderforest key (shared signature with Leaflet): the Mapbox key comes from the plugin settings
            accessToken: otherParams?.MapBoxApiKey ?? '',
            center: [0, 0],
            zoom: 1,
            scrollZoom: scrollWheelZoom
        });
        fallbackWithoutBaseMap(this.map);

        this.animationControl = new AnumationControl(otherParams?.pluginUrl ?? '/wp-content/plugins');

        // All the controls on the right, in this order: zoom and compass, full screen, map style, flyover
        this.map.addControl(new mapboxgl.NavigationControl(), 'top-right');
        this.map.addControl(new mapboxgl.FullscreenControl(), 'top-right');

        const styles = [
            { key: 'mapbox://styles/mapbox/standard', title: 'Standard' },
            { key: 'mapbox://styles/mapbox/standard-satellite', title: 'Standard Satellite' },
            { key: 'mapbox://styles/mapbox/streets-v12', title: 'Streets' },
            { key: 'mapbox://styles/mapbox/outdoors-v12', title: 'Outdoors' },
            { key: 'mapbox://styles/mapbox/light-v11', title: 'Light' },
            { key: 'mapbox://styles/mapbox/dark-v11', title: 'Dark' },
            { key: 'mapbox://styles/mapbox/satellite-v9', title: 'Satellite' },
            { key: 'mapbox://styles/mapbox/satellite-streets-v12', title: 'Satellite Streets' },
            { key: 'mapbox://styles/mapbox/navigation-day-v1', title: 'Navigation Day' },
            { key: 'mapbox://styles/mapbox/navigation-night-v1', title: 'Navigation Night' }
        ];
        if (!styles.some(item => item.key === style)) {
            styles.unshift({ key: style, title: 'Custom' });
        }
        // 'style.load' runs again after setStyle and adds the track and the terrain again
        const menu = styleMenu('mapboxgl', styles, style, (key) => this.map.setStyle(key));
        this.map.addControl({ onAdd: () => menu, onRemove: () => menu.remove() }, 'top-right');
        this.map.addControl(this.animationControl, 'top-right');

        wheelZoomInFullscreen(targetElement, (enabled) => enabled ? this.map.scrollZoom.enable() : this.map.scrollZoom.disable(), scrollWheelZoom);

        this.map.on('style.load', async () => {

            if (otherParams.MapBoxFog) {

                // Add daytime fog
                this.map.setFog({
                    'range': [-1, 2],
                    'horizon-blend': 0.3,
                    'color': 'white',
                    'high-color': '#add8e6',
                    'space-color': '#d8f2ff',
                    'star-intensity': 0.0
                });

            }

            if (otherParams.MapBox3dTerrain) {

                // 3d terrain. Own source id: styles made in Mapbox Studio often have their own 'mapbox-dem' source, and
                // adding a second one with the same id threw an error that stopped the terrain and the shaded relief
                if (!this.map.getSource('wpgpxmaps-dem')) {
                    this.map.addSource('wpgpxmaps-dem', {
                        'type': 'raster-dem',
                        'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
                        'tileSize': 512,
                        'maxzoom': 14
                    });
                }

                // add the DEM source as a terrain layer with exaggerated height (1 is real, default 1.5)
                const exaggeration = Number(otherParams?.MapTerrainExaggeration);
                this.map.setTerrain({ 'source': 'wpgpxmaps-dem', 'exaggeration': exaggeration > 0 ? Math.min(3, exaggeration) : 1.5 });

            }

            /* Shaded relief, also without 3D terrain, under the labels */
            if (otherParams.MapHillshade && !this.map.getSource('wpgpxmaps-hillshade')) {
                this.map.addSource('wpgpxmaps-hillshade', {
                    'type': 'raster-dem',
                    'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
                    'tileSize': 512,
                    'maxzoom': 14
                });
                const firstSymbol = this.map.getStyle().layers?.find(layer => layer.type == 'symbol');
                this.map.addLayer({
                    'id': 'wpgpxmaps-hillshade',
                    'type': 'hillshade',
                    'source': 'wpgpxmaps-hillshade',
                    'paint': { 'hillshade-shadow-color': '#473B24', 'hillshade-exaggeration': 0.4 }
                }, firstSymbol?.id);
            }

        });

    }

    _addMarker(ll: [number, number], icon: string | null, popup: Function | null): Marker {

        // Create a DOM element for each marker.
        const el = document.createElement('div');
        const width = 32;
        const height = 32;
        el.className = 'marker';
        el.style.backgroundImage = `url(${icon})`;
        el.style.width = `${width}px`;
        el.style.height = `${height}px`;
        el.style.backgroundSize = '100%';

        el.addEventListener('click', (e) => {
            popup?.call(this, e);
        });

        return new mapboxgl.Marker(el).setLngLat([ll[1], ll[0]]).addTo(this.map);

    }

    AppPolylines(mapData: Array<[number, number] | null>, colors: string[], currentIcon: string | null, startIcon: string | null, endIcon: string | null): void {

        this.Bounds = mapData.filter(o => o != null);

        this.map.on('style.load', async () => {

            const pointsArray = WPGPXMAPS.Utils.DividePolylinesPoints(mapData);

            const LngLatRute = this.Bounds.map((point) => [point[1], point[0]]);
            this.animationControl.cameraRoute = LngLatRute;
            this.animationControl.targetRoute = LngLatRute;

            this.map.addSource('route', {
                'type': 'geojson',
                'data': {
                    'type': 'FeatureCollection',
                    'features': pointsArray.map((points, i) => {

                        return ({
                            'type': 'Feature',
                            'properties': {
                                color: (i < colors.length ? colors[i] : colors[colors.length - 1])
                            },
                            'geometry': {
                                'type': 'LineString',
                                'coordinates': points.map((point) => [point[1], point[0]])
                            }
                        });
                    })

                }
            });

            this.map.addLayer({
                'id': 'route',
                'type': 'line',
                'source': 'route',
                'layout': {
                    'line-join': 'round',
                    'line-cap': 'round'
                },
                'paint': {
                    'line-color': ['get', 'color'],
                    'line-width': 3
                }
            });

            if (this.otherParams?.arrows) {
                addGlArrows(this.map);
            }

            // 'style.load' runs again every time the style is changed: the route layer must be added again, the markers not
            if (this.markersAdded || !mapData.some(o => o != null)) {
                return;
            }
            this.markersAdded = true;

            /* Hover on the track: move the marker and show the point in the chart (handlers stay when the style changes) */
            this.map.on('mousemove', 'route', (e) => {
                this.map.getCanvas().style.cursor = 'pointer';
                // Not while the map is dragged: with many tracks the mouse is over one almost everywhere
                if (e.originalEvent && e.originalEvent.buttons) {
                    return;
                }
                this.MoveMarkerToPosition([e.lngLat.lat, e.lngLat.lng], true);
            });
            this.map.on('mouseleave', 'route', () => {
                this.map.getCanvas().style.cursor = '';
            });

            if ('' == currentIcon || null == currentIcon) {
                currentIcon = CURRENT_POSITION_ICON;
            }

            this.CurrentLocationMarker = this._addMarker(mapData[0], currentIcon, (e) => {


            });


            if (startIcon != '') {

                let ll = mapData[0];

                if (ll != null) {
                    this._addMarker(ll, startIcon, null);
                }

            }

            if (endIcon != '' && mapData[mapData.length - 1] != null) {

                let ll = mapData[mapData.length - 1];

                if (ll != null) {
                    this._addMarker(ll, endIcon, null);
                }

            }

            this.CenterMap();


            if (this.otherParams.MapBoxAnimateOnLoading == '1') {

                this.animateLineOptions.StartTime = performance.now();
                this.animateLine();
            }

        });

    }
    AddWaypoints(waypoints: any, waypointIcon: string | null): void {

        const defaultIcon = waypointIcon ? waypointIcon : WAYPOINT_ICON;

        for (const wpt of waypoints) {

            this.Bounds.push([wpt.lat, wpt.lon]);

            // name and desc are already HTML-escaped by PHP (esc_html)
            let cnt = wpt.name == '' ? `<div>${wpt.desc}</div>` : `<div><b>${wpt.name}</b><br />${wpt.desc}</div>`;
            cnt += `<p><a href='https://maps.google.com?daddr=${wpt.lat},${wpt.lon}' target='_blank' rel='noopener noreferrer'>Itin&eacute;raire</a></p>`;

            const marker = this._addMarker([wpt.lat, wpt.lon], wpt.img ? wpt.img : defaultIcon, null);
            marker.setPopup(new mapboxgl.Popup({ offset: 16 }).setHTML(cnt));
        }

        this.CenterMap();
    }
    MoveMarkerToPosition(LatLon: [number, number], updateChart: boolean): void {

        this.CurrentLocationMarker?.setLngLat([LatLon[1], LatLon[0]]);

        if (true == updateChart && this.EventSelectChart) {
            this.EventSelectChart(LatLon);
        }
    }
    SetCurrentGPSPosition(LatLon: [number, number], currentpositioncon: string, lng: LangTranslation): void {
        ///throw new Error('Method not implemented.');
    }
    AddHtmlMarker(LatLon: [number, number], element: HTMLElement, title?: string): void {
        if (title) {
            element.title = title;
        }
        new mapboxgl.Marker({ element: element }).setLngLat([LatLon[1], LatLon[0]]).addTo(this.map);
    }

    CenterMap(): void {

        try {

            if (this.Bounds && this.Bounds.length > 0) {

                let bounds = {
                    minLat: Number.POSITIVE_INFINITY,
                    maxLat: Number.NEGATIVE_INFINITY,
                    minLng: Number.POSITIVE_INFINITY,
                    maxLng: Number.NEGATIVE_INFINITY
                };

                this.Bounds.forEach(coord => {
                    if (!Array.isArray(coord) || coord.length !== 2) {
                        throw new Error("Each coordinate must be an array with [latitude, longitude].");
                    }

                    const [lat, lng] = coord;
                    bounds.minLat = Math.min(bounds.minLat, lat);
                    bounds.maxLat = Math.max(bounds.maxLat, lat);
                    bounds.minLng = Math.min(bounds.minLng, lng);
                    bounds.maxLng = Math.max(bounds.maxLng, lng);
                });

                const sw = new mapboxgl.LngLat(bounds.minLng, bounds.minLat);
                const ne = new mapboxgl.LngLat(bounds.maxLng, bounds.maxLat);

                /* Initial 3D view: tilt (pitch) and rotation (bearing) set in the shortcode / block */
                const pitch = Number(this.otherParams?.MapBoxPitch) || 0;
                const bearing = Number(this.otherParams?.MapBoxBearing) || 0;
                this.map?.fitBounds(new mapboxgl.LngLatBounds(sw, ne), { padding: pitch > 0 ? 60 : 30, animate: false, pitch: pitch, bearing: bearing });

            }

        } catch (error) {
            console.log(error);
        }

        //throw new Error('Method not implemented.');        
    }

    AddPhotos(photos: any[]): void {

        const width = 40;
        const height = 40;

        for (const photo of photos) {
            let _m = this._addMarker([photo.lat, photo.lng], photo.thumbnail, (e) => {
                let _selector = `a[data-image-id='${photo.image_id}']`;
                let galleryEl = document.querySelector(_selector);
                (galleryEl as HTMLAnchorElement)?.click()
            });
            _m._element.classList.add('wp-gpx-maps-photo-marker');
            _m._element.style.width = `${width}px`;
            _m._element.style.height = `${height}px`;
            //_m.setPopup(new mapboxgl.Popup({ maxWidth: "900px"}).setHTML(`<img src='${photo.url}' alt='${photo.name}' />`));

        }

        //new ClusterPhotos(this.map).populate(photos)
    }

    // animated in a circle as a sine wave along the map.
    animateLine(timestamp: number | null = null) {

        if (timestamp == null) {
            // fist call
            var geojson = (this.map.getSource('route') as GeoJSONSource)._data;
            this.animateLineOptions.ruteJeoJson = geojson;
            this.animateLineOptions.ruteCoordinates = (geojson as any).features[0].geometry.coordinates;
            (geojson as any).features[0].geometry.coordinates = [];
        }

        if (this.animateLineOptions.ResetTime) {
            // resume previous progress
            this.animateLineOptions.sta = performance.now() - this.animateLineOptions.Progress;
            this.animateLineOptions.ResetTime = false;
        } else {
            this.animateLineOptions.Progress = timestamp - this.animateLineOptions.StartTime;
        }

        if (this.animateLineOptions.Progress < 0)
            this.animateLineOptions.Progress = 0;

        // restart if it finishes a loop
        if (this.animateLineOptions.Progress > this.animateLineOptions.SpeedFactor * 360) {
            this.animateLineOptions.startTime = timestamp;

            // stop the animation 
            return;

        } else {

            let len = this.animateLineOptions.ruteCoordinates.length;
            let slice = Math.floor(len * this.animateLineOptions.Progress / (this.animateLineOptions.SpeedFactor * 360));

            this.animateLineOptions.ruteJeoJson.features[0].geometry.coordinates =
                this.animateLineOptions.ruteCoordinates.slice(0, slice);

            // then update the map
            var s = (this.map.getSource('route') as GeoJSONSource).setData(this.animateLineOptions.ruteJeoJson);
        }
        // Request the next frame of the animation.
        this.animateLineOptions.animation = requestAnimationFrame((time) => this.animateLine(time));
    }



}