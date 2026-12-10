# Drone Mach

New Dutch website for Drone Mach, hosted on Cloudflare Workers with static assets.

## Production preview
https://dronemach.giannismarleotech.workers.dev

## Files
`dist/` contains the complete website, including local fonts, logos, optimized images and video. `build.py` regenerates HTML pages. Edit `dist/style.css` and `dist/app.js` for styling and interactions. `worker.js` serves the ASSETS binding.

## Deployment
Use the Cloudflare Workers Static Assets direct-upload API. Register all files in dist in an assets-upload-session, upload requested hash buckets using the temporary upload JWT, then attach the completion JWT with main_module worker.js and an ASSETS binding. HTML handling: drop-trailing-slash. Not-found handling: 404-page. Compatibility date: 2026-12-10.

## Before the main domain launch
- Confirm legal company name, address, VAT number, processors, retention and terms. Legal pages are clearly marked drafts.
- Contact form opens a prepared email; it does not submit to a server. Connect an email provider for direct delivery.
- Preview is noindex via _headers; remove X-Robots-Tag at main domain launch. Canonicals and sitemap already target https://www.dronemach.com.
- Existing dronemach.com is not replaced by this preview deployment.
- The source site's #1 headline is retained, not an independently verified ranking.

## Verification
JavaScript syntax, internal links/assets, one H1 per page, desktop layout, mobile 390/320 px layout, mobile menu and service navigation, test-day preselection and animation pause.
