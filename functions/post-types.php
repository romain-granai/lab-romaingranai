<?php

add_action('init', function () {
  $labels = [
    'name'               => 'Projects',
    'singular_name'      => 'Project',
    'menu_name'          => 'Projects',
    'name_admin_bar'     => 'Project',
    'add_new'            => 'Add New',
    'add_new_item'       => 'Add New Project',
    'new_item'           => 'New Project',
    'edit_item'          => 'Edit Project',
    'view_item'          => 'View Project',
    'all_items'          => 'All Projects',
    'search_items'       => 'Search Projects',
    'not_found'          => 'No projects found.',
    'not_found_in_trash' => 'No projects found in Trash.',
  ];

  $args = [
    'labels'             => $labels,
    'public'             => true,
    'show_in_rest'       => true,                 // Gutenberg + REST API
    'has_archive'        => true,
    'rewrite'            => ['slug' => 'projects', 'with_front' => false],
    'menu_icon'          => 'dashicons-portfolio',
    'supports'           => ['title', 'editor', 'thumbnail', 'excerpt', 'revisions'],
    'hierarchical'       => false,
  ];

  register_post_type('project', $args);
});