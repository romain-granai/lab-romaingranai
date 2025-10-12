<?php
// // Définition du textdomain
	load_theme_textdomain( 'lab-romaingranai' );

// Gestion du <title> par WP
	add_theme_support( 'title-tag' );

// // Ajout de formats d'image
// 	// add_image_size( 'actus-thumb', 451, 400, true );

// // Suppression de l'utilisation des étiquettes / tags de WP
function lab_romaingranai_unregister_tags() {
	unregister_taxonomy_for_object_type( 'post_tag', 'post' );
}
add_action( 'init', 'lab_romaingranai_unregister_tags' );

// Add SVG support

/* Autoriser les fichiers SVG */
function wpc_mime_types($mimes) {
	$mimes['svg'] = 'image/svg+xml';
	return $mimes;
}
add_filter('upload_mimes', 'wpc_mime_types');

add_action('acf/init', function () {
	// ACF - Activation des Options Page
	if( function_exists('acf_add_options_page') ) {
		acf_add_options_page(array(
			'page_title' 	=> 'Theme options',
			'menu_title'	=> 'Theme options',
			'menu_slug' 	=> 'theme-general-settings',
			'capability'	=> 'edit_posts',
			'redirect'		=> false
		));
	}
});