# Victor Tech: Digital Gifts

A mobile-first digital gifting experience that turns a personal message into a luxury interactive 3D gift book. Anyone can create a gift, share a short link, and let the recipient open a sealed envelope, a clothbound hardcover, and a page-turning keepsake.

**Tagline:** *Create a Gift. Share a Feeling. Make Someone Smile.*

## What it does

- No account required for creators or recipients
- 9 categories: Christmas, New Year, Love and Romance, Birthday, Friendship, Appreciation, Thank You, Congratulations, Custom
- 3 switchable design systems: **Premium Festive**, **Playful**, **Minimal**
- **36 original illustrated designs** (4 per category) with inline SVG botanical and celebratory artwork, distinct palettes, previews before selection, and optional motion with reduced-motion support
- A realistic 3D hardcover with personalized recipient name, gift title, sender name, category artwork, gold foil lettering, decorative borders, embossed linen texture, shadows, and a lighting sheen that follows the pointer
- An envelope reveal and golden sparkles before the book opens, plus a final gift-box reveal with petal and confetti effects
- Realistic page turning with a 3D rotating leaf, page curl shading, cast shadows, page thickness, a two-page desktop spread, and an intentional single-page mobile layout
- Swipe gestures, Prev/Next buttons, and arrow-key navigation
- Customizable chapters: enable, disable, and reorder optional chapters (Cover and Closing are always included)
- Up to 10 interactive questions rendered as book pages; answers persist while flipping pages and are only shared when the recipient explicitly taps Send or Copy
- Photos and PDF attachments in the Memories and Photos chapter, with previews, a lightbox, optional image compression, and upload progress
- Optional sound effects and gentle background music, both off by default and controlled by explicit buttons
- WhatsApp Click-to-Chat answer sharing (the recipient must press Send in WhatsApp)
- 4 languages: English, Kiswahili, Español, Latin. Browser language is detected on first load and can be changed manually. User-entered messages and questions are never auto-translated.

## Storage modes

The app works in two modes depending on whether Supabase credentials are provided.

### Supabase mode (recommended)

Short, non-guessable gift IDs (144 bits of randomness) are stored in a Supabase table, while photos and attachments live in a private Supabase Storage bucket. The share URL is short (`/gift/<id>`), so messages and photos are never limited by browser URL length.

### Link fallback mode (no configuration)

When Supabase is not configured, gift content is compressed with `lz-string` and placed in the URL query (`?d=...`). No server storage is used. To keep links shareable:

