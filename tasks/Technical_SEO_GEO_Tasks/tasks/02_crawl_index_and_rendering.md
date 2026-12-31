# Task 02 — Crawlability, indexability, and rendering

Audit all public routes for:
- HTTP status and redirect behavior where locally testable.
- Accidental `noindex` / `nofollow`.
- Canonical conflicts.
- Orphan pages and broken internal links.
- Important content hidden behind client-only rendering.
- Duplicate or near-duplicate page templates/content.
- Pagination or query-parameter URL handling, if present.

For Next.js, verify that primary page text, headings, links, and metadata are available to crawlers in rendered HTML. Prefer Server Components/SSR/SSG where appropriate, but do not convert components without a clear reason.

Fix only confirmed issues. Preserve functionality and report anything that needs production URL crawling or external access.

Deliverable: `SEO_AUDIT/02-crawl-rendering.md` plus minimal code fixes where justified.
