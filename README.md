# jols.dev

Portfolio of Jorge León Salas, Unity developer and game director. A "game menu / dev console" site: projects are browsed like a level select, and every page is prerendered to static HTML so recruiters, ATS crawlers and search engines read real content.

## Stack

- **Next.js 16** (App Router, Turbopack), **React 19.3**, **TypeScript 6** (strict)
- **Tailwind CSS 4**, generated from the design tokens in [`styles/tokens.css`](styles/tokens.css) (default palette, radii and shadows are switched off)
- **GSAP** (ScrollTrigger, SplitText, ScrambleText, `@gsap/react`) + **Lenis**, loaded lazily after first paint
- **OGL** for the background line-grid shader
- Fonts: **Terminal Grotesque** (display, self-hosted in [`app/fonts`](app/fonts), SIL OFL), **JetBrains Mono** (UI), **Atkinson Hyperlegible Next** (long paragraphs), all via `next/font`

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (all pages are static)
npm run lint
npm run typecheck
npm run format       # Prettier
npm run media        # convert GIFs to video loops + regenerate the media manifest
npm run smoke        # behavior checks against a running server (npm run build && npm start)
npm run screenshots  # Playwright screenshots at 390 / 1440 px, normal + reduced motion
npm run cv           # re-render the CV preview image after replacing the PDF (macOS)
```

Node 20.9+ (CI uses Node 24).

## Project layout

```
app/          routes only: pages, metadata routes (sitemap, robots, OG images, icons), fonts
components/   layout/ ui/ media/ projects/ effects/ tutorial/
content/      all copy and project data (typed), plus the generated media manifest
lib/          helpers: fonts, media, SEO/JSON-LD, motion, hooks
styles/       tokens.css (single source of truth) + globals.css
public/media/ images and clips, grouped by project
public/cv/    the CV PDF
scripts/      media pipeline, favicon builder
```

## Add a project

1. Put the media in `public/media/<slug>/`: a 16:9 `key-art.png` (or `.jpg`), plus screenshots. For GIFs, add them to the `LOOPS` list in [`scripts/media.mjs`](scripts/media.mjs).
2. Run `npm run media`. It converts GIFs to MP4 + WebM loops (with a poster and an animated-WebP fallback) and regenerates `content/media.generated.json`, which holds every file's dimensions. Needs `ffmpeg` on your PATH.
3. Create `content/projects/<slug>.ts` exporting a `Project` (see [`content/types.ts`](content/types.ts) and the existing files). Use `image()` / `loop()` from `lib/media`. They fail the build if a file is missing.
4. Add it to the `projects` array in [`content/projects/index.ts`](content/projects/index.ts). The array order is the order on the site.

The page, sitemap entry, OG image and JSON-LD are generated automatically.

### How clips play

Clips behave like GIFs but are around 90% smaller. They're muted, inline and looping, and they only download near the viewport and only play while visible. If a browser refuses to autoplay video (iOS Low Power Mode, data saver), the clip swaps to an animated WebP, which plays everywhere like a GIF. With `prefers-reduced-motion`, clips wait for a Play click. Every clip has a pause button.

## Update the CV

1. Replace `public/cv/Jorge-Leon-Salas-CV.pdf` (keep the file name). The old `/CV.pdf` URL redirects there.
2. Run `npm run cv` (macOS) to re-render the preview image phones see in the CV viewer. If it reports new dimensions, update `preview` in `content/cv.ts`.

"CV" links open a viewer modal (the PDF itself on desktop, the rendered page on phones) with a Download button, instead of downloading straight away.

## Update the Unity build (POK toy)

The toy is wired up but switched off until a build exists (`content/toy.ts`).

1. Export from Unity 6 (Web, Brotli compression) and copy the `Build/` folder to `public/unity/pok-toy/Build/`.
2. Set `downloadMB` and `enabled: true` in `content/toy.ts`.
3. Build and check a preview deploy.

Nothing Unity-related downloads until a visitor presses Play. The events the build sends and receives, the compression headers and the size budget are all documented in [`docs/pok-toy.md`](docs/pok-toy.md).

## Deploy

Hosted on **Vercel** (no static export, so `next/image` optimization, generated OG images and custom headers keep working). Every route is still prerendered at build time.

1. Push to `main`, or open a PR for a preview deployment. CI runs lint, typecheck, format check and build on every PR.
2. Vercel runs `npm run build`. No environment variables are needed.

## Credits

Display type: [Terminal Grotesque](https://velvetyne.fr/fonts/terminal-grotesque/) by Raphaël Bastide (Velvetyne Type Foundry), SIL Open Font License 1.1. See [`app/fonts/OFL-Terminal-Grotesque.txt`](app/fonts/OFL-Terminal-Grotesque.txt). JetBrains Mono and Atkinson Hyperlegible Next are also OFL and served through `next/font/google`.