- Up to 5 photos
- About 1 MB per compressed photo
- About 3 MB total compressed photos
- A hard limit of 12,000 characters for the encoded link, with creator warnings before publishing
- Avoid URL shorteners, since they can break encoded payloads

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migrations/001_gift_books.sql` in the SQL editor (or with the Supabase CLI). It creates the `public.gifts` table, RLS policies, the private `gift-media` bucket, and storage object policies.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from **Project Settings > API**. Local environment files are ignored by Git.

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Only the publishable/anon key is used in the frontend. Never put a service-role key in a `VITE_` variable or in client-side code. Optional limit variables (`VITE_SUPABASE_MAX_FILE_BYTES`, `VITE_SUPABASE_MAX_TOTAL_BYTES`, `VITE_SUPABASE_MAX_FILES`) must match the SQL policies if you change them.

### Security and RLS

- `public.gifts` has RLS enabled. Anon and authenticated roles may `INSERT` and `SELECT` only. `UPDATE` and `DELETE` are revoked, so a gift cannot be edited or deleted by link holders.
- Reading a gift requires knowing its non-guessable ID. Do not treat a gift link as private against someone who has the link itself.
- The `gift-media` bucket is private. Objects are read through short-lived signed URLs generated at view time.
- Upload object paths are `<non-guessable-gift-id>/<random-token>.<ext>` and are checked by RLS against the ID format, filename format, MIME type, and 15 MB per-file limit.
- Client-side validation checks file size, declared MIME type, and the file's leading bytes (magic numbers) before upload.
- Aborted uploads can leave unreferenced objects in a private folder that is not discoverable without its gift ID. The migration includes a housekeeping note for scheduled cleanup.

### Upload limits and behavior

- 15 MB per file
- 12 files per gift
- 60 MB total per gift
- Allowed types: JPG, PNG, WebP, GIF, AVIF, PDF
- Storage is not unlimited; these are the configured caps for this project
- Uploads use `XMLHttpRequest` FormData with live progress reporting and up to 3 attempts for transient network errors. These uploads are not resumable: an interrupted file must be retried from the start, and the creator can cancel publishing at any time. Large images are optionally compressed in the browser first to reduce upload time and data use.

## Privacy

- No login, registration, analytics, or tracking.
- No paid APIs and no external image dependencies beyond an optional Google Fonts stylesheet.
- User text is sanitized and rendered as plain text, never as raw HTML.
- When Supabase is configured, gifts and uploads are stored in a private database and bucket, readable only by people with the unique gift link.
- Anyone with a gift link may be able to view its contents. Do not include sensitive information.
- Without Supabase, photos stay inside the link and are never uploaded to a server.
- Question answers stay on the recipient's device (session storage) until they choose to send them via WhatsApp or copy them. Answers are never stored in Supabase.
- The optional Victor Tech thank-you workflow stores only an HMAC digest of an explicitly opted-in phone number for 30 days to prevent repeats. A daily Supabase Cron job deletes expired digests. Gift answers and gift IDs are never included in this request.

## Recipient image sharing and thank-you messages

- After reaching the end of a gift book, recipients can generate a 2× PNG of the actual greeting-card design, preview it, share the PNG with the device share sheet when file sharing is supported, download it, or share the gift link through WhatsApp.
- PNG export needs same-origin images or CORS-enabled image URLs. Supabase Storage signed URLs are used for gift photos. A failed image load is shown with a retry action; the page is never exported.
- The post-book invitation opens a fresh `/create` flow and does not copy the previous gift's fields.
- The thank-you number and unchecked consent box are optional. No WhatsApp Cloud API call occurs without consent. If API configuration or the Meta template is unavailable, the page says so and links to Victor Tech support.
- The Edge Function sends only an approved WhatsApp template. Create and approve one template per supported locale in WhatsApp Manager. Store the template name and exact Meta locale code below. Meta controls which template locales are accepted; if a locale is unavailable, that language gets the honest on-page fallback until its approved template locale is configured.
- `supabase/migrations/002_recipient_thankyou.sql` creates the private digest table and daily expiry cleanup. Apply it after migration `001`.
- Deploy the Edge Function with JWT verification disabled because recipients are anonymous. The function restricts browser origins, validates consent, phone and language, and enforces one attempted send per normalized phone for 30 days. CORS is not treated as authentication.

### Deployment configuration

Frontend public configuration remains in GitHub repository **Settings → Secrets and variables → Actions → Variables** (or Secrets) and is injected during the Pages build by `.github/workflows/deploy.yml`:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (the workflow maps these to Vite at build time), or the existing `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` names.

Set the following **server-only** values under **Supabase Dashboard → Edge Functions → Secrets** or with `supabase secrets set`. Never put them in `.env`, GitHub Pages variables, or `VITE_*` variables. Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions; the service role key must remain there and must never be copied into this repository or the browser.

- `WHATSAPP_ACCESS_TOKEN` — WhatsApp Cloud API system-user access token.
- `WHATSAPP_PHONE_NUMBER_ID` — sender phone-number ID from the WhatsApp Business account.
- `WHATSAPP_GRAPH_API_VERSION` — currently `v27.0`; update it when Meta retires that version.
- `WHATSAPP_TEMPLATE_EN`, `WHATSAPP_TEMPLATE_SW`, `WHATSAPP_TEMPLATE_ES`, `WHATSAPP_TEMPLATE_LA` — approved template names for each app language.
- `WHATSAPP_TEMPLATE_LANGUAGE_EN`, `WHATSAPP_TEMPLATE_LANGUAGE_SW`, `WHATSAPP_TEMPLATE_LANGUAGE_ES`, `WHATSAPP_TEMPLATE_LANGUAGE_LA` — exact locale codes attached to those approved templates in WhatsApp Manager.
- `THANKYOU_HASH_SECRET` — high-entropy server-only secret used to derive non-reversible phone digests. Keep it stable for the 30-day dedupe window.
- `THANKYOU_ALLOWED_ORIGINS` — comma-separated exact site origins, for example `https://<owner>.github.io`; use the host shown in GitHub Pages settings, without `/gifts/` or a trailing slash. Add the custom domain origin too if one is configured.

