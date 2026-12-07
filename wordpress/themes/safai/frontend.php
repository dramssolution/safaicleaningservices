<?php

if (!defined('ABSPATH')) {
    exit;
}

function safai_frontend_asset(): array
{
    static $manifest;
    if ($manifest === null) {
        $path = get_theme_file_path('frontend/.vite/manifest.json');
        $manifest = is_readable($path) ? json_decode(file_get_contents($path), true) : [];
    }
    return $manifest['index.html'] ?? [];
}

function safai_uses_frontend(): bool
{
    if (!is_page() || !safai_frontend_asset()) {
        return false;
    }

    $page = get_queried_object();
    $services = get_page_by_path('services');
    return is_front_page()
        || in_array($page->post_name, ['contact', 'privacy-policy', 'terms-of-service', 'cookie-policy'], true)
        || ($services && (int) $page->post_parent === $services->ID);
}

function safai_frontend_services(): array
{
    $parent = get_page_by_path('services');
    if (!$parent) {
        return [];
    }

    $result = [];
    foreach (get_pages(['parent' => $parent->ID, 'sort_column' => 'menu_order,post_title']) as $page) {
        $description = '';
        $image = get_the_post_thumbnail_url($page, 'full') ?: '';
        $tasks = [];
        $planning = [];
        foreach (parse_blocks($page->post_content) as $block) {
            if (($block['attrs']['anchor'] ?? '') === 'service-planning') {
                foreach ($block['innerBlocks'] as $inner) {
                    if ($inner['blockName'] === 'core/list') {
                        $planning = array_map(
                            static fn ($item) => wp_specialchars_decode(wp_strip_all_tags($item['innerHTML']), ENT_QUOTES),
                            $inner['innerBlocks']
                        );
                    }
                }
            }
            switch ($block['blockName']) {
                case 'core/paragraph':
                    if ($description === '') {
                        $description = wp_specialchars_decode(wp_strip_all_tags($block['innerHTML']), ENT_QUOTES);
                    }
                    break;
                case 'core/image':
                    if (!$image && !empty($block['attrs']['id'])) {
                        $image = wp_get_attachment_image_url($block['attrs']['id'], 'full') ?: '';
                    }
                    break;
                case 'core/list':
                    if (!$tasks) {
                        $tasks = array_values(array_filter(array_map(
                            static fn ($item) => wp_specialchars_decode(wp_strip_all_tags($item['innerHTML']), ENT_QUOTES),
                            $block['innerBlocks']
                        )));
                    }
                    break;
            }
        }
        $result[] = [
            'slug' => $page->post_name,
            'title' => wp_specialchars_decode(get_the_title($page), ENT_QUOTES),
            'description' => $page->post_excerpt,
            'longDescription' => $description,
            'tasks' => $tasks,
            'planning' => $planning,
            'image' => $image,
        ];
    }
    return $result;
}

function safai_frontend_data(): array
{
    $policies = [];
    foreach (['privacy-policy', 'terms-of-service', 'cookie-policy'] as $slug) {
        $page = get_page_by_path($slug);
        if ($page && $page->post_status === 'publish') {
            $policies[$slug] = [
                'title' => wp_specialchars_decode(get_the_title($page), ENT_QUOTES),
                'html' => wp_kses_post(do_blocks($page->post_content)),
            ];
        }
    }

    return [
        'logo' => wp_get_attachment_image_url((int) get_theme_mod('custom_logo'), 'medium_large') ?: '',
        'enquiryUrl' => rest_url('safai/v1/enquiries'),
        'services' => safai_frontend_services(),
        'policies' => $policies,
        'sitePages' => safai_page_directory(),
    ];
}
