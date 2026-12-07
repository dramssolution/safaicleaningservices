<?php

if (!defined('ABSPATH')) {
    exit;
}

function safai_page_directory(): array
{
    $pages = [];
    foreach (['services', 'about', 'coverage', 'faq', 'testimonials', 'contact'] as $slug) {
        $page = get_page_by_path($slug);
        if ($page && $page->post_status === 'publish') {
            $pages[$slug] = ['title' => get_the_title($page), 'url' => get_permalink($page)];
        }
    }
    return $pages;
}

function safai_directory_links(): void
{
    $pages = safai_page_directory();
    if (!$pages) {
        return;
    }
    echo '<nav class="site-nav shell" aria-label="Site pages"><ul>';
    foreach ($pages as $page) {
        printf('<li><a href="%s">%s</a></li>', esc_url($page['url']), esc_html($page['title']));
    }
    echo '</ul></nav>';
}

function safai_external_seo_active(): bool
{
    return defined('WPSEO_VERSION') || defined('RANK_MATH_VERSION') || defined('AIOSEO_VERSION')
        || defined('SEOPRESS_VERSION') || defined('THE_SEO_FRAMEWORK_VERSION');
}

add_filter('document_title_parts', function (array $parts): array {
    if (is_front_page() && !safai_external_seo_active()) {
        $parts['title'] = 'Safai Cleaning Services';
        $parts['tagline'] = 'Home and Commercial Cleaning';
    }
    return $parts;
});

add_action('wp_head', function (): void {
    if (!is_page() || is_preview() || safai_external_seo_active()) {
        return;
    }

    $page = get_queried_object();
    if (post_password_required($page)) {
        return;
    }

    $descriptions = [
        'services' => 'Explore Safai’s home and commercial cleaning services, from deep cleaning and end-of-tenancy cleaning to workplace and post-construction cleans.',
        'about' => 'Learn about Safai Services Ltd and how we agree the work, access requirements and schedule for residential and commercial cleaning.',
        'coverage' => 'See the areas listed by Safai Cleaning Services and ask about availability for your postcode, property and preferred date.',
        'faq' => 'Read answers about cleaning quotes, bookings, products, staff checks and what to do if you have a concern about your clean.',
        'testimonials' => 'Share feedback about your Safai cleaning service and find the right contact for a booking concern.',
        'contact' => 'Request a Safai cleaning quote by form, phone, email or WhatsApp. Share your postcode, cleaning requirements and preferred date.',
        'privacy-policy' => 'Learn how Safai Services Ltd handles website enquiries, contact information and your privacy rights.',
        'terms-of-service' => 'Read Safai’s website terms for cleaning quotes, booking requests and service scope.',
        'cookie-policy' => 'Learn how the Safai website stores choices and loads optional third-party content.',
    ];
    $description = is_front_page()
        ? 'Request a quote from Safai for residential and commercial cleaning. Explore services and check availability for your postcode.'
        : ($descriptions[get_page_uri($page)] ?? $page->post_excerpt);
    $description = trim(wp_strip_all_tags($description, true));
    $canonical = wp_get_canonical_url($page);
    $title = wp_get_document_title();
    $tags = [
        ['property', 'og:title', $title],
        ['property', 'og:type', 'website'],
        ['property', 'og:url', $canonical],
        ['property', 'og:site_name', 'Safai Cleaning Services'],
        ['name', 'twitter:card', 'summary'],
    ];
    if ($description !== '') {
        $tags[] = ['name', 'description', $description];
        $tags[] = ['property', 'og:description', $description];
    }
    $image = get_the_post_thumbnail_url($page, 'large')
        ?: wp_get_attachment_image_url((int) get_theme_mod('custom_logo'), 'full');
    if ($image) {
        $tags[] = ['property', 'og:image', $image];
    }
    foreach ($tags as [$attribute, $name, $value]) {
        printf("<meta %s=\"%s\" content=\"%s\">\n", esc_attr($attribute), esc_attr($name), esc_attr($value));
    }

    $organization = [
        '@type' => 'Organization',
        '@id' => home_url('/#organization'),
        'name' => 'Safai Cleaning Services',
        'legalName' => 'Safai Services Ltd',
        'url' => home_url('/'),
        'telephone' => '+447821541835',
        'email' => 'info@safaicleaningservices.co.uk',
    ];
    $graph = [$organization];
    $services = get_page_by_path('services');
    if ($services && (int) $page->post_parent === $services->ID) {
        $graph[] = [
            '@type' => 'Service',
            'name' => get_the_title($page),
            'description' => $description,
            'url' => $canonical,
            'provider' => ['@id' => $organization['@id']],
        ];
        $items = [
            ['Home', home_url('/')],
            [get_the_title($services), get_permalink($services)],
            [get_the_title($page), $canonical],
        ];
        $graph[] = [
            '@type' => 'BreadcrumbList',
            'itemListElement' => array_map(static fn ($item, $index) => [
                '@type' => 'ListItem', 'position' => $index + 1, 'name' => $item[0], 'item' => $item[1],
            ], $items, array_keys($items)),
        ];
    }
    echo '<script type="application/ld+json">';
    echo wp_json_encode(['@context' => 'https://schema.org', '@graph' => $graph], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
    echo "</script>\n";
});
