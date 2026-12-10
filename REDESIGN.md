# Website redesign
This branch is a separate preview of the six-page design supplied by the client. Do not merge before review.

## Hosting
Set NEXT_PUBLIC_SITE_URL to the verified production origin (e.g. https://your-domain.example, without trailing slash). Preview builds and builds without a configured production URL are intentionally noindex. Configure EMAIL_HOST, EMAIL_PORT, EMAIL_SECURE, EMAIL_USER, EMAIL_PASS, EMAIL_FROM and EMAIL_TO as described in README. On production, apply a shared rate limit to POST /api/contact; the in-process throttle is not distributed.

## Verify before release
- npm ci (or the repository's existing package manager), npm run build, npm run lint.
- Test mobile and desktop routes, project galleries, keyboard controls and enquiry delivery.
- Run Lighthouse on the preview; confirm canonical URLs, sitemap, robots and structured data on production.
- Verify portfolio image permissions, project sector labels, and the 4+/50+ marketing figures from the supplied PDF. The scan comparison is an illustrative SVG, not actual scan data. The team photo, client quote and case study client/location are intentionally omitted until supplied.
- Existing Next.js dependencies remain unchanged to avoid mixing a framework migration with the design change. Upgrade and audit them before production.