Deploy after applying migrations:

```bash
supabase functions deploy send-thankyou --no-verify-jwt
supabase secrets set WHATSAPP_ACCESS_TOKEN=... WHATSAPP_PHONE_NUMBER_ID=... WHATSAPP_GRAPH_API_VERSION=v27.0 WHATSAPP_TEMPLATE_EN=... WHATSAPP_TEMPLATE_LANGUAGE_EN=... WHATSAPP_TEMPLATE_SW=... WHATSAPP_TEMPLATE_LANGUAGE_SW=... WHATSAPP_TEMPLATE_ES=... WHATSAPP_TEMPLATE_LANGUAGE_ES=... WHATSAPP_TEMPLATE_LA=... WHATSAPP_TEMPLATE_LANGUAGE_LA=... THANKYOU_HASH_SECRET=... THANKYOU_ALLOWED_ORIGINS=https://your-pages-origin
```

Template name and locale values are required for each language to be sent automatically. Leave an unsupported or unapproved locale unconfigured: the app will not claim a message was sent and will show the Victor Tech WhatsApp fallback.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repo is configured for GitHub Pages project-site deployment:

- `vite.config.js` uses `base: "/gifts/"` (change if your repo name differs)
- SPA refresh-safe URLs are handled by `public/404.html` plus the restore script in `index.html`
- GitHub Actions workflow: `.github/workflows/deploy.yml`

### Steps

1. Push the project to a GitHub repository named `gifts` (or update `base` in `vite.config.js` to match your repo name).
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) as GitHub Actions repository variables or secrets. The workflow maps them to Vite; if they are missing, the site falls back to link mode and keeps its smaller URL-based limits.
3. In GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
4. Push to `main` (or run the workflow manually). The site will be published automatically.

If you deploy under a different repo name, update:

- `vite.config.js` -> `base: "/<your-repo-name>/"`
- `public/404.html` -> `base` variable
- `index.html` -> favicon path

## Project structure

```
src/
  components/
    book/          # Envelope, 3D cover, FlipBook, page content, effects, gift box
    decor/         # Original inline SVG botanical and celebratory artwork
    GiftCard.jsx   # Greeting card and PNG export
  context/         # Theme context
  data/            # Constants, chapters, book themes, pagination, 36 card designs
  i18n/            # i18n context and 4 translation dictionaries
  pages/           # Home, Create, Gift (recipient), NotFound
  services/        # Supabase and link publishing/loading
  styles/          # Global styles and 3 design systems
  utils/           # Encoding, validation, file checks, audio, compression, sharing
supabase/
  migrations/      # Table, RLS, and storage policies
public/
  404.html         # SPA redirect for GitHub Pages
  favicon.svg
```

## Notes

- WhatsApp sharing uses the official Click-to-Chat URL format (`https://wa.me/<number>?text=...`). The recipient always presses Send manually in WhatsApp.
- Optional sound and music use Web Audio only after an explicit user action, with no audio files or tracking.
- For best results, keep photos reasonably sized and messages heartfelt.

---

**Victor Tech: Technology That Brings People Closer.**
