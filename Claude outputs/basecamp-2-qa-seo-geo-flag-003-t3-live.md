# SEO/GEO side report (for Chander only, not for the Basecamp comment)

Page audited: https://www.cleardigital.com/work/industries/technology/saas (live). Run as a quick scripted pass: 12 checks passed, 2 flagged as suggestions, and no failures found. Not audited in this pass: Core Web Vitals, tap-target size, colour contrast, and OG image dimensions. No screenshot of this audit was taken.

## Pass table

| Check | Observed |
|---|---|
| Title length | 51 chars: "SaaS Design Agency: Brand, Web & UX \| Clear Digital" |
| Meta description | 153 chars |
| Canonical | one tag, self-referencing, https + www, matches URL exactly |
| Robots meta | `index,follow` |
| H1 | exactly 1 |
| Image alt | 44 images, 0 missing `alt` attribute |
| JSON-LD | WebSite, Organization, BreadcrumbList, FAQPage, WebPage; all parse |
| Open Graph | og:title, og:description, og:url (correct), og:image present |
| Twitter card | `summary_large_image` |
| Viewport meta | present |
| No-JS readability | raw HTML contains the H1 and case-study titles |
| llms.txt / llms-full.txt | both return 200 |
| Sitemap | 475 URLs, all 200; referenced in robots.txt |

## Fail table

None found in this pass.

## Suggestions

- Heading levels skip 3 times on this page (e.g. h2 to h4). Worth tidying for outline clarity.
- 1 image has `alt=""`. Fine if decorative; confirm.
- Leadspace case-study title says $46M while the ticket text said $45M.

## AI crawler matrix (robots.txt is 129 chars, no per-agent rules)

| Agent | Status |
|---|---|
| GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-Web, Google-Extended, CCBot, anthropic-ai, Applebot-Extended | Not listed, so allowed by default (no blanket disallow found) |

Also noted from the crawl: /about/partners/webflow has 2 empty `a.redirect` links in an image slider (also in the ticket report as a minor).
