# Safai WordPress migration

The theme preserves Safai's blue and sage palette. The import creates native WordPress pages and blocks for the homepage, service pages, FAQs, and policies. Existing service slugs are kept under `/services/`. Source images, the transparent Safai header logo and the 512 × 512 site icon are copied into the Media Library. The six existing testimonials are imported as an unpublished draft for review.

## Staging setup

1. Install a fresh WordPress site on PHP 8.1 or later with a separate database. Use the same PHP version and rewrite configuration as production for the final rehearsal.
2. Copy `themes/safai/` into `wp-content/themes/` and `plugins/safai-enquiries/` into `wp-content/plugins/`.
3. Activate the theme and plugin, then run the import from the WordPress directory.

   ```bash
   wp theme activate safai
   wp plugin activate safai-enquiries
   wp eval-file /absolute/path/to/wordpress/import.php
   ```

The importer expects `content.json` beside `import.php`. It can resume after a failed image download. Pages it has already imported keep their edits on subsequent runs. Use a permitted server account with write access to the WordPress uploads directory.

## Live-site frontend

Build the original Safai frontend from the repository root before deployment.

```bash
cd 'safai-services-ltd -final'
npm ci
npm run build -- --manifest --base ./ --outDir /absolute/path/to/wp-content/themes/safai/frontend
```

With the built frontend installed, WordPress uses it on the homepage, service-detail pages and policy pages. The original hero slider, navigation, reviews, booking calendar and calls to action run in the browser. The form submits to WordPress. Service titles, excerpts, body text, images and task lists are read from the WordPress service pages. Policy content and the header logo also come from WordPress. The block pages remain the server-rendered fallback when JavaScript is unavailable.

## Before publishing

- Check the homepage, all nine service URLs, policy pages, image loading and mobile layout. Confirm the migrated policies reflect the WordPress installation before making it public.
- Configure authenticated WordPress mail for the Safai sender and send a controlled test enquiry. Verify arrival and Reply-To in the actual `info@safaicleaningservices.co.uk` inbox. The form treats the requested date and time as preferences pending confirmation.
- Back up the current document root and the staging database before the switch. Update WordPress URLs, move the site into the production vhost, and verify pretty permalinks both with and without a trailing slash. Check the homepage, quote form and direct service links immediately after switching.
- Retain the old document root and its OpenLiteSpeed configuration for rollback.

## Safai mail

The domain uses DNSOwl. MX already points to `mail.safaicleaningservices.co.uk`, and SPF, DKIM under the `default` selector, and DMARC are published.

1. Add an A record for `webmail.safaicleaningservices.co.uk` pointing to the existing mail server. Verify it resolves before issuing the webmail certificate.
2. Add the Safai webmail hostname and its HTTPS certificate to the existing OpenLiteSpeed and Roundcube setup. Extend the existing allowed-host configuration with the Safai hostname and preserve the entries used by DRAMS and MIG.
3. Issue a certificate for `mail.safaicleaningservices.co.uk`. Add it to the existing Postfix SNI map and to a matching Dovecot `local_name` block. Configure certificate renewal to rebuild the map and reload both services. Validate both service configurations before reloading.
4. Verify public HTTPS, IMAP 993, SMTP 465, and SMTP STARTTLS 587. Check that the DRAMS and MIG endpoints still work, then confirm Safai webmail sign-in and inbound and outbound delivery with a Safai mailbox.
