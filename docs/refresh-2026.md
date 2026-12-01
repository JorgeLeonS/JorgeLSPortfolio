# jols.dev refresh 2026: repo report, design brief, plan

Status: **approved and implemented** on branch `refresh-2026` (option B body font). The POK toy is wired up behind a flag until the Unity build is ready; see `docs/pok-toy.md`.

---

## A. Repo report

### Stack today

| | Found |
|---|---|
| Framework | Next.js **15.1.11** (App Router), React **19.0.0**, TypeScript 5 with `strict: true` |
| Styling | Tailwind **3.4** + two global CSS files (`components/css/main.css`, `carousel-overrides.css`) |
| Libraries | `framer-motion` (page transitions, tutorial), `react-slick` + `slick-carousel` (all carousels), `@heroicons/react`, `react-icons` |
| Layout | Everything under `src/app/`: components, CSS and data live inside the route folder |
| Data | `src/app/data/ProjectsData.ts` holds the card data and image paths. The long copy is hard-coded in 6 big components in `components/Projects/*.tsx` (1,300 lines) |
| Deploy | **Vercel** (response headers `server: Vercel`, `x-vercel-cache`). No `vercel.json`, no CI |
| Lint/format | No ESLint config, no Prettier. The `lint` script runs `next lint`, which was removed in Next 16 |
| Node | Local Node 23.9 (not an LTS release). Next 16 needs ≥ 20.9 |

### Current design tokens (exact values)

| Token | Value | Where |
|---|---|---|
| Page background | `#071406` ("darkest-green") with a `green-950/80` gradient (`#052e16`) | `ClientProject.tsx` wrapper |
| `--background` / `--foreground` | `#0a0a0a` / `#ededed` (dark scheme), **`#ffffff` / `#171717` in light scheme** | `globals.css` |
| Grid | `public/images/intro.svg`: 1000×500, 11 diagonal hairlines (one fan of 6 rays from `(1100,500)` plus 5 parallels), `stroke rgba(255,255,255,0.05)`, 1 px, tiled with `background-size: contain` | `backgroundImage` in `ProjectsData.ts` |
| Logo | `public/images/JorgeLS.png`, 800×150 PNG, face `#dcfce7` with a hard offset shadow (~`#c1e7ce`). **No glow exists in code.** It's a flat bitmap | `ResponsiveNavBar.tsx` |
| Accent | `#4ade80` (green-400: active nav, underline), `#22c55e` (green-500: dots, borders), `#86efac` (green-300: card text) | Tailwind + slick CSS |
| Panels | `bg-green-800/40` (`#166534` at 40%), `backdrop-blur-sm`, `rounded-xl`, `border-green-700/30` | cards, nav |
| Other | `tag-green #14281F` (carousel slide bg) | Tailwind config |
| Text | Body copy `text-gray-200/300` (`#e5e7eb` / `#d1d5db`). Headings `text-green-200`, **but `green-200` is overridden to `#f0fdf4`** in `tailwind.config.ts` (a typo: it copies `green-50`), so they render near-white | |
| Fonts | Geist + Geist Mono are loaded through `next/font` but **never used**. `body` is forced to `Arial, Helvetica` | `layout.tsx`, `globals.css` |
| Motion | 300 ms `ease` (slick, hovers), 500 ms framer transitions | |
| Spacing | Tailwind defaults. Content `max-w-6xl`, carousel `max-w-5xl`, `px-8` | |

### Broken or unused

