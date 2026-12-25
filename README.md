# Tapify Cloud starter
1. Create a Supabase project. In SQL Editor run schema.sql once on a fresh project.
2. Copy project URL and publishable (or legacy anon) key into config.js. Never use a service-role key in browser code.
3. Deploy this folder as a static Vercel project (Other framework, no build command, root output). Set the Supabase Auth Site URL to your Vercel URL and enable email confirmation. Open the deployed site and create an account.
4. To make your account administrator, find its UUID under Authentication > Users and run `insert into public.admins(id) values ('YOUR-USER-UUID');` in SQL Editor.
5. Sign in, create a permanent slug, select the card, edit, then Publish changes. Open public card and write that URL to your NFC tag. Further publishing keeps the same URL. Public viewers refresh on realtime events when available, with a 10-second polling fallback.
6. Admin dashboard lists cards and suspends/reactivates them. It does not manage authentication accounts or billing.

Local drafts are browser-specific. Publishing is explicit. Images are public URLs, including images uploaded before publishing; do not upload private photos. Old images are not automatically removed. Published card data is public; authenticated users can read public card rows including owner UUIDs. Payment buttons redirect only; no payment verification or subscription billing. Static export may depend on hosted images. No live Supabase project or Vercel account was connected during creation. JavaScript syntax checked; integration, RLS and browser tests must be performed before commercial use. Test with two customer accounts and an admin, including unauthorized edits, suspension, contact export, mobile links, and refresh after publishing.

## Templates and studio
- `templates.js` holds the newer card designs. Cards saved as `personal` or `business` keep the original design.
- `studio.js` and `studio.css` are the editor. `qr.js` is qrcode-generator 1.4.4 by Kazuhiko Arase (MIT licence).
- Brand icons in the newer templates come from Simple Icons (CC0). Brand marks remain their owners' trademarks.
- `schema.sql` does not define `get_public_card`, `rename_card`, `admin_delete_card`, `admin_users` or the `card-templates` bucket that the app calls. Export these from your live Supabase project before setting up a new one.
- Set `BUSINESS_NAME` and `SUPPORT_EMAIL` in `config.js`. The privacy policy and "Report a problem" use them.
- `/card/:slug` is served by `api/share-page.js` (link previews) and `/card/:slug/contact.vcf` by `api/vcard.js`. Both need Vercel Functions, so a static-only host will not work.
- `og-image.png` is the link preview picture. Replace it with any 1200×630 PNG.
- For a preview on the home page too, change `/og-image.png` in `index.html` to a full `https://your-domain/og-image.png` address.
