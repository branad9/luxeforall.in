---
title: "Security"
description: "How LuxeForAll is built to resist common web attacks, what is in scope for a VAPT review, and how to report a vulnerability."
eyebrow: "Security"
date: 2026-11-01
lastmod: 2026-12-11
---

LuxeForAll is deliberately simple: a static site served by a global CDN. There is no application server, no database, no login and no admin panel. That removes entire classes of risk before a single line of content is published.

This page explains the model, the controls in place and how to report a security issue.

## Architecture

- **Static HTML, CSS and JavaScript.** Generated at build time; the public site has no server-side code execution.
- **No database.** No SQL, no ORM, no query strings executed on a server.
- **No user accounts or admin.** Content is managed in a Git repository and deployed by an automated pipeline.
- **No server-side form handler.** The contact form posts directly to Google Forms.
- **Self-hosted assets.** Fonts, CSS and JavaScript are served from the site itself. There is no third-party script CDN.
- **Consent-gated analytics.** Google Tag Manager and the Meta Pixel load only if configured and if the visitor allows analytics.

## Common risks and controls

| Risk | Why it is reduced here |
| --- | --- |
| **DDoS** | The static host serves the site from a global CDN with infrastructure-level mitigation. A Cloudflare proxy can add another layer if needed. |
| **SQL injection** | There is no database and no server-side SQL. The public site cannot execute SQL. |
| **XSS** | No user-generated content is rendered. The build pipeline auto-escapes content; raw HTML in Markdown is disabled. A Content-Security-Policy limits script, frame and form sources. |
| **CSRF** | There are no authenticated actions or state-changing server endpoints. The only form posts to Google Forms. |
| **Credential theft** | There are no user accounts, passwords or admin sessions on the public site. |
| **Supply-chain risk** | No runtime npm dependencies, no CDN scripts and no third-party JavaScript. Deployment actions are pinned to known versions and kept up to date. |
| **Clickjacking** | The site is not designed to be framed. A `frame-ancestors` policy is included in the optional `_headers` file for hosts that support response headers. |
| **Data exposure** | The site stores no customer data. Contact messages are held by Google Forms, not by the site. |

## VAPT scope

A vulnerability assessment and penetration test can reasonably cover:

- The public site at `https://luxeforall.in` (HTTP headers, TLS, content injection, client-side script execution).
- The `sitemap.xml`, `llms.txt`, `robots.txt`, RSS and search index for unintended data exposure.
- The contact form flow to Google Forms (validation, spam controls, data minimisation).
- The deployment workflow and repository configuration (least privilege, pinned actions, branch protection).
- The optional analytics configuration (consent gating, no loading before consent).

Out of scope:

- Third-party services such as the static host, Google Forms, Google Tag Manager and Meta.
- Social engineering of the editor.
- Physical security.
- Denial-of-service testing that degrades the site for other users.

## Controls to verify

- HTTPS is enforced by the host; HSTS is recommended via a fronting proxy such as Cloudflare.
- TLS certificates are managed by the host.
- The Content-Security-Policy is delivered in a `<meta>` tag because the host does not allow custom response headers. The optional `_headers` file provides stronger headers on hosts that support them.
- The contact form has a honeypot field and server-side validation by Google Forms.
- Analytics do not load until consent; Global Privacy Control is respected.
- Dependencies are minimal and reviewed; the build toolchain version is pinned in the deployment workflow.

## Reporting a vulnerability

Please use the [contact form](/contact/) and start your message with **SECURITY**. Include:

- The URL or component affected.
- A clear description and, if possible, reproduction steps.
- The potential impact.
- Whether you want to be credited.

Please do not include exploit code against third-party services, and do not test in a way that affects other users. We aim to acknowledge reports within three working days and will keep you updated on remediation.

## Safe harbour

We will not pursue legal action against researchers who:

- Act in good faith and within the scope above.
- Avoid privacy violations, data destruction and service disruption.
- Give us a reasonable opportunity to fix the issue before public disclosure.
- Do not exploit an issue beyond what is needed to demonstrate it.

## Limitations

The static host does not support custom HTTP response headers. This means HSTS, `X-Frame-Options` and some CSP directives depend on a fronting proxy or host. If you need a hardened header set, put Cloudflare in front of the site and apply the provided `_headers` values as response headers.

No site is perfectly secure. This page describes the design and the controls we can verify, not a guarantee.