1. **Crawlers see an empty page.** The whole site is one client component inside `<Suspense fallback="Loading...">` because it reads `useSearchParams`. `curl https://jols.dev` returns 6 KB of scripts and no visible text: no project names, title `JorgeLS`, description `:D`. `robots.txt` and `sitemap.xml` both return 404.
2. **Routing is query-string state.** Projects open at `/?section=projects&project=slug`. `/projects/[slug]` exists but ignores the slug and shows the home carousel. The root `page.tsx` awaits a `params.slug` that can't exist there.
3. `next/head` is used inside an App Router client component, where it does nothing.
4. **Duplicated carousel DOM.** `react-slick` with `infinite: true` clones the slides, so every project card renders 3 times. It's also client-only (`ssr: false`).
5. **Media weight: `public/` is 457 MB, and 440 MB of that is GIFs** (7–28 MB each), loaded with plain `<img>` and no lazy loading. The Shadow Chambers page alone pulls about 27 MB of GIFs plus a YouTube iframe. Landing PNGs are 1–2 MB each. This is the main LCP problem.
6. **157 MB of files aren't referenced anywhere**: `ARFilter/*`, `HugoJuice/*`, `Squared*`, `Dementia/Gifs/Dialogues.gif`, `SquaredCA.gif`, some StarWolf/PonTuSemilla PNGs, `ShadowChambersLogoBlack.png`, `CyberAttackLogo.png`, plus create-next-app leftovers (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`). I won't delete any of them without asking.
7. `/images/placeholder.png` is **visible on the live site** as the "bosses' shoulder turrets" slide in Swarm 2. `shadowChambersImages.landing` points to a file that doesn't exist (the key is unused).
8. Dead code in `Swarm2.tsx` (unused `Slider`, `sliderSettings`, `Image`, `FaUnity`, `otherProjectImages`) and unused state in `ShadowChambers.tsx`.
9. Credit links use `href=""`, which links to the current page. `className="md:md:text-lg"` appears twice.
10. `tests/` is empty. `.env.local` defines `EMAIL_USER` / `EMAIL_PASS`, but no code uses them (it's gitignored, so nothing leaks).
11. Light-scheme default: `html` is white, so overscroll and first paint flash white on light-mode devices.
12. Other branches exist (`gif-push`, `cursor/economia-circular-endpoint-aec7`). I'll leave them alone.

### Typos (I'll fix only these and keep the rest of your copy as is)

`Moslty` → `Mostly` · `althought` → `although` · `funcionality` → `functionality` · `in in the final level` → `in the final level` · `This system managers sound effects` → `manages` · `queueing sytem` → `queueing system` · double space in the Cyber Attack card. ("Geometry Guars" matches the repo folder name, so I'm treating it as intentional.)

---

## B. Design brief

### Feeling

**A game's level-select screen that happens to be a CV.** You land on a menu with a cursor on your latest game. You browse with arrows, a swipe or a scroll wheel, and you open a level to see the build notes. It's terminal-green on black with sharp edges, and the UI responds like a game UI: instant feedback, short snaps, no drifting. Under the menu there's a small arcade machine you can actually play. Recruiters get plain, scannable facts (name, role, stack, platforms) in real HTML. The game feel is a layer on top and never a gate in front of the content.

### Palette (one accent, AA-checked)

| Name | Hex | Use | Contrast on `--void` |
|---|---|---|---|
| `--void` | `#080a09` | Page background. Nearly neutral, with a trace of green so the accent glows instead of sitting on top | n/a |
| `--panel` | `#0d1210` | HUD, stat sheet and menu backgrounds (flat, no blur) | n/a |
| `--text` | `#d6dbd8` | Body text (light gray) | **14.2 : 1** |
| `--text-dim` | `#8b958f` | Secondary text, metadata | **6.4 : 1** |
| `--signal` | `#4ade80` | The only accent: cursor, focus, progress, links, glow. Kept from your current green-400 | **11.4 : 1** |
| `--phosphor` | `#dcfce7` | Logo face and display headings on hover. Kept from your logo PNG | 18.1 : 1 |

Supporting values: `--grid-line rgba(255,255,255,.05)` (your exact grid stroke), `--rule rgba(74,222,128,.18)` (1 px borders), `--signal-deep #166534` (fills and the progress-bar track only, never text). No other hues, no gradients except the logo glow.

### Type

- **Display: Terminal Grotesque** (Raphaël Bastide / Velvetyne, SIL OFL). Used for project titles, page titles and the selected level name, set large (60–160 px fluid) with tight leading (0.9). It's the "personality" face: rough, bitmap-adjacent, unmistakable. The brief's GitHub link is dead; the canonical source is **gitlab.com/raphaelbastide/Terminal-Grotesque** (velvetyne.fr is back up too). It ships `.ttf` and `.woff2`; I'll subset to Latin, keep `LICENSE.md` → `app/fonts/OFL.txt`, and add the footer credit you specified.
- **UI, labels, HUD, short text: JetBrains Mono** (`next/font/google`, Latin, 400 + 700 only).
- **Long paragraphs: your call.** About 60% of your copy is multi-sentence prose (the Shadow Chambers overview, the Visions of Yesterday deep dive, the bio). Mono at paragraph length is noticeably slower to read. My proposal:
  - **Option A (all mono, as written):** JetBrains Mono everywhere, 16 px / 1.65, measure capped at 68ch.
  - **Option B (recommended):** keep mono for everything UI and every bullet, and use **Atkinson Hyperlegible Next** (OFL, built for legibility, not a default family) only for paragraphs longer than ~2 lines. It reads like a field manual next to the console UI.
- **Scale** (classic steps): 12 · 14 · 16 · 18 · 24 · 36 · 60 · 96, plus display `clamp(60px, 11vw, 160px)`. Sentence case everywhere. All-caps is reserved for the logo.

### Layout and wireframes

Left-aligned throughout. Sharp corners (radius 0). The one "game frame" motif is a **chamfered corner** (a 10 px `clip-path` cut) on the currently selected item only, so the cut itself means "selected". 4 px spacing grid (4, 8, 12, 16, 24, 32, 48, 64, 96, 128).

**Home, 1440 px: level select**

```
┌───────────────────────────────────────────────────────────────────────┐
│ JORGE LS  ← glowing logo                          Projects  Me  CV ↓  │
├───────────────────────────────────────────────────────────────────────┤
│ Jorge León Salas                                    ← h1, real text   │
│ Unity developer and game director. Gameplay, multiplayer, XR.         │
│ Open to remote roles · Mexico City (UTC-6)                            │
│                                                                       │
│  2025–  POK               ▌┌───────────────────────────────────────┐  │
│  2025   Shadow Chambers    │                                       │  │
│  2024   Chronostrike       │     KEY ART (selected, 16:9, LCP)     │  │
│  2023   Swarm 2            │                                       │  │
│  2022   Visions of Yest.   └──────────────────────────────────────◣┘  │
│  2022   Cyber Attack       POK                    ← display, 120 px   │
│  —      Other projects     Game Director & Lead Unity Developer       │
│                            PC (Steam) · Xbox · Mobile                 │
│  [↑][↓] browse             [Enter] Open project         ▦ Grid view   │
├───────────────────────────────────────────────────────────────────────┤
│  POK TOY  poster / looping clip              [Enter] Play  (≈ N MB)   │
├───────────────────────────────────────────────────────────────────────┤
│ jorge.leons@outlook.com   LinkedIn   GitHub   Terminal Grotesque by … │
└───────────────────────────────────────────────────────────────────────┘
```

The left column is the "carousel" turned into a level list. It's one `<ol>` of real `<a href="/projects/…">` links, each project rendered **once**. Years replace numbers because your projects are a timeline, not a ranking. ↑/↓ (and ←/→, wheel, drag) move the cursor; it wraps from the last item to the first in code, with no cloned DOM. The right panel shows the selected art and stats. "Grid view" switches to a 2-column grid of key art with a stored preference.

**Home, 390 px**

```
┌──────────────────────────┐
│ JORGE LS            ☰    │
│ Jorge León Salas         │
│ Unity developer and …    │
│ ┌──────────────────────┐ │  ← horizontal scroll-snap track,
│ │  KEY ART  (POK)      │ │    one card per project, native swipe,
│ └─────────────────────◣┘ │    loops in code at the ends
│ POK                      │
│ Game Director & Lead …   │
│ ■ □ □ □ □ □ □   ▦ Grid   │
│ ┌ Swipe to see more ───┐ │  ← tutorial prompt (once, dismissible)
│ │ projects          ✕  │ │
│ └──────────────────────┘ │
│ POK toy: clip + "Play on │
│ desktop" on weak devices │
└──────────────────────────┘
```

**Project page `/projects/[slug]`**

```
← Projects  [Esc]
POK                                          ← display
Competitive arcade sports game for PC, Xbox and mobile.   ← one-line pitch
┌──────────────────────────────────────────────┐
│ hero: trailer facade (click to load) / art   │
└──────────────────────────────────────────────┘
Role ............ Game Director & Lead Unity Developer   ← "stat sheet":
Studio .......... Jolsom Games                              <dl> with dot
Years ........... Aug 2025 – present                        leaders, like an
Platforms ....... Steam · Xbox · Mobile                     item stats panel
Stack ........... Unity, C#, Photon Fusion, PlayFab
Links ........... Steam ↗

What I built
> Online multiplayer with Photon Fusion + PlayFab (leaderboards, cross-progression)
> …3–5 bullets

Gameplay clips (lazy video loops)
Deep dive: your existing long copy, verbatim, in media/text rows

Next level: Shadow Chambers ▸
```

**Me `/me`**: short bio (your existing "Who I Am" paragraph), skills as four stat-sheet groups (Gameplay, Multiplayer, XR, Tools & AI), `Download CV`, contact (email, LinkedIn, GitHub), and `Open to remote roles · Mexico City (UTC-6)`. The rest of your current About copy (approach, AI, fun facts) stays below in the same voice.

### Motion rules

- **One easing:** `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1)` (GSAP `"snap"` custom ease), plus `steps(n)` for terminal effects (cursor blink, logo power-on).
- **Durations:** 90 ms (press, focus), 160 ms (cursor moves to another level), 280 ms (panel or route change), 480 ms (heading decode). Nothing over 600 ms.
- **One orchestrated load moment:** the logo glow "powers on" (stepped flicker) while the `h1` decodes with ScrambleText. Nothing else animates on load.
- **Decode, used sparingly:** the selected level name re-scrambles when the cursor moves, and section headings decode once the first time they scroll into view (ScrollTrigger + SplitText). No fade-up on every section, no hover animation on every card.
- **Lenis** smooth scroll runs on the GSAP ticker, desktop only, never on touch.
- **`prefers-reduced-motion`:** no Lenis, no shader (static SVG grid), no scramble (text renders immediately), transitions become a 90 ms opacity change.
- **No sound anywhere.**

### Signature element: the POK toy

A small arcade cabinet on the home page (and on `/projects/pok`). Before the click it shows a poster or a short muted loop, plus an honest line: "Play the POK toy (≈ N MB download)". The `[Enter] Play` button is styled as an in-game button prompt. Only after the click does `react-unity-webgl` (10.2.0, latest) fetch anything. The loader is a terminal log (`> fetching framework.wasm 7.1 / 12.4 MB`) with a block-character progress bar in `--signal`. The HUD shows score and shots streamed from Unity, plus Restart (R), Pause (P) and Fullscreen (F). It pauses when the tab is hidden and unloads when you leave the page. On weak or unsupported mobile devices it shows the clip and "Play on desktop".

**Grid shader (secondary):** your exact SVG geometry is the static, server-rendered fallback. On capable desktops an OGL shader redraws the same lines after first paint. Lines brighten slightly toward the cursor and drift a few pixels with scroll. It pauses while the toy runs, when the tab is hidden, on reduced motion, with `saveData`, or with fewer than 4 cores.

**Tutorial prompts:** a small `<TutorialPrompt id="swipe">` system styled as game button prompts (keycap glyph + text). Each prompt shows once, sits at the bottom edge, never covers content, has a ✕ button, and **completes itself when you perform the action**, the way real game tutorials do: swipe once and the swipe prompt goes away. State lives in `localStorage`. The device decides the wording ("Swipe to see more projects" / "Use ← → to see more projects"; "Touch to see project details" / "Press Enter to see project details").

### Self-review against the brief (what I changed after a first pass)

- First draft numbered the levels `01–07`. **Changed to years**, since the order is a timeline and the number carried no information.
- First draft used ALL-CAPS tracked mono labels everywhere, which is the generic console look. **Changed to sentence case**; caps only in the logo.
- First draft kept the current rounded, blurred glass cards. **Changed to flat 0-radius panels** with a single chamfered corner that marks the selection, so the frame carries meaning.
- First draft had a fade-up entrance on every section. **Cut to one load moment** plus decode on headings.
- The near-black + single green + mono combination is a common look, but it's your brief's non-negotiable, so I'm keeping it. The distinctiveness comes from Terminal Grotesque, the level-select structure, the playable toy and the self-completing tutorial prompts.

---

## C. Plan (each step = one or more small commits on `refresh-2026`)

1. **Upgrade in place.** Run `npx @next/codemod upgrade latest` → Next **16.4.6**, React **19.3.1**, Turbopack (the default in 16) and async request APIs. Add an ESLint flat config (`eslint-config-next`), Prettier, and `lint` / `typecheck` / `format` scripts. TypeScript stays on the newest version Next 16 officially supports (npm `latest` is TS 7.0; I won't jump to it unless Next supports it). The current UI keeps working after this step.
2. **Restructure.** Move to `app/` (routes only), `components/{layout,ui,projects,effects,unity,tutorial}`, `content/`, `lib/`, `styles/`. Create `styles/tokens.css` as the single source for colors, type, spacing, easing and durations. Upgrade to Tailwind 4 with `@theme` built from those tokens and the default palette removed, so no default Tailwind colors can leak in.
3. **Fonts.** Terminal Grotesque woff2 + OFL into `app/fonts/` via `next/font/local`; JetBrains Mono (and Atkinson Hyperlegible Next if you pick Option B) via `next/font/google`. Remove Geist.
4. **Content model.** `content/projects/<slug>.ts` with a typed `Project` (slug, title, pitch, role, studio, years, platforms, stack, built[], links, media, deep-dive sections). Port all existing copy verbatim, with only the typos above fixed. Add POK. Fix the placeholder slide.
5. **Routes + SSG.** `/`, `/projects/[slug]` (`generateStaticParams`, `dynamicParams = false`) and `/me`, all server components. Client islands only for interactivity. Add redirects so old links (`/?section=about`, `/?section=projects&project=x`) still work.
6. **Media pipeline.** A `scripts/media` script using ffmpeg (installed) converts every referenced GIF to MP4 (H.264) + WebM (VP9) with an AVIF/WebP poster. Key art goes through `next/image` (AVIF/WebP). YouTube and Drive embeds become click-to-load facades. I'll report before/after weight. I'll ask before removing any original.
7. **Level select + layout.** Header with the glowing logo, footer with the font credit, the level-select carousel (render once, wrap in code, keyboard, swipe, grid toggle, visible focus), the project page template and the Me page.
8. **Tutorial prompt system.**
9. **Motion.** `gsap` + `@gsap/react` (`useGSAP`), ScrollTrigger, SplitText, ScrambleText (all free in GSAP 3.13+), and Lenis on the GSAP ticker. Lazy-loaded after first paint, with reduced-motion paths.
10. **Grid shader** with OGL, using the fallback and pause rules above.
11. **POK toy.** Play gate, custom loader, two-way events + HUD, fullscreen, visibility pause, clean unload, device gating. Compression headers for Vercel via `next.config.ts` `headers()` (`Content-Encoding: br` + correct `Content-Type` for `*.wasm.br` / `*.js.br` / `*.data.br`), verified with `curl` on a preview deploy. If Vercel strips or double-encodes them, the fallback is Unity's **Decompression Fallback**. That works on any host, but the loader is bigger and startup is slower, because the browser decompresses in JS instead of natively.
12. **SEO.** Metadata per page, canonical URLs, `opengraph-image` / Twitter images (site + per project), icon set, `sitemap.ts`, `robots.ts`, JSON-LD `Person` (name, jobTitle, worksFor Jolsom Games, sameAs LinkedIn/GitHub).
13. **Tooling.** README (stack, run, add a project, update the Unity build, deploy), a GitHub Actions workflow (lint + typecheck + build on every PR, Node 24 LTS), and removal of unused deps (`framer-motion`, `react-slick`, `slick-carousel`, `@heroicons/react`, and probably `react-icons` once brand icons are inline SVG).
14. **Verify.** A clean production build, Playwright screenshots (home, a project and Me at 390/1440 px, normal and reduced motion) reviewed and fixed, Lighthouse mobile scores, a `curl` check that the HTML contains your name and every project name, and the Unity flow (Play gate, events, navigate away and back). Then a final summary.

**Hosting recommendation:** stay on Vercel **without** `output: 'export'`. Every page is still prerendered to static HTML, and you keep `next/image` optimization, generated OG images and the custom `headers()` the Unity build needs. A static export would disable `headers()`.

---

## D. What I need from you

1. **POK Steam page URL.**
2. **POK key art + trailer or gameplay clip** (file paths).
3. **Unity build**: path to the folder, the exact Unity version (`6000.x.y`) and the compression setting used. If it isn't ready, I'll build everything with a poster placeholder behind a flag.
4. **Body font**: Option A (all mono) or Option B (mono + Atkinson Hyperlegible Next for long paragraphs)?
5. **Logo**: do you have the vector or the font behind "JORGE LS"? If not, OK to vectorize the PNG into an SVG and add the glow in CSS?
6. **Hosting**: confirm staying on Vercel (recommended).
7. **Deleting assets**: OK to remove the 23 unreferenced files (~157 MB) listed in A.6? And after conversion, to replace the referenced GIFs with video (the originals stay in git history)?
8. **CV**: is `public/CV.pdf` the current version? OK to move it to `/cv/Jorge-Leon-Salas-CV.pdf` with a redirect from `/CV.pdf`?
9. **Links**: GitHub = `github.com/JorgeLeonS`? Keep the Discord link?
10. **Skills groups** (Gameplay / Multiplayer / XR / Tools & AI) are new copy. OK if I draft them from your CV and project text for you to review?
11. **Roles and years** for the cards: Chronostrike and Swarm 2 currently say "Gameplay Developer". Keep that? Visions of Yesterday and Cyber Attack years: 2022?
