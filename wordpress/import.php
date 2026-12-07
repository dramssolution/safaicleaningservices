<?php
/**
 * Run after activating the Safai theme and enquiries plugin on a new WordPress site:
 * wp eval-file /absolute/path/to/wordpress/import.php
 */

if (!defined('WP_CLI') || !WP_CLI) {
    exit;
}

require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/image.php';

function safai_import_block(string $type, string $html, array $attrs = []): string
{
    return get_comment_delimited_block_content('core/' . $type, $attrs, $html) . "\n\n";
}

function safai_import_heading(string $text, int $level = 2): string
{
    return safai_import_block('heading', "<h$level class=\"wp-block-heading\">" . esc_html($text) . "</h$level>", $level === 2 ? [] : ['level' => $level]);
}

function safai_import_paragraph(string $html): string
{
    return safai_import_block('paragraph', "<p>$html</p>");
}

function safai_import_link(string $url, string $text): string
{
    return '<a href="' . esc_url($url) . '">' . esc_html($text) . '</a>';
}

function safai_import_group(string $content, string $class = '', string $anchor = ''): string
{
    $classes = trim('wp-block-group ' . $class);
    $attrs = array_filter(['className' => $class, 'anchor' => $anchor]);
    $id = $anchor ? ' id="' . esc_attr($anchor) . '"' : '';
    return safai_import_block('group', '<div' . $id . ' class="' . esc_attr($classes) . '">' . $content . '</div>', $attrs);
}

function safai_import_list(array $items, bool $ordered = false, string $class = ''): string
{
    $tag = $ordered ? 'ol' : 'ul';
    $list = '';
    foreach ($items as $item) {
        $list .= safai_import_block('list-item', '<li>' . esc_html($item) . '</li>');
    }
    return safai_import_block('list', '<' . $tag . ' class="' . esc_attr(trim('wp-block-list ' . $class)) . '">' . $list . '</' . $tag . '>', array_filter(['ordered' => $ordered, 'className' => $class]));
}

function safai_import_image(string $url, string $alt, string $class = ''): string
{
    $id = attachment_url_to_postid($url);
    if (!$id) {
        $existing = get_posts([
            'post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => 1,
            'meta_key' => '_source_url', 'meta_value' => $url, 'fields' => 'ids',
        ]);
        $id = $existing[0] ?? 0;
    }
    if (!$id) {
        $temp = download_url($url, 25);
        if (is_wp_error($temp)) {
            WP_CLI::error('Image download failed for ' . $alt . ': ' . $temp->get_error_message());
        }
        $mime = wp_get_image_mime($temp);
        $extensions = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
        if (!isset($extensions[$mime])) {
            unlink($temp);
            WP_CLI::error('Unexpected image format for ' . $alt);
        }
        $id = media_handle_sideload(['name' => sanitize_title($alt) . '.' . $extensions[$mime], 'tmp_name' => $temp], 0, $alt);
        if (is_wp_error($id)) {
            if (is_file($temp)) {
                unlink($temp);
            }
            WP_CLI::error('Image import failed for ' . $alt . ': ' . $id->get_error_message());
        }
        update_post_meta($id, '_source_url', $url);
        update_post_meta($id, '_wp_attachment_image_alt', $alt);
    }
    $src = wp_get_attachment_image_url($id, 'large');
    $attrs = ['id' => $id, 'sizeSlug' => 'large', 'linkDestination' => 'none'];
    if ($class) {
        $attrs['className'] = $class;
    }
    return safai_import_block('image', '<figure class="' . esc_attr(trim('wp-block-image size-large ' . $class)) . '"><img src="' . esc_url($src) . '" alt="' . esc_attr($alt) . '" class="wp-image-' . (int) $id . '"/></figure>', $attrs);
}

