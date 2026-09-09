<?php
// Front-end: strip WP assets for visitors; keep only Admin Bar assets for logged-in users.
add_action('init', function () {
  if (is_admin() || (function_exists('wp_doing_ajax') && wp_doing_ajax())) return;

  $is_bar = is_user_logged_in() && function_exists('is_admin_bar_showing') && is_admin_bar_showing();

  // --- JS: remove jQuery for visitors; keep it when admin bar is visible (for safety/compat).
  add_action('wp_default_scripts', function (WP_Scripts $scripts) use ($is_bar) {
    if ($is_bar) return;
    foreach (['jquery','jquery-core','jquery-migrate'] as $h) { $scripts->remove($h); }
  }, 0);

  add_action('wp_enqueue_scripts', function () use ($is_bar) {
    if (!$is_bar) {
      foreach (['jquery','jquery-core','jquery-migrate'] as $h) { wp_dequeue_script($h); wp_deregister_script($h); }
    }
  }, 9999);

  // Only strip hard-coded jquery*.js for visitors (don't touch when admin bar is up).
  if (!$is_bar) {
    add_filter('script_loader_tag', function ($tag, $handle, $src) {
      $path = parse_url($src, PHP_URL_PATH);
      return ($path && preg_match('~(?:^|/)(jquery(?:\.min)?\.js)$~i', $path)) ? '' : $tag;
    }, 10, 3);
  }

  // --- CSS: remove WP front-end styles; keep admin-bar + dashicons when bar is visible.
  add_action('wp_enqueue_scripts', function () use ($is_bar) {
    $styles = [
      'wp-block-library','wp-block-library-theme','core-block-supports',
      'global-styles','classic-theme-styles','wp-webfonts','dashicons','admin-bar'
    ];
    // If the admin bar is showing, whitelist its needed styles.
    if ($is_bar) $styles = array_diff($styles, ['admin-bar','dashicons']);
    foreach ($styles as $h) { wp_dequeue_style($h); wp_deregister_style($h); }
  }, 9999);

  // Stop WP from auto-enqueueing these globally.
  if (function_exists('wp_enqueue_global_styles')) remove_action('wp_enqueue_scripts', 'wp_enqueue_global_styles');
  if (function_exists('wp_enqueue_classic_theme_styles')) remove_action('wp_enqueue_scripts', 'wp_enqueue_classic_theme_styles');
  if (function_exists('wp_enqueue_webfonts')) remove_action('wp_enqueue_scripts', 'wp_enqueue_webfonts');

  // Emoji CSS (CSS only).
  remove_action('wp_print_styles', 'print_emoji_styles');
});

// Theme assets (CSS in head, JS in footer). No jQuery dep.
add_action('wp_enqueue_scripts', function () {
  wp_enqueue_script('main', get_template_directory_uri() . '/assets/js/main.min.js', [], null, true);
  wp_enqueue_style('main', get_template_directory_uri() . '/assets/css/main.min.css', [], null);
}, 20);

// WordPress media grids: create lightweight first-frame previews for WebM files.
add_action('wp_enqueue_media', function () {
  if (!is_admin()) return;

  $script_path = get_theme_file_path('/assets/js/media-library-video-preview.js');
  $style_path  = get_theme_file_path('/assets/css/media-library-video-preview.css');

  wp_enqueue_script(
    'lab-romaingranai-media-library-video-preview',
    get_theme_file_uri('/assets/js/media-library-video-preview.js'),
    ['media-views'],
    filemtime($script_path),
    true
  );

  wp_enqueue_style(
    'lab-romaingranai-media-library-video-preview',
    get_theme_file_uri('/assets/css/media-library-video-preview.css'),
    ['media-views'],
    filemtime($style_path)
  );
});

// ACF admin: show an inline preview instead of the generic icon for WebM files.
add_action('acf/input/admin_enqueue_scripts', function () {
  $script_path = get_theme_file_path('/assets/js/acf-video-preview.js');
  $style_path  = get_theme_file_path('/assets/css/acf-video-preview.css');

  wp_enqueue_script(
    'lab-romaingranai-acf-video-preview',
    get_theme_file_uri('/assets/js/acf-video-preview.js'),
    ['acf-input'],
    filemtime($script_path),
    true
  );

  wp_enqueue_style(
    'lab-romaingranai-acf-video-preview',
    get_theme_file_uri('/assets/css/acf-video-preview.css'),
    ['acf-input'],
    filemtime($style_path)
  );
});
