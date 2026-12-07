<?php
/**
 * Plugin Name: Safai Enquiries
 * Description: Sends cleaning enquiries and preferred booking times to the Safai team.
 * Version: 1.0.0
 * Requires PHP: 8.1
 */

if (!defined('ABSPATH')) {
    exit;
}

function safai_booking_times(): array
{
    return ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
}

add_shortcode('safai_enquiry', function (): string {
    wp_enqueue_script('safai-enquiry', plugins_url('enquiry.js', __FILE__), [], '1.0.0', true);
    $services_page = get_page_by_path('services');
    $services = $services_page ? get_pages([
        'parent' => $services_page->ID, 'sort_column' => 'menu_order,post_title',
    ]) : [];

    ob_start();
    ?>
    <form class="safai-form" action="<?php echo esc_url(rest_url('safai/v1/enquiries')); ?>" method="post">
        <div class="safai-form-grid">
            <label>First name <input name="first_name" autocomplete="given-name" required maxlength="80"></label>
            <label>Last name <input name="last_name" autocomplete="family-name" required maxlength="80"></label>
            <label>Email <input type="email" name="email" autocomplete="email" required maxlength="254"></label>
            <label>Phone <input type="tel" name="phone" autocomplete="tel" required maxlength="35"></label>
        </div>
        <label>Service
            <select name="service">
                <option value="">General enquiry</option>
                <?php foreach ($services as $service) : ?>
                    <option value="<?php echo esc_attr($service->post_title); ?>"><?php echo esc_html($service->post_title); ?></option>
                <?php endforeach; ?>
                <option>Other</option>
            </select>
        </label>
        <label>Tell us what you need <textarea name="message" rows="5" required maxlength="3000"></textarea></label>
        <div class="safai-form-grid">
            <label>Preferred date <input type="date" name="date" min="<?php echo esc_attr(wp_date('Y-m-d', null, new DateTimeZone('Europe/London'))); ?>"></label>
            <label>Preferred time
                <select name="time">
                    <option value="">Any time</option>
                    <?php foreach (safai_booking_times() as $time) : ?>
                        <option><?php echo esc_html($time); ?></option>
                    <?php endforeach; ?>
                </select>
            </label>
        </div>
        <p>We’ll confirm availability before booking your clean.</p>
        <label class="safai-form-trap" aria-hidden="true">Leave this blank <input name="website" tabindex="-1" autocomplete="off"></label>
        <button type="submit">Send enquiry</button>
        <p class="safai-form-feedback" role="status" aria-live="polite"></p>
        <noscript>Call <a href="tel:+447821541835">07821 541835</a> or email <a href="mailto:info@safaicleaningservices.co.uk">info@safaicleaningservices.co.uk</a> to request a quote.</noscript>
    </form>
    <?php
    return (string) ob_get_clean();
});

add_action('rest_api_init', function () {
    register_rest_route('safai/v1', '/enquiries', [
        'methods' => WP_REST_Server::CREATABLE,
        'permission_callback' => '__return_true',
        'callback' => 'safai_send_enquiry',
    ]);
});

function safai_send_enquiry(WP_REST_Request $request): WP_REST_Response|WP_Error
{
    if (!$request->is_json_content_type() || $request->get_header('sec-fetch-site') === 'cross-site') {
        return new WP_Error('safai_format', 'Please submit the enquiry from the website.', ['status' => 415]);
    }

    $fields = [];
    foreach (['first_name' => 80, 'last_name' => 80, 'email' => 254, 'phone' => 35, 'service' => 180, 'message' => 3000, 'date' => 10, 'time' => 5, 'website' => 100] as $key => $limit) {
        $raw = $request->get_param($key) ?? '';
        if (!is_string($raw) || strlen($raw) > $limit * 4) {
            return new WP_Error('safai_fields', 'Check the enquiry details and try again.', ['status' => 400]);
        }
        $fields[$key] = $key === 'message' ? sanitize_textarea_field($raw) : sanitize_text_field($raw);
        if (mb_strlen($fields[$key], 'UTF-8') > $limit) {
            return new WP_Error('safai_fields', 'Check the length of your enquiry details.', ['status' => 400]);
        }
    }

    if ($fields['website'] !== '') {
        return new WP_Error('safai_fields', 'Check the enquiry details and try again.', ['status' => 400]);
    }

    if (!$fields['first_name'] || !$fields['last_name'] || !is_email($fields['email'])
        || !preg_match('/^[+0-9(). -]{7,35}$/D', $fields['phone']) || !$fields['message']) {
        return new WP_Error('safai_fields', 'Enter your name, a valid email address and phone number, and a message.', ['status' => 400]);
    }

    $london = new DateTimeZone('Europe/London');
    $date = $fields['date'] !== '' ? DateTimeImmutable::createFromFormat('!Y-m-d', $fields['date'], $london) : null;
    if (($fields['date'] !== '' && (!$date || $date->format('Y-m-d') !== $fields['date'] || $date < new DateTimeImmutable('today', $london)))
        || ($fields['time'] !== '' && (!$date || !in_array($fields['time'], safai_booking_times(), true)))) {
        return new WP_Error('safai_date', 'Choose a valid preferred date and time.', ['status' => 400]);
    }

    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
    $key = 'safai_enquiry_' . hash_hmac('sha256', $ip, wp_salt());
    $attempts = (int) get_transient($key);
    if ($attempts >= 5) {
        return new WP_Error('safai_limit', 'Please try again in 15 minutes or call us.', ['status' => 429]);
    }
    set_transient($key, $attempts + 1, 15 * MINUTE_IN_SECONDS);

    $service = $fields['service'] ?: 'General enquiry';
    $body = implode("\n", [
        'Name: ' . $fields['first_name'] . ' ' . $fields['last_name'],
        'Email: ' . $fields['email'],
        'Phone: ' . $fields['phone'],
        'Service: ' . $service,
        'Preferred date: ' . ($date ? $date->format('j F Y') : 'Any date'),
        'Preferred time (UK): ' . ($fields['time'] ?: 'Any time'),
        '', $fields['message'],
    ]);
    $recipient = defined('SAFAI_ENQUIRY_RECIPIENT') ? SAFAI_ENQUIRY_RECIPIENT : 'info@safaicleaningservices.co.uk';
    $headers = ['From: Safai Website <info@safaicleaningservices.co.uk>', 'Reply-To: ' . $fields['email']];
    if (!wp_mail($recipient, 'New Safai website enquiry', $body, $headers)) {
        return new WP_Error('safai_email', 'Your enquiry could not be sent. Please try again or call us on 07821 541835.', ['status' => 503]);
    }
    return new WP_REST_Response(['message' => 'Thank you. We’ve received your enquiry and will contact you to confirm availability.'], 200);
}
