# LuxeForAll

Independent, practical guides to authentic luxury watches, bags, jewellery and style. Built with [Hugo](https://gohugo.io/) and deployed to GitHub Pages.

- **Live site:** https://luxeforall.in
- **Repository:** https://github.com/branad9/luxeforall.in
- **Contact:** the Google Form linked from `/contact/`
- **Positioning:** authentic goods only. No replicas, no counterfeit links, no paid rankings.

There is no database, no admin panel and no server-side code. Content lives in Markdown, is managed through Git/GitHub, and is rendered to static HTML at build time.

---

## Quick start (local)

You need **Hugo Extended 0.172.0 or newer**. The site uses newer Hugo template features (`hugo.Data`, `.Language.Locale`) that older versions do not have.

```bash
hugo version
hugo server --minify
# open http://localhost:1313
```

Production build:

```bash
hugo --minify --gc --panicOnWarning --destination public
```

On Windows, if `hugo` is not on your `PATH`, use the full path to `hugo.exe`.

---

## How the site is organised

```text
.
├─ content/
│  ├─ blog/                 # journal posts (one Markdown file per guide)
│  ├─ categories/           # category landing pages
│  ├─ about.md              # /about/
│  ├─ start-here.md         # /start-here/
│  ├─ faq.md                # /faq/ (also feeds FAQ structured data)
│  ├─ contact.md            # /contact/ (Google Form)
│  └─ …                     # legal, security and tour pages
├─ data/
│  ├─ retailers.yaml        # vetted retailer directory for shortcodes
│  └─ paths.yaml            # "choose a path" cards on Start Here
├─ layouts/                 # custom theme (no external theme dependency)
├─ assets/css/main.css      # the whole stylesheet
├─ assets/js/main.js        # theme, nav, consent, search, tour, form
├─ assets/fonts/            # self-hosted Fraunces + Inter (no CDN)
├─ static/                  # images, icons, CNAME, manifest, headers
├─ hugo.toml                # site settings, menus, analytics IDs
└─ .github/workflows/       # build + GitHub Pages deployment
```

### Generated SEO files

| File | Purpose |
| --- | --- |
| `/sitemap.xml` | XML sitemap for search engines |
| `/robots.txt` | Crawl rules and sitemap location |
| `/llms.txt` | Machine-readable site summary for AI crawlers |
| `/index.json` | Browser-only search index |
| `/index.xml` | RSS feed |
| `/404.html` | Custom not-found page |
| `/.well-known/security.txt` | Security contact |

---

## Publishing a guide from GitHub (no admin panel)

1. Open the repository on GitHub.
2. Go to **content → blog**.
3. Click **Add file → Create new file**.
4. Name the file with a short slug, for example `watch-strap-guide.md`.
5. Paste the template below, write the guide, and click **Commit changes**.
6. GitHub Actions builds and deploys automatically. Wait for the green tick in **Actions**.

### Post template

```markdown
---
title: "A Clear Title That Says What the Guide Delivers"
description: "One or two sentences that appear in search results and social previews."
date: 2026-12-11
lastmod: 2026-12-11
author: "Arvind Sharma"
categories: ["watches"]
tags: ["luxury watches", "straps", "care"]
cover: "/images/blog/watch-strap-guide.jpg"
cover_alt: "Short description of the cover image"
affiliate: true
faqs:
  - q: "A question a reader would actually ask?"
    a: "A direct answer. Markdown works here."
  - q: "Another question?"
    a: "Another direct answer."
---

Opening paragraph. Keep it specific and useful.

## First section

Body text.

{{< note >}}
A short callout. Use `type="warning"` for cautions: `{{< note type="warning" >}}`.
{{< /note >}}

## Where to buy

{{< retailer "watchfinder" >}} is a pre-owned watch specialist.
```

### Front matter fields

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | Used in the H1, browser title, Open Graph and JSON-LD. |
| `description` | Yes | 120–160 characters is ideal. Used for SEO and cards. |
| `date` | Yes | Publication date. |
| `lastmod` | Recommended | Shown as “Updated” and used in the sitemap. |
| `author` | No | Defaults to `Arvind Sharma` from `hugo.toml`. |
| `categories` | Yes | Use one existing category: `watches`, `bags`, `jewellery`, `style`, `gifting`, `guides`. |
| `tags` | No | Metadata and search only. Tags do **not** create public pages. |
| `cover` | Recommended | Path under `/images/blog/`. 1200×630 is ideal. |
| `cover_alt` | Recommended | Describe the image; do not repeat the title. |
| `affiliate` | No | Set `true` if the guide contains affiliate links. Shows the disclosure. |
| `faqs` | Recommended | Powers the FAQ accordion and FAQ structured data. |
| `noindex` | No | Set `true` to keep a page out of the sitemap. Used by `/search/`. |

### Adding a category

1. Create `content/categories/<slug>/_index.md`.
2. Add the title and description:

```markdown
---
title: "Straps"
description: "How to choose, size and care for watch straps."
---

Optional introductory copy for the category page.
```

3. Use the same slug in a post’s `categories` array. The category appears automatically in the menu, filters, homepage and `llms.txt`.

### Adding a cover image

Put the file in `static/images/blog/`, for example `static/images/blog/watch-strap-guide.jpg`. Reference it as `/images/blog/watch-strap-guide.jpg`. Keep images around 1200×630 and under ~300 KB. Use images you own or have a licence for.

---

## Managing affiliate links

Retailers live in `data/retailers.yaml`:

```yaml
watchfinder:
  name: "Watchfinder & Co."
  url: "https://www.watchfinder.co.uk/"
  affiliate: false
  note: "Pre-owned luxury watches, inspected and warrantied."
```

- `affiliate: false` → ordinary outbound link.
- `affiliate: true` → the shortcode adds `rel="sponsored nofollow"` and a visible **Affiliate** label.

Use it in a post:

```markdown
{{< retailer "watchfinder" >}}
```

Or with an inline URL (for a specific product page):

```markdown
{{< affiliate-link url="https://example.com/product" label="View at Retailer" affiliate="true" >}}
```

Only mark a link as affiliate when you actually have an affiliate agreement. Never use the label on a link that does not earn a commission. The disclosure text is in `hugo.toml` under `[params.affiliate]`.

**Do not add replica, counterfeit or “mirror quality” sellers.** The editorial policy and terms forbid it.

---

## Contact form

The form posts directly to the existing Google Form:

- View: https://docs.google.com/forms/d/e/1FAIpQLSc1iahrhsAxuATlMJTUrY842G5fYnlvJljyTKQDX_ANl1DhVQ/viewform?usp=header
- Endpoint: `https://docs.google.com/forms/d/e/1FAIpQLSc1iahrhsAxuATlMJTUrY842G5fYnlvJljyTKQDX_ANl1DhVQ/formResponse`
- Field IDs: `entry.634887006` (name), `entry.2128444486` (email), `entry.301719180` (phone, optional), `entry.730635147` (message), `entry.1795361941` (source/referral URL), `entry.702271959` (consent checkbox).

All of these are in `hugo.toml` under `[params]` / `[params.contact_entries]`, along with the exact consent text in `contact_consent`. If the form is replaced, update those values and the `action` attribute follows automatically. The source field is filled with the external referrer when one exists, otherwise with the contact page URL.

The site itself stores nothing. Google Forms receives and stores submissions under Google’s terms. The form includes a required consent checkbox, a honeypot field and Google’s own validation. `fvv` and `pageHistory` are included for compatibility with Google’s endpoint.

---

## Analytics and consent

Analytics are **off by default**. Leave these empty to keep the site entirely analytics-free:

```toml
[params.analytics]
  gtm_id = ""
  meta_pixel_id = ""
```

When you add an ID:

1. The consent banner appears on first visit (unless the visitor has Global Privacy Control enabled).
2. Nothing loads until the visitor selects **Allow analytics**.
3. The choice is stored in `localStorage` under `lfa-consent`.
4. Visitors can reopen the banner with **Privacy choices** in the footer.

The current implementation loads Google Tag Manager and the Meta Pixel. If you add other tools, update the Content-Security-Policy in both `layouts/partials/head.html` and `static/_headers`, and update the cookie table in `content/cookie-policy.md`.

> **Note:** GitHub Pages does not allow custom HTTP response headers. The CSP is therefore delivered in a `<meta>` tag. `static/_headers` is provided for hosts that do support headers (Cloudflare Pages, Netlify) and documents the intended policy.

---

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on every push to `main`:

1. Checkout the repository.
2. Install Hugo Extended 0.172.0.
3. Build with `--minify --gc --panicOnWarning`.
4. Upload `public/` as a Pages artifact.
5. Deploy to GitHub Pages.

One-time GitHub setup:

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Settings → Pages → Custom domain:** `luxeforall.in` (the `static/CNAME` file also records this).
3. At your DNS provider, point the apex domain to GitHub Pages:
   - `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Optional `www` CNAME to `branad9.github.io`
4. Enable **Enforce HTTPS** once the certificate is issued.

If you fork the repository, update `baseURL` in `hugo.toml`, the `CNAME` file and the links in `content/`.

### Pull-request checks

`.github/workflows/build.yml` builds every pull request and verifies that the important outputs exist. It does not deploy.

---

## Editing safely from the GitHub web interface

- **Text change:** open the file, click the pencil, edit, commit.
- **New post:** `content/blog` → **Add file → Create new file**.
- **New image:** `static/images/blog` → **Add file → Upload files**.
- **Revert a mistake:** open the commit, use **Revert**.
- **Preview locally:** `hugo server` before committing larger changes.

GitHub’s web editor is enough for routine publishing. No local install is required unless you want a local preview.

---

## Design and technical notes

- **No external theme.** Everything is in `layouts/`.
- **No CDN.** Fonts, CSS and JS are self-hosted and fingerprinted.
- **No framework.** `assets/css/main.css` and `assets/js/main.js` are hand-written.
- **No cookies for core functionality.** Theme and consent choices use `localStorage`.
- **No user-generated content.** This removes most XSS and spam surface.
- **Search is local.** `index.json` is fetched once; the query never leaves the browser.
- **Structured data.** Organization, WebSite, BreadcrumbList, BlogPosting and FAQPage are emitted as JSON-LD in `layouts/partials/schema.html`.
- **Accessibility.** Skip link, focus styles, keyboard-operable tour, reduced-motion support, labelled controls.
- **Dark mode.** Follows the system until the visitor chooses explicitly; choice stored in `localStorage`.

### Fonts

Fraunces and Inter are self-hosted variable fonts under the SIL Open Font License. Keep the licence files with the fonts if you redistribute them. No Google Fonts request is made.

### Browser support

Modern evergreen browsers. The site remains readable without JavaScript; search, the tour and the contact form’s inline confirmation need JavaScript.

---

## Content rules (important)

1. **Authentic goods only.** Do not review, recommend, link to or accept advertising from replica or counterfeit sellers.
2. **No paid rankings.** Affiliate relationships must not change a verdict.
3. **Label affiliate links.** The shortcode does this automatically when the entry is marked `affiliate: true`.
4. **Be accurate about prices.** They change by region, currency and availability. Say so.
5. **Do not claim to authenticate or value items.** The site is editorial, not a professional authentication service.
6. **Respect trademarks.** Brand names are used for identification and commentary. The site is independent and not endorsed by any brand.

See `content/editorial-policy.md`, `content/affiliate-disclosure.md` and `content/terms-of-use.md`.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Build fails with `hugo.Data` or `.Language.Locale` errors | You are on an older Hugo. Install Extended 0.172.0+. |
| New post does not appear | Check `date` is not in the future, `draft` is not `true`, and the file is in `content/blog/`. |
| Category page is empty | The slug in `categories` must match `content/categories/<slug>/`. |
| Cover image is broken | The file must be under `static/images/...` and the path must start with `/images/...`. |
| Contact form shows an error | Open the Google Form directly; an extension or network may block the hidden iframe. |
| Search returns nothing | Confirm `/index.json` is generated and the post has a title/description. |
| Deploy fails on Pages | Check **Settings → Pages → Source: GitHub Actions** and the workflow token permissions. |

---

## Licence

Site content and original graphics © LuxeForAll. Code in this repository may be reused for your own site with attribution. Brand names and trademarks belong to their respective owners. Fonts are licensed under the SIL Open Font License.
