# SEO Audit — Jungle Thrill Africa (junglethrill.africa)
Date: 2026-08-27
Commits: `e216fbb`, `2ae22db`, plus the camera & gear content pass — pushed to `main`

## Summary

Repositioned the whole site from generic agency voice to **Hugo Kinyaki, personal safari
insider** across titles, meta descriptions, hero copy, CTAs and structured data. Fixed 8
page titles and 5 descriptions that were over Google's display caps, and added
`ContactPage` schema to `/contact` — previously the only public page with no structured
data at all. Found and fixed a bug where CTAs labelled "WhatsApp" actually linked to a
form.

**Second pass (approved):** fixed all 24 over-cap detail-page titles by dropping the
23-char ` | Jungle Thrill Africa` suffix on journey/destination/guide detail pages only,
plus trimming the 4 guide titles that were still over cap without it. Every one of the 34
routes now passes the 60-char title cap.

**Third pass (content):** added a new cornerstone guide, `/guides/safari-camera-gear`
(15 sections, 7 FAQs, ~2,900 words) targeting camera/gear search intent, plus a
"Camera & Gear for [park]" block on all 6 destination pages linking back to it. That is
7 new internal links into a single hub page and 6 destination pages made materially
longer and more useful. Sitemap 33 → 34 URLs, prerendered routes 34 → 35.

Outstanding: **18 meta descriptions are still over the 160-char cap** (12 journeys,
6 guides). Hugo chose to leave these for now — Google frequently rewrites descriptions
anyway, and they don't truncate as damagingly as titles.

## Keyword Targets

- **Primary:** Tanzania safari, tailor-made Tanzania safari
- **Secondary:** Hugo Kinyaki, safari insider / personal safari advisor, Serengeti safari,
  northern vs southern circuit, Great Migration
- **New cluster (gear pass):** safari camera gear, best lens for safari, what camera to
  bring on safari, safari photography tips, safari packing list, camera rental Tanzania
- **Positioning shift:** away from "we / our team / packages / agency" → "I / me / my",
  *custom planning*, *personal host*, *bespoke insider guidance*

## Findings & Fixes

| Area | Status | Issue Found | Fix Applied |
|---|---|---|---|
| Brand positioning | ✅ Fixed | Generic agency voice ("we", "our tailor-made safaris") | First-person Hugo voice across hero, FAQ, About |
| Meta titles | ✅ Fixed | 7 of 8 static titles over 60 chars once the ` \| Jungle Thrill Africa` suffix was appended | All 8 now 48–58 chars |
| Meta descriptions | ✅ Fixed | 5 static descriptions over 160 chars | All now 143–156, each names Hugo where natural |
| Homepage schema | ✅ Added | `TravelAgency` had no founder | Added `founder` Person (Hugo Kinyaki), `alternateName`, `slogan` |
| About schema | ✅ Improved | Thin `Person` block | Added `givenName`, `familyName`, `url`, `email`, `knowsLanguage` |
| Guide schema | ✅ Fixed | `Article.author` was the org, not a person | Author is now Person → Hugo Kinyaki (E-E-A-T signal) |
| Contact schema | ✅ Added | No JSON-LD on `/contact` | `ContactPage` + `mainEntity` Person → Hugo |
| CTA integrity | ✅ Fixed | Buttons promising WhatsApp linked to `/contact` | New shared `WhatsAppCta` deep-links to `wa.me` with a context-aware prefilled message |
| CTA wording | ✅ Fixed | "Plan Your Safari", "Let's Start a Conversation" | "Chat with Hugo", "Start Planning with Hugo", "Let's Talk on WhatsApp", "Message Hugo Directly", "Email Hugo" |
| Email display | ✅ Fixed | Mixed/generic address shown | Displays `hugo@junglethrill.africa` sitewide |
| H1 hierarchy | ✅ OK | — | Exactly 1 H1 on all 34 routes |
| Canonicals | ✅ OK | — | Self-referencing on all 34 routes |
| Crawl directives | ✅ OK | — | `index,follow` on 33 public routes; `/partners` intentionally `noindex` and excluded from sitemap |
| Sitemap | ✅ OK | — | 33 URLs, regenerated; no new routes added |
| Detail-page titles | ✅ Fixed | 24 titles 61–92 chars, truncating in the SERP | Dropped the ` \| Jungle Thrill Africa` suffix on detail pages via a new `appendSiteName={false}` prop + trimmed 4 guide titles. All 34 routes now ≤60 |
| Detail-page descriptions | ⚠️ Open | 18 descriptions 162–207 chars | Deferred by Hugo — Google often rewrites these anyway |
| Content gap: gear intent | ✅ Added | No page answered "what camera/lens do I need for safari", a high-volume research query | New guide `/guides/safari-camera-gear` — title 54 chars, desc 151, `Article` + `BreadcrumbList` + `FAQPage` |
| Destination page depth | ✅ Added | 6 destination pages had no practical packing/gear content | Per-park "Camera & Gear for [park]" block (summary + 4 bullets) with a link into the gear hub |
| Internal linking | ✅ Improved | New guide would have been an orphan | 6 destination pages link in; the guide links out to 3 guides, 5 destinations, 3 journeys |
| Sitemap | ✅ Updated | New route added | Regenerated: 34 URLs, 35 routes prerendered |

