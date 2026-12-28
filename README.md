# Alphamoris · The Trace Archive

Dhanush Kumar S’s six-chapter portfolio. The site uses Next.js 16.5.3 with the App Router, React, strict TypeScript, Tailwind CSS and custom styles. The page is prerendered. Local fonts and artwork ship with the site. No API keys or database are needed.

## Run locally

Use Node.js 24 and npm. Run the commands from the folder that contains `package.json`. In PowerShell, use `npm.cmd` or `npx.cmd` if execution policy blocks the script wrappers.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3214
```

Visit [the local portfolio](http://127.0.0.1:3214/). Click, tap or drag the sun, or focus it and use the arrow keys. Move a mouse over the summit to magnify the rock and snow. Six links at the base of the landscape lead directly to the chapters. Ctrl+K or Cmd+K opens the menu and Escape closes it. The cable car in the header tracks reading progress. Choose a numbered point on the river or open several roles at once to compare them. Pick a chip to see all credentials from that provider. Choose a story or a film frame in Beyond Code. The projects run locally and reset on reload.

## Verify a change

```sh
npx playwright install chromium
npm run lint
npm run typecheck
npm run build
npm test
```

Run the production build before the tests. They start and stop a local Next server on port 3215 and save screenshots, accessibility findings, reading order and timing samples in `.next/qa`. The guestbook test uses an isolated browser profile. It checks a draft without sending email. External destinations need a separate review because they can change independently of this app.

With the development server running on 3214, run `npm run preview:shots` to capture the cover at ten viewport sizes and each chapter at four sizes. The preview also captures all five lighting settings at the river and cabin on desktop. Use `node scripts/preview.mjs --cover` for all five light settings on desktop and phone, `node scripts/preview.mjs --weather` to check the five sky animations, river and lightning, `node scripts/preview.mjs --feature` to check the cover, cards and journal at five sizes, `node scripts/preview.mjs --cycle` to record a full automatic cycle and manual click as `cycle.webm`, `node scripts/preview.mjs --film` to record a desktop walkthrough as `phases.webm`, or `node scripts/preview.mjs --social` to regenerate the Open Graph image. Review the screenshots under `.next/preview`. Both output directories are temporary. Use `npm start` after a build to serve the release locally on port 3000.

## Maintain content

- Keep the supplied root file `resumeData.ts` available at build time. Private phone, Discord and résumé fields are redacted in the public source. Keep any local private backup ignored by Git. Only selected fields are rendered. The shared types live in `src/model.ts`.
- Replace the six editable examples in [experience-drafts.ts](src/content/experience-drafts.ts) with two verified bullet points each. The page shows these examples without badges. Change each entry’s `placeholder` flag to false once it is accurate. The other three roles draw from the supplied material.
- Update public contact channels, verified experience notes and credential availability in `src/content/profile.ts`. Replace the failing Postman link in the source and remove its ID from `unavailable` once it works. The provider order lives in `src/components/catalogue.tsx`. New issuers are appended automatically. Check the employer dates and duplicated responsibilities in the [content review](docs/content-audit.md) before changing the public copy.
- Add a project to the source data and a matching title in `src/content/projects.ts`. Use the `lead` field for the outcome beside a featured demo or the question for a smaller experiment. The four larger studies are registered in `src/components/projects.tsx`. The other experiments load on demand from `src/components/experiments.tsx`. Extend the illustration type, add a block in `src/components/diagram.tsx` and update the browser tests. Set `repository` to true for a checked source link, or supply a corrected URL. Only add a demo after checking that it belongs to the project.
- Edit the `feedback` array in [resumeData.ts](resumeData.ts). The two fictional examples with `previewOnly: true` appear in development only. Replace them with approved excerpts and update each writer, relationship and date before removing that flag. Set `roleId` to a matching experience row ID to open a role and highlight the corresponding river marker. Choose `gondola`, `lake` or `rail` as the print. With one public entry the reader omits paging controls. The visitor can save a note on their own device, preview it and open their mail app to send it. The selected stamp name is included in the subject.
- The light palettes and 5-second interval are in `src/components/landscape.tsx`. The card face uses `public/summit-ace.webp`, the cover uses `public/ascent.webp` and the Pegasus mask uses `public/pegasus1.jpg`. The river uses `public/headwaters.webp`. If you replace it, align the markers in `src/components/expedition.tsx` and rapids in `src/components/current.tsx` on a 640 × 640 grid. The closing illustration is `public/refuge.webp`. Beyond Code pairs `football.webp` with `por4.jpg`, `por5.jpg` and `profile.jpg`. Edit the entries in `src/components/album.tsx`. A new cover needs a matching outline in `src/components/skyline.ts` so the sun and moon pass behind the right peaks. Check the contents and metadata of the public directory before publishing. Files there can be served directly even if no page links to them.
- Chapter names and URL fragments live in `src/content/chapters.ts`. Keep the order in `src/app/page.tsx` and the navigation tests in sync. The layouts and prose are in `src/components`. Style tokens and shared controls are in `src/app/globals.css`, with separate cover, chapter and project styles alongside it.
- To change the public domain, update the canonical and social metadata in `src/app/layout.tsx` and the Person data in `src/app/page.tsx`. The current build assumes `https://alphamoris.dev/`. Preserve the earlier guestbook URL as historical attribution.

## Design and checks

- [Interaction design, research and provider order](docs/interaction-design.md)
- [Deployment audit, prototypes and final design](docs/reconstruction.md)
- [Earlier creative audit](docs/refinement.md)
- [Original direction and references](docs/direction.md)
- [Artwork and generation prompts](docs/artwork.md)
- [Content and link review](docs/content-audit.md)
- [Browser, accessibility and performance report](docs/testing.md)
