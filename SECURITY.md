# Security Policy

LuxeForAll is a static Hugo site served by GitHub Pages. This document explains the security model, how to report a problem, and the limits of what the site can control.

## Supported versions

Only the current `main` branch and the deployed site at https://luxeforall.in are supported. There are no versioned releases of the site.

## Security model

| Area | Design |
| --- | --- |
| Server | None. GitHub Pages serves pre-built HTML, CSS, JS and images from a CDN. |
| Database | None. No SQL, no ORM, no server-side query execution. |
| Admin panel | None. Content is managed in Git and deployed by GitHub Actions. |
| User accounts | None. No login, passwords or sessions on the public site. |
| Contact form | Posts directly to a Google Form through a hidden iframe. The site stores nothing. |
| Analytics | Disabled by default. Google Tag Manager and Meta Pixel load only when an ID is configured **and** the visitor consents. |
| Search | `index.json` is downloaded and filtered in the browser. Queries are not sent to a server. |
| Dependencies | No runtime npm packages, no CDN scripts and no external theme. Fonts are self-hosted. |
| Build | Hugo Extended is pinned to `0.172.0` in both workflows. |

This removes entire classes of risk: SQL injection, server-side template injection, credential theft from an admin panel, CSRF against authenticated actions, and database exposure.

## Controls in place

- **Content Security Policy** in `layouts/partials/head.html` (meta tag) and `static/_headers` (for hosts that support response headers).
- **`X-Content-Type-Options: nosniff`** and a strict `Referrer-Policy`.
- **`X-Frame-Options: DENY`** and `frame-ancestors 'none'` in `_headers`. GitHub Pages ignores response headers, so this depends on a fronting proxy such as Cloudflare.
- **HSTS** in `_headers`; enable it at the proxy/CDN layer for GitHub Pages.
- **Honeypot field** on the contact form to reduce automated spam.
- **No raw HTML in Markdown.** `markup.goldmark.renderer.unsafe = false`.
- **Escaped search rendering.** Results are inserted with escaped values, never raw HTML from the index.
- **Consent gating.** Analytics scripts are injected only after an explicit choice; Global Privacy Control is treated as a decline.
- **Least-privilege workflows.** The deploy job has `contents: read`, `pages: write`, `id-token: write`; the build check has `contents: read` only.

## GitHub Pages header limitation

GitHub Pages does not support custom HTTP response headers. As a result:

- The CSP is delivered in a `<meta>` tag. Meta-delivered CSP does not support `frame-ancestors`, `report-uri` or `sandbox`.
- HSTS, `X-Frame-Options` and `Permissions-Policy` cannot be set on GitHub Pages directly.

`static/_headers` contains the intended policy. If you need the full header set, put Cloudflare (or another proxy/host that supports headers) in front of the site and apply those values as response headers. This limitation is documented on `/security/` and in the README.

## Reporting a vulnerability

Please use the contact form at https://luxeforall.in/contact/ and start your message with **SECURITY**. Include:

- The URL or component affected.
- A clear description and, if possible, reproduction steps.
- The potential impact.
- Whether you want to be credited.

Do **not** include exploit code aimed at third-party services. Do **not** test in a way that affects other users, degrades the site or accesses data that is not yours.

We aim to acknowledge reports within **three working days** and will keep you updated on remediation. Please give us a reasonable window to fix the issue before public disclosure.

## Scope

In scope:

- The public site at `https://luxeforall.in` (headers, TLS, client-side injection, script execution).
- Generated files: `sitemap.xml`, `llms.txt`, `robots.txt`, `index.json`, `index.xml`.
- The contact form flow and spam controls.
- Repository configuration, GitHub Actions workflows and branch protection.
- Consent gating and analytics configuration.

Out of scope:

- GitHub, Google Forms, Google Tag Manager, Meta and other third-party services.
- Social engineering of the editor.
- Physical security.
- Denial-of-service testing that affects other users.
- Reports that require an unsupported browser or a compromised local machine.

## Safe harbour

We will not pursue legal action against researchers who:

- Act in good faith and within the scope above.
- Avoid privacy violations, data destruction and service disruption.
- Give us a reasonable opportunity to fix the issue before public disclosure.
- Do not exploit an issue beyond what is needed to demonstrate it.

## Operational notes

- **Secrets:** there are none in the repository. Analytics IDs are public by design. Never commit Google service-account keys, API secrets or form responses.
- **Dependencies:** update the Hugo version and GitHub Actions deliberately, then run the build workflow before merging.
- **Content:** do not paste third-party scripts, tracking pixels or embedded iframes into Markdown. Add them through reviewed templates and update the CSP at the same time.
- **Backups:** Git history is the backup. Keep commits small and descriptive.
- **Incident response:** if the site is compromised, disable the Pages deployment, revert to the last known-good commit, rotate any credentials that could have been exposed, and review the Actions logs.

No site is perfectly secure. This policy describes the design and the controls that can be verified, not a guarantee.
