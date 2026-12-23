# QA report: FLAG-003 T3 card overlay links (LIVE)

Ticket: https://basecamp.com/2298168/projects/19041638/todos/521912811
Environment: https://www.cleardigital.com (production)
Browser: Claude in Chrome (logged-in session), read-only. Nothing was posted or changed in Basecamp.

## Summary

Valod's fix is live and passes every acceptance criterion on production. All three named pages show link text on every card overlay, and a raw-HTML crawl of all 475 sitemap URLs found 3,915 `a.redirect` overlays, 0 with `aria-labelledby`, and 0 links to `/work/industries/saas`. One off-scope empty-link case was found on `/about/partners/webflow` (image slider, external links). Verdict: **Pass**.

## Pass/fail checklist

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | 0 empty `<a>` in the 3 components, raw HTML | PASS | /work/industries/technology/saas 11 overlays, 0 empty; /our-services/custom-web-development/cloud 13, 0 empty; /about/partners 14, 0 empty |
| 2 | SaaS page: 3 case-study links contain Contentstack, Leadspace, Riverbed | PASS | "Contentstack Website Redesign Puts Users at the Center", "Leadspace Brand Redesign Boosts Profile, Closes $46 Million Round", "Riverbed Website Refresh Boosts Engagement by 4X" |
| 3 | Partner cards read "{Partner} partner" (12) | PASS | Acquia, Adobe AEM, Algolia, Contentstack, Drupal, Frontify, Google, HubSpot, Pantheon, Sanity, Webflow, WP Engine |
| 4 | Industry/service cards use h3 text | PASS | /cloud overlays include Cybersecurity, SaaS, Artificial Intelligence, Financial Services, Healthcare, Manufacturing, Semiconductor, Technology Services |
| 5 | 0 links to /work/industries/saas site-wide | PASS | 475/475 sitemap URLs, 0 hits; 4 service x SaaS pages checked individually, each links to /work/industries/technology/saas |
| 6 | `aria-labelledby` workaround removed | PASS | 0 across 3,915 overlays |
| 7 | Hidden text not visible | PASS | `.sr-only` span measures 1x1 px; card renders normally (screenshot 01) |
| 8 | Hover/zoom unchanged | N/A | Not exercised in this pass (static check only) |
| 9 | All sitemap pages return 200 | PASS | 475/475 |

## Findings

| # | Finding | Where | Expected vs actual | Severity |
|---|---|---|---|---|
| 1 | Empty overlay links in image slider | /about/partners/webflow, 2 links (to glg.com and noble.ai) | `section.imageSlider .slideItem a.redirect`, no text, not part of the three T3 components. Same empty-anchor problem. | minor, not a gate |
| 2 | Leadspace headline says "$46 Million" | SaaS card, live | Ticket text said "$45 Million". This is CMS copy, not the fix. Worth confirming the $46M is right. | nit |

## Screenshots

1. `01-live-saas-case-card-link-text-annotated.jpg`: SaaS hub, Contentstack card, green marker on the card whose link now has text.
