# Release checks · 28 December 2026

## Scope

Windows, Node.js 24.16.0, Next.js 16.5.3, Playwright and headless Chromium 161.0.8219.4. The production tests use a local Next server on loopback. They send no guestbook mail and make no appointments.

| Check | Result |
| --- | --- |
| ESLint and TypeScript | Passed with `npm run lint` and `npm run typecheck` |
| Production build | `npm run build` prerendered the home page, icon and Open Graph image |
| Navigation | All six fragment links reached their headings. Cover, menu and footer return paths passed. Every same-page link has a target. |
| Keyboard | Tab to the skip link, Enter to move to Experience, select a role with Space, focus and toggle the toolkit, Ctrl+K to open the index, Tab and Enter to follow a chapter, Escape to close and restore focus. Checked focus after preparing an email. |
| Content and controls | Nine roles, three role accounts, toolkit, all 22 credential entries, issuer filter and reset, 11 expandable project stories, seven repository links, one demo and five contact channels passed. |
| Engineering studies | Interrupted the scripted call and recovered the prior turn, changed a preset and a single filter weight, paused and drained the event queue, sorted and filtered messages. Tested each compact experiment including duplicate merging, independent releases, and a new month’s ID sequence. |
| Artwork | Opened the cover sheet by click, touch and desktop drag. Tested career connections, seal rotation, keyboard wraparound and the two sides of Beyond Code. Saved all eleven outcomes to a single SVG. Verified XML parsing, the custom matrix and the revised Medico state. Followed the cover link to the print and returned to a closed study. |
| Feedback | Required fields, local save, reloading the saved draft, preserving an ampersand in the email body, clearing and closing passed. No email delivery was attempted. |
| Accessibility | Axe reported zero violations on desktop and phone with details closed and expanded, in the desktop menu and in the phone guestbook. Chromium’s accessibility tree was reviewed for name, role, reading order, regions and headings. Reduced motion disabled the title animation. |
| Rendering | Both WebP illustrations decoded. No page errors, console errors or failed asset responses were detected in the production tests. No horizontal document overflow was found with the disclosures open. |
| Publication | Canonical URL, Open Graph and Twitter metadata include the production domain and a 1200 × 630 image. The supplied phone number, résumé URL and Discord address were absent from the generated home HTML and React Server Component payload. |

## Visual review

The preview script captured 320 × 568, 360 × 740, 390 × 844, 667 × 375, 768 × 1024, 820 × 1180, 1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080. All chapters were captured at 390, 820 and 1440 pixels wide. Changes from the visual review include the phone crop, smaller masthead at 320 pixels, a separate landscape composition, a solid masthead while scrolling and repositioning the ticket, print link and open sheet to keep the climber visible.

## Local performance samples

Ranges from two local production runs with separate browser contexts and no network or CPU throttling. Mobile and tablet use touch emulation at 2× device scale. The tablet uses reduced motion. The web-vitals library runs in the test harness only. Initial rendering and a short interaction sequence with the project sheet, first study link, cover return and menu were sampled before the accessibility checks. Server image caches can be warm. The second run shared the test machine with the visual review.

| Viewport | FCP | LCP | Sampled INP | CLS |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 324–448 ms | 336–464 ms | 56 ms | 0.00015 |
| 390 × 844 | 188–336 ms | 188–336 ms | 40–80 ms | 0 |
| 820 × 1180 | 204–252 ms | 204–252 ms | 56–64 ms | 0 |

Encoded JavaScript response bodies during the opening interaction totaled about 154 KiB. The optimized cover response measured 294 KiB. The smaller studies load on first expansion. The synthetic image is generated once near the viewport and its source pixels are reused on each filter change. There is no permanent drawing loop.

A separate 60-frame desktop sample interrupted the voice service once every 15 frames. Scheduling averaged 59 frames per second with a 17 ms 95th-percentile frame interval. This measures frame delivery in one scenario on the test machine. It does not assess every animation or real devices.

## Limits and reproduction

Run the [README commands](../README.md) to reproduce the checks. `scripts/qa.mjs` records metrics, screenshots, accessibility snapshots and axe results under `.next/qa`. `scripts/preview.mjs` records visual comparisons in `.next/preview`.

Field percentiles require a deployed site and representative visitor traffic. Physical phones, Safari, Firefox, assistive speech output, email clients and production hosting remain untested. Automated checks and reading-order inspection do not establish full accessibility conformance. The [content audit](content-audit.md) records external page checks, unresolved claims and the unavailable credential link.
