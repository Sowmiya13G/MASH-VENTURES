# Task 06 — Site Architecture and Internal Linking

## Findings
1. **Shallow, Clear Hierarchy**:
   - Top navigation (`NAV_LINKS` in `src/lib/site.ts`) links directly to `/` (Home), `/characters` (Fleet), `/experiences` (Services), `/about` (About), and `/contact` (Contact).
   - All 2 character detail pages (`/characters/[slug]`) and 9 experience detail pages (`/experiences/[slug]`) are reachable within 1–2 clicks from the homepage.
2. **No Orphan Pages or Doorway Pages**:
   - All routes in `src/app/sitemap.ts` are linked from the main navigation or hub pages (`/characters`, `/experiences`).
   - No thin location-permutation doorway pages exist.
3. **Breadcrumbs**:
   - `breadcrumbJsonLd()` is implemented in `src/lib/seo.ts` and used on subpages.

## Changes Made
- None required; site architecture and internal linking are clean.
