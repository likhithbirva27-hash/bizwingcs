# BizWing Corporate Services – Website

A fast, static marketing website built with **React + Vite + Tailwind CSS**. No backend, no database, no login – `npm run build` produces a self-contained `dist/` folder you can upload to any web host.

---

## 1. Set your business details (one file)

Open **`src/config/site.js`** and replace every placeholder:

| Setting | What to enter |
|---|---|
| `legalName` | Company legal name shown in the footer |
| `domain` | Your live website address, e.g. `https://bizwingcs.com` (no trailing slash). Used for sitemap, robots.txt, canonical, social-share tags and structured data |
| `phone` | `[PHONE]` → e.g. `+971 4 123 4567` |
| `whatsapp` | `[WHATSAPP NUMBER]` → **digits only** with country code, e.g. `971501234567` |
| `email` | `[EMAIL]` |
| `address` | `[OFFICE ADDRESS, Dubai, UAE]` |
| `workingHours` | e.g. `Mon–Fri, 9:00 am – 6:00 pm` |
| `tradeLicence` | `[TRADE LICENCE NO.]` |
| `mapEmbedUrl` | Google Maps → Share → *Embed a map* → copy only the `src="…"` URL. Empty = placeholder box |
| `social` | Full profile URLs. Leave empty to hide an icon |
| `web3formsAccessKey` | See step 2 |

Other content: compliance pages, the "AML obligations at a glance" checklist, the approach steps and the contact-form service list in `src/data/compliance.js`; tax, IT, corporate support and the compliance hub in `src/data/services.js`; regulated sectors in `src/data/industries.js`; page titles/meta descriptions in `src/data/seo.js` (new pages must also be added there to appear in the sitemap). Testimonials go in `testimonials` in `src/config/site.js` – the section stays hidden while the list is empty. Privacy Policy and Terms (`src/pages/Privacy.jsx`, `src/pages/Terms.jsx`) are **templates – have them reviewed by a legal adviser** and replace `[DATE]`.

## 2. Connect the enquiry form (Web3Forms)

1. Go to <https://web3forms.com>, enter the email address that should receive enquiries and click **Create Access Key**.
2. Copy the key from the email you receive and paste it into `web3formsAccessKey` in `src/config/site.js`.
3. Rebuild and upload. Until a key is set, the form validates normally but shows a friendly “not connected yet” message instead of sending.

Spam protection: a hidden honeypot field (`botcheck`) silently drops bot submissions. You can optionally enable hCaptcha / domain restrictions in your Web3Forms dashboard.

## 3. Build

Requires Node.js 18+.

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # creates the dist/ folder
```

The build pre-renders every page to real HTML (React then takes over in the browser), so Google sees the full text of each page without running JavaScript. It also generates, from your config:
- the home page as `dist/index.html` and every other page as `dist/_pages/<path>.html` (for example `dist/_pages/services/tax-advisory.html`), each with its own title, meta description, canonical URL, Open Graph tags and JSON-LD structured data (organisation, breadcrumbs, service and FAQ)
- `dist/sitemap.xml` and `dist/robots.txt` (using `domain`)
- `dist/404.html`, served with a real 404 status

The build stops with an error if `domain` is still the placeholder. Page titles and descriptions live in `src/data/seo.js`; structured data in `src/seo/schema.js`.

## 4. Upload to hosting

Upload **the contents of `dist/`** (not the folder itself) to your web root:

- **Hostinger / cPanel / Apache / LiteSpeed:** upload into `public_html/`, replacing the old files (delete the old per-page folders such as `about/`, `services/`, `compliance/` first). The included `.htaccess` maps clean URLs to the pre-rendered pages, redirects `www` and `http` to `https://bizwingcs.com` and returns real 404s. Make sure hidden files are shown so `.htaccess` is uploaded. If you change domain, update the redirect line in `public/.htaccess` too.
- **Netlify:** drag-and-drop `dist/` or connect the repo (build command `npm run build`, publish directory `dist`). `_redirects` is included.
- **Vercel:** import the project; `vercel.json` is included.
- **Other static hosts:** map each clean URL `/x/y` to `/_pages/x/y.html` and serve `404.html` for anything else. (Only the Hostinger `.htaccess` setup has been tested.)

## 5. Replacing images and logo

- Photos live in `public/images/` – replace a file with one of the same name to swap it (landscape, ~1600 px wide, JPG). Current photos are royalty-free stock from Unsplash/Pexels.
- Logos: `public/logo.svg` (navy), `public/logo-white.svg` (footer), `public/favicon.svg` (BW mark).

## Defaults chosen (please review)

- Working hours, map and social links are placeholders/empty until you fill them in.
- The `domain` placeholder is `https://www.yourdomain.com` (a valid URL is needed for the sitemap).
- Tax FAQs mention the published UAE VAT thresholds (AED 375,000 mandatory / AED 187,500 voluntary) – re-check before launch in case rules change.
- No analytics or cookies are included; the Privacy Policy says so. Update it if you add analytics.
- Phone field is pre-filled with `+971`; validation requires at least 9 digits.
