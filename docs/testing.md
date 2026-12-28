# Mountain edition release checks

## Scope

The local production suite passed on Windows with Next.js 16.5.3, Playwright and headless Chromium 161.0.8219.4. ESLint, TypeScript and the production build also passed. Tests ran against a temporary server on loopback. No email was sent and no appointment was made.

| Area | Checks |
| --- | --- |
| Cover | Confirmed the Alphamoris wordmark, Dhanush Kumar S heading, six links and all five lighting settings. Tested a click, a tap, horizontal mouse and touch drags, the light button and keyboard changes with Home, End and ArrowRight. The preview suite also clicks and taps the invitation after leaving the cover and returning. |
| Pointer | Checked the pencil reveal, mountain lens, sun drag cue, chapter links and disclosure icons. Verified chip, shuffle, swipe, external link, next card and email cues. Keyboard input and reduced motion hide the custom cursor. |
| Navigation | Followed all six menu links to their headings and returned to the cover. Checked the skip link, Ctrl+K, Escape, focus restoration, keyboard navigation and the targets of internal links. |
| Experience | Checked nine waypoints and opened a role from the terrain. Checked nine roles, two bullets each, absence of draft labels, no project links and independent expansion. |
| Credentials | Checked nine providers, 22 unique titles, swipe wraparound, forward navigation, shuffle, card overflow, single-card controls, clearance between the face and the arrows with tilt disabled, and a list with 21 links. The Postman link is unavailable. |
| Beyond Code | Decoded both photographs and changed the image using both the photo surface and the caption button. |
| Projects | Checked the heading preview and opened all eleven descriptions. Tested a voice service interruption and retry, pixel inspection and a custom filter, single-event queue recovery, message sorting and pinning. Exercised all seven smaller examples, including duplicate merging, independent releases and the monthly ID sequence. |
| Contact and postcards | Checked five channels, copied the displayed email address using a mock clipboard and tested guestbook validation, saving, reloading, clearing and preparing an email with an ampersand and a selected stamp. The preview script exercises all three postcards. The production suite checks that fictional entries are absent. |
| Accessibility | Axe found no violations in seven scans covering the initial and expanded page on desktop and phone, desktop menu, phone guestbook and phone moonlight cover. The suite also recorded the main reading order for each viewport. |
| Rendering | No page or console errors, failed asset responses or unexpected horizontal overflow were reported. |

## Visual review

The preview script captured 320 × 568, 360 × 740, 390 × 844, 667 × 375, 768 × 1024, 820 × 1180, 1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080. Chapter captures use 320, 390, 820 and 1440 pixels wide. A separate pass captured Dawn, Daylight, Golden hour, Sunset and Moonlight on desktop and phone. The mobile composition places the text above the summit and keeps the climber clear of both rows of links.

For solid colours, the secondary demo text measures 11.0 to 1 against the panel, the “Seven more studies” link measures 9.4 to 1 against its background, and the next phase in the sun prompt measures 9.6 to 1. These checks use the CSS colours and exclude imagery and gradients.

## Local performance

The final production run used fresh browser contexts without CPU or network throttling. Phone and tablet used emulated touch and 2× device scale. The tablet started with reduced motion. The test harness sampled web-vitals after the light controls and menu interactions, before the rest of the page tests. Server caches may have been warm.

| Viewport | FCP | LCP | Sampled INP | CLS |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 364 ms | 396 ms | 96 ms | 0 |
| 390 × 844 | 216 ms | 216 ms | 72 ms | 0 |
| 820 × 1180 | 340 ms | 340 ms | 72 ms | 0 |

The menu button was the slowest sampled interaction at all three sizes. These local timings can vary between runs.

Encoded response bodies for the opening sequence totaled about 156 KiB for JavaScript and 311 KiB for cover assets. A separate 60-frame desktop sample interrupted the voice service every 15 frames. It averaged 60 frames per second with a 17 ms 95th-percentile frame interval. This measurement covers only that interaction.

## Reproduction and limits

Follow the [README commands](../README.md). The production suite records metrics, screenshots, reading order and axe results under `.next/qa`. The visual preview script writes to `.next/preview`.

Physical devices, Safari, Firefox, screen reader speech, email delivery and production hosting remain untested. Automated checks cannot establish full accessibility conformance. Field percentiles require representative visitor traffic. See the [content audit](content-audit.md) for external link checks and claims awaiting verification.
