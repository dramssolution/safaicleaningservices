<?php
if (!defined('WP_CLI') || !WP_CLI) { exit; }
$data = json_decode(file_get_contents(__DIR__ . '/content.json'), true, flags: JSON_THROW_ON_ERROR);
foreach ($data['services'] as $service) {
    $page = get_page_by_path('services/' . $service['slug']);
    if (!$page) { WP_CLI::error('Missing service page.'); }
    $blocks = parse_blocks($page->post_content);
    foreach ($blocks as &$block) {
        if ($block['blockName'] === 'core/paragraph' && !str_contains($block['innerHTML'], '<a ')) {
            $block['innerHTML'] = '<p>' . esc_html($service['longDescription']) . '</p>';
            $block['innerContent'] = [$block['innerHTML']];
            break;
        }
    }
    unset($block);
    $content = str_replace('Provision of compliance certification', 'Reporting and any specialist documentation agreed in the quotation', serialize_blocks($blocks));
    $result = wp_update_post(wp_slash(['ID' => $page->ID, 'post_content' => $content, 'post_excerpt' => $service['description']]), true);
    if (is_wp_error($result)) { WP_CLI::error($result->get_error_message()); }
}
foreach ($data['legal'] as $slug => $policy) {
    $page = get_page_by_path($slug);
    if (!$page) { WP_CLI::error('Missing policy page.'); }
    $result = wp_update_post(wp_slash(['ID' => $page->ID, 'post_content' => wp_kses_post($policy['html'])]), true);
    if (is_wp_error($result)) { WP_CLI::error($result->get_error_message()); }
}
WP_CLI::success('Updated staging service wording and policy drafts.');