function safai_import_brand_asset(string $filename, string $title): int
{
    $matches = get_posts([
        'post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => 1,
        'meta_key' => '_safai_brand_asset', 'meta_value' => $filename, 'fields' => 'ids',
    ]);
    if ($matches) {
        return (int) $matches[0];
    }

    $source = __DIR__ . '/branding/' . $filename;
    $temp = wp_tempnam($filename);
    if (!$temp || !copy($source, $temp)) {
        if ($temp) {
            unlink($temp);
        }
        WP_CLI::error('Could not read the Safai brand asset ' . $filename . '.');
    }

    $id = media_handle_sideload(['name' => $filename, 'tmp_name' => $temp], 0, $title);
    if (is_wp_error($id)) {
        if (is_file($temp)) {
            unlink($temp);
        }
        WP_CLI::error('Could not import ' . $filename . ': ' . $id->get_error_message());
    }

    update_post_meta($id, '_safai_brand_asset', $filename);
    update_post_meta($id, '_wp_attachment_image_alt', $title);
    return $id;
}

function safai_import_page(string $slug, string $title, string $content, int $parent = 0, int $order = 0, string $status = 'publish'): int
{
    $parent_path = $parent ? get_page_uri($parent) . '/' : '';
    $existing = get_page_by_path($parent_path . $slug);
    if ($existing && get_post_meta($existing->ID, '_safai_imported_page', true)) {
        return $existing->ID;
    }
    if ($existing) {
        require_once ABSPATH . 'wp-admin/includes/class-wp-privacy-policy-content.php';
        $default_privacy_page = $slug === 'privacy-policy'
            && $existing->post_status === 'draft'
            && $existing->ID === (int) get_option('wp_page_for_privacy_policy')
            && $existing->post_content === WP_Privacy_Policy_Content::get_default_content();
        if (!$default_privacy_page) {
            WP_CLI::error('A page already uses ' . $parent_path . $slug . '. Review the page before importing.');
        }
    }
    $id = wp_insert_post(wp_slash([
        'ID' => $existing->ID ?? 0,
        'post_type' => 'page', 'post_status' => $status, 'post_name' => $slug, 'post_title' => $title,
        'post_content' => $content, 'post_parent' => $parent, 'menu_order' => $order,
        'meta_input' => ['_safai_imported_page' => 1],
    ]), true);
    if (is_wp_error($id)) {
        WP_CLI::error($id->get_error_message());
    }
    return $id;
}

function safai_import_menu(string $name, array $items): int
{
    $existing = wp_get_nav_menu_object($name);
    $id = $existing ? $existing->term_id : wp_create_nav_menu($name);
    if (is_wp_error($id)) {
        WP_CLI::error($id->get_error_message());
    }
    $existing_items = wp_get_nav_menu_items($id) ?: [];
    foreach ($items as $title => $target) {
        $present = array_filter($existing_items, static fn ($item) => is_int($target)
            ? (int) $item->object_id === $target && $item->object === 'page'
            : $item->url === $target);
        if ($present) {
            continue;
        }
        $details = is_int($target)
            ? ['menu-item-object-id' => $target, 'menu-item-object' => 'page', 'menu-item-type' => 'post_type']
            : ['menu-item-url' => $target, 'menu-item-title' => $title];
        $previous_anchor = ['About' => '/#about', 'Coverage' => '/#areas', 'FAQ' => '/#faq'][$title] ?? null;
        $item_id = 0;
        if ($previous_anchor && is_int($target)) {
            foreach ($existing_items as $item) {
                if ($item->object === 'custom' && $item->url === home_url($previous_anchor)) {
                    $item_id = $item->ID;
                    $details['menu-item-position'] = $item->menu_order;
                    break;
                }
            }
        }
        $result = wp_update_nav_menu_item($id, $item_id, $details + ['menu-item-title' => $title, 'menu-item-status' => 'publish']);
        if (is_wp_error($result)) {
            WP_CLI::error($result->get_error_message());
        }
    }
    return (int) $id;
}

if (get_stylesheet() !== 'safai' || !shortcode_exists('safai_enquiry')) {
    WP_CLI::error('Activate the Safai theme and Safai Enquiries plugin before importing.');
}

