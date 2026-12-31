# Task 03 — Metadata, Canonicals, and URL Hygiene

## Findings
1. **Consistent `metadataBase` and Canonicals**:
   - `src/app/layout.tsx` sets `metadataBase: new URL(`${SITE_URL}/`)` where `SITE_URL` resolves to `https://www.mashventures.in`.
   - Every public page (`/`, `/about`, `/characters`, `/characters/[slug]`, `/experiences`, `/experiences/[slug]`, `/contact`) uses `buildMetadata()` in `src/lib/seo.ts`, which sets `alternates.canonical` to `absoluteUrl(path)`.
2. **Unique Titles & Descriptions, No Template Leakage**:
   - `buildMetadata()` uses `title: { absolute: fullTitle }` to avoid double-appending `| MASH VENTURES` from `layout.tsx`'s `title.template`.
3. **URL Hygiene**:
   - `next.config.ts` enforces `trailingSlash: false` and 301-redirects apex `mashventures.in` to `https://www.mashventures.in/:path*`.
4. **Low-Severity Observation**:
   - `DEFAULT_KEYWORDS` in `src/lib/seo.ts` includes 19 keyword phrases; while harmless, modern search engines ignore `meta[name="keywords"]`.

## Changes Made
- None required; metadata, canonicals, and URL hygiene are already cleanly implemented.
