# Alpha Moris · The Trace Archive

Dhanush Kumar S’s six-chapter portfolio. The site uses Next.js 16.5.3 with the App Router, React, strict TypeScript, Tailwind CSS and custom styles. The page is prerendered. Local fonts and artwork ship with the site. No API keys or database are needed.

## Run locally

Use Node.js 24 and npm. Run the commands from the folder that contains `package.json`. In PowerShell, use `npm.cmd` or `npx.cmd` if execution policy blocks the script wrappers.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3214
```

Visit [the local portfolio](http://127.0.0.1:3214/). The menu links to each chapter. Ctrl+K or Cmd+K opens the index, Escape closes it. Pull up or select **Explore projects** to open the illustrated sheet. Each project you operate adds its latest result to an SVG you can download at Contact. Select **Your print** on the cover to return to it. Nothing from these experiments survives a reload unless you download the file.

## Verify a change

```sh
npx playwright install chromium
npm run lint
npm run typecheck
npm run build
npm test
```

Run the production build before the tests. They start and stop a local Next server on port 3215 and save screenshots, accessibility findings, reading order and timing samples in `.next/qa`. The guestbook test uses an isolated browser profile. It checks a draft without sending email. External destinations need a separate review because they can change independently of this app.

With the development server running on 3214, run `npm run preview:shots` to capture the cover at ten viewport sizes and each chapter at three sizes. Review the output under `.next/preview`. Both output directories are temporary. Use `npm start` after a build to serve the release locally on port 3000.

## Maintain content

- Keep the supplied root file `resumeData.ts` available at build time. Private phone, Discord and résumé fields are redacted in the public source. Keep any local private backup ignored by Git. Only selected fields are rendered. The shared types live in `src/model.ts`.
- Update public contact channels, experience accounts, credential availability and skill groupings in `src/content/profile.ts`. Replace the failing Postman link in the source and remove its ID from `unavailable` once it works. The credential seal follows the order of the 22 records. Check the employer dates and duplicated responsibilities in the [content review](docs/content-audit.md) before changing the public copy.
- Add a project to the source data and a matching title in `src/content/projects.ts`. The four larger studies are registered in `src/components/projects.tsx`. The other experiments load on demand from `src/components/experiments.tsx`. Extend the illustration type, add a block in `src/components/diagram.tsx` and register its print label in `src/components/impressions.tsx`. Record the outcome with `useRecord` and update the count in the print caption and browser tests. Set `repository` to true for a checked source link, or supply a corrected URL. Only add a demo after checking that it belongs to the project.
- To publish feedback, confirm the writer's permission, then add the approved public excerpt, name, professional relationship and ISO date to `src/content/guestbook.ts`. The write form only saves a draft in the visitor's browser when asked. It prepares an email for review and leaves sending to the visitor. Saved drafts remain on that device until cleared. Private correspondence stays outside the site.
- Chapter names and URL fragments live in `src/content/chapters.ts`. Keep the order in `src/app/page.tsx` and the navigation tests in sync. The layouts and prose are in `src/components`. Style tokens and shared controls are in `src/app/globals.css`, with separate cover, chapter and project styles alongside it.
- To change the public domain, update the canonical and social metadata in `src/app/layout.tsx` and the Person data in `src/app/page.tsx`. The current build assumes `https://alphamoris.dev/`. Preserve the earlier guestbook URL as historical attribution.

## Design and checks

- [Creative audit, research and refinement](docs/refinement.md)
- [Original direction and references](docs/direction.md)
- [Artwork and generation prompts](docs/artwork.md)
- [Content and link review](docs/content-audit.md)
- [Browser, accessibility and performance report](docs/testing.md)
