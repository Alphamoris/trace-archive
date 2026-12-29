# How the mountain carries through the portfolio

## Reading the cover

The first screen has three jobs. It identifies Dhanush Kumar S, describes his engineering focus and offers six direct destinations. Visitors can ignore every effect and still do all three.

[Codrops’ cursor studies](https://tympanus.net/codrops/2019/01/31/custom-cursor-effects/) explore changing the cursor around targets. Here the small tip always stays at the physical click point. Only the adjacent symbol moves to avoid a screen edge. A plus or minus indicates the next action on a disclosure. An outbound arrow, an envelope, a camera or a pair of cards previews what a click does.

The cover has three specific responses. A band of light follows the pointer inside the name at the same angle as the three slashes. The period rounds into a small sun that matches the sky. A calibrated loupe enlarges details of the original landscape. Over the visible sun or moon, the cursor reads “Click me” and shows the current phase while dragging. Clicking or tapping advances one phase. With keyboard focus on the light control, the arrow keys move between them and Home or End selects the first or last. The selected light also changes the snow, river and cabin. A cable car in the fixed header follows the reader’s progress up a curved cable. Its position updates when a role or project opens. The system pointer takes over in forms and dialogs. Touch, forced colours and reduced motion bypass the custom pointer.

## Weather on the ridges

A traced outline of the original peaks masks the old sky. Two separate discs travel behind the rock, so the sun sets into the ridge and the moon rises from behind it. Snow and shadows change more slowly during the crossing into night. The outline also keeps the click target on the visible part of each disc. The cabin has a separate field of stars with a few brighter points that twinkle.

All five phases share one ridge silhouette. The worker bakes haze into each colour palette so the distant hills hold their position during the fade. The loupe reuses a small crop as the pointer moves, following [web.dev’s guidance on animating transforms and opacity](https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count). Automatic changes wait while the reader is moving the loupe.

The cover starts in daylight. Every five seconds, it moves on through golden hour, sunset, moonlight and dawn, then returns to daylight. Automatic changes take 1.1 seconds, or 1.54 seconds when the moon rises or sets. Manual changes take 0.6 or 0.84 seconds and restart the interval. Dragging, opening a dialog, scrolling away or hiding the tab pauses the cycle. Reduced motion and forced colours keep the control manual.

Each setting has its own movement. At dawn the mist rises along the valley. Five birds bank, flap and glide through daylight. At golden hour the wind lifts snow from the summit. At sunset, thin clouds drift over the sun and lightning strikes the ridge. In moonlight, stars twinkle and a shooting star follows one of three paths.

Each storm has three strike points. The first flash arrives about 1.45 seconds after sunset appears and 1.05 seconds after the refuge enters view. At sunset the gap between flashes varies from 7.8 to 11.8 seconds. At the refuge it varies from 6 to 10 seconds. Each path branches differently and the afterglow fades over the snow. Weather and river animations pause out of view or in a hidden tab. Reduced motion and forced colours disable them.

## Tracing a career

The [San Rita case study](https://tympanus.net/codrops/2026/03/24/digital-craft-wild-soul-building-san-ritas-topographic-web-experience/) uses cartography to connect physical locations with an interface. This route represents the order of roles. It makes no claim about geography, seniority or company size.

Seven numbered markers trace the [glacial river](artwork.md). The current splits around exposed rocks, slows in the broad pool and accelerates through the foreground rapids. With reduced motion, the active marker stays visible. Hover or focus a role to light up its marker, or choose a point to open its role. Each marker has a matching number in the list so colour is optional. The employer link in a postcard opens the corresponding role, focuses its heading and lights the same marker. A direct link such as `#brihat` works on a fresh visit.

Employer, title and dates stay visible. Two bullets explain the work on demand. See the [content review](content-audit.md) for the six editable examples. Each featured project leads with a concrete outcome beside its demo. Implementation details remain in the expandable engineering notes.

## Dealing credentials

The spade is a small print of the same summit. [BARGE’s chip design notes](https://www.barge.org/chips/reference/design-notes/) informed the edge markings and central number. The number counts records from that provider. The count and name stay legible without relying on colour. The [W3C carousel guide](https://www.w3.org/WAI/tutorials/carousels/) highlights the risk of visitors missing items. Each provider chip reveals the entire set together. AWS and Microsoft each deal five face-up cards, Rubrik deals four and smaller sets have room for wider prints. At narrow widths, the same records form a vertical list with a thumbnail and a direct link. Shuffle switches providers. The full list keeps every record available for comparison.

### Why AWS and Microsoft appear first

The order reflects the backend, cloud and AI focus of this portfolio. The [foundit India hiring outlook](https://www.foundit.in/career-advice/wp-content/uploads/2025/12/foundit-Insights-Tracker-Annual-Trends-2025-1.pdf#page=22) highlights demand for cloud, AI, data and cybersecurity skills. It offers no comparative valuation of these providers. Exam scope and the relevance of the specific records guide the order.

| Display order | Editorial reasoning |
| --- | --- |
| AWS, Microsoft | The first card covers cloud architecture. [AWS](https://aws.amazon.com/certification/certified-solutions-architect-professional/) recommends at least two years designing and implementing solutions for that professional exam. [Microsoft’s cybersecurity architect credential](https://learn.microsoft.com/en-gb/credentials/certifications/cybersecurity-architect-expert/) has an associate certification prerequisite. Both sets also include AI records. |
| Rubrik, Palantir, MongoDB | The next group covers [AI and application engineering](https://community.palantir.com/t/palantir-certifications-are-getting-a-refresh-with-a-brand-new-ai-engineer-exam-launching-3-august/7022), [database administration](https://learn.mongodb.com/courses/database-administrator-certification-exam) and the supplied cloud resilience records. |
| Meta, Coursera, Postman, McKinsey.org | These single records broaden the story to full-stack development, AI foundations, API training and professional development. The Postman verification URL needs replacing. |

This ordering is an editorial decision. Neither the research nor the browser checks establish that the owner earned any credential. The issuer order and colours are in [catalogue.tsx](../src/components/catalogue.tsx). Counts derive from the source data.

## Beyond Code

The [Dondre Green portfolio case study](https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/) inspired the use of a photographic index alongside a larger image. Here, the strip stays visible beside five short stories. Choosing a title or a numbered frame opens the same entry, and selecting the large print turns the page. The reader sets the pace. A football play runs across the heading, connecting the journal to the Bengaluru United story.

## Moving illustrations and correspondence

[Codrops’ experiments with animated SVG strokes](https://tympanus.net/codrops/2016/03/02/creative-svg-letter-animations/) informed the drawing effect. Each project mark draws once on entry. Its paths then respond to an intentional hover or keyboard focus. A waveform changes amplitude, lungs expand, packets separate and the envelope folds. The diagrams always render in full when motion is disabled. See the W3C notes on [interaction motion](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) and [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

[MoMA Postcard](https://moma-postcard.feralfile.com/) and the [Museo de Chiclana postcards](https://www.museodechiclana.es/en/community/digital-postcards) suggested pairing an illustration with a personal contribution. [Travel journals in the Smithsonian collection](https://sirismm.si.edu/EADpdfs/SIL-CL.XXXX-0014.pdf#page=29) combine lined pages with pasted photographs and postcards. The guestbook borrows that arrangement. Each dated entry sits opposite a taped alpine print, with the writer’s own line breaks and signature. On narrow screens the print sits above the entry.

The writer picks a stamp and sends once. After the save succeeds, a paper plane crosses the mountains and the dialog closes. Reduced motion skips the flight. The diary opens to the writer’s copy, with a review status and a PNG download. Navigation follows the [carousel guidance](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/). The controls announce [status changes](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) and leave the reader in control of page turns. If the save fails, the writer can retry or send by email.

With two or more notes, drag a page, tap the print, or use the arrow controls. On a wide spread the back of the turned sheet carries the next photograph to the spine. On a phone it reveals a ruled underside and the next entry. A short swipe settles back into place. A longer drag or a quick flick finishes the turn. Vertical swipes still scroll the site. The preview stays hidden from assistive technology until the entry changes, and reduced motion switches entries immediately.
