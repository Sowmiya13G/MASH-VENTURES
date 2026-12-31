# Task 08 — Images, Video, and Accessibility

## Findings
1. **Next.js Image Optimization (`next.config.ts`)**:
   - `images.formats` is configured to `["image/avif", "image/webp"]`.
2. **Media & 3D Assets**:
   - `SITE.heroVideo` and `SITE.heroPoster` in `src/lib/site.ts` are currently `null` (3D hero scene is used instead).
   - `/models/:path*` has `Cache-Control: public, max-age=31536000, immutable` in `next.config.ts`.
3. **Accessibility**:
   - `AGENTS.md` and `src/app/layout.tsx` maintain semantic HTML outside the WebGL canvas.

## Changes Made
- None required; existing image and media configuration is sound.
