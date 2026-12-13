# Repository status — LuxeForAll

Last updated: **2026-12-13**
Branch: `main`
Deployment: **live** at <https://luxeforall.in/> from commit `8aabbb8`, via GitHub Pages and the **Deploy to GitHub Pages** workflow.
Workflow run: [49055466815](https://github.com/branad9/luxeforall.in/actions/runs/49055466815) — success.

---

## Where the project stands

The Hugo site is complete, committed, pushed and live on the custom domain. GitHub Pages is publishing from the Actions workflow, and both `http://` and `www.` redirect to `https://luxeforall.in/`.

- Target directory: `C:\Users\admin\Documents\GitHub\luxeforall.in`
- Remote: `https://github.com/branad9/luxeforall.in.git`
- Production domain: `https://luxeforall.in`
- Contact: existing Google Form, posted directly from `/contact/`
- Content: thirteen long-form guides, six category pages, Start Here, About, FAQ, Contact, Tour, Search and all legal/security pages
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

- Thirteen guides: first watch (global), first watch in India on a budget, watch servicing costs, bag resale, fake-bag authentication, gold/vermeil/plated, diamond buying, quiet-luxury capsule, men’s office wardrobe, buying authentic luxury online, pre-owned luxury, and luxury gifting (general and weddings).
- Every guide has FAQs (visible accordion + FAQPage JSON-LD), cover image, disclosure block, related posts and breadcrumbs.
- The blog list and category pages paginate at **6 posts per page** (`[pagination]` in `hugo.toml`). With thirteen posts, the blog list renders three pages; each pager page has its own canonical, `og:url`, “Page N” title and WebPage schema URL.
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

### Blog expansion

Six new long-form guides were added on 2026-12-13, one per category, each with six FAQs, a cover, disclosure block, related links and full schema:

| Category | Guide |
| --- | --- |
| Watches | Watch Servicing in India: What It Really Costs and When It Is Due |
| Bags | How to Spot a Fake Designer Bag: 12 Checks That Actually Matter |
| Jewellery | Diamond Buying in India: Why the Certificate Matters More Than the Sparkle |
| Style | A Men’s Office Wardrobe for Indian Weather: 10 Pieces That Work |
| Gifting | Luxury Wedding Gifting in India: A Budget Guide That Avoids Waste |
| Guides | Pre-Owned Luxury in India: Buy the History, Not Just the Item |

- Every new guide is India-focused, avoids replica promotion and uses indicative price bands rather than invented quotes.
- Seven covers were generated locally in the existing house style with Pillow: six for the new guides and one to replace the duplicate cover on the India watch guide.
- New internal links connect the batch to the existing guides; all resolve.
- The India watch guide description was shortened to fit the meta-description range.

### India scope (live)

The whole site now speaks to Indian buyers, not just the six India-first guides. This work is committed as `8aabbb8`, built, verified locally and deployed.

- **`/india/` hub.** A pillar page with rupee budget bands from ₹25,000 to the UHNI tier, an authorised-dealer and resale-platform directory, GST and import-duty explainers, worked duty examples, authenticity and invoice/warranty guidance, service-centre advice, monsoon care, a private-client section and official-source links.
- **`data/india.yaml`.** A single source for eight dealers and platforms — Ethos, Tata CLiQ Luxury, Helios, Zimson, Jay’s Watch Store, Confidential Couture, CaratLane and Tanishq — with authentication, return terms, policy URLs and a “checked December 2026” date.
- **Two shortcodes.** `india-dealers.html` renders the policy table; `india-tax.html` renders the dated GST/duty summary. Every guide uses the tax block so the volatile rates live in one place.
- **Every guide has INR bands.** Added India-specific ranges to all thirteen posts, including the three that previously had no India coverage (global first-watch guide, bag resale, authentication) and the two with only passing mentions (vermeil jewellery, quiet-luxury capsule). The four guides that still lacked explicit bands — diamond, authentication, pre-owned and fake-bag — gained dated budget tables.
- **Dated figures and sources.** GST 18% on watches, 3% on precious-metal jewellery and 1.5% on cut and polished diamonds (CBIC Notification 9/2025-Central Tax (Rate), effective 22 September 2025). Baggage allowance ₹75,000 / ₹25,000 and 38.5% duty on the excess (Baggage Rules, 2026; Notification 26/2016-Customs). TCS 1% above ₹10 lakh (CBDT Notification 36/2025). Swiss-origin TEPA duty path from 15.71% in 2026 to zero by 2031. Commercial cargo watch duty about 43.96% before freight.
- **Authenticity and care.** Invoice/GSTIN/HSN checks, warranty limits in India, BIS hallmark and HUID verification, platform authentication promises, consumer recourse, authorised versus independent watchmakers, and monsoon storage for bags, watches, jewellery and clothing.
- **Navigation and discovery.** India is in the primary menu, the home page has an India band, Start Here explains the hub, the LLM summary links it, and the sitemap/search index include it.
- **Cover.** A new 1200×630 India hub cover in the house style.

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
| Production build (`hugo --minify --gc --panicOnWarning --environment production --baseURL https://luxeforall.in/`) | Pass — 48 pages, 27 static files, 7 redirect aliases |
| `/india/` hub | Pass — page builds at 49 KB with budgets, dealer table, tax block, FAQ and official sources; canonical `https://luxeforall.in/india/` |
| India scope across all 13 guides | Pass — every guide contains rupee bands, an India section and the dated `india-tax` block; 0 posts with zero INR coverage |
| Dealer and platform table | Pass — all 8 entries render with authentication, returns, policy URL and “checked December 2026” |
| Internal link crawl | Pass — 49 links checked, 0 errors |
| JSON-LD parse | Pass — 0 errors; the hub emits WebPage, BreadcrumbList and FAQPage |
| Unique titles and H1s | Pass — 38 unique titles, no duplicates; descriptions all 50–170 characters |
| UTF-8 content | Pass — rupee signs and curly quotes render correctly in built HTML |
| Sitemap and LLM summary | Pass — `/india/` is in `sitemap.xml`, `llms.txt` links the hub, and the search index includes it |
| Lighthouse on `/india/` | Pass — Accessibility 100, Best Practices 100, SEO 100; 0 failures |
| Mobile layout at 375 px | Pass — no horizontal page overflow; the dealer table scrolls inside its own container; the home India band stacks |
| Live `/india/` and sitemap | Pass — HTTP 200 at <https://luxeforall.in/india/>; `/india/` present in `sitemap.xml` |
| Deployment of `8aabbb8` | Pass — workflow run 49055466815 completed successfully |
| Attribution scan of `public/` (`Hugo`, `GitHub`, `generator`, `Powered by`) | Pass — 0 matches in HTML, XML, TXT and JSON apart from the privacy-policy hosting disclosure |
| Live attribution check (`https://luxeforall.in/`) | Pass — no `<meta name="generator">`; footer reads “No trackers load before consent.” |
| `<meta name="generator">` on every HTML page | Pass — absent; `disableHugoGeneratorInject = true` |
| RSS feeds (`/index.xml`, `/blog/index.xml`, each `/categories/*/index.xml`) | Pass — valid XML, correct `en-IN` language, 25 / 13 / 2–3 items, no `<generator>` |
| Internal link crawl across all generated HTML | Pass — 0 broken links; `/page/1/` aliases excluded as generated redirects |
| JSON-LD parse | Pass — 0 parse errors; FAQPage + BlogPosting on all six new guides |
| Unique titles, one H1, description and canonical on every content page | Pass — 0 duplicates; alias redirects excluded |
| New guide covers | Pass — all seven 1200×630 JPEGs present in `public/images/blog/` and referenced correctly |
| UTF-8 content | Pass — no replacement characters; rupee sign and curly quotes render correctly |
| Blog pagination | Pass — `/blog/`, `/blog/page/2/`, `/blog/page/3/` generated with 6 / 6 / 1 cards |
| Category filters (local) | Pass — watches 3 cards; bags, gifting, guides, jewellery and style 2 cards each; correct pill active |
| New posts in `sitemap.xml` | Pass — all six URLs present |
| Live category filter (`https://luxeforall.in/categories/watches/`) | Pass — two watch guides listed; fix is deployed |
| Live blog batch (`https://luxeforall.in/blog/watch-servicing-india/`, `/categories/bags/`) | Pass — new guides render with covers, FAQs and schema; category pages list them |
| Deployment of `b34b07a` | Pass — workflow run 49050515410 completed successfully |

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
2. **Search engines.** Submit `https://luxeforall.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools, then request indexing for the home page and the thirteen guides.
3. **Optional analytics.** Add a GTM or Meta Pixel ID in `hugo.toml` only after a privacy review, then update the cookie table if other tools are added.
4. **Optional social profiles.** `[params.social]` is intentionally empty; add only accounts you control.
5. **Full response headers.** GitHub Pages ignores `static/_headers`, so the live response has no HSTS, `X-Frame-Options`, `frame-ancestors` or `Permissions-Policy` header. The CSP is delivered by `<meta>`. For the missing headers, put Cloudflare (or a similar proxy) in front of Pages.
6. **India scope is live.** The `/india/` hub, dealer data, shortcodes, guide additions, navigation and cover are committed as `8aabbb8` and deployed. Re-check dealer policies, GST and duty rates before each quarterly update.
7. **Optional:** add real affiliate relationships to `data/retailers.yaml` once approved, then mark only the affected posts `affiliate: true`. No retailer is currently configured as affiliate.

## Repository state

- `main` is at `8aabbb8` ("Add India hub with rupee budgets, dealer policies and duty guidance"), pushed to `origin/main`; the live site reflects that commit.
- GitHub Pages source is **GitHub Actions**.
- The category-filter fix (`80c5d99`) is committed and live; `/categories/watches/` now lists both watch guides.
- The attribution cleanup (`2c9f7aa`) is committed and live: footer credit, generator meta, RSS generator and security-page references are removed.
- The blog expansion (`b34b07a`) is committed and live: six new posts, seven new covers, the India cover/description fix and the status update.
- The India scope (`8aabbb8`) is committed and live: `content/india.md`, `data/india.yaml`, two shortcodes, thirteen edited guides, CSS, navigation, home, LLM summary and the new cover.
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