$data = json_decode(file_get_contents(__DIR__ . '/content.json'), true, flags: JSON_THROW_ON_ERROR);
global $wp_rewrite;
$wp_rewrite->set_permalink_structure('/%postname%/');
$contact = home_url('/contact/');
$services_page = safai_import_page('services', 'Cleaning services', '');
$cards = '';
$service_links = [];
foreach ($data['services'] as $order => $service) {
    $title = $service['title'];
    $image = safai_import_image($service['image'], $title);
    $details = safai_import_paragraph(esc_html($service['longDescription']))
        . safai_import_image($service['image'], $title, 'safai-detail-image')
        . safai_import_heading('What’s included') . safai_import_list($service['tasks'])
        . safai_import_paragraph(safai_import_link($contact, 'Request a quote'));
    $id = safai_import_page($service['slug'], $title, $details, $services_page, $order);
    $service_content = get_post_field('post_content', $id);
    $updated_service = str_replace('href="' . esc_url(home_url('/#contact')) . '"', 'href="' . esc_url($contact) . '"', $service_content);
    if (!str_contains($updated_service, 'id="service-planning"')) {
        $updated_service .= safai_import_group(
            safai_import_heading('What to tell us before booking') . safai_import_list($service['planning']),
            'safai-section safai-callout',
            'service-planning'
        );
    }
    if ($updated_service !== $service_content) {
        $result = wp_update_post(wp_slash(['ID' => $id, 'post_content' => $updated_service]), true);
        if (is_wp_error($result)) {
            WP_CLI::error($result->get_error_message());
        }
    }
    if (get_post_field('post_excerpt', $id) === '') {
        $update = wp_update_post(wp_slash(['ID' => $id, 'post_excerpt' => $service['description']]), true);
        if (is_wp_error($update)) {
            WP_CLI::error($update->get_error_message());
        }
    }
    $url = get_permalink($id);
    $service_links[home_url('/?page_id=' . $id)] = $url;
    $cards .= safai_import_group($image . safai_import_heading($title, 3) . safai_import_paragraph(esc_html($service['description']))
        . safai_import_paragraph(safai_import_link($url, 'Explore ' . $title)), 'safai-card');
}
if (get_post_field('post_content', $services_page) === '') {
    $result = wp_update_post(wp_slash(['ID' => $services_page, 'post_content' =>
        safai_import_paragraph('Choose a cleaning service for your home, workplace or property.') . safai_import_group($cards, 'safai-grid')]), true);
    if (is_wp_error($result)) {
        WP_CLI::error($result->get_error_message());
    }
}

$hero = safai_import_group(
    safai_import_group(safai_import_heading('Professional cleaning for homes and businesses', 1)
        . safai_import_paragraph('Safai Cleaning Services Ltd provides one-off and regular cleaning across London and surrounding regions.')
        . safai_import_block('buttons', '<div class="wp-block-buttons">' .
            safai_import_block('button', '<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/contact/">Get a free quote</a></div>')
            . safai_import_block('button', '<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="tel:+447821541835">Call 07821 541835</a></div>', ['className' => 'is-style-outline']) . '</div>'))
    . safai_import_image($data['assets']['hero'], 'Safai professional cleaning services'),
    'safai-hero'
);

$about = safai_import_group(
    safai_import_group(safai_import_heading('About Safai Cleaning Services Ltd')
        . safai_import_paragraph('We clean homes, offices, hotels and properties after construction. Tell us what you need and we’ll agree a cleaning plan that fits your property and schedule.')
        . safai_import_paragraph('Registered in the UK. Company number 16791702.'))
    . safai_import_image($data['assets']['about'], 'Professional cleaner working in a kitchen'),
    'safai-section safai-split',
    'about'
);

