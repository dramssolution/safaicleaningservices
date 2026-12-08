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
        <nav class="site-nav safai-desktop-nav" aria-label="Main navigation">
            <?php wp_nav_menu(['theme_location' => 'primary', 'container' => false, 'depth' => 1]); ?>
        </nav>
        <a class="safai-button safai-header-quote" href="<?php echo esc_url(home_url('/contact/')); ?>">Free quote</a>
        <details class="safai-mobile-nav">
            <summary>Menu</summary>
            <nav class="site-nav" aria-label="Mobile navigation">
                <?php wp_nav_menu(['theme_location' => 'primary', 'container' => false, 'depth' => 1]); ?>
                <a class="safai-mobile-quote" href="<?php echo esc_url(home_url('/contact/')); ?>">Get a free quote</a>
            </nav>
        </details>
    </div>
</header>
