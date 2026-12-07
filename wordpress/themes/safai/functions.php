<?php
if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('editor-styles');
    add_editor_style('style.css');
    register_nav_menus(['primary' => 'Header', 'footer' => 'Footer']);
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('safai', get_stylesheet_uri(), [], wp_get_theme()->get('Version'));
});

add_action('wp_head', function () {
    if (is_front_page() && !defined('WPSEO_VERSION') && !defined('RANK_MATH_VERSION')) {
        echo '<meta name="description" content="Professional residential and commercial cleaning in London, Bedfordshire, the Midlands and surrounding areas. Request a quote from Safai Cleaning Services Ltd.">' . "\n";
    }
});