$services = safai_import_group(safai_import_heading('Cleaning services') . safai_import_group($cards, 'safai-grid'), 'safai-section', 'services');
$steps = safai_import_group(safai_import_heading('How it works') . safai_import_list([
    'Tell us about your property and request a free quote.',
    'Agree the scope and confirm a date with our team.',
    'We carry out the clean and check the agreed work before we finish.',
], true), 'safai-section');
$areas = safai_import_group(safai_import_heading('Areas we cover') . safai_import_list(array_column($data['areas'], 0), false, 'safai-areas'), 'safai-section safai-callout', 'areas');

$questions = '';
foreach ($data['faq'] as $item) {
    $questions .= safai_import_block('details', '<details class="wp-block-details"><summary>' . esc_html($item['question']) . '</summary>'
        . safai_import_paragraph(esc_html($item['answer'])) . '</details>');
}
$faq = safai_import_group(safai_import_heading('Frequently asked questions') . $questions, 'safai-section', 'faq');

$enquiry = safai_import_group(safai_import_heading('Request a quote')
    . safai_import_paragraph('Call ' . safai_import_link('tel:+447821541835', '07821 541835') . ', email '
        . safai_import_link('mailto:info@safaicleaningservices.co.uk', 'info@safaicleaningservices.co.uk') . ' or '
        . safai_import_link('https://wa.me/447821541835', 'message us on WhatsApp') . '.')
    . safai_import_paragraph('Registered office: ' . safai_import_link('https://maps.google.com/?q=128+City+Road+London+EC1V+2NX', '128 City Road, London, EC1V 2NX') . '.')
    . safai_import_block('shortcode', '[safai_enquiry]'), 'safai-section', 'contact');

safai_import_page('about', 'About Safai Cleaning Services', $about . $steps);
safai_import_page('coverage', 'Cleaning Service Areas', safai_import_paragraph('Tell us your postcode, preferred date and the type of cleaning you need so we can confirm availability.') . $areas);
safai_import_page('faq', 'Cleaning FAQs', $faq);
safai_import_page('contact', 'Contact Safai and Request a Quote', $enquiry);

$testimonials = safai_import_page('testimonials', 'Customer Testimonials',
    safai_import_paragraph('Have you booked a clean with Safai? We welcome feedback about the service you received.')
    . safai_import_heading('Share your feedback')
    . safai_import_paragraph('Tell us which service you booked, how it went and what we could improve. Please mention whether you’re happy for us to share your comments.')
    . safai_import_paragraph(safai_import_link('mailto:info@safaicleaningservices.co.uk?subject=Safai%20customer%20feedback', 'Email your feedback'))
    . safai_import_paragraph('For a concern about your booking, ' . safai_import_link(home_url('/contact/'), 'contact the Safai team') . ' directly.'));

$page_details = [
    'services' => [
        'Choosing a cleaning service',
        'For a home, start with the rooms and tasks you want covered. For a workplace, tell us the premises type, access hours and preferred cleaning frequency. For specialist work, please include the surface, equipment or site conditions you need us to consider.',
    ],
    'about' => [
        'Who we work with',
        'We take enquiries from households, office managers, landlords, tenants and hospitality teams. Safai Services Ltd trades as Safai Cleaning Services. Our registered office is at 128 City Road, London, EC1V 2NX.',
    ],
    'coverage' => [
        'What we need to confirm coverage',
        'Send your postcode, property type and the service you need. We use those details to confirm availability and discuss access, timing and the work to include.',
    ],
    'faq' => [
        'What information should I send with my enquiry?',
        'Include your postcode, the rooms or areas to clean, any access or parking instructions and your preferred date. Tell us if you need a one-off visit or a regular service.',
    ],
];
foreach ($page_details as $slug => [$heading, $copy]) {
    $page = get_page_by_path($slug);
    $anchor = 'safai-' . $slug . '-details';
    if (str_contains($page->post_content, 'id="' . $anchor . '"')) {
        continue;
    }
    $details = safai_import_group(
        safai_import_heading($heading) . safai_import_paragraph(esc_html($copy))
        . safai_import_paragraph(safai_import_link($contact, 'Request a quote')),
        'safai-section safai-callout',
        $anchor
    );
    $result = wp_update_post(wp_slash([
        'ID' => $page->ID,
        'post_content' => $page->post_content . $details,
    ]), true);
    if (is_wp_error($result)) {
        WP_CLI::error($result->get_error_message());
    }
}

