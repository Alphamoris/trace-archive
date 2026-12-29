# Artwork

The cover is an original illustration made with the built-in image generation tool, served from `public/ascent.webp`. The fictional climber is a scale reference. The Pegasus logo comes from the owner's `public/pegasus1.jpg`. An SVG clip follows the ridge so the original sky and sun give way to a moving sun and moon. An SVG filter maps the mountain to five palettes and preserves the hiker’s jacket. The cursor, project marks, trail markers and postmarks are original SVG code. The vision study builds a synthetic grayscale image in Canvas and computes each filter locally. No images from the old portfolio are used.

The tab icon preserves the original Pegasus from `public/pegasus1.jpg`, including its proportions and navy background. A square viewport trims only excess background, leaving both wings and the tail intact. Run `node scripts/icons.mjs` after replacing the source to rebuild the self-contained `src/app/icon.svg`, the 16, 32, 48 and 64 pixel ICO entries and the 180 pixel Apple touch icon.

## Cover prompt

Stylized concept. A fine-art panoramic mountainscape, ultra wide 2.15:1 aspect, for the full bleed background of a designer's website. ONLY THE ARTWORK, ABSOLUTELY NO TEXT, borders, UI, icons, marks, letters or typography. Highly art-directed minimalist Japanese and Swiss modernist expedition poster. Two ink risograph on natural very pale warm ivory paper. Breathtaking scale. Nearly monochrome BLACK and ivory, with one intense vivid vermilion orange-red flat round SUN in the sky half behind the peak. The artwork should look like a real vintage black and white alpine photograph screenprinted using high-contrast gritty stippling, detailed grainy halftones, dark inky steep rock and brilliant ivory snow streaks. Not a vector illustration. Asymmetric framing is essential. The entire upper left quadrant and middle left (left 43 percent until 74 percent height) is completely EMPTY pale off-white paper sky - leave completely blank. The RIGHT half is dominated by an immense dramatic rugged Himalayan massif like the jagged Machapuchare, its sharp highest peak at x=77%, y=32%, with very detailed streaks of snow, and the enormous perfectly circular solid vermilion orange disc (diameter about 26% of total width, center x=72%, y=43%) rises behind it, top edge at y=15%, the bottom part of the disc hidden behind the peak. The mountain ridge slopes down diagonally towards the bottom left. Atmospheric pale faded layered misty distant foothills in the valley across the lower left edge. Speckled, dithered, etched black shadows. In the bottom right foreground, a tiny but distinct lone hiker in a vivid vermilion orange jacket and black trousers with a backpack viewed from behind, standing completely still against pale mist on the edge of a dramatic jet black craggy ledge at x=68%, y=76% looking out over the mountains. Hiker should be only about 6% of picture height. Rough rocky ledge in deep black across bottom right. Bottom 7 percent across the whole width fades into near-solid ink black rock. No trees, no clouds, no birds, no extra elements. No frame or margins. A sparse, majestic, contemplative image. The clean open negative space on left is vital.

## Beyond Code

The [journal](../resumeData.ts) pairs the TNSkills stage photo with two IndiaSkills portraits. The album opens each photograph individually. Paradox uses `ava5.jpg`, INGENIOUS uses `DSC_4634.JPG` and the hackathon story includes the Genie finalist photo. The Bengaluru United entry shows [Dhanush Kumar S on the pitch](../public/dhanush-kumar-s-football.jpg).

## Playing card

The built-in image generator produced the spade artwork for `public/summit-ace.webp`. An engraved summit, tiny hiker and vermilion sun echo the cover. The court markings, provider, title, dates and links are separate HTML. Four more suits frame the lake, railway, gondola and ridgeline prints with SVG cutouts. The nine sets of chips use CSS.

## Credential artwork

The 22 `badgeImage` fields in `resumeData.ts` use local copies of the artwork linked in the résumé. Some credentials share a badge. To update one independently, place the new image in `public/credentials/` and change that record’s `badgeImage`. The verification links are separate.

### Original image links

