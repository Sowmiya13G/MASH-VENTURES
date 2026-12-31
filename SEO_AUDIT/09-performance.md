# Task 09 — Core Web Vitals and Performance

## Findings
1. **Font Loading (`src/app/layout.tsx`)**:
   - Uses `next/font/google` (`Archivo`, `IBM_Plex_Sans`, `IBM_Plex_Mono`) with `display: "swap"`, preventing render-blocking external font requests.
2. **Compression & Caching (`next.config.ts`)**:
   - `compress: true`, `poweredByHeader: false`, `images.formats: ["image/avif", "image/webp"]`.
   - `/models/:path*` cached with `public, max-age=31536000, immutable`.
3. **Static Generation**:
   - All 27 public pages are prerendered at build time (`○` Static / `●` SSG), minimizing TTFB.
4. **Field Data & Lab Scores**:
   - PageSpeed Insights / CrUX field data and live Lighthouse lab scores were **not verified** (no external network access in this environment).

## Changes Made
- None required; performance fundamentals are well-configured.
