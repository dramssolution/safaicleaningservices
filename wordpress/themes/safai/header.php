<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#content">Skip to content</a>
<header class="site-header">
    <div class="shell">
        <a class="brand" href="<?php echo esc_url(home_url('/')); ?>">
            <?php
            $logo = (int) get_theme_mod('custom_logo');
            if ($logo) {
                echo wp_get_attachment_image($logo, 'medium', false, ['alt' => get_bloginfo('name')]);
            } else {
                bloginfo('name');
            }
            ?>
        </a>
        <nav class="site-nav" aria-label="Main navigation">
            <?php wp_nav_menu(['theme_location' => 'primary', 'container' => false, 'depth' => 1]); ?>
        </nav>
        <a class="safai-button" href="<?php echo esc_url(home_url('/contact/')); ?>">Get a quote</a>
    </div>
</header>
