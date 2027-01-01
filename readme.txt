=== WP GPX Maps – GPX, FIT & KML maps with elevation profile ===

Contributors: bastianonm, Stephan Klein, Michel Selerin, TosattoSimonePio, Kniebremser
Donate link: https://ko-fi.com/devfarm
Tags: gpx, hiking, cycling, elevation profile, map
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.18.01
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Show your hikes, rides and runs from GPX, FIT, TCX or KML files on an interactive map with elevation profile, charts and route summary.

== Description ==

WP GPX Maps turns a GPX, FIT, TCX or KML file into an interactive map and charts: upload the track, add the **GPX Map** block (or the `[sgpx]` shortcode) and your readers get the route, the elevation profile and the statistics of your hike, ride or run.

See how it works in under three minutes: the block, the shortcode, the charts, 3D maps and activities.

https://www.youtube.com/watch?v=n55Yzw2ig7A

= Fast, also with very long tracks =

The map code is loaded only on the pages that show a map, and every map starts when it gets near the screen. Even long-distance trails open in a second or two. See them live:

* [Camino Francés](https://devfarm.it/camino-frances-saint-jean-pied-de-port-to-santiago/): 769 km, 32,962 points, a 2 MB GPX file
* [Alta Via 1 of the Dolomites](https://devfarm.it/alta-via-1-of-the-dolomites-lago-di-braies-to-belluno/): 120 km, 7,441 points
* [Alta Via degli Eroi on Monte Grappa](https://devfarm.it/alta-via-degli-eroi-feltre-to-bassano-over-monte-grappa/): 40 km over the First World War front line

= Maps =

* **OpenStreetMap** and other free maps (no account needed): OpenStreetMap, OpenTopoMap, CyclOSM, Humanitarian, OpenSeaMap, and the Thunderforest maps (OpenCycleMap, Outdoors, Transport, Landscape) with a free Thunderforest API key.
* **MapLibre** (recommended), free and without an API key: vector maps (OpenFreeMap Liberty, Bright, Positron), OpenStreetMap and OpenTopoMap, **3D terrain**, fog and sky, shaded relief and a tilted 3D view, or your own style (MapTiler, Stadia Maps...).
* **MapBox** with your own API key: Outdoors, Streets, Satellite, Satellite Streets, Light, Dark, Standard and custom styles, **3D terrain**, fog and a tilted 3D view (`pitch`, `bearing`).
* **Track colored by grade** (blue descent, green flat, yellow to red climb), **speed**, **heart rate** or **elevation**, with a legend.
* **Several GPX files in one map** (`gpx="a.gpx,b.gpx"`), one color per file with a legend.
* **Activities**: tag your routes as hiking, stroller-friendly, mountain bike, climbing, snowshoeing and more (or your own activities, each with an emoji icon). Every activity has its own page on the site, and the site search finds routes by activity.
* **Soft edges**: the map can fade into the page instead of ending with a hard border (`fadeedges`).
* Start / finish markers, **distance markers** every N km or miles, **direction arrows** along the track (`arrows`), waypoints with popups, full screen, photos from NextGEN Gallery or from the images attached to the post.

= Charts =

* Filled **elevation profile**, **speed**, **heart rate**, **cadence**, **temperature** and **grade**.
* Move the mouse on the chart and the position is shown on the map; move it on the track and the point is shown in the chart.
* GPS noise is smoothed out: grade averaged over about 100 m, speed without single spikes.
* Meters, kilometers, feet, miles or nautical miles; speed in km/h, mph, min/km, min/mile, knots or min/100 m.

= Summary =

Total distance, maximum and minimum elevation, total climbing and descent, average and maximum speed, maximum grade, average heart rate, cadence and temperature, total time and **moving time** (pauses excluded).

= Readable by AI assistants, search engines and screen readers =

A map drawn by JavaScript is invisible to ChatGPT, Perplexity, Google AI Overviews and other AI assistants, to search engines and to screen readers: they read the text of the page, not the map. WP GPX Maps also describes every track in the page itself:

* **Text description** of the route, e.g. "Map of the route Sentiero 157: 4.38 km, 145 m of climbing and 376 m of descent, elevation between 1,315 m and 1,580 m, time 01:54:36. It starts at ... and ends at ...", linked to the map for screen readers. Not shown on the page by default, or shown under the map (`description="visible"`).
* **Structured data** (schema.org `TouristTrip` in JSON-LD) with distance, climbing and descent, highest and lowest point, time, the line of the route, the start and finish and the waypoints shown on the map (each with its coordinates and a link to OpenStreetMap), so AI assistants and search engines can answer questions like "how long is this hike?" with the right numbers. The track file is linked only when you allow its download.
* Both can be turned off in **Settings > WP GPX Maps** or for one map (`description="false"`, `structureddata="false"`), and changed by developers with the `wpgpxmaps_track_description` and `wpgpxmaps_structured_data` filters.

= Easy to use =

* **GPX Map block** for the block editor with live preview: pick an uploaded GPX file from a list and set every option in the sidebar.
* **GPX Map widget for Elementor**, with the same options and a live preview in the Elementor editor.
* **Works with WP Travel Engine**: add the track of a trek or a tour in the trip editor and the trip page shows the map and elevation profile in the Map tab, plus distance, climbing and highest point in the trip facts. One file per day for trips in stages.
* Upload your track files in the **Media Library**, like images: they are organized by month, searchable and attached to the post. Or keep them in **Settings > WP GPX Maps > Tracks** (editors and authors can upload their own files).
* Every option has a default in the settings, so a simple `[sgpx gpx="/wp-content/uploads/gpx/my-track.gpx"]` is enough.
* **GPX** 1.0 and 1.1 (Garmin and Strava extensions: heart rate, cadence, temperature), **FIT** files from Garmin, Wahoo and other devices, **TCX** and **KML / KMZ**, multi-track files.
* Fast pages: the map style is loaded only on the pages with a map, and every map downloads its code only when it gets near the screen (lazy load). Cache of the processed tracks, works with PHP 7.4 to 8.4.

= WP GPX Maps Pro (coming soon) =

A separate add-on for sites whose readers go out on the routes. The free plugin keeps every feature: Pro adds new ones.

* **Offline maps and navigation**: readers save the route on the phone and follow it in the mountains without signal, with distance and climb left and an off-route warning.
* **Stages planner**: the route split in days that end at the huts along the way.
* **Weather and sun along the route** at the passage times, real sunrise and sunset.
* **Story maps** that follow the text as readers scroll, and a **map of all your routes** with filters by activity, distance and climb.
* Estimated times (CAI times for hiking), MTB difficulty, steep slopes for ski touring, an image for social media and more.

[Compare Free and Pro, and get notified at launch](https://devfarm.it/wp-gpx-maps-free-vs-pro/?utm_source=wp-gpx-maps&utm_medium=readme#waitlist) with a launch discount.

= Support and development =

* Questions and bug reports: the [support forum](https://wordpress.org/support/plugin/wp-gpx-maps/).
* Development, issues and pull requests: [GitHub](https://github.com/devfarm-it/wp-gpx-maps).
* Translations: [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/wp-gpx-maps/).
* Support the development: [Ko-fi](https://ko-fi.com/devfarm).

Icons made by [Freepik](https://www.freepik.com/) from [www.flaticon.com](https://www.flaticon.com/), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

== Installation ==

1. Install the plugin from **Plugins > Add New** (search for "WP GPX Maps") and activate it.
1. Upload your GPX files in the Media Library (also from the block, with the **Media Library** button) or in **Settings > WP GPX Maps > Tracks**, or use any GPX file already on your site or on another site.
1. In a post or page add the **GPX Map** block and choose the GPX file. With the classic editor use the shortcode, for example `[sgpx gpx="/wp-content/uploads/gpx/my-track.gpx"]`.
1. Optional: in **Settings > WP GPX Maps** set the defaults for all the maps, a Thunderforest API key for the Thunderforest maps or a MapBox API key for the MapBox maps and 3D terrain.

== Frequently Asked Questions ==

= Does it work with Elementor? =

Yes. With Elementor active, search for **GPX Map** in the widgets panel and drag it into the page: choose an uploaded track file (or type its path or URL) and set the map, chart and summary in the panel. Options left on "Plugin setting" use the values of **Settings > WP GPX Maps**, like the block and the shortcode. With other page builders use the `[sgpx]` shortcode in a text or shortcode element.

= Does it work with WP Event Manager? =

Yes. Put the `[sgpx]` shortcode (or the GPX Map block) in the event description: the map, the chart and the summary appear in the event page. WP Event Manager filters the description for safety, so the plugin prints the map right after it and moves it into place.

= Does it work with WP Travel Engine? =

Yes. With WP Travel Engine active, the trip editor has a **GPX Map** box: choose the track file (GPX, FIT, TCX or KML from the Media Library), or one file per day separated by commas for a trip in stages. The trip page then shows the map and the elevation profile in the **Map** tab, instead of the map image or iframe of the trip or above it, and adds distance, total climbing and highest point to the trip facts. The Map tab must be enabled in the WP Travel Engine settings; map type, colors and chart come from **Settings > WP GPX Maps**.

= Do I need an API key? =

No. OpenStreetMap, Humanitarian, Hike & Bike and OpenSeaMap work without a key. The Thunderforest maps need a free Thunderforest API key. The 3D terrain works without a key with the **MapLibre** map engine. MapBox styles need your own MapBox access token. The map engine (Leaflet, MapLibre or MapBox) is chosen in the settings, or for a single map in the block or with `engine` in the shortcode; new sites start with MapLibre; on sites that used an older version the maps keep using MapBox when a MapBox token is set, otherwise Leaflet.

= How do I show the 3D view? =

Choose the **MapLibre** engine (free, no key) or set a MapBox access token, then enable **3D terrain** and a **view tilt** in the block (or `engine=maplibre mapbox3d=true pitch=60` in the shortcode). `bearing` rotates the view, `mapboxstyle` chooses the style of a single map, for example `satellite-streets-v12`.

= How do I show several tracks in one map? =

Use the GPX files separated by commas: `[sgpx gpx="/wp-content/uploads/gpx/day1.gpx,/wp-content/uploads/gpx/day2.gpx"]`. Each file gets its own color and the totals are for the whole route.

= Which shortcode attributes are available? =

The main ones (every attribute also has a default in the settings; `true` / `false` turn an option on or off):

* **gpx**: path of the GPX file from the site root, or its URL; several files separated by commas.
* **mheight**, **gheight**, **width**: map height, chart height (`0px` hides the chart), width.
* **mtype**: map type without MapBox: `OSM1` OpenStreetMap, `OSM2` Thunderforest OpenCycleMap (CyclOSM without API key), `OSM3` Thunderforest Outdoors, `OSM4` Transport, `OSM5` Landscape (Thunderforest maps need an API key, otherwise OpenStreetMap is used), `OSM7` Humanitarian, `OSM9` OpenTopoMap, `OSM10` OpenSeaMap sea marks over OpenStreetMap, `OSM11` GSI Japan, `OSM12` CyclOSM.
* **engine**: map engine, `leaflet`, `maplibre` or `mapbox` (MapBox needs an access token).
* **maplibrestyle**: MapLibre style, `liberty`, `bright`, `positron`, `osm`, `topo`, or the https URL of a style.json.
* **mapboxstyle**, **mapbox3d**, **pitch**, **bearing**: MapBox style, 3D terrain (MapLibre and MapBox), view tilt (0-85) and rotation.
* **fog**, **hillshade**, **exaggeration** (MapLibre and MapBox): fog and sky on the horizon, shaded relief (also without 3D terrain), height of the 3D terrain (`1` real, up to `3`, default `1.5`).
* **colorby**: `grade`, `speed`, `hr`, `elevation` or `none`.
* **mlinecolor**: track color (several colors separated by spaces, one per track).
* **kmmarkers**: distance marker every N km or miles; **startend**: start / finish markers.
* **arrows**: `true` for direction arrows along the track.
* **fadeedges**: `true` to fade the edges of the map into the page, or the color of the page behind the map, e.g. `#f4f1ea`.
* **waypoints**, **startIcon**, **endIcon**, **currentIcon**, **waypointicon**, **zoomonscrollwheel**, **download**.
* **showele**, **showspeed**, **showhr**, **showcad**, **showatemp**, **showgrade** and their colors **glinecolor**, **glinecolorspeed**, **glinecolorhr**, **glinecolorcad**, **glinecoloratemp**, **glinecolorgrade**.
* **uom**: 0 meters, 1 feet/miles, 2 meters/kilometers, 3 meters/nautical miles, 4 meters/miles, 5 feet/nautical miles.
* **uomspeed**: 0 m/s, 1 km/h, 2 miles/h, 3 min/km, 4 min/mile, 5 knots, 6 min/100 m.
* **chartFrom1**, **chartTo1**, **chartFrom2**, **chartTo2**: range of the altitude and speed axes.
* **summary** and **summarytotlen**, **summarymaxele**, **summaryminele**, **summaryeleup**, **summaryeledown**, **summaryavgspeed**, **summarymaxspeed**, **summarymaxgrade**, **summaryavgcad**, **summaryavghr**, **summaryavgtemp**, **summarytotaltime**, **summarymovingtime**.
* **nggalleries**, **ngimages**, **attachments**, **dtoffset**: photos on the map.
* **pointsoffset**, **donotreducegpx**, **maxpoints**, **skipcache**: processing of large files (`maxpoints`: most points drawn per file, 10,000 by default).
* **description**: text description of the track for screen readers, search engines and AI, `hidden` (default), `visible` or `false`; **structureddata**: `false` leaves out the schema.org data.

The complete list with the current defaults is in **Settings > WP GPX Maps > Help**.

= What happens with very large GPX files? =

The plugin reads GPX, KML and KMZ files point by point, without loading the whole file in memory, and caches the result. On the map and the chart it keeps a point every 10 meters (`pointsoffset`), and at most 10,000 points: a trip of thousands of kilometres (a motorbike tour, a long bike-packing trip, a whole Camino) keeps a point every few hundred meters, so the page stays fast. Distance, climbing and the other statistics are computed on all the points read; a single track keeps at most 50,000 of them, thinned by distance.

If a very long track looks too straight on the map, raise the limit for that map with `maxpoints`, for example `[sgpx gpx="..." maxpoints=50000]` (also in the block and the Elementor widget). Values above 50,000 don't add detail, and more points make the map slower, especially on phones.

= How do I keep many GPX files organized? =

Upload them in the Media Library: WordPress puts them in a folder for each month, and you can search them, give them a title and see the post they belong to. Media folder plugins work with them too. In the GPX Map block choose a file with the **Media Library** button. Every uploaded track file is checked first: files that are not valid tracks, or that contain scripts or HTML, are refused.

= Can visitors find all the stroller-friendly walks, or all the mountain bike routes? =

Yes. Tick the activities of a route in the editor (Activities panel, like categories), in Quick Edit, or for many posts at once with Bulk Edit. Each activity has a page, e.g. `/activity/mountain-bike/`, you can add to the menu, and the site search finds the routes by activity. Edit the list and the icons in **Posts > Activities**. Media Library files can have activities too.

= Which file formats can I use? =

GPX, FIT (the activity files of Garmin, Wahoo, Coros and most bike computers and watches), TCX and KML / KMZ (Google Earth). Use them like a GPX file: `[sgpx gpx="/wp-content/uploads/gpx/ride.fit"]`. The format is recognized from the content of the file.

= The map is not styled, or is missing, in a widget or a page builder =

The plugin loads the map style only on the pages whose posts contain the block or the shortcode; maps added in other ways load it in the footer. To load it in the head of every page add `add_filter( 'wpgpxmaps_load_assets', '__return_true' );` to your theme. Maps start when they get near the screen: to start them as soon as the page has loaded use `add_filter( 'wpgpxmaps_lazy_load', '__return_false' );`.

= Can AI assistants like ChatGPT read my routes? =

Yes. Besides the map, every map prints a short text description of the route and schema.org structured data (JSON-LD) with distance, elevation, time and the route line. AI assistants, search engines and screen readers read them even though they can't run the map. The description is not shown on the page unless you choose so; you can turn both off in the settings.

= Will the structured data improve my ranking on Google or Google Maps? =

Not by itself, and no plugin can promise that. Google does not show a special result for routes (schema.org `TouristTrip`) and says that structured data is not a ranking factor, and Google Maps does not read the pages of your site. What the structured data does is make the facts of the route (distance, climbing, start, finish, the places along the way) readable by machines: search engines and AI assistants can understand what the page is about and answer questions like "how long is this hike?" or "where does it start?" with your numbers. Waypoints are included only when the map shows them.

= Is it free? =

Yes, WP GPX Maps is free and open source (GPLv2 or later), and every feature it has stays free.

= Is there a Pro version? =

WP GPX Maps Pro is a separate add-on, coming soon, for sites that publish routes for people who will walk or ride them: offline maps and navigation on the phone, stages that end at the huts, weather and sun along the route, story maps, a map of all your routes with filters and more. It does not unlock anything in the free plugin. [See what Pro adds and get notified at launch](https://devfarm.it/wp-gpx-maps-free-vs-pro/?utm_source=wp-gpx-maps&utm_medium=readme#waitlist), with a launch discount for the people on the list.

== Screenshots ==

1. Track colored by grade on a MapBox Outdoors map with 3D terrain, distance markers, elevation and speed chart, and summary.
2. 3D view of a trail on MapBox Satellite Streets.
3. The same trail with the MapBox Dark and Light styles.
4. OpenStreetMap, no API key needed: elevation and speed chart and full summary with moving time.
5. Two GPX files in one map, one color per file, with a continuous elevation profile.
6. Track colored by speed: moving on the chart shows altitude, speed and grade, and the position on the map.
7. The GPX Map block in the block editor: live preview and options in the sidebar.

== Changelog ==

= 1.18.01 =
* Fix: with classic themes, a map on the page stopped the image lightbox and other interactive blocks of WordPress in browsers that accept a single import map, like Firefox (reported on the support forum). The script that starts the map is no longer a module

= 1.18.00 =
* New: direction arrows along the track, to see which way a loop or an out-and-back route goes (`arrows="true"`, block, Elementor widget and settings). Leaflet, MapLibre and Mapbox

= 1.17.04 =
* Fix: the map no longer covers a sticky header or menu of the theme when the page scrolls (reported on the support forum). Full screen still covers the whole page, also on iPhone

= 1.17.03 =
* Fix: maps with many tracks and a long altitude chart became slow when the mouse moved over a track: the chart followed every single mouse movement, also while the map was dragged. It now follows the mouse at most once per frame and not while dragging
* Fix: the "Altitude" option in Settings > WP GPX Maps > Diagram could not be turned off: once unchecked it showed checked again and the chart stayed on

= 1.17.02 =
* Fix: large KML and KMZ files (long trips exported from Google Earth, Calimoto and similar apps) ran out of PHP memory on upload and on the map: they are now read point by point, like GPX files, and a single line of coordinates can be longer than 10 MB
* Fix: waypoints of large GPX, KML and KMZ files are read without loading the whole file
* Fix: the upload check reads the file in blocks instead of loading it whole
* Fix: MapBox styles made in Mapbox Studio that already have a terrain source ("mapbox-dem") stopped the plugin's 3D terrain and shaded relief with an error
* Change: MapBox GL JS 3.37 (was 3.9), for the latest features of the Standard styles

= 1.17.01 =
* Fix: maps in WP Event Manager events. The event description is filtered with wp_kses(), which removed the map code and showed it as text; the map is now printed after the description and moved into place. Filter wpgpxmaps_kses_content_filters for other plugins that do the same
* New: maxpoints option (shortcode, block, Elementor widget) to draw more than 10,000 points of a very long track

= 1.17.00 =
* Fix: very long tracks (thousands of kilometres, hundreds of thousands of points) no longer run out of PHP memory: GPX files are read point by point, and a track keeps at most 50,000 points, thinned by distance
* Change: the map and the chart show at most 10,000 points of a track, so long trips load fast; distance and climbing are still computed on all the points
* New filters wpgpxmaps_max_track_points and wpgpxmaps_max_map_points

= 1.16.02 =
* Change: the "Support the development" links go to Ko-fi

= 1.16.01 =
* Fix: the GPX Map box of the WP Travel Engine trip editor no longer overflows the sidebar of the block editor (shorter labels for the Map tab position)

= 1.16.00 =
* New: works with WP Travel Engine. A GPX Map box in the trip editor (track file, or one file per day), the map and elevation profile in the Map tab of the trip page, and distance, climbing and highest point in the trip facts. Filters wpgpxmaps_travel_engine_shortcode_atts and wpgpxmaps_travel_engine_facts

= 1.15.00 =
* New: GPX Map widget for Elementor, with the options of the block (file, map engine and style, colors, markers, charts, summary) and a live preview in the editor. Options left on "Plugin setting" use the values of Settings > WP GPX Maps
* New: complete Italian and German translations, and the missing French and Spanish strings, included with the plugin until the language packs of translate.wordpress.org are complete
* Fix: a map could start twice when an editor ran its script again (block editor before WordPress 6.3, Elementor)

= 1.14.03 =
* WP GPX Maps Pro is coming: a notice shown once to administrators, three days after the update (two buttons, both hide it for good), a closed "More with WP GPX Maps Pro" panel in the block sidebar and a section in this page. Nothing changes in the free plugin and nothing is shown when Pro is active

= 1.14.02 =
* Works again on WordPress 6.0 to 6.4: sites that could not update from 1.7 because of the WordPress 6.5 requirement can now update
* Fix: on WordPress versions before 6.3 the map preview of the block started twice in the editor and the chart showed an error
* Fix: after an update the block editor could keep using an old copy of the block script from the browser cache

= 1.14.01 =
* Security fix: the texts of waypoints and photos are now always escaped in the map popups of the Leaflet engine. Update recommended. Thanks to the security researcher who reported it responsibly

= 1.14.00 =
* Structured data: the route now also lists its start and finish (one place for a loop) and the waypoints shown on the map, in the order they are met along the way, each as a schema.org Place with its coordinates (and elevation for waypoints) and a link to the point on OpenStreetMap. Waypoints hidden on the map, for example in a WP GPX Maps Pro treasure hunt, stay out
* New FAQ: what structured data can and cannot do for search engines

= 1.13.04 =
* Fix: total climbing and descent were far too high on tracks with noisy GPS elevation, because every small up and down was added (a hike between 1,515 and 1,827 m showed 1,608 m of climbing). Changes under 5 meters are now ignored as noise, while real climbs are still counted whole: the same hike now shows 605 m. Tracks from planners and barometric devices change little (about 5% less). Developers can change the 5 meters with the new `wpgpxmaps_climb_threshold` filter (0 gives the old numbers)

= 1.13.03 =
* Privacy (GDPR): the default waypoint flag and current position icons are now part of the plugin, so maps no longer load anything from maps.google.com and no longer send the IP address of visitors to Google. Thanks to hupe13 for the report

= 1.13.02 =
* Fix: MapLibre maps of pages saved for offline use (WP GPX Maps Pro) showed neither the base map nor the track without signal: the map worker now starts from the page, so it gets its files and tiles from the saved copy

= 1.13.01 =
* Fix: MapLibre and Mapbox maps stayed empty, without the track, when the base map could not be loaded (no signal on the trail, a page saved for offline use, a wrong Mapbox key): they now show the track, the points and the chart on a plain background

= 1.13.00 =
* New: the mouse wheel zooms the map while it is in full screen (Leaflet, MapLibre and Mapbox), then follows the setting again when it leaves full screen
* Map buttons redesigned: the same look for Leaflet, MapLibre and Mapbox, all on the right in the order zoom, full screen, map type, flyover; the map style of MapLibre and Mapbox is chosen from a layers button
* Soft edges also on the MapLibre maps
* Built with Node 26 LTS and Vite 8

= 1.12.01 =
* Fix: the CyclOSM style is no longer offered for the MapLibre maps, where it stayed empty (its server does not allow MapLibre to load the tiles); maps that used it show the Liberty style. CyclOSM still works with the Leaflet maps

= 1.12.00 =
* New: map effects for MapLibre and MapBox, in the settings, in the block and in the shortcode: fog and sky (`fog`), shaded relief that shows mountains and valleys also on flat maps (`hillshade`) and the height of the 3D terrain (`exaggeration`)

= 1.11.01 =
* Fix: no more 404 error in the browser console for maplibre-gl-worker.mjs.map on the MapLibre maps

= 1.11.00 =
* New: MapLibre map engine, free and open source: vector maps and 3D terrain without an API key, fog, tilted view, animation on load, flyover and a style switcher. Choose it in the settings, in the block or with `engine=maplibre`
* MapLibre is the recommended engine and the default on new sites; existing sites keep their maps as they are until the engine is changed in the settings
* New: `maplibrestyle` and a custom MapLibre style (the https URL of a style.json, e.g. MapTiler or Stadia Maps)
* Faster pages: MapBox and MapLibre are loaded only by the maps that use them, the Leaflet maps load about 4 times less JavaScript
* Fix: no more 404 error in the browser console for WP-GPX-Maps.es.js.map

= 1.10.04 =
* New name on wordpress.org, "WP GPX Maps – GPX, FIT & KML maps with elevation profile", and new tags, so the plugin is easier to find
* The "what's new" notice is shown only after a new version (for example 1.10 to 1.11), not after small fixes like this one
* The readme links to the wordpress.org support forum

= 1.10.03 =
* Fix: deactivating the plugin no longer deletes its settings; they are removed only when the plugin is deleted
* The notice after an update shows what is new, with the video, instead of the old message about Mapbox: the free OpenStreetMap maps do not need a Mapbox key
* A short request to leave a review, two weeks after the installation or the update (only for administrators, on the dashboard, the plugins page and the WP GPX Maps page; it can be postponed or turned off)
* Links to leave a review, to support the development and to get notified about WP GPX Maps Pro at the top of the WP GPX Maps page

= 1.10.02 =
* Fix: the max grade in the summary is measured over about 200 m instead of 100 m, so a small elevation error of the GPS no longer gives grades like 50-70% (tested also on 30,000-point tracks); the track colors by grade do not change

= 1.10.01 =
* Fix: the "Reduce GPX" and "Cache" checkboxes in the settings had labels that said the opposite of what they do: they are now "Keep all GPX points (do not reduce)" and "Do not use the cache" (the saved settings do not change)
* Fix: the labels and options of the settings page can be translated

= 1.10.00 =
* New: FIT (Garmin, Wahoo and other devices), TCX and KML / KMZ files, with heart rate, cadence, temperature and times when the file has them; KML placemarks are shown as waypoints
* New: the map style is loaded only on the pages that show a map, and every map downloads its code only when it gets near the screen (lazy load): faster pages, also for the pages without maps
* New: every map describes its track in text (for screen readers, search engines and AI assistants) and in schema.org structured data (JSON-LD), with settings, shortcode attributes `description` and `structureddata` and filters to change them
* New: activities (hiking, walking, stroller-friendly, mountain bike, road cycling, gravel, trail running, climbing, snowshoeing, ski touring, or your own) for posts, pages and track files, with an emoji icon, a page for each activity, site search by activity and the activities in the structured data
* New: track files (GPX, FIT, TCX, KML, KMZ) in the Media Library, organized by month and searchable, with a "Media Library" button in the GPX Map block; links to the site's own files are read as local files instead of being downloaded
* Security: every uploaded track file (Media Library and Tracks tab) is checked: it must be a valid track file, without scripts, HTML or XML entities
* New: soft edges, the map fades into the page (setting, block option and `fadeedges` attribute, also with the color of the page)
* New: OpenTopoMap (OSM9, replaces Hike & Bike, whose server is offline) and CyclOSM (OSM12) maps
* Fix: a clear message instead of an empty map when the file is corrupted, is not a track file or has no track points
* Fix: total distance too long when some points of the track have no elevation (a vertical jump to 0 m was added to the distance)
* Fix: GPX files with only a route (no track) have distance, statistics and chart
* Fix: the OpenStreetMap credit link uses https (no mixed content warning on https sites)
* Fix: OpenStreetMap maps in the block editor showed "Access blocked" tiles (the editor sends no Referer for images)
* Fix: Open Cycle Map without a Thunderforest API key stopped the map with a JavaScript error, it now shows CyclOSM; the other Thunderforest maps without a key show OpenStreetMap
* Fix: the Thunderforest Outdoors address was misspelled, so that map never loaded
* Fix: OpenSeaMap is shown over OpenStreetMap (it only has the sea marks) and can be turned on and off in the layer list
* Fix: the map attributions credit the real map provider instead of MapBox; the OpenStreetMap tiles are no longer downloaded twice
* Removed the "MapToolKit - Terrain" option (provider removed in 1.7.02): maps that still use it show OpenStreetMap

= 1.9.00 =
* New: "GPX Map" block for the block editor, with live preview, a list of the uploaded GPX files and all the main options in the sidebar (the [sgpx] shortcode keeps working)
* New: several GPX files in one map, gpx="a.gpx,b.gpx": one color per file, legend, cumulative distance and totals
* New: start / finish markers (hide with startend="false") and distance markers every N km or miles (kmmarkers="5")
* New: summary with moving time, max speed and max grade (summarymovingtime, summarymaxspeed, summarymaxgrade)
* New: filled elevation profile and a vertical line on the selected point; hovering the track also shows the point in the chart with MapBox
* Fix: "Total descent" was a negative number
* Fix: the chart distance no longer restarts from 0 for each track of a multi-track GPX file
* Fix: chart tooltip showed pixel positions instead of distance and values; selecting a point from the map did not show it in the chart
* Developers: wpgpxmaps_get_track_info() and wpgpxmaps_module_url(); the map module exports Leaflet
* New: MapBox style, 3D terrain and initial 3D view for each map: mapboxstyle, mapbox3d, pitch, bearing (also in the block)
* Charts: grade averaged over about 100 m and speed without GPS spikes; max speed computed the same way; whole meters on the altitude axis
* Fix: gheight="0px" showed an empty chart instead of hiding it
* New: color the track by grade (climb / descent), speed, heart rate or elevation, with a legend on the map: colorby="grade|speed|hr|elevation", in the block and in the settings
* Fix: "false" values in the shortcode (e.g. showele=false, summary=false) now turn off options enabled in the settings
* Maps also start when the page is already loaded (block editor preview, content loaded later)
* Developers: hooks for add-ons (filters wpgpxmaps_shortcode_atts, wpgpxmaps_map_extra, wpgpxmaps_map_html, wpgpxmaps_block_shortcode_atts, wpgpxmaps_admin_tabs; actions wpgpxmaps_enqueue_scripts, wpgpxmaps_admin_tab_{tab}; JavaScript event "wpgpxmaps:ready")

= 1.8.00 =
* MapBox provider: needs ApiKey and brings a lot of new cool features like 3d maps and much more
* Security: fixed a reflected XSS. Shortcode parameters can no longer be set from the page URL (query string)
* Security: GPX files and folders must be inside the WordPress site, wp-content or uploads folder (path traversal)
* Security: added nonce checks to GPX upload and to the update notice dismiss (CSRF)
* Security: safer cache reading, no network access while parsing GPX, temporary copies of remote GPX are deleted
* Fix: map not displayed on pages with nested permalinks or with WordPress in a subfolder
* Fix: map not displayed when waypoints are enabled
* Fix: PHP 8 fatal errors with missing, invalid or remote GPX files that can't be downloaded
* Fix: PHP 8 errors with tracks without time or elevation and with empty heart rate, cadence or temperature values
* Fix: PHP 8 warnings with images without GPS data, missing NextGen galleries, Clear Cache and shortcodes outside posts
* Fix: files uploaded by Editors and Authors are saved in their own folder again
* Fix: total time in the summary is correct for tracks longer than 24 hours
* Fix: chart error (and map not centered) with GPX files that contain more than one track
* Fix: chart error when the altitude chart is disabled
* Fix: heart rate, cadence and temperature are read from every GPX app (e.g. Strava), not only Garmin
* Fix: custom waypoint icon was never shown
* Fix: MapBox maps use the API key and the default style from the plugin settings
* MapBox: waypoints with popups, no duplicate markers when the style is changed, play button icon
* Fix: GPX files with more than one track are drawn as separate lines (Leaflet and MapBox)
* Fix: browsers load the new JavaScript after every plugin update (no stale cache)
* Thanks to arnaud-izzi (PHP 8 fixes for GPX files without elevation, GitHub #65) and DAnn2012 (help text, GitHub #66)
* Requires WordPress 6.5 and PHP 7.4 or newer
= 1.7.10 =
* Fix security issues
= 1.7.06 =
* Fix vulnerability
= 1.7.05 =
* Fix NextGen warnings
= 1.7.04 =
* Fix php8+ errors
= 1.7.03 =
* fix download file link
* fix error with images exif parsing
= 1.7.02 =
* fix admin error
= 1.7.01 =
* General: Removed Maptoolkit (code OSM6) map provider. Requested by H.F. (Maptoolkit Managing director)
* General: Added new map type "Thunderforest - Outddors" (OSM3)
* Admin: Added admin notices in the dashboard
* Settings Tab: In the map selection changed to the correct maps provider from "Open Cycle Map"* Settings Tab: to "Thunderforest"
* Administration Tab: New Tab with the settings "Editor & Author upload" and "Show update notice"
* Help Tab: In the map selection changed to the correct maps provider from "Open Cycle Map" to "Thunderforest"
* Output: In the map selection changed to the correct maps provider from "Open Cycle Map" to "Thunderforest"
* Output: Fixed in map footer for each map, the corresponding map provider is displayed with URL
* Code: Added PHP version notices, WordPress 5.3 requires PHP 5.6.20
* Code: Added Missing entries for add and delete options
* Code: Style for output moved in a seperate CSS file
* Code: Adjustments a la WPCS
* Code: Small CSS design optimizations for the tabs
* Code: Upgrade bootstrap-table to 1.13.2
* Code: Removed german language file (now over translate.wordpress.org)
= 1.7.00 =
* Added: Authors can upload GPX tracks in a folder called as *your user name*, inside [../wp-upload dir/gpx/[*your user name*] (thanks to wildcomputations)
* Added: Authors an Admins can see the current values for shortcodes in help tab
* Added: Button to instant copy the shortcode of the selected GPX file in the tab track
* Added: different size logos for the plugin store (icon.svg, icon128x128.png and icon256x256.png) [inside ../plugins/wp-gpx-maps/assets]
* Changed: Settings tab is for non-Admin users is not more visible
* Tweak: Help tab is easier to read
* Tweak: Plugin is now complete translatable (Backend + Frontend)
* Tweak: WordPress coding standards
* Upgrade: Leaflet to 1.5.1
* Upgrade: leaflet.fullscreen to 1.4.5
* Upgrade: Chart.min.js to 2.8.0
= 1.6.07 =
* resolve admin error
= 1.6.06 =
* Added average values under the graph (thanks to cyclinggeorgian)
= 1.6.04 =
* NGG gallery is working
* Getting HR, Cad and Temp working again (thanks to cyclinggeorgian)
* Fix javascript errors
* Fix multiple traks gpx
= 1.6.03 =
* Fix syntax error causing graph not to display (thanks to nickstabler)
= 1.6.02 =
* Resolved errors with start and end icons
= 1.6.01 =
* Removed Gogole maps. Leafletjs instead.
* -- NextGen Gallery is not working, due next gen image format changed -- I'll fix soon
= 1.5.05 =
* renamed javascript functions to avoid collision with other plugins
* reduced chart line thickness
= 1.5.04 =
* fix uom
* fix file not found
= 1.5.03 =
* fix random error
= 1.5.02 =
* Security improvements
= 1.5.01 =
* Improved security
* Included javascript
* Multiple file upload
* Implemented sorting in file list
* Renamed internal function to improve wp compatibility
= 1.5.00 =
* replaced highcharts with chartjs. This is a forced choice due highcharts license issue, view:  https://devfarm.it/wordpress-plugin/wordpress-plugin-directory-notice-wp-gpx-maps-temporarily-disabled/
= 1.3.16 =
* Added Norwegian nb_NO translation (thanks to thordivel)
* Added Japanese ja_JP translation (thanks to dentos)
= 1.3.15 =
* Switched to HTTPS where possible (thanks to delitestudio)
= 1.3.14 =
* Added Thunderforest Api Key on settings: for OpenCycleMap
= 1.3.13 =
* Added google maps api key on settings
* Removed parameter 'sensor' on google maps js
* Added unit of measure of speed for swimmers: min/100 meters
= 1.3.12 =
* Fix incompatibility with Debian PHP7 (thanks to phbaer) https://github.com/devfarm-it/wp-gpx-maps/pull/5
= 1.3.10 =
* Improved german translations (thanks to Konrad) http://tadesse.de/7882/2015-wanderung-ostrov-tisa-ii/
= 1.3.9 =
* Retrieve waypoints in JSON, possibility to add a custom marker (Changed by Michel Selerin)
= 1.3.8 =
* Improved Google Maps visualization
= 1.3.7 =
* NextGen Gallery's Attachment support. Thanks to Stephan Klein (https://klein-gedruckt.de/2015/03/wordpress-plugin-wp-gpx-maps/)
= 1.3.6 =
* Fix: remote file download issue
* Fix: download file link with WPML
* Improved cache with filetime (thanks to David)
= 1.3.5 =
* Fix: Garmin cadence again
* Fix: WP Tabs
= 1.3.4 =
* Fix: Garmin cadence
* Infowindows closing on mouseout
= 1.3.3 =
* Add feet/Nautical Miles units (thanks to elperepat)
* Update OpenStreetMaps Credits
* WP Tabs fix
= 1.3.2 =
* fix: left axis not visible (downgrade highcharts to v3.0.10)
* fix: fullscreen map js error
= 1.3.1 =
* fix: http/https javascript registration
* fix: full screen map css issue
= 1.3.0 =
* Speed improvement
* Rewritten js classes
* Added Temperature chart
* Added HTML5 Gps position (you can now follow the gpx with your mobile phone/tablet/pc)
= 1.2.6 =
* Speed improvement
= 1.2.5 =
* Added Catalan translation, thanks to Edgar
* Updated Spanish translation, thanks to Dani
* Added different types of distance:  Normal, Flat (don't consider altitude) and Climb distance
= 1.2.4 =
* Added Bulgarian translation, thanks to Svilen Savov
* Added possibility to hide the elevation chart
= 1.2.2 =
* Smaller map type selector
* Fix: Google maps exception for NextGen Gallery
= 1.2.1 =
* Fix: NextGen Gallery 1.9 compatibility
= 1.2.0 =
* NextGen Gallery 2 support
* NextGen Gallery Pro support
= 1.1.46 =
* Added meters/miles chart unit of measure
* Added Russian translation, thanks to G.A.P
= 1.1.45 =
* Added nautical miles as distance (Many thanks to Anders)
= 1.1.44 =
* Added Chart zoom feature
* Some small bug fixes
= 1.1.43 =
* Added Portuguese (Brazilian) translation, thanks to André Ramos
* new map: Open Cycle Map - Transport
* new map: Open Cycle Map - Landscape
= 1.1.42 =
* qTranslate compatible
= 1.1.41 =
* Added Polish translation, thanks to Sebastian
* Fix: Spanish translation
* Minor javascript improvement
= 1.1.40 =
* Improved italian translation
* Added grade chart (beta)
= 1.1.39 =
* Added French translation, thanks to Hervé
* Added Nautical Miles per Hour (Knots) unit of measure
= 1.1.38 =
* Fix: garmin gpx cadence and heart rate
* Updated Turkish translation, thanks to Edip
* Added Hungarian translation, thanks to Tami
= 1.1.36 =
* Even Editor and Author users can upload their own gpx. Administrators can see all the administrators gpx. The other users can see only their uploads
= 1.1.35 =
* Fix: In the post list, sometime, the maps was not displaying correctly ( the php rand() function was not working?? )
* Various improvements for multi track gpx. Thanks to GPSracks.tv
* Summary table is now avaiable even without chart. Thanks to David
= 1.1.34 =
* 2 decimals for unit of measure min/km and min/mi
* translation file updated (a couple of phrases added)
* File list reverse order (from the newer to the older)
* nggallery integration: division by zero fixed
= 1.1.33 =
* Decimals reducted to 1 for unit of measure min/km and min/mi
* map zoom and center position is working with waypoints only files
* automatic scale works again (thanks to MArkus)
= 1.1.32 =
* You can exclude cache (slower and not recommended)
* You can decide what show in the summary table
* German translation (thanks to Ali)
= 1.1.31 =
* Fixed fullscreen map image slideshow
= 1.1.30 =
* Multi track gpx support
* Next Gen Gallery images positions derived from date. You can adjust the date with the shortcode attribute dtoffset
* If you set Chart Height (shortcode gheight) = 0 means hide the graph
* Fix: All images should work, independent from browser cache
= 1.1.29 =
* Decimal separator is working with all the browsers
* minutes per mile and minutes per kilometer was wrong
= 1.1.28 =
* Decimal and thousand separator derived from browser language
* Added summary table (see settings): Total distance, Max elevation, Min elevation, Total climbing, Total descent, Average speed
* Added 2 speed units of measure: minutes per mile and minutes per kilometer
= 1.1.26 =
* Multilanguage implementation (only front-end). I've implemented the italian one, I hope somebody will help me with other languages..
* Map Full screen mode (I'm sure it's not working in ie6. don't even ask!)
* Added waypoint custom icon
= 1.1.25 =
* Added possibility to download your gpx
= 1.1.23 =
* Security fix, please update!
= 1.1.22 =
* enable map zoom on scroll wheel (check settings)
* test attributes in get params
= 1.1.21 =
* google maps images fixed (templates with bad css)
* upgrade to google maps 3.9
= 1.1.20 =
* google maps images fixed in <a href="http://wordpress.org/extend/themes/yoko">Yoko theme</a>
= 1.1.19 =
* include jQuery if needed
= 1.1.17 =
* Remove zero values from cadence and heart rate charts
* nextgen gallery improvement
= 1.1.16 =
* Cadence chart (where available)
* minor bug fixes
= 1.1.15 =
* migration from google chart to highcharts. Highcharts are much better than google chart! This is the base for a new serie of improvements. Stay in touch for the next releases!
* heart rate chart (where available)
= 1.1.14 =
* added css to avoid map bars display issue
= 1.1.13 =
* added new types of maps: Open Street Map, Open Cycle Map, Hike & Bike.
* fixed nextgen gallery caching problem
= 1.1.12 =
* nextgen gallery display bug fixes

== Upgrade Notice ==

= 1.18.01 =
Fixes the image lightbox of WordPress not opening in Firefox on pages with a map (classic themes).

= 1.18.00 =
New option: direction arrows along the track.

= 1.17.03 =
Smoother maps with many tracks when the mouse moves over them; the Altitude chart option can be turned off again.

= 1.17.02 =
Large KML and KMZ files no longer run out of memory; MapBox Studio styles with their own terrain work.

= 1.17.01 =
Maps now work in WP Event Manager events; new maxpoints option for very long tracks.

= 1.17.00 =
Very long trips (thousands of kilometres) now work and load fast.

= 1.16.00 =
Map and elevation profile on WP Travel Engine trip pages, from a GPX, FIT, TCX or KML file.

= 1.15.00 =
New GPX Map widget for Elementor, and complete Italian and German translations.

= 1.14.02 =
Works again on WordPress 6.0 to 6.4. Sites still on 1.7 because of the WordPress 6.5 requirement can now update.

= 1.14.01 =
Security fix for the map popups of the Leaflet engine. Update recommended.

= 1.14.00 =
Start, finish and waypoints of every route in the structured data for search engines and AI assistants.

= 1.13.04 =
More realistic total climbing and descent on tracks with noisy GPS elevation.

= 1.13.03 =
Maps no longer load icons from Google (GDPR).

= 1.13.02 =
MapLibre maps saved for offline use work without signal.

= 1.13.01 =
MapLibre and Mapbox maps show the track also when the base map cannot be loaded (offline).

= 1.13.00 =
Mouse wheel zoom in full screen and redesigned map buttons.

= 1.12.01 =
Fixes empty MapLibre maps with the CyclOSM style.

= 1.12.00 =
New map effects for MapLibre and MapBox: fog and sky, shaded relief, height of the 3D terrain.

= 1.11.01 =
Fixes a 404 error in the browser console on the MapLibre maps.

= 1.11.00 =
New free MapLibre maps with 3D terrain, no API key needed, and lighter pages. Your maps keep the engine they use today.

= 1.10.04 =
New plugin name and description, no change to your maps.

= 1.10.03 =
Deactivating the plugin no longer resets its settings.

= 1.10.02 =
More realistic max grade in the summary.

= 1.10.01 =
Clearer labels for the "Reduce GPX" and "Cache" settings, and the settings page can be translated.

= 1.10.00 =
FIT, TCX and KML files, track files in the Media Library, activities for your routes, faster pages (the map code loads only where there is a map), maps that screen readers, search engines and AI assistants can read.

= 1.9.00 =
Security and PHP 8 fixes, new GPX Map block, colored tracks, 3D view, several GPX files in one map. Requires WordPress 6.5 and PHP 7.4. Shortcode parameters can no longer be passed in the page URL.

= 1.8.00 =
Security release: fixes a reflected XSS and PHP 8 errors. Requires WordPress 6.5 and PHP 7.4. Shortcode parameters can no longer be passed in the page URL.
