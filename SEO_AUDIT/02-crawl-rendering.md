# Task 02 — Crawlability, Indexability, and Rendering

## Findings
1. **No accidental `noindex` / `nofollow` in public routes**:
   - Checked `src/app/**/page.tsx` — zero occurrences of `noindex` or `nofollow`.
   - `next.config.ts` only adds `X-Robots-Tag: noindex, nofollow` when `VERCEL_ENV === "preview"` (or non-production `VERCEL_ENV`).
2. **Server-Side / Static Rendering**:
   - All public routes (`/`, `/about`, `/characters`, `/characters/[slug]`, `/experiences`, `/experiences/[slug]`, `/contact`) are Server Components without `"use client"` at the page level.
   - `npm run build` confirms all 27 routes are prerendered as static HTML (`○` Static or `●` SSG).
3. **Redirects & Canonical Host**:
   - `next.config.ts` configures `trailingSlash: false`, a 301 redirect from `/characters/striker` to `/characters/bumblebee`, and a 301 redirect from apex `mashventures.in` to `https://www.mashventures.in/:path*`.
4. **External / Production Verification Needed**:
   - Live HTTP status codes, redirect chains on Cloudflare/Vercel edge, and `robots.txt` / `sitemap.xml` responses on `https://www.mashventures.in` cannot be verified locally without external network access (**not verified**).

## Changes Made
- None required; crawlability and rendering baseline are clean.