- [aws-cloud-101.png](https://images.credly.com/images/e51a8579-188d-4363-8ed1-12ad164ef57b/blob)
- [aws-generative-ai.png](https://images.credly.com/images/52c6e5ac-9516-4944-a4df-e31b23c9bbf2/blob)
- [aws-machine-learning.png](https://images.credly.com/images/1a634b4e-3d6b-4a74-b118-c0dcb429e8d2/image.png)
- [aws-security.png](https://images.credly.com/images/53acdae5-d69f-4dda-b650-d02ed7a50dd7/image.png)
- [aws-solutions-architect.png](https://images.credly.com/images/2d84e428-9078-49b6-a804-13c15383d0de/image.png)
- [google.png](https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png)
- [mckinsey-forward.png](https://images.credly.com/images/94f4180f-4139-4529-9cd1-c5ae95b12f5f/blob)
- [meta.svg](https://cdn.simpleicons.org/meta/0866FF)
- [microsoft-associate.svg](https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg?branch=main)
- [microsoft-expert.svg](https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-expert-badge.svg?branch=main)
- [mongodb-dba.png](https://images.credly.com/images/395e38b5-2a2e-49aa-9416-df8f5619399d/image.png)
- [mongodb-genai.png](https://images.credly.com/images/30544d11-edec-4ea2-849c-7bf742e101ef/blob)
- [palantir.svg](https://cdn.simpleicons.org/palantir/000000)
- [postman.svg](https://cdn.simpleicons.org/postman/FF6C37)
- [rubrik-rccs.png](https://images.credly.com/images/d5fb69a6-122b-4345-a046-a6ddab8896e8/blob)
- [rubrik-rcrs.png](https://images.credly.com/images/2e57045b-6d0e-4d03-b33e-80d8ab70c1f6/blob)
- [rubrik-rcsa.png](https://images.credly.com/images/47078d91-9a87-4283-8c89-e45f2186a95b/image.png)
- [rubrik-rtp.png](https://images.credly.com/images/1da94981-9f5e-409a-8582-c9c08cd4ff6e/LOGO_Rubrik_RTP_20210728_v1_.png)

### Provider chips

Palantir and McKinsey.org use their résumé artwork, including the Forward badge. The other chips use separate marks in `public/credentials/providers/` to keep fine lettering off the small buttons. The Microsoft, Rubrik and MongoDB icons were converted from ICO to PNG.

- [AWS](https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_179x109.png)
- [Microsoft](https://www.microsoft.com/favicon.ico?v2)
- [Rubrik](https://developer.rubrik.com/assets/favicon.ico)
- [MongoDB](https://www.mongodb.com/favicon.ico)
- [Meta](https://static.xx.fbcdn.net/rsrc.php/yf/r/-7pQO6hUGK_.svg)
- [Coursera](https://d3njjcbhbojbot.cloudfront.net/web/images/favicons/apple-touch-icon-v2-152x152.png)
- [Postman](https://voyager.postman.com/logo/postman-logo-icon-orange.svg)

## Night at the refuge

The built-in image generator produced the night landscape in `public/refuge.webp` (1942 × 809). The distant mountains repeat the etched lines of the cover in midnight blue. A path leads to a cabin with orange windows. The illustration is decorative. The cabin extends the hit area of the email link, and its windows brighten on hover or keyboard focus.

## Experience and Feedback illustrations

The built-in image generator produced the original artwork for [the ridge](../public/ridgeline.webp) and the three postcard prints [Gondola](../public/gondola.webp), [Lake](../public/lake.webp) and [Rail](../public/rail.webp). The ridge was the source for the new river scene. The postcard sheet was split into three WebP files. The postal cancellation and type are separate UI elements.

### Ridge prompt

An isolated, strikingly realistic Himalayan mountain massif as a finely detailed steel plate engraving printed in icy silver-blue white ink on pure black paper (#000000), aspect ratio 5:4 landscape. Just the mountain, fills the canvas. One dominant awe-inspiring sharp snow-covered craggy peak just right of center at 57% width, summit at 12% height, smaller crags to the left and foothills and ridges sweeping to the sides, very steep, irregular knife-edge skyline like a dramatic north face, with a naturally zigzagging snowy arête descending towards the viewer from the high summit down the central face into sprawling glacial foothills at the bottom. Black untouched sky. Beautiful raking light on the upper left planes and luminous crisp snow fields against deep black shadow, tiny hatch pen engraving lines and grain give a vintage banknote print texture from a 1930s alpine expedition book, at a distance it looks like a high resolution photo. No lines of any kind drawn over the mountain, no paths, no text, no sun, no clouds, no stars, no climbers, no badges, no border, no labels. Fade out into the black background at the base and the far left and right edges.

### Postcard prompt

Create a production art asset sheet, a triptych in a wide 2:1 landscape canvas. EXACTLY THREE equal-width tall panels side by side edge to edge, each is a complete 2:3 portrait full bleed travel poster illustration, touching at 1/3 and 2/3 of the width. No gutters, no border, no typography of any kind. A set of three gorgeous premium midcentury alpine travel postcard illustrations of the Himalayas, limited palette of vivid vermilion, rich midnight navy, parchment ivory and dusty teal with tactile fine stippled ink texture and slight risograph grain. Strong graphic silhouettes, sharply articulated snowy rocky peaks. Designed like beautiful vintage Swiss rail posters, mature and atmospheric. LEFT THIRD: a small vermilion-red alpine cable car suspended high above a sunlit glacier, huge jagged snowy mountain behind it, ivory sky, foothills with dark pines at bottom. CENTER THIRD: evening alpenglow orange sky, a small tent glowing warm vermilion by a quiet turquoise mirror lake, rocky shore and enormous navy cliff and reflection. RIGHT THIRD: rich dark navy starry night sky with a golden crescent moon, icy blue snow peaks, a tiny mountain railway with orange-lit windows crossing a dark arched viaduct in the lower third. Each panel is independent. Absolutely no writing, letters, numbers, graphic icons, frames, watermarks or mockups anywhere.

## River below the glacier

The built-in image generator edited [the original ridge](../public/ridgeline.webp) into [Headwaters](../public/headwaters.webp), exported as a 1254 × 1254 WebP. The numbers and ripples are interactive elements. The animated water and buttons use the same 640-unit grid. The canvas samples the original river's light along sixteen curved paths. A colour mask protects the banks and rocks. The flow bends around six boulders and carries bright crests faster through the rapids. If you replace the image, update the paths and rocks in `src/components/current.tsx` and the test points in `scripts/qa.mjs`.

### Generation prompt

Use case: precise-object-edit. Edit the attached ridgeline, an alpine print used in a professional portfolio. Create one complete realistic landscape artwork in a slightly taller composition, nearly square (width/height 1:1). Preserve the recognizable steep, bright snowy Himalayan pyramid with black shadow crags, the steel engraving fine detail and pure BLACK sky. Pull the camera back and up to see down into its valley. Keep the mountain as the upper 42 percent of the image with the apex near x 58%, y 5%. Below and in front of this great peak, create a long, beautifully visible winding river of glacier meltwater, flowing TOWARDS THE VIEWER from a rocky glacial gap just beneath the mountain at y=36% all the way down to the bottom edge. The main subject is this dramatically sinuous cold clear blue-turquoise alpine river, the one natural source of colour against the near monochrome charcoal and silver icy mountaintops and glacial moraine. High angle aerial perspective over the valley. It should be very easy to follow the whole course of this river with the eye. Give it three generous, irregular, sweeping S-bends spanning most of the middle two thirds of the canvas. Start narrow in the distance, bend left, curve right, back left, then right and then to the lower centre foreground, gradually widening with perspective. Asymmetry, natural erosion and gravity. It flows through small rocky rapids, deeper reflective turquoise pools and past scattered dark angular boulders and gravel shoals. Delicate white foam curls around real wet rocks, tiny ripples in the streaming water. No obstacles occluding the river. Deep dimensional side-light on white snow, realistic detailed topography. A photoreal landscape with vintage expedition print texture. Keep the far left and far right edges fading into pure black shadow as in the input, plus the black empty sky above the sharp silhouette. No human intervention, no people, no trees or buildings, no UI, no paths or roads, no graphics, no markers, no labels, no letters, no border, no orange, no neon glow.

## Skills medals

The built-in image generator created [this transparent medal pair](../public/skills-medals.webp) as an illustration of the TNSkills state gold and IndiaSkills national bronze. The 576 × 432 WebP includes both ribbons. The edge shadow and moving reflection are CSS effects. The ceremonial photo and the two portraits are Dhanush’s original photographs.

Each journal photo can set a focal point with `position` and a magnification with `zoom` in [resumeData.ts](../resumeData.ts). The album viewer keeps the original frame.

### Generation prompt

A transparent cutout of a pair of real award medals, for a small decorative overlap on a travel journal photo. Landscape 4:3 frame. Straight overhead macro product photograph of exactly two round, thick, beautifully struck championship medals side by side, slightly splayed outwards, almost touching with the left overlapping the right by a tiny amount. The left medal is rich warm yellow gold with a large raised metallic Arabic numeral "1" and the right medal is distinctly darker reddish copper bronze with a large raised Arabic numeral "3". Each has a beautiful raised relief laurel wreath, fine reeded edge, brushed satin recessed field and bright burnished bevel highlights. A short neatly folded strip of woven navy ribbon with thin golden yellow stripes is attached by a small metal suspension loop at the top of each medal. Show complete ribbons and coins fully in frame with just a little clear margin. Gold sits a bit higher and tilts slightly counterclockwise, bronze a bit lower and slightly clockwise. Rich dimensional tactile materials, fine hairline scratches, crisp high-contrast camera photograph in natural window light from the upper left. Large simple legible numerals. No other lettering, no logos, no other objects, no background, no backdrop or floor, no external shadows. Genuine transparent alpha outside the two objects.
