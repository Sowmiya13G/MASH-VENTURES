# Task 04 — Sitemap, robots.txt, and Crawler Access

## Findings
1. **Sitemap (`src/app/sitemap.ts`)**:
   - Generates `/sitemap.xml` with absolute URLs under `https://www.mashventures.in`.
   - Uses a genuine `LAST_MODIFIED` date (`SITE.contentUpdated = "2026-12-29"`).
   - Includes only canonical, public, indexable routes (`/`, `/characters`, `/characters/[slug]`, `/experiences`, `/experiences/[slug]`, `/about`, `/contact`).
2. **Robots (`src/app/robots.ts`)**:
   - Blocks non-production environments (`Disallow: /`).
   - In production, allows `*` on `/` while disallowing `/api/` and `/admin/`, and references `https://www.mashventures.in/sitemap.xml`.
   - Explicitly disallows `Google-Extended` and `__usage_ai-training` (`Disallow: /`).
   - **Crawler Policy Note**: `Googlebot` (Search & AI Overviews) is **allowed** (`*`). `Google-Extended` controls Gemini model training and Grounding with Google Search; disallowing it does not block Google Search indexing, but opts out of Gemini training/grounding. Per existing code comments, this restriction is intentionally preserved.

## Manual Submission Steps (Not Verified Externally)
1. **Google Search Console**: Submit `https://www.mashventures.in/sitemap.xml` under *Sitemaps*.
2. **Bing Webmaster Tools**: Submit `https://www.mashventures.in/sitemap.xml` under *Sitemaps*.

## Changes Made
- None required; `robots.ts` and `sitemap.ts` are clean and intentional.
