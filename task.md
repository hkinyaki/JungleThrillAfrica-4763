# JTA — current state

Repo: /home/user/jta-website · branch `main` · dev server :4200 (tmux `jta`)

Build must run from `packages/web` with root `.env` sourced:
```
set -a; . /home/user/jta-website/.env; set +a; bun run build
```
Root-level `bun run build` fails at prerender (Turbo strips DATABASE_URL).
Always run `python3 /tmp/verify.py` after a build — tsc does not catch missing imports.

## Shipped (verified)
- [x] Enquiry pipeline: save-first → Resend → Telegram, returns `{ok, id, whatsappUrl}`
- [x] GA4 `G-KJW5RX8392` + `generate_lead` + `whatsapp_click`
- [x] Repositioned as Hugo Kinyaki's personal safari advisory (`e216fbb`)
- [x] All 35 route titles under 60 chars (`2ae22db`)
- [x] Safari camera & gear guide + per-destination gear blocks (`b78a7a8`)
- [x] Nav gold CTA deep-links to WhatsApp instead of duplicating /contact (`0358dbd`)
- [x] Local build: 34 sitemap URLs, 35 routes prerendered, 0 tsc errors, 0 lint warnings

## Parked (Hugo's call, do not build unasked)
- Camera rental page / rental selections — parked until Hugo has suppliers lined up.
  Decision 2026-08-28: existing rental wording in the gear guide **stays as-is**;
  Hugo takes enquiries and sources ad hoc.
- Multi-language (Italian / German / French) — approved as a separate future project.

## Known, accepted, not to be "fixed"
- 18 meta descriptions over 160 chars (12 journeys, 6 guides) — Hugo chose titles-only.
- `/partners` has no JSON-LD — intentionally `noindex,nofollow`, excluded from sitemap.

## Open content gap
Three circuit guides sell trips with no bookable page. Candidates:
destinations Mikumi, Lake Manyara, Udzungwa; journeys south-only fly-in,
north+south combo, boat-and-foot.

## Waiting on Hugo (platform-side, agent cannot do these)
- [ ] **Republish** — nothing reaches Google until he does. Live sitemap still 28 URLs (2026-07-03).
- [ ] GSC: resubmit `sitemap.xml`, confirm Domain property, request indexing on
      `/guides/safari-camera-gear` and `/guides/northern-vs-southern-circuit-tanzania`
- [ ] GA4: Admin → Events → Key events → mark `generate_lead` as a conversion
- [ ] Confirm `enquiries@junglethrill.africa` lands in inbox, not spam (never verified)
- [ ] Fact-check the fly-in luggage phrasing in the gear guide
