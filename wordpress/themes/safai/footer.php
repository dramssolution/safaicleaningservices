<?php
$pages = safai_page_directory();
$services = get_page_by_path('services');
?>
<footer class="safai-site-footer">
    <div class="safai-site-footer-inner">
        <div class="safai-site-footer-columns">
            <section aria-label="About Safai">
                <a class="safai-site-footer-brand" href="<?php echo esc_url(home_url('/')); ?>">Safai Cleaning Services</a>
                <p>Residential and commercial cleaning enquiries.</p>
                <p>Safai Services Ltd · Company no. 16791702</p>
            </section>
            <nav aria-label="Footer page links">
                <h2>Explore Safai</h2>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
                    <?php foreach ($pages as $page) : ?>
                        <li><a href="<?php echo esc_url($page['url']); ?>"><?php echo esc_html($page['title']); ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </nav>
            <?php if ($services && $services->post_status === 'publish') : ?>
                <nav aria-label="Footer cleaning services">
                    <h2>Cleaning services</h2>
                    <ul>
                        <?php foreach (get_pages(['parent' => $services->ID, 'sort_column' => 'menu_order,post_title']) as $service) : ?>
                            <li><a href="<?php echo esc_url(get_permalink($service)); ?>"><?php echo esc_html(get_the_title($service)); ?></a></li>
                        <?php endforeach; ?>
                    </ul>
                </nav>
            <?php endif; ?>
            <section aria-label="Contact Safai">
                <h2>Contact</h2>
                <ul>
                    <li><a href="tel:+447821541835">07821 541835</a></li>
                    <li><a href="mailto:info@safaicleaningservices.co.uk">info@safaicleaningservices.co.uk</a></li>
                    <li><a href="https://wa.me/447821541835">Message us on WhatsApp</a></li>
                    <li><a href="https://maps.google.com/?q=128+City+Road+London+EC1V+2NX">Registered office: 128 City Road, London, EC1V 2NX</a></li>
                </ul>
            </section>
        </div>
        <div class="safai-site-footer-bottom">
            <p>© <?php echo esc_html(wp_date('Y')); ?> Safai Services Ltd</p>
            <nav aria-label="Policies">
                <?php wp_nav_menu(['theme_location' => 'footer', 'container' => false, 'depth' => 1, 'fallback_cb' => false]); ?>
            </nav>
        </div>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
