# Task 05 — Structured data and business entity consistency

Audit existing JSON-LD and implement only suitable, accurate schema.

Consider, where applicable:
- Organization.
- LocalBusiness or a more specific subtype only if eligibility and real-world details are verified.
- WebSite.
- WebPage.
- Service.
- BreadcrumbList.
- Article / BlogPosting for genuine editorial content.
- VideoObject for eligible pages with actual video content.

Requirements:
1. Use one coherent organization entity across pages where appropriate.
2. Add only verified name, URL, logo, contact details, address, area served, and official `sameAs` profiles.
3. Do not invent a street address, phone, opening hours, social URLs, awards, reviews, ratings, or price range.
4. Ensure JSON-LD matches visible page content.
5. Avoid duplicate/conflicting schema from plugins or components.
6. Use stable `@id` values based on the canonical domain.
7. Do not promise rich results or AI citations from schema.

Investigate the screenshot's apparent “Mash VC” confusion as a hypothesis, not a proven diagnosis. Recommend consistent brand wording and corroborating official profiles only where evidence supports them.

Deliverable: `SEO_AUDIT/05-schema-entity.md`, schema implementation, and validation output.
