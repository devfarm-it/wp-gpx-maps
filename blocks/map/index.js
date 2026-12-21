/**
 * Editor script of the "GPX Map" block (wp-gpx-maps/map).
 *
 * Plain JavaScript on the wp.* globals, no build step. The block is dynamic: the preview is the real map
 * rendered by the server (ServerSideRender), the same HTML used on the front end.
 */
( function ( blocks, element, blockEditor, components, i18n, apiFetch, ServerSideRender ) {
	const el = element.createElement;
	const { useState, useEffect, useRef, Fragment } = element;
	const { InspectorControls, useBlockProps, MediaUpload, MediaUploadCheck } = blockEditor;
	const { PanelBody, SelectControl, TextControl, ToggleControl, Placeholder, Button, Spinner, Notice, ComboboxControl } = components;
	const __ = ( text ) => i18n.__( text, 'wp-gpx-maps' );

	const data = window.wpgpxmapsBlock || { defaults: {}, tracksUrl: '', canUpload: false, hasMapBoxKey: false };

	const MAP_TYPES = [
		{ value: 'OSM1', label: 'Open Street Map' },
		{ value: 'OSM2', label: 'Open Cycle Map (Thunderforest API key, CyclOSM without)' },
		{ value: 'OSM3', label: 'Thunderforest Outdoors (API key)' },
		{ value: 'OSM4', label: 'Thunderforest Transport (API key)' },
		{ value: 'OSM5', label: 'Thunderforest Landscape (API key)' },
		{ value: 'OSM7', label: 'Open Street Map - Humanitarian' },
		{ value: 'OSM9', label: 'OpenTopoMap (hiking)' },
		{ value: 'OSM10', label: 'Open Sea Map' },
		{ value: 'OSM11', label: 'GSI Map (Japan)' },
		{ value: 'OSM12', label: 'CyclOSM (cycling)' },
	];

	const UNITS = [
		{ value: '0', label: 'meters / meters' },
		{ value: '1', label: 'feet / miles' },
		{ value: '2', label: 'meters / kilometers' },
		{ value: '3', label: 'meters / nautical miles' },
		{ value: '4', label: 'meters / miles' },
		{ value: '5', label: 'feet / nautical miles' },
	];

	const MAPBOX_STYLES = [
		{ value: 'standard', label: 'Standard' },
		{ value: 'standard-satellite', label: 'Standard Satellite' },
		{ value: 'streets-v12', label: 'Streets' },
		{ value: 'outdoors-v12', label: 'Outdoors' },
		{ value: 'light-v11', label: 'Light' },
		{ value: 'dark-v11', label: 'Dark' },
		{ value: 'satellite-v9', label: 'Satellite' },
		{ value: 'satellite-streets-v12', label: 'Satellite Streets' },
	];

	const MAPLIBRE_STYLES = [
		{ value: 'liberty', label: 'Liberty (OpenFreeMap)' },
		{ value: 'bright', label: 'Bright (OpenFreeMap)' },
		{ value: 'positron', label: 'Positron (OpenFreeMap)' },
		{ value: 'osm', label: 'Open Street Map' },
		{ value: 'topo', label: 'OpenTopoMap (hiking)' },
	];

	const ENGINES = [
		{ value: 'maplibre', label: 'MapLibre (recommended: 3D, no key)' },
		{ value: 'leaflet', label: 'Leaflet (2D)' },
	].concat( data.hasMapBoxKey ? [ { value: 'mapbox', label: 'Mapbox (3D)' } ] : [] );

	const COLOR_BY = [
		{ value: 'none', label: 'One color' },
		{ value: 'grade', label: 'Grade (climb / descent)' },
		{ value: 'speed', label: 'Speed' },
		{ value: 'hr', label: 'Heart rate' },
		{ value: 'elevation', label: 'Elevation' },
	];

	const SPEED_UNITS = [
		{ value: '0', label: 'm/s' },
		{ value: '1', label: 'km/h' },
		{ value: '2', label: 'miles/h' },
		{ value: '3', label: 'min/km' },
		{ value: '4', label: 'min/miles' },
		{ value: '5', label: 'knots' },
		{ value: '6', label: 'min/100 meters' },
	];

	const isOn = ( value ) => value === true || value === 'true' || value === '1' || value === 1;

	/* Value shown in the editor: the block attribute when set, otherwise the plugin setting */
	const effective = ( attributes, name ) => ( attributes[ name ] !== undefined ? attributes[ name ] : data.defaults[ name ] );

	/* GPX files uploaded in WP GPX Maps (uploads/gpx), newest first */
	function useTracks() {
		const [ tracks, setTracks ] = useState( null );
		useEffect( () => {
			apiFetch( { path: '/wp-gpx-maps/v1/tracks' } )
				.then( setTracks )
				.catch( () => setTracks( [] ) );
		}, [] );
		return tracks;
	}

	/*
	 * The server-rendered map contains an inline module script: scripts added with innerHTML do not run,
	 * so every new one is copied into a real script element (also inside the editor iframe).
	 * It waits until the preview stops changing: before WordPress 6.3 ServerSideRender mounts the same HTML
	 * twice in a row, and running the copy of the first one too started two maps on the same elements.
	 */
	function useRunMapScripts( ref, hasPreview ) {
		useEffect( () => {
			const node = ref.current;
			if ( ! node ) {
				return;
			}
			const win = node.ownerDocument.defaultView;
			let timer = 0;
			const schedule = () => {
				win.clearTimeout( timer );
				timer = win.setTimeout( run, 100 );
			};
			const run = () => {
				node.querySelectorAll( 'script[type="module"]:not([data-wpgpxmaps-done])' ).forEach( ( original ) => {
					original.setAttribute( 'data-wpgpxmaps-done', '1' );
					const script = node.ownerDocument.createElement( 'script' );
					script.type = 'module';
					script.setAttribute( 'data-wpgpxmaps-done', '1' );
					script.textContent = original.textContent;
					original.after( script );
				} );
			};
			const observer = new win.MutationObserver( schedule );
			observer.observe( node, { childList: true, subtree: true } );
			schedule();
			return () => {
				observer.disconnect();
				win.clearTimeout( timer );
			};
		}, [ hasPreview ] );
	}

	/* A file of the Media Library is stored as its path from the site root, like the files of the list */
	function mediaPath( url ) {
		const noScheme = String( url || '' ).replace( /^https?:/i, '' );
		return data.uploadsUrl && data.uploadsPath && noScheme.indexOf( data.uploadsUrl + '/' ) === 0
			? data.uploadsPath + decodeURI( noScheme.slice( data.uploadsUrl.length ) )
			: url;
	}

	function GpxPicker( { attributes, setAttributes, tracks } ) {
		const options = ( tracks || [] ).map( ( t ) => ( { value: t.value, label: t.label } ) );
		return el(
			Fragment,
			null,
			MediaUpload && data.mimeTypes
				? el(
					MediaUploadCheck,
					null,
					el( MediaUpload, {
						title: __( 'Choose or upload a track file (GPX, FIT, TCX, KML)' ),
						allowedTypes: data.mimeTypes,
						onSelect: ( media ) => setAttributes( { gpx: mediaPath( media.url ) } ),
						render: ( { open } ) => el( Button, { variant: 'secondary', onClick: open, style: { marginBottom: '12px' } }, __( 'Media Library' ) ),
					} )
				)
				: null,
			tracks === null
				? el( Spinner )
				: el( ComboboxControl, {
					label: __( 'Uploaded track file' ),
					value: options.some( ( o ) => o.value === attributes.gpx ) ? attributes.gpx : null,
					options: options,
					onChange: ( value ) => setAttributes( { gpx: value || '' } ),
					help: options.length ? null : __( 'No track file uploaded yet.' ),
				} ),
			el( TextControl, {
				label: __( 'Or GPX path / URL' ),
				value: attributes.gpx,
				placeholder: '/wp-content/uploads/gpx/track.gpx',
				help: __( 'Path from the site root, or the URL of a GPX file.' ),
				onChange: ( value ) => setAttributes( { gpx: value.trim() } ),
			} ),
			data.canUpload && data.tracksUrl
				? el( Button, { variant: 'link', href: data.tracksUrl, target: '_blank' }, __( 'Upload GPX files' ) )
				: null
		);
	}

	function Toggle( { attributes, setAttributes, name, label } ) {
		return el( ToggleControl, {
			__nextHasNoMarginBottom: true,
			label: label,
			checked: isOn( effective( attributes, name ) ),
			onChange: ( value ) => setAttributes( { [ name ]: value } ),
		} );
	}

	function Edit( props ) {
		const { attributes, setAttributes, isSelected } = props;
		const tracks = useTracks();
		const previewRef = useRef();
		useRunMapScripts( previewRef, !! attributes.gpx );

		const blockProps = useBlockProps();
		const toggle = ( name, label ) => el( Toggle, { attributes, setAttributes, name, label } );
		const text = ( name, label, help ) =>
			el( TextControl, {
				label: label,
				help: help,
				value: attributes[ name ] !== undefined ? attributes[ name ] : '',
				placeholder: data.defaults[ name ] || '',
				onChange: ( value ) => setAttributes( { [ name ]: value === '' ? undefined : value } ),
			} );
		const color = ( name, label ) =>
			el( TextControl, {
				type: 'color',
				label: label,
				value: effective( attributes, name ) || '#3366cc',
				onChange: ( value ) => setAttributes( { [ name ]: value } ),
			} );
		const select = ( name, label, options ) =>
			el( SelectControl, {
				label: label,
				value: String( effective( attributes, name ) ?? '' ),
				options: options,
				onChange: ( value ) => setAttributes( { [ name ]: value } ),
			} );

		const summaryOn = isOn( effective( attributes, 'summary' ) );
		const engine = effective( attributes, 'engine' );
		const is3d = engine === 'maplibre' || engine === 'mapbox';

		const inspector = el(
			InspectorControls,
			null,
			el( PanelBody, { title: __( 'GPX file' ), initialOpen: true }, el( GpxPicker, { attributes, setAttributes, tracks } ) ),
			el(
				PanelBody,
				{ title: __( 'Map' ), initialOpen: false },
				select( 'engine', __( 'Map engine' ), ENGINES ),
				engine === 'mapbox' ? select( 'mapboxstyle', __( 'MapBox style' ), MAPBOX_STYLES ) : null,
				engine === 'maplibre' ? select( 'maplibrestyle', __( 'Map style' ), MAPLIBRE_STYLES ) : null,
				is3d ? null : select( 'mtype', __( 'Map type' ), MAP_TYPES ),
				is3d ? toggle( 'mapbox3d', __( '3D terrain' ) ) : null,
				is3d && isOn( effective( attributes, 'mapbox3d' ) ) ? text( 'exaggeration', __( 'Terrain height (1 = real, up to 3)' ), __( 'Empty = 1.5' ) ) : null,
				is3d ? toggle( 'hillshade', __( 'Shaded relief' ) ) : null,
				is3d ? toggle( 'fog', __( 'Fog and sky (seen with a tilted view)' ) ) : null,
				is3d ? text( 'pitch', __( 'View tilt (0-85)' ), __( 'For example 60 for a 3D view' ) ) : null,
				is3d ? text( 'bearing', __( 'View rotation (-180 to 180)' ) ) : null,
				text( 'mheight', __( 'Map height' ), __( 'For example 450px' ) ),
				select( 'colorby', __( 'Color the track by' ), COLOR_BY ),
				effective( attributes, 'colorby' ) === 'none' ? color( 'mlinecolor', __( 'Track color' ) ) : null,
				toggle( 'startend', __( 'Start / finish markers' ) ),
				toggle( 'fadeedges', __( 'Soft edges (the map fades into the page)' ) ),
				toggle( 'arrows', __( 'Direction arrows along the track' ) ),
				select( 'kmmarkers', __( 'Distance markers' ), [
					{ value: '0', label: __( 'None' ) },
					{ value: '1', label: '1 km / mi' },
					{ value: '2', label: '2 km / mi' },
					{ value: '5', label: '5 km / mi' },
					{ value: '10', label: '10 km / mi' },
					{ value: '20', label: '20 km / mi' },
				] ),
				toggle( 'waypoints', __( 'Show waypoints' ) ),
				toggle( 'zoomonscrollwheel', __( 'Zoom with the mouse wheel' ) ),
				toggle( 'download', __( 'GPX download link' ) ),
				text( 'maxpoints', __( 'Most points drawn per file' ), __( 'Empty = 10000. Higher values follow very long tracks more closely but load slower.' ) )
			),
			el(
				PanelBody,
				{ title: __( 'Chart' ), initialOpen: false },
				text( 'gheight', __( 'Chart height' ), __( '0px hides the chart' ) ),
				toggle( 'showele', __( 'Altitude' ) ),
				color( 'glinecolor', __( 'Altitude line color' ) ),
				toggle( 'showspeed', __( 'Speed' ) ),
				toggle( 'showhr', __( 'Heart rate' ) ),
				toggle( 'showcad', __( 'Cadence' ) ),
				toggle( 'showatemp', __( 'Temperature' ) ),
				toggle( 'showgrade', __( 'Grade' ) ),
				select( 'uom', __( 'Unit of measure' ), UNITS ),
				select( 'uomspeed', __( 'Speed unit' ), SPEED_UNITS )
			),
			el(
				PanelBody,
				{ title: __( 'Summary' ), initialOpen: false },
				toggle( 'summary', __( 'Show summary table' ) ),
				summaryOn ? toggle( 'summarytotlen', __( 'Total distance' ) ) : null,
				summaryOn ? toggle( 'summarymaxele', __( 'Max elevation' ) ) : null,
				summaryOn ? toggle( 'summaryminele', __( 'Min elevation' ) ) : null,
				summaryOn ? toggle( 'summaryeleup', __( 'Total climbing' ) ) : null,
				summaryOn ? toggle( 'summaryeledown', __( 'Total descent' ) ) : null,
				summaryOn ? toggle( 'summaryavgspeed', __( 'Average speed' ) ) : null,
				summaryOn ? toggle( 'summarytotaltime', __( 'Total time' ) ) : null,
				summaryOn ? toggle( 'summarymovingtime', __( 'Moving time' ) ) : null,
				summaryOn ? toggle( 'summarymaxspeed', __( 'Max speed' ) ) : null,
				summaryOn ? toggle( 'summarymaxgrade', __( 'Max grade' ) ) : null
			),
			el(
				PanelBody,
				{ title: __( 'Reset' ), initialOpen: false },
				el( 'p', null, __( 'Options not changed here use the values of Settings > WP GPX Maps.' ) ),
				el(
					Button,
					{
						variant: 'secondary',
						onClick: () => {
							const reset = {};
							Object.keys( attributes ).forEach( ( key ) => {
								if ( key !== 'gpx' && key !== 'align' && key !== 'className' && key !== 'style' && key !== 'metadata' ) {
									reset[ key ] = undefined;
								}
							} );
							setAttributes( reset );
						},
					},
					__( 'Use plugin settings for all options' )
				)
			),
			/* What the separate Pro add-on adds, closed by default; not shown when Pro is active */
			data.proUrl
				? el(
					PanelBody,
					{ title: __( 'More with WP GPX Maps Pro' ), initialOpen: false },
					el( 'p', null, __( 'For readers on the trail: offline map and navigation on the phone, stages that end at the huts, weather and sun along the route, story maps that follow the text.' ) ),
					el( 'p', null, el( 'a', { href: data.proUrl, target: '_blank', rel: 'noopener noreferrer' }, __( 'See what Pro adds and get the launch discount' ) ) )
				)
				: null
		);

		if ( ! attributes.gpx ) {
			return el(
				'div',
				blockProps,
				inspector,
				el(
					Placeholder,
					{ icon: 'location-alt', label: __( 'GPX Map' ), instructions: __( 'Choose a GPX file to show the track on a map.' ) },
					el( 'div', { style: { width: '100%' } }, el( GpxPicker, { attributes, setAttributes, tracks } ) )
				)
			);
		}

		return el(
			'div',
			blockProps,
			inspector,
			el(
				'div',
				// Until the block is selected, a click selects it instead of moving the map
				{ ref: previewRef, style: { pointerEvents: isSelected ? 'auto' : 'none' } },
				el( ServerSideRender, { block: 'wp-gpx-maps/map', attributes: attributes } )
			)
		);
	}

	blocks.registerBlockType( 'wp-gpx-maps/map', {
		edit: Edit,
		save: () => null,
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n, window.wp.apiFetch, window.wp.serverSideRender );
