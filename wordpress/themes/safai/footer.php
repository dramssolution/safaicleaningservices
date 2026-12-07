<footer class="site-footer">
    <div class="shell">
        <p>© <?php echo esc_html(wp_date('Y')); ?> <?php bloginfo('name'); ?></p>
        <nav class="site-nav" aria-label="Policies">
            <?php wp_nav_menu(['theme_location' => 'footer', 'container' => false, 'depth' => 1, 'fallback_cb' => false]); ?>
        </nav>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
