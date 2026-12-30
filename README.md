# PGPA Visual Newsroom

Youth-led visual journalism covering professional sports, UBC Thunderbirds, VSSAA high school athletics, supporter culture, school life, cityscapes, and STORMFRAME poster editions across Metro Vancouver.

- **Production site**: `https://pgpavisualnewsroom.netlify.app/`
- **Stack**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (static site published to `dist/` on Netlify; optional Express server in `server.ts` for local dev / self-hosting).

## Development & Verification Commands

```bash
npm install               # Install dependencies
npm run dev               # Start local Vite + Express dev server on port 3000
npm run typecheck         # TypeScript static checks (tsc --noEmit)
npm test                  # Run Node unit test suite (node:test via tsx)
npm run build             # Build SPA + generate static SEO/pre-rendered HTML + strip dist EXIF
npm run start             # Start production Express server serving dist/ (optional local/Node host)
npm run images:responsive # Regenerate responsive image variants & prune orphaned variants
```

## Deployment Architecture

### 1. Netlify Static Deployment (Primary)
- `netlify.toml` runs `npm run build` and publishes `dist/`.
- `scripts/generate-static-seo.ts` generates per-route static HTML (with pre-rendered semantic content inside `#root`, canonical URLs, `hreflang`, Open Graph / Twitter cards, and JSON-LD), `sitemap.xml`, `robots.txt`, and verifies that every Open Graph / structured-data image exists on disk.
- `scripts/strip-dist-exif.mjs` strips EXIF, IPTC, and XMP metadata from published images inside `dist/assets/` without modifying source originals in `public/`.
- `public/_headers` and `public/_redirects` configure security headers, cache rules, and SPA fallback routing.

### 2. Optional Express Server (`server.ts`)
- Used locally (`npm run dev` / `npm run start`) and exposes `/api/health`.
- AI Ask Desk (`/api/ask-desk`) is disabled by default (`ENABLE_AI_CHAT=false`) and never enabled in static Netlify builds.

## Environment Variables

See `.env.example`. Never store private keys or secrets in `VITE_*` variables.

- `VITE_PUBLIC_EDITORIAL_EMAIL` — Optional public newsroom inbox (e.g. `newsroom@example.org`). When unset, `/contact` and `/contribute` stay in structured copy-template mode rather than displaying an unverified address.
- `VITE_HIDE_UNVERIFIED_BROADCAST_MEDIA` — Optional (`false` by default). Set to `true` on public builds to hide embedded broadcast video players while keeping the match report and official links intact.
- `SITE_ORIGIN` — Canonical origin used when generating static SEO HTML and `sitemap.xml` (defaults to `https://pgpavisualnewsroom.netlify.app`).
- `REQUIRE_EXIF_STRIP` — Set to `true` (automatic on `CI` / `NETLIFY`) to fail the build if ImageMagick is unavailable when stripping EXIF metadata.

## Rollback

To roll back a static release on Netlify, restore the previous immutable deploy from the Netlify Deploys dashboard or revert the Git commit and re-run `npm run build`.
