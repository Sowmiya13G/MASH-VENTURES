# Task 05 — Structured Data and Business Entity Consistency

## Findings
1. **Organization & WebSite Schema (`src/lib/seo.ts`, `src/app/layout.tsx`)**:
   - `organizationJsonLd()` outputs `@type: ["Organization", "EntertainmentBusiness"]` with stable `@id: "https://www.mashventures.in/#organization"`.
   - Includes verified `name`, `alternateName`, `legalName`, `telephone`, `url`, `logo`, `image`, `address` (Alathur, Kanchipuram, Tamil Nadu 603110), `hasMap`, `email`, `areaServed` (Chennai, Kanchipuram, Tamil Nadu, India), `knowsAbout`, `sameAs` (LinkedIn & Instagram), and `contactPoint`.
   - `websiteJsonLd()` outputs `@type: "WebSite"` with `@id: "https://www.mashventures.in/#website"` and `publisher` referencing `#organization`.
2. **Page-Level Schema**:
   - `HomePage` (`src/app/page.tsx`) outputs `FAQPage` and `ItemList` JSON-LD.
   - `breadcrumbJsonLd()`, `serviceJsonLd()`, and `itemListJsonLd()` are used across `/about`, `/characters`, `/experiences`, and `/contact`.
3. **Brand/Entity Disambiguation ("Mash VC" Hypothesis)**:
   - The word "Ventures" in "MASH VENTURES" can overlap with venture capital entities like "Mash VC" in generic or ambiguous queries.
   - The site consistently pairs "MASH VENTURES" with "robot characters for events", "Chennai", and "India" in titles, descriptions, `knowsAbout`, and visible copy.
   - Structured data alone cannot resolve entity confusion; consistent external profiles (Google Business Profile, LinkedIn, Instagram, and event directory listings) are required.

## Changes Made
- None required; existing JSON-LD is accurate, consistent, and free of fabricated properties.
