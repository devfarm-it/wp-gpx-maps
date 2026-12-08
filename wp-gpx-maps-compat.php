<?php
/**
 * Maps inside content that another plugin filters with wp_kses() after running the shortcodes.
 *
 * WP Event Manager prints the event description with wp_kses( do_shortcode( ... ) ): the <script> and <canvas> of the
 * map are removed and their text (the map code and the structured data) is shown on the page instead of the map.
 * Allowing scripts in that wp_kses() call would be unsafe (visitors can submit events), so the map is printed outside
 * of it: the shortcode leaves an empty placeholder in the content, and the map is printed right after the description
 * (or at the end of the page) and moved into the placeholder.
 *
 * @package WP-GPX-Maps
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_filter( 'wpgpxmaps_map_html', 'wpgpxmaps_defer_map_html', 1000, 3 );
add_action( 'single_event_overview_end', 'wpgpxmaps_print_deferred_maps' );
add_action( 'wp_footer', 'wpgpxmaps_print_deferred_maps', 5 );

/**
 * Filters that run shortcodes in content that is then passed through wp_kses().
 */
function wpgpxmaps_kses_content_filters() {
	/**
	 * Filters the content filters of other plugins whose output goes through wp_kses() after the shortcodes run:
	 * a map rendered while one of them runs is printed outside of the content and moved into place.
	 *
	 * @param string[] $filters Filter names, 'wpem_the_content' (WP Event Manager) by default.
	 */
	return (array) apply_filters( 'wpgpxmaps_kses_content_filters', array( 'wpem_the_content' ) );
}

/**
 * Maps waiting to be printed outside of the filtered content.
 *
 * @param string|null $id   Map id, to add a map.
 * @param string|null $html Map HTML.
 * @return array id => HTML of the maps added and not printed yet.
 */
function wpgpxmaps_deferred_maps( $id = null, $html = null ) {
	static $maps = array();
	if ( null !== $id ) {
		$maps[ $id ] = $html;
	}
	$list = $maps;
	if ( null === $id ) {
		$maps = array();
	}
	return $list;
}

/**
 * Inside a content filter listed in wpgpxmaps_kses_content_filters(): an empty placeholder instead of the map.
 *
 * @param string $output Map HTML.
 * @param array  $attr   Shortcode attributes.
 * @param string $id     Map id.
 * @return string
 */
function wpgpxmaps_defer_map_html( $output, $attr, $id ) {
	foreach ( wpgpxmaps_kses_content_filters() as $filter ) {
		if ( doing_filter( $filter ) ) {
			wpgpxmaps_deferred_maps( (string) $id, $output );
			return '<div class="wpgpxmaps-deferred" id="wpgpxmaps-deferred-' . esc_attr( $id ) . '"></div>';
		}
	}
	return $output;
}

/**
 * Print the deferred maps and move each one into its placeholder.
 */
function wpgpxmaps_print_deferred_maps() {
	foreach ( wpgpxmaps_deferred_maps() as $id => $html ) {
		$source = 'wpgpxmaps-deferred-source-' . $id;
		echo '<div id="' . esc_attr( $source ) . '">' . $html . '</div>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- the map HTML built and escaped by wpgpxmaps_handle_shortcodes().
		echo '<script>(function(){var p=document.getElementById(' . wp_json_encode( 'wpgpxmaps-deferred-' . $id ) . '),s=document.getElementById(' . wp_json_encode( $source ) . ');if(!s){return;}if(p){while(s.firstChild){p.parentNode.insertBefore(s.firstChild,p);}p.parentNode.removeChild(p);s.parentNode.removeChild(s);}})();</script>' . "\n";
	}
}
