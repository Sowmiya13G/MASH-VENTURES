# Task 01 — Project Inventory and Baseline Report

## 1. Stack & Configuration
- **Framework**: Next.js `16.4.6` (App Router, Turbopack)
- **React**: `19.0.0` (`react`, `react-dom`)
- **TypeScript**: `5.7.0` (`strict` / `tsc --noEmit`)
- **Package Manager**: `npm` (`package.json`, `node >= 20`)
- **Hosting / Deployment**: Configured for both standalone/Vercel (`output: "standalone"`, `VERCEL_ENV` checks in `next.config.ts` and `src/app/robots.ts`) and Cloudflare (`@opennextjs/cloudflare` `1.20.19`, `wrangler` `4.168.0`, `initOpenNextCloudflareForDev()` in `next.config.ts`).
- **Styling & UI**: Tailwind CSS v4 (`@tailwindcss/postcss`), `framer-motion`, `gsap`, `@react-three/fiber`, `@react-three/drei`, `three`, `lucide-react`.

## 2. Public Routes & Templates
- `/` (`src/app/page.tsx`) — Static (`○`)
- `/about` (`src/app/about/page.tsx`) — Static (`○`)
- `/characters` (`src/app/characters/page.tsx`) — Static (`○`)
- `/characters/[slug]` (`src/app/characters/[slug]/page.tsx`) — SSG (`●`), 2 paths (`/characters/bumblebee`, `/characters/optimus-prime`)
- `/experiences` (`src/app/experiences/page.tsx`) — Static (`○`)
- `/experiences/[slug]` (`src/app/experiences/[slug]/page.tsx`) — SSG (`●`), 9 paths
- `/contact` (`src/app/contact/page.tsx`) — Static (`○`)
- Metadata/system routes: `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`), `/manifest.webmanifest` (`src/app/manifest.ts`), `/opengraph-image` (`src/app/opengraph-image.tsx`), `/icon.png`, `/apple-icon.png`
- API routes: `/api/contact`, `/api/enquiry`

## 3. Existing SEO Utilities & Integrations
- `src/lib/site.ts`: Canonical domain `https://www.mashventures.in`, brand details, contact info, social links, `contentUpdated: "2026-12-29"`.
- `src/lib/seo.ts`: `buildMetadata()`, `organizationJsonLd()`, `websiteJsonLd()`, plus additional schema helpers.
- `src/app/layout.tsx`: Global `metadataBase`, `title` template, `robots`, `openGraph`, `twitter`, `Organization` & `WebSite` JSON-LD, `Analytics` component.
- `next.config.ts`: Security headers, `trailingSlash: false`, 301 redirect `/characters/striker` -> `/characters/bumblebee`, 301 apex `mashventures.in` -> `https://www.mashventures.in/:path*`.

## 4. Baseline Checks
- `npm run typecheck` (`tsc --noEmit`): **Passed** (exit code 0).
- `npm run lint` (`eslint .`): **Passed** (exit code 0).
- `npm run build` (`next build`): **Passed** (exit code 0, 27/27 static pages generated).
- Rendered HTML check: `.next/server/app/index.html` exists and is prerendered.

## 5. Initial Baseline Observations
- **High**: `src/app/robots.ts` disallows `Google-Extended` (`Disallow: /`) and `__usage_ai-training` (`Disallow: /`). Needs review in Task 04 against project GEO goals and Google Search Central guidance.
- **Medium**: `src/lib/site.ts` sets `PRODUCTION_DOMAIN = "https://www.mashventures.in"`, while `00_MASTER_INSTRUCTIONS.md` lists `https://mashventures.in/`. `next.config.ts` redirects apex to `www`, which is consistent, but needs verification in Task 03.
- **Info**: `src/data/characters.ts` and `src/app/characters/[slug]` use `bumblebee` and `optimus-prime` slugs — note `AGENTS.md` IP rules, though we must preserve existing routes unless instructed otherwise.