$home = safai_import_page('home', 'Safai Cleaning Services Ltd', $hero);
$home_content = get_post_field('post_content', $home);
$home_blocks = array_filter(parse_blocks($home_content), static function (array $block): bool {
    return !in_array($block['attrs']['anchor'] ?? '', ['services', 'about', 'areas', 'faq', 'contact'], true);
});
$home_overview = str_replace('href="#contact"', 'href="/contact/"', serialize_blocks($home_blocks));
if ($home_overview !== $home_content) {
    $result = wp_update_post(wp_slash(['ID' => $home, 'post_content' => $home_overview]), true);
    if (is_wp_error($result)) {
        WP_CLI::error($result->get_error_message());
    }
}

$links = [];
foreach ($service_links as $previous => $current) {
    $links['href="' . esc_url($previous) . '"'] = 'href="' . esc_url($current) . '"';
}
foreach ([$home, $services_page] as $page_id) {
    $content = get_post_field('post_content', $page_id);
    $updated = strtr($content, $links);
    if ($updated !== $content) {
        $result = wp_update_post(wp_slash(['ID' => $page_id, 'post_content' => $updated]), true);
        if (is_wp_error($result)) {
            WP_CLI::error($result->get_error_message());
        }
    }
}
$policies = [];
foreach ($data['legal'] as $slug => $policy) {
    preg_match_all('~<(h2|p|ul)>(.*?)</\\1>~s', $policy['html'], $blocks, PREG_SET_ORDER);
    $content = '';
    foreach ($blocks as [, $tag, $inner]) {
        if ($tag === 'p') {
            $content .= safai_import_paragraph(wp_kses_post($inner));
        } elseif ($tag === 'h2') {
            $content .= safai_import_heading($inner);
        } else {
            preg_match_all('~<li>(.*?)</li>~s', $inner, $items);
            $content .= safai_import_list(array_map('wp_strip_all_tags', $items[1]));
        }
    }
    $policies[$policy['title']] = safai_import_page($slug, $policy['title'], $content);
}
$reviews = '';
foreach ($data['reviews'] as $review) {
    $reviews .= safai_import_heading($review['name'] . ' · ' . $review['role'])
        . safai_import_paragraph(esc_html($review['text']));
}
safai_import_page('customer-reviews', 'Customer reviews', $reviews, 0, 0, 'draft');

update_option('show_on_front', 'page');
update_option('page_on_front', $home);
update_option('wp_page_for_privacy_policy', $policies['Privacy Policy']);
set_theme_mod('nav_menu_locations', [
    'primary' => safai_import_menu('Safai header', [
        'Home' => home_url('/'), 'Services' => $services_page, 'About' => get_page_by_path('about')->ID,
        'Coverage' => get_page_by_path('coverage')->ID, 'FAQ' => get_page_by_path('faq')->ID,
        'Testimonials' => $testimonials, 'Contact' => get_page_by_path('contact')->ID,
    ]),
    'footer' => safai_import_menu('Safai policies', $policies),
]);
$logo = (int) get_theme_mod('custom_logo');
if (!$logo || get_post_meta($logo, '_source_url', true) === $data['assets']['logo']) {
    set_theme_mod('custom_logo', safai_import_brand_asset('safai-website-header.webp', 'Safai Cleaning Services Ltd'));
}
if (!get_option('site_icon')) {
    update_option('site_icon', safai_import_brand_asset('safai-wordpress-site-icon.png', 'Safai site icon'));
}
flush_rewrite_rules(false);
WP_CLI::success('Imported the Safai pages, service routes, images and menus.');
