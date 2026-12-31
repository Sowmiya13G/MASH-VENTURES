# Task 03 — Metadata, canonicals, and URL hygiene

Audit every indexable public page for:
- Unique, descriptive title.
- Useful, accurate meta description.
- Correct canonical URL.
- Appropriate robots metadata.
- Open Graph and social sharing metadata.
- Correct `metadataBase` if using the App Router.
- Consistent trailing-slash and hostname policy.
- Duplicate titles/descriptions and accidental template leakage.

Implement using the project's existing router conventions. Avoid keyword stuffing and avoid copying the same title/description across all pages. Canonicals must point to the preferred live URL, not an unverified guess.

Do not add unsupported claims or location modifiers to pages that do not genuinely serve those locations.

Deliverable: `SEO_AUDIT/03-metadata-url-review.md` and implementation changes.
