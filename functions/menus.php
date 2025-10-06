<?php

// Ajout du menu principal
function lab_romaingranai_register_my_menu() {
	register_nav_menus( array(
		'primary'	=> __( 'Main Navigation', 'romaingranai' )
	));
}
add_action( 'after_setup_theme', 'lab_romaingranai_register_my_menu' );
