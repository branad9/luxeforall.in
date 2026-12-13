# Repository status — LuxeForAll

Last updated: **2026-12-13**
Branch: `main`
Deployment: **live** at <https://luxeforall.in/> from commit `fe8aea5`, via GitHub Pages and the **Deploy to GitHub Pages** workflow.
Workflow run: [48762735404](https://github.com/branad9/luxeforall.in/actions/runs/48762735404) — success.

---

## Where the project stands

The Hugo site is complete, committed, pushed and live on the custom domain. GitHub Pages is publishing from the Actions workflow, and both `http://` and `www.` redirect to `https://luxeforall.in/`.

- Target directory: `C:\Users\admin\Documents\GitHub\luxeforall.in`
- Remote: `https://github.com/branad9/luxeforall.in.git`
- Production domain: `https://luxeforall.in`
- Contact: existing Google Form, posted directly from `/contact/`
- Content: seven long-form guides, six category pages, Start Here, About, FAQ, Contact, Tour, Search and all legal/security pages
- Stack: Hugo Extended **0.172.0**, custom theme, no database, no server, no admin panel
- Attribution: no visible generator, framework or host credit in the rendered site; the only host reference is the privacy-policy processor disclosure

## Completed

### Build and deployment

- `hugo.toml` configured for `https://luxeforall.in/`, `en-IN`, categories-only taxonomy, RSS/JSON/LLMS outputs.
- `.github/workflows/deploy.yml` builds with Hugo Extended 0.172.0, verifies required files and deploys `public/` to GitHub Pages.
- `.github/workflows/build.yml` runs a build check on pull requests and `main`.
- GitHub Pages is enabled with **Source: GitHub Actions**; `configure-pages` succeeded on attempt 2 of the deploy run.
- `.gitignore` excludes `public/`, `resources/` and `.hugo_build.lock`.
- `static/CNAME` contains `luxeforall.in`.

### Content and SEO

- Seven guides: first watch (global), first watch in India on a budget, bag resale, gold/vermeil/plated, quiet-luxury capsule, buying authentic luxury online, luxury gifting.
- Every guide has FAQs (visible accordion + FAQPage JSON-LD), cover image, disclosure block, related posts and breadcrumbs.
- The blog list and category pages paginate at **6 posts per page** (`[pagination]` in `hugo.toml`). Because there are now seven posts, the blog list renders page 2 with its own canonical, `og:url`, “Page 2” title and WebPage schema URL.
- Category term pages use `layouts/categories/term.html`, so each `/categories/<name>/` URL lists its own posts rather than the category directory. This fix is committed (`80c5d99`) and live.
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/index.json`, `/index.xml` and `/404.html` are generated.
- Canonical URLs, Open Graph, Twitter cards, article metadata, RSS, manifest and icons.
- JSON-LD graph: Organization, WebSite/SearchAction, BreadcrumbList, WebPage, BlogPosting and FAQPage, with no dangling `@id` references.
- Search page is `noindex, follow` and excluded from `robots.txt` and the sitemap.

### Attribution and metadata

- Removed the footer “Built with Hugo” credit; it now reads only “No trackers load before consent.”
- Removed the `<meta name="generator">` tag from every page and disabled Hugo's automatic generator injection (`disableHugoGeneratorInject = true`).
- Replaced Hugo's internal RSS template with `layouts/_default/rss.xml`, which publishes the same feed without `<generator>Hugo</generator>`.
- Removed framework, host and deployment-tool references from `static/humans.txt` and genericised the security page to “static host”, “global CDN” and “automated pipeline”.
- The privacy policy still names GitHub Pages as the hosting processor; this is a transparency disclosure, not a credit, and is kept deliberately.
- `hugo.toml`, the workflows, `README.md` and `SECURITY.md` remain developer-facing and are not published by the site.

### Privacy, security and consent

- No analytics IDs are configured. No GTM, GA or Meta requests are made. Consent panel reports “No tracking switched on”.
- When IDs are added, analytics stay blocked until explicit consent; GPC is treated as a decline; declining after granting reloads the page.
- CSP, `nosniff`, strict referrer policy in a meta tag; `_headers` contains the full intended policy for hosts that support response headers.
- `.well-known/security.txt`, `SECURITY.md`, safe-harbour wording and a no-replica editorial policy.
- Contact form posts to the existing Google Form through a hidden iframe; required consent checkbox, source/referral URL, honeypot field, inline status, timeout and `noscript` fallback.
- No raw HTML in Markdown (`unsafe = false`); search results are rendered with escaped values.

### Google Form integration

The live form was inspected on 2026-12-11. It now asks for name, optional phone/WhatsApp, email, a source/referral URL, the message and a required consent checkbox. The form intentionally has **no** separate visible source field on the site: the external referrer is sent when available, otherwise the contact page URL.

| Google Form field | Entry ID |
| --- | --- |
| Your Name | `entry.634887006` |
| Your Phone/WhatsApp (optional) | `entry.301719180` |
| Your Email Id | `entry.2128444486` |
| Source/Referral Site Link | `entry.1795361941` |
| Your Message/Requirements | `entry.730635147` |
| Your Consent | `entry.702271959` |

The consent option text is stored in `hugo.toml` as `contact_consent`. If the form owner edits the question wording, update both the ID and that string. Always test a real submission after changing the form.

### Design and interaction

- Self-hosted Fraunces and Inter variable fonts; no CDN, external CSS/JS or stock photography.
- Light/dark theme persisted in `localStorage`; mobile navigation; copy-link; sticky-header anchors.
- Six-step guided tour with spotlight, keyboard arrows, Escape, focus handling and mobile positioning.
- Responsive at 320, 375 and 768 px with no horizontal overflow on the tested pages.
- Branded abstract cover images and icons generated locally with Pillow (1200×630 covers, 512 px icons).

### Documentation

- `README.md` — local build, publishing from GitHub, front matter, categories, images, affiliate links, contact form, analytics, deployment and troubleshooting.
- `SECURITY.md` — security model, GitHub Pages header caveat, reporting and safe harbour.
- `STATUS.md` — this file.

## Verification performed

### 2026-12-13

| Check | Result |
| --- | --- |
| Production build (`hugo --minify --gc --panicOnWarning --environment production --baseURL https://luxeforall.in/`) | Pass — 41 pages, 19 static files, 7 redirect aliases |
| Attribution scan of `public/` (`Hugo`, `GitHub`, `generator`, `Powered by`) | Pass — 0 matches in HTML, XML, TXT and JSON apart from the privacy-policy hosting disclosure |
| `<meta name="generator">` on every HTML page | Pass — absent; `disableHugoGeneratorInject = true` |
| RSS feeds (`/index.xml`, `/blog/index.xml`, each `/categories/*/index.xml`) | Pass — valid XML, correct `en-IN` language, 19 / 7 / 1–2 items, no `<generator>` |
| `?` corruption of the rupee sign in the India watch guide | Pass — ₹ present in source and rendered feed; console display was the only issue |
| Blog pagination | Pass — `/blog/page/2/` generated; 7 posts at 6 per page |
| Category filters (local) | Pass — `/categories/watches/` lists both watch guides; the other five list their single matching guide |
| Live category filter (`https://luxeforall.in/categories/watches/`) | Pass — two watch guides listed; fix is deployed |

### 2026-12-11

| Check | Result |
| --- | --- |
| `hugo --minify --gc --panicOnWarning --environment production --baseURL https://luxeforall.in/` | Pass — 40 pages, 28 content HTML pages, 1 redirect alias (`blog/page/1/`), 19 static files |
| Internal link crawl across all generated HTML | Pass — 0 broken links (the pagination alias is a generated redirect and is excluded from page-level checks) |
| JSON-LD parse and `@id` closure | Pass — 0 invalid graphs, 0 dangling references |
| `sitemap.xml` / `index.xml` XML parse | Pass |
| `index.json` / `manifest.webmanifest` JSON parse | Pass |
| Unique titles, one H1, description and canonical on every page | Pass |
| Pagination | Pass — tested with a temporary 1-post-per-page override: prev/next and numbered links render, page 2 has a self-canonical, unique “Page 2” title and matching WebPage schema. |
| Category filters | Pass — all six `/categories/<name>/` URLs list exactly their matching posts, mark the correct filter pill active and no longer show the category directory or an empty state. `/categories/` still lists the six categories. |
| Lighthouse (home, post, FAQ, contact, about, category, search, 404) | Accessibility 100, Best Practices 100, SEO 100 |
| Mobile layout at 320 / 375 / 768 px | Pass — no horizontal overflow |
| Guided tour at 320×480, 320×568, 375×600, 375×667, 414×700 | Pass — card and spotlight stay on screen |
| Search XSS probe (`<img onerror=…>`) | Pass — escaped, no element injected, no alert |
| Contact form field mapping and validation | Pass — required consent, source/referral, `fvv`, `pageHistory` and all entry IDs match the live form; honeypot blocks; submission deliberately intercepted so no test message was sent |
| Consent with empty IDs | Pass — no third-party requests; panel states no tracking is switched on |
| Theme persistence and mobile nav | Pass |
| 404 and FAQ accordion | Pass |
| Live site (`https://luxeforall.in/`, `/blog/`, a guide, `/contact/`, `/faq/`, `/about/`, `/categories/watches/`) | Pass — HTTP 200 |
| Live assets (`sitemap.xml`, `robots.txt`, `llms.txt`, `index.json`, CSS, fingerprinted JS, fonts) | Pass — HTTP 200 and applied; Fraunces + Inter report `loaded` |
| Live Lighthouse (home, contact) | Accessibility 100, Best Practices 100, SEO 100 |
| TLS and redirects | Pass — valid certificate; `http://luxeforall.in/` and `https://www.luxeforall.in/` both 301 to `https://luxeforall.in/` |

## Not done yet

1. **Verify the contact form with one real message.** Open <https://luxeforall.in/contact/>, send a short test, and confirm it arrives in the Google Form responses. The field IDs were mapped from the live form, but only a real submission proves the consent checkbox is accepted.
2. **Search engines.** Submit `https://luxeforall.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools, then request indexing for the home page and the seven guides.
3. **Optional analytics.** Add a GTM or Meta Pixel ID in `hugo.toml` only after a privacy review, then update the cookie table if other tools are added.
4. **Optional social profiles.** `[params.social]` is intentionally empty; add only accounts you control.
5. **Full response headers.** GitHub Pages ignores `static/_headers`, so the live response has no HSTS, `X-Frame-Options`, `frame-ancestors` or `Permissions-Policy` header. The CSP is delivered by `<meta>`. For the missing headers, put Cloudflare (or a similar proxy) in front of Pages.
6. **Publish the attribution cleanup.** The footer, generator, RSS and security-page changes plus this status file are committed and pushed only when you confirm. Until then the live site still shows “Built with Hugo”.

## Repository state

- `main` is at `fe8aea5` ("Update first-luxury-watch-in-india-budget-guide.md"), pushed to `origin/main` and deployed successfully.
- GitHub Pages source is **GitHub Actions**.
- The category-filter fix (`80c5d99`) is committed and live; `/categories/watches/` now lists both watch guides.
- The attribution cleanup is **uncommitted**: modified `content/security.md`, `hugo.toml`, `layouts/partials/footer.html`, `layouts/partials/head.html`, `static/humans.txt`; new `layouts/_default/rss.xml`; new `STATUS.md`.
- Generated `public/`, `resources/` and `.hugo_build.lock` are ignored.
- No secrets, API keys or service-account files are present.
- The final production build in `public/` uses `https://luxeforall.in/`, not a localhost base URL. Rebuild with the explicit `--baseURL` command after running `hugo server`, because the dev server injects localhost canonicals.
- Reference repository `luxecultura.com` was read only; `fashluxee-php` was audited but replica-related content was not migrated.

## Publishing future edits

```bash
git add -A
git commit -m "Describe the change"
git push
```

The push triggers **Deploy to GitHub Pages**, which rebuilds and republishes the site. No manual upload is needed.
