# Track 2 SEO code edits — progress

## Done
- [x] Journey `seoTitle` field added to interface + all 12 populated
- [x] journeys/[slug].tsx: keyword-led doc title + H1, emotional name→eyebrow, BreadcrumbList JSON-LD
- [x] destinations.ts: added metaDescription field to interface

## In progress
- [ ] destinations.ts: write 6 metaDescription values (150–160 chars, complete thought)
- [ ] destinations/[slug].tsx: use metaDescription instead of intro.slice(0,155); add BreadcrumbList
- [ ] guides/[slug].tsx: add BreadcrumbList

## Then
- [ ] tsc --noEmit = 0
- [ ] oxlint src/web --deny-warnings clean
- [ ] rm -rf dist && vite build prerenders all routes
- [ ] verify breadcrumb/metas in dist HTML
- [ ] commit + push, tell Hugo to republish

## Deferred (need Hugo input)
- sameAs on Person (IG/FB handles), GA4 tag (G-XXXX), content cluster guides
