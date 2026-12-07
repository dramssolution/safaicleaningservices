<?php
$use_frontend = safai_uses_frontend();
if ($use_frontend) :
    ?>
    <!doctype html>
    <html <?php language_attributes(); ?>>
    <head>
        <meta charset="<?php bloginfo('charset'); ?>">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <?php wp_head(); ?>
    </head>
    <body <?php body_class(); ?>>
        <?php wp_body_open(); ?>
        <script type="application/json" id="safai-wordpress-data"><?php
            echo wp_json_encode(safai_frontend_data(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
        ?></script>
        <div id="root"></div>
        <div id="safai-wordpress-fallback">
    <?php
else :
    get_header();
endif;
?>
<?php if ($use_frontend) { safai_directory_links(); } ?>
<main id="content" class="shell page-content">
    <?php if (have_posts()) : ?>
        <?php while (have_posts()) : the_post(); ?>
            <article <?php post_class(); ?>>
                <?php if (!is_front_page()) : ?>
                    <header class="safai-page-intro">
                        <nav aria-label="Breadcrumb"><a href="<?php echo esc_url(home_url('/')); ?>">Home</a><span aria-hidden="true"> / </span><span aria-current="page"><?php the_title(); ?></span></nav>
                        <h1><?php the_title(); ?></h1>
                    </header>
                <?php endif; ?>
                <?php the_content(); ?>
            </article>
        <?php endwhile; ?>
    <?php else : ?>
        <h1>Page unavailable</h1>
        <p><a href="<?php echo esc_url(home_url('/')); ?>">Back to the homepage</a></p>
    <?php endif; ?>
</main>
<?php if ($use_frontend) : ?>
        </div>
<?php endif; ?>
<?php get_footer(); ?>