## Meta Tags (Final — pages changed this pass)

| Page | Title (chars) | Desc (chars) |
|---|---|---|
| `/` | Tanzania Safaris by Hugo Kinyaki \| Jungle Thrill Africa (55) | 144 |
| `/about` | About Hugo Kinyaki — Safari Insider \| Jungle Thrill Africa (58) | 151 |
| `/contact` | Plan Your Safari with Hugo Kinyaki \| Jungle Thrill Africa (57) | 145 |
| `/guides` | Tanzania Safari Guides & Advice \| Jungle Thrill Africa (54) | 156 |
| `/destinations` | Tanzania Safari Destinations \| Jungle Thrill Africa (51) | 143 |
| `/journeys` | Tailor-Made Tanzania Safaris \| Jungle Thrill Africa (51) | 156 |
| `/partners` | Partner With Hugo Kinyaki \| Jungle Thrill Africa (48) | 149 |
| `/expeditions` | JTA Overland — Coming Soon \| Jungle Thrill Africa (49) | 156 |

## Schema Applied

| Page | Schema types |
|---|---|
| `/` | `TravelAgency` (with `founder` Person → Hugo Kinyaki) + `FAQPage` |
| `/about` | `Person` (Hugo Kinyaki, full detail) |
| `/contact` | `ContactPage` + `mainEntity` Person → Hugo Kinyaki **(new)** |
| `/journeys`, `/guides`, `/destinations` | `ItemList` (+ `FAQPage` on journeys) |
| `/journeys/*` | `TouristTrip` + `BreadcrumbList` |
| `/destinations/*` | `TouristAttraction` + `BreadcrumbList` (+ `FAQPage` on 5 of 6) |
| `/guides/*` | `Article` (author → Hugo Kinyaki) + `BreadcrumbList` (+ `FAQPage` on 6 of 10) |
| `/guides/safari-camera-gear` | `Article` + `BreadcrumbList` + `FAQPage` (7 visible FAQs) **(new)** |

All JSON-LD parsed with `json.loads` on the built HTML — every block valid. Schema
describes only content actually rendered on each page.

## Verification

- `bunx tsc --noEmit` → 0 errors
- `bunx oxlint src --deny-warnings` → 0 warnings, 0 errors (37 files)
- `bun run build` → **34 sitemap URLs, 35 routes prerendered**
- Built-HTML sweep across all routes → 1 H1, canonical, robots meta, `og:title` and
  valid JSON-LD on every page
- `/guides/safari-camera-gear` in the built HTML: title 54, desc 151, 1 H1,
  `Article`+`BreadcrumbList`+`FAQPage` all parsing
- All 6 destination pages confirmed rendering the gear block and the link to the hub

One regression was caught and fixed during verification: the new `/contact` schema
referenced four constants the file didn't import, which threw at runtime and blanked the
page (0 H1 in the prerender). Imports added, rebuilt, re-verified.

## Remaining Actions (Manual / Platform)

1. **Hit Republish.** None of this reaches Google until then. The live sitemap is still
   28 URLs dated 2026-07-03; the local build has 34.
2. **Keep `enquiries@junglethrill.africa` working.** The site now *displays*
   `hugo@junglethrill.africa`, but the API still *delivers* to `enquiries@` — that was a
   deliberate choice so no lead is silently lost if the `hugo@` mailbox doesn't exist yet.
3. **18 meta descriptions remain over the 160-char cap** (12 journeys, 6 guides — worst is
   `/journeys/more-than-the-wild` at 207). Deferred by Hugo. Titles are all fixed.
4. **Google Search Console:** resubmit `sitemap.xml`, confirm the property is a *Domain*
   property, request indexing on `/guides/northern-vs-southern-circuit-tanzania` and the
   new `/guides/safari-camera-gear`.
5. **GA4:** Admin → Events → Key events → toggle `generate_lead` on as a conversion
   (optionally `whatsapp_click`, which the new CTAs now fire with a `source` tag per
   placement: `guide_cta`, `destination_cta`, `journey_cta`).
6. **Unverified:** Resend accepts the enquiry emails, but inbox-vs-spam placement at
   `enquiries@junglethrill.africa` has never been confirmed. Worth a live test.
7. **Content gap:** the three new circuit guides sell trips that have no bookable page.
   Candidates: destinations Mikumi, Lake Manyara, Udzungwa; journeys south-only fly-in,
   north+south combo, boat-and-foot.

## Fact-check before publishing (gear pass)

Two claims on the new gear page are mine to write but yours to confirm:

1. **Fly-in luggage allowance.** The page says light-aircraft limits are *typically around
   15 kg including hand luggage, in a soft bag with no rigid frame*, and deliberately
   refuses to state a hard figure — it tells the reader you will confirm the exact
   allowance for their itinerary. No airline is named. Confirm that phrasing is safe for
   the operators you actually book.
2. **Camera rental.** The page says renting a body or long lens is possible here and that
   you will arrange it as part of the itinerary, with advance notice. Confirm you are happy
   to commit to that, since it is now a lead hook in two places (guide section + FAQ).

Also worth knowing: I followed your ground observations over the standard advice —
the page explicitly tells people **not** to bother with a beanbag and recommends a tripod
or clamp mounted on the vehicle plus an action camera for filming the drive. Binoculars are
not mentioned anywhere, per your brief.
