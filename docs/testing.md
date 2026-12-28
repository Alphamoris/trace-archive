# Mountain edition release checks

These results predate the five-second sky cycle and the changes to rendering and input handling.

## Scope

The local production suite passed on Windows with Next.js 16.5.3, Playwright and headless Chromium 161.0.8219.4. ESLint, TypeScript and the production build also passed. Tests ran against a temporary server on loopback. No email was sent and no appointment was made.

| Area | Checks |
| --- | --- |
| Brand and weather | Compared the three icon responses with the source files. Checked motion in all five skies, sunset and footer strikes, and reduced motion. The weather preview freezes each pulse at peak brightness and checks that a second footer strike follows on desktop. |
| Cover | Confirmed the Alphamoris wordmark, Dhanush Kumar S heading, six links and all five lighting settings. Compared sun and moon positions before and after their crossings of the ridge. Tested a click, a tap, horizontal mouse and touch drags, the light button and keyboard changes with Home, End and ArrowRight. The preview suite also clicks and taps the sun after leaving the cover and returning. The production suite checks a full cycle, a manual reset, a held pointer, menu and scroll pauses, and manual controls under reduced motion. |
| Pointer | Checked the moving light across the name, the steady heading layout, mountain lens, “Click me” cue, chapter links and disclosure icons. Checked chip, shuffle, external link and email cues. Keyboard input and reduced motion hide the custom cursor. |
| Navigation | Followed all six menu links to their headings and returned to the cover. Checked the cable car position and its progress value in Experience and at Contact. Checked the skip link, Ctrl+K, Escape, focus restoration, keyboard navigation and the targets of internal links. |
| Experience | Opened all nine roles from their river markers. Matched each caption to its row, compared frames, checked six dry rock samples and eight water samples, and verified the canvas clears with reduced motion. Checked nine roles, two bullets each, absence of draft labels, no project links and independent expansion. |
| Credentials | Checked all nine providers, 22 unique titles, card overflow, shuffle, single records, and the full list with 21 links. Verified that selecting a provider reveals the matching number of cards. The Postman link is unavailable. |
| Beyond Code | Decoded the illustration and three photographs. Checked the story buttons, the large image and the numbered filmstrip against the active caption and its picture. |
| Projects | Confirmed the four outcomes are visible beside their demos, checked the heading preview and opened all eleven descriptions. Tested a voice service interruption and retry, pixel inspection and a custom filter, single-event queue recovery, message sorting and pinning. Exercised all seven smaller examples, including duplicate merging, independent releases and the monthly ID sequence. |
| Contact and postcards | Followed the manager’s employer link twice, verified the active marker and checked the role opens on reload. Confirmed both star canvases at the refuge and removal of the closing brand row. Checked five channels, verified both email links against the displayed address and tested guestbook validation, saving, reloading, clearing and preparing an email with an ampersand and a selected stamp. The preview script exercises all three postcards. The production suite checks that fictional entries are absent. |
| Accessibility | Axe found no violations in seven scans covering the initial and expanded page on desktop and phone, desktop menu, phone guestbook and phone moonlight cover. The suite also recorded the main reading order for each viewport. |
| Rendering | No page or console errors, failed asset responses or unexpected horizontal overflow were reported. |

## Visual review

The preview script captured 320 × 568, 360 × 740, 390 × 844, 667 × 375, 768 × 1024, 820 × 1180, 1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080. Chapter captures use 320, 390, 820 and 1440 pixels wide. The desktop preview includes the river and cabin under all five lighting settings. The weather pass compared frames in Dawn, Daylight, Golden hour, Sunset and Moonlight on desktop and phone. For a closer look at the flow around the rocks, compare the three desktop river frames (`flow1.png` to `flow3.png`) from `node scripts/preview.mjs --weather`. The mobile composition places the text above the summit and keeps the climber clear of both rows of links.

For solid colours, the secondary demo text measures 11.0 to 1 against the panel and the “Seven more studies” link measures 9.4 to 1 against its background. These checks use the CSS colours and exclude imagery and gradients.

## Local performance

The final production run used fresh browser contexts without CPU or network throttling. Phone and tablet used emulated touch and 2× device scale. The tablet started with reduced motion. The test harness sampled web-vitals after the light controls and menu interactions, before the rest of the page tests. A desktop cycle recording ran alongside part of the suite. Server caches may have been warm.

| Viewport | FCP | LCP | Sampled INP | CLS |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 464 ms | 464 ms | 368 ms | 0.00014 |
| 390 × 844 | 500 ms | 500 ms | 176 ms | 0 |
| 820 × 1180 | 452 ms | 452 ms | 136 ms | 0 |

The slowest sampled interaction was a pointer press on desktop and the menu button on phone and tablet. The 368 ms desktop result warrants a check on physical hardware. These timings can vary between runs.

Encoded response bodies for the opening sequence totaled about 164 KiB for JavaScript and 311 KiB for cover assets. A separate 60-frame desktop sample interrupted the voice service every 15 frames. It averaged 58 frames per second with a 17 ms 95th-percentile frame interval. This measurement covers only that interaction.

## Reproduction and limits

Follow the [README commands](../README.md). The production suite records metrics, screenshots, reading order and axe results under `.next/qa`. The visual preview script writes to `.next/preview`.

Physical devices, Safari, Firefox, screen reader speech, email delivery and production hosting remain untested. Automated checks cannot establish full accessibility conformance. Field percentiles require representative visitor traffic. See the [content audit](content-audit.md) for external link checks and claims awaiting verification.
