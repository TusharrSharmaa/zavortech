# QA report: Webflow partner page slider links (LIVE)

Ticket: https://basecamp.com/2298168/projects/19041638/todos/521994192
Environment: https://www.cleardigital.com (production), Chrome, read-only.

## Summary

The fix is live and passes every acceptance criterion. Both Webflow slider overlays now carry hidden link text, the homepage and case-studies sliders are unchanged, and a crawl of all 475 sitemap pages found 0 empty `a.redirect` links. Verdict: **Pass**.

## Checklist

| Check | Result | Evidence |
|---|---|---|
| 0 empty `a.redirect` site-wide | PASS | 475/475 sitemap URLs return 200, 3,915 overlays, 0 empty |
| /about/partners/webflow overlays contain GLG and Noble in `span.sr-only` | PASS | glg.com => "GLG"; noble.ai => "NobleAI" (ticket accepts "Noble.ai" or "NobleAI") |
| Hidden text not visible | PASS | span 1x1 px, `clip: rect(0,0,0,0)`, position absolute; screenshot 02 |
| Slider behaviour unchanged | PASS (partial) | slick active, 2 active slides, no horizontal scroll. Hover, parallax and mobile unslick not exercised |
| External links keep target | PASS | both `target="_self"`, no rel (as before) |
| Empty visible CTA span removed | PASS | 0 empty `.tertiary-btn` in the slider |
| Homepage slider keeps link text | PASS | 4 overlays, all "View case study", 4 visible CTAs |
| /work/case-studies slider keeps link text | PASS | 2 overlays, all "View case study", 2 visible CTAs |

## Findings

None blocking. Note for the record: the second slide reads "NobleAI" rather than "Noble.ai" (allowed by the ticket; filling Link Text in WordPress would override it).

## Screenshots

1. `02-live-webflow-slider-link-text-annotated.jpg`: both slides with green markers for the link text.

Not done in this run: a separate SEO/GEO audit of the page.
