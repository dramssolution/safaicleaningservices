<?php get_header(); ?>
<main id="content" class="shell page-content">
    <?php if (have_posts()) : ?>
        <?php while (have_posts()) : the_post(); ?>
            <article <?php post_class(); ?>>
                <?php if (!is_front_page()) : ?>
                    <h1><?php the_title(); ?></h1>
                <?php endif; ?>
                <?php the_content(); ?>
            </article>
        <?php endwhile; ?>
    <?php else : ?>
        <h1>Page unavailable</h1>
        <p><a href="<?php echo esc_url(home_url('/')); ?>">Back to the homepage</a></p>
    <?php endif; ?>
</main>
<?php get_footer(); ?>
