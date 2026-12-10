# Website redesign
This branch is a separate preview of the six-page design supplied by the client. Do not merge before review.

## Hosting
The verified production origin is https://www.arteriobimsolution.com. Override NEXT_PUBLIC_SITE_URL if the domain changes. Vercel preview builds and local development are intentionally noindex. Configure EMAIL_HOST, EMAIL_PORT, EMAIL_SECURE, EMAIL_USER, EMAIL_PASS, EMAIL_FROM and EMAIL_TO as described in README. On production, apply a shared rate limit to POST /api/contact; the in-process throttle is not distributed.

## Verify before release
- npm ci (or the repository's existing package manager), npm run build, npm run lint.
- Test mobile and desktop routes, project galleries, keyboard controls and enquiry delivery.
- Run Lighthouse on the preview; confirm canonical URLs, sitemap, robots and structured data on production.
- Verify portfolio image permissions, project sector labels, and the 4+/50+ marketing figures from the supplied PDF. The scan comparison is an illustrative SVG, not actual scan data. The team photo, client quote and case study client/location are intentionally omitted until supplied.
- Existing Next.js dependencies remain unchanged to avoid mixing a framework migration with the design change. Upgrade and audit them before production.

## Portfolio media
The prebuild task fetches existing raster portfolio assets and generates 800px WebP files with content-hashed names, served directly from Vercel with immutable caching. The generated manifest maps each successful source URL; failed fetches retain the original URL and use Next image optimization. Check build logs for optimized counts. The script uses the pinned Next 13 image optimizer; revisit the adapter on upgrades.
