interface Waypoint {
    lat: number;
    lon: number;
    sym?: string;
    type?: string;
    img?: string;
    name?: string;
    desc?: string;
}

interface Params {
    targetId: string;
    mapType: string;
    mapData: any[];
    graphDist: any[];
    graphEle: any[];
    graphSpeed: any[];
    graphHr: any[];
    graphAtemp: any[];
    graphCad: any[];
    graphGrade: any[];
    waypoints: Waypoint[];
    unit: string;
    unitspeed: string;
    color1: string[];
    color2: string;
    color3: string;
    color4: string;
    color5: string;
    color6: string;
    color7: string;
    chartFrom1: string;
    chartTo1: string;
    chartFrom2: string;
    chartTo2: string;
    startIcon: string;
    waypointIcon: string;
    endIcon: string;
    currentIcon: string;
    zoomOnScrollWheel: string;
    langs: any;
    pluginUrl: string;
    usegpsposition: string;
    currentpositioncon: string;
    TFApiKey: string;
    /* Map engine: 'leaflet', 'maplibre' or 'mapbox' ('' = Mapbox when a key is set, otherwise Leaflet) */
    MapEngine?: string;
    /* MapLibre style: a key of MapLibreStyles (liberty, bright, positron, osm, topo) or the https URL of a style.json */
    MapLibreStyle?: string;
    MapBoxApiKey: string;
    MapBoxMapType: string;
    MapBoxMapCustomType: string;
    MapBox3dTerrain: boolean;
    MapBoxFog: boolean;
    /* MapLibre and MapBox: shaded relief and height of the 3D terrain (0 = default 1.5) */
    MapHillshade?: boolean;
    MapTerrainExaggeration?: number;
    /* Initial 3D view of MapBox maps: tilt 0-85 degrees and rotation -180..180 */
    MapBoxPitch?: number;
    MapBoxBearing?: number;
    /* Track color: '' (one color), 'grade', 'speed', 'hr' or 'elevation', with one value per mapData point */
    colorBy?: string;
    colorData?: Array<number | null>;
    /* Several GPX files: file names and their colors, for the legend */
    trackNames?: string[];
    trackColors?: string[];
    /* Default start / end markers when no icon is set */
    startEnd?: boolean;
    /* Distance marker every N km (or mi / NM, as the unit of measure); 0 = none */
    kmMarkers?: number;
    /* Direction arrows along the track */
    arrows?: boolean;
    /* Data added by add-ons with the PHP filter wpgpxmaps_map_extra */
    extra?: { [key: string]: any };
}

interface LangTranslation {
    altitude: string,
    currentPosition: string,
    speed: string,
    grade: string,
    heartRate: string,
    atemp: string,
    cadence: string,
    goFullScreen: string,
    exitFullFcreen: string,
    hideImages: string,
    showImages: string,
    backToCenter: string,
    start?: string,
    finish?: string
}

interface ChartUom {
    suf: string;
    dec: number;
}

interface ChartLabels {
    label_x: ChartUom;
    label_y: ChartUom;
}


type LatLng = [number, number];

interface MapEngine<T> {

    map: T | null;

    Bounds: Array<number[]> | null;

    EventSelectChart: null | Function;

    init(targetElement: HTMLElement, mapType: string, scrollWheelZoom: boolean, ApiKey: string | null | undefined, otherParams: any): void;

    AppPolylines(mapData: Array<[number, number] | null>, colors: string[], currentIcon: string | null, startIcon: string | null, endIcon: string | null): void;

    AddWaypoints(waypoints: any, waypointIcon: string | null): void;

    MoveMarkerToPosition(LatLon: [number, number], updateChart: boolean): void;

    SetCurrentGPSPosition(LatLon: [number, number], currentpositioncon: string, lng: LangTranslation): void;

    AddPhotos(photos: any[]): void;

    /* Marker drawn with an HTML element (start / end, distance markers), centered on the point */
    AddHtmlMarker(LatLon: [number, number], element: HTMLElement, title?: string): void;

    CenterMap(): void;
}
