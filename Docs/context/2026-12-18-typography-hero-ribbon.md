# Conversation Context — Typography, Hero Redesign & Ink Ribbon (18 Dec 2026)

> **Superseded for the Hero graphic (19 Dec 2026):** the ink ribbon/strip documented below was removed at the owner's request. It was briefly replaced by an ink camera-lens aperture disc, then an ink plinth with an `AM` monogram, both also rejected; the current Hero graphic is a curved ink horizon with an oxblood sun disc and fine inner cream arc. See [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md) for the current implementation. Everything below is retained as the historical record of the 18 Dec session (typography, motion, docs, context-storage rules still apply).
>
> Handoff record for this working session. Read this first when resuming the task in a new session or with a different model. It captures what was asked, what was decided, what shipped, how it was verified, and what remains open.

## 1. Session objective

Finish Abdul Moiz's portfolio typography rollout and Hero redesign in `Client/`, and refine the ink graphic placed behind the Hero portrait until the owner approved its shape and weight. All work is frontend-only (`Client/`), on top of the uncommitted changes already present in the working tree. `server/` and `next.config.ts` are out of scope and untouched.

## 2. Request chronology & decisions

| Step | Request | What was done / decided |
| --- | --- | --- |
| 1 | Complete the typography system across sections | Inter as primary sans; Instrument Serif (400 normal/italic) as `--font-editorial` for expressive support only. Per-section display tokens: `--display-serif`, `--display-about`, `--display-skills`, `--display-projects`, `--display-contact`. Removed `--display-section` / Playfair. Section display scale: Hero fixed, then About → Skills → Projects → Contact. Heading-only blur-focus reveal via `blurRevealHeading` (`src/lib/blurReveal.ts`) with SplitText; no generic fade-up entrances. |
| 2 | Hero redesign | Removed the container card and pointer parallax. Portrait enlarged (figure max-width `40rem` desktop, `30rem` ≤899px, `26rem` ≤480px), full colour, unfiltered, directly on cream, fading only at its own bottom 10% via CSS mask. Rotating badge kept at portrait top-left. First graphic attempt was a thick ink SVG ring/donut path inside `.portraitFigure` (strokeWidth 112, bottom-masked) — **rejected by the owner**. |
| 3 | Replace ring with strip | Owner asked for a linear strip coming from the top-right of the Hero, bent slightly downward, crossing diagonally behind the portrait and ending exactly at the Hero/marquee edge. Prototyped a full-section SVG overlay (desktop) and a figure-level SVG (mobile <640px). Owner still not satisfied; supplied a clearer reference image of a bowed, thick-to-thin curved ribbon and asked to follow it, make it thicker, same direction. |
| 4 | Match the reference ribbon | Measured the reference PNG (`1209×770`): band edges are almost exact cubic polynomials in `t = y/770` (L: `[985.14, -41.58, -817.70, 113.31]`, R: `[1206.35, -69.42, -755.15, 99.20]`). Replaced the stroke path with a filled ribbon built from those cubics, mapped into the hero (desktop `X = x + 215`, `Y = 830·t`, viewBox `1440×830`; mobile `sx=0.305`, `sy=0.505`, viewBox `350×350` with overflow visible). Symmetric widening around the centreline (`k = 1.32`) shipped first. |
| 5 | Make the ribbon thicker | Owner: portrait blends better against black than cream, widen the strip further. Tested symmetric widening (`k = 1.55 → 1.95`); shipped `k = 1.9`. |
| 6 | Thicken from the right, not the left | Owner: the portrait's bottom-right is barely visible on cream; do not grow the ribbon leftwards, make it thicker from the right/bottom-right so the portrait's bottom-right background is covered. Changed to asymmetric widening around the same centreline (`kL = 1.35`, `kR = 4.8`): left edge stays close to the earlier moderate position (clear of copy/CTA), right edge pushes far right so the black stays behind the right side and lower-right of the portrait and covers its bottom fade. Shipped in `Hero.tsx`; docs reworded from "tapered" to "broad ink ribbon". |
| 7 | Context continuity | Owner asked to persist the full conversation context in markdown and make context storage a standing rule. Added `Docs/context/` (this file + `README.md`) and rules in `AGENTS.md` and `Docs/project/PROJECT-RULES.md`. |

## 3. Final Hero ribbon implementation

### Files

- `Client/src/components/sections/Hero/Hero.tsx`
- `Client/src/components/sections/Hero/Hero.module.css`

### Markup

- `desktopRibbon` and `mobileRibbon` path constants live at the top of `Hero.tsx` with a comment explaining the ribbon.
- Desktop/tablet (`≥640px`): first child of `<section id="hero">` is
  `<svg class={styles.heroStrip} viewBox="0 0 1440 830" preserveAspectRatio="none" aria-hidden="true" focusable="false">` containing `<path d={desktopRibbon} fill="currentColor" />`.
- Mobile (`<640px`): inside `<figure class={styles.portraitFigure}>`, before the portrait `<Image>`:
  `<svg class={styles.portraitStrip} viewBox="0 0 350 350" aria-hidden="true" focusable="false">` containing `<path d={mobileRibbon} fill="currentColor" />`.
- Final path data (`kL = 1.35`, `kR = 4.8` around the reference centreline):
  - Desktop: `M 1128.16 -182.6 C 1279.84 182.6 905.85 547.8 272.49 913 L 1033.52 913 C 1587.66 547.8 1910.99 182.6 1836.99 -182.6 Z`
  - Mobile: `M 288.66 0 C 284.63 139.99 182.34 279.97 26.26 419.96 L 257.28 419.96 C 393.81 279.97 482.7 139.99 496.13 0 Z`

### CSS (key rules)

- `.hero`: `position: relative; display: flex; min-height: 100svh; flex-direction: column; overflow: clip; padding-top: var(--header-h);`
- `.heroStrip`: `position: absolute; z-index: 0; top: var(--header-h); left: 50%; width: 100%; max-width: var(--max-width); height: calc(100% - var(--header-h)); color: var(--ink-950); pointer-events: none; transform: translateX(-50%);`
- `.inner`: `position: relative; z-index: 1;` grid two-column (`1.05fr / 0.95fr`) on desktop.
- `.marquee`: `position: relative; z-index: 1; margin-top: auto;` (ink bar; covers the ribbon tail and merges with it at the hero bottom).
- `.portraitFigure`: `position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0;` (30rem ≤899px, 26rem ≤480px).
- `.portraitStrip`: `position: absolute; z-index: 0; inset: 0; display: none; width: 100%; height: 100%; overflow: visible; color: var(--ink-950); pointer-events: none;`
- `.portrait`: `position: relative; z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%);` (with `-webkit-mask-image`).
- `.badgeWrap`: `position: absolute; z-index: 2; top/left: clamp(0.25rem, 1vw, 0.85rem)` (0.6rem ≤899px).
- `@media (max-width: 639px)`: `.heroStrip { display: none }`, `.portraitStrip { display: block }`.
- `@media (max-width: 899px)`: hero `min-height: auto`; single-column stack; portrait aligned flex-start.

### Why this shape

- The ribbon enters at the top-right corner of the strip layer (just below the header), follows the reference’s smooth bow, passes behind the portrait, and merges into the ink marquee at the bottom edge.
- It is a filled tapered ribbon, not a stroke: broad at the top-right, and intentionally much wider on its right edge (`kR = 4.8` vs `kL = 1.35`) so the entire lower-right suit fade of the portrait settles on black ink rather than cream. The left edge stays moderate so the bottom tail stays clear of the Hero copy and CTA at all tested widths.
- Mobile uses the square figure canvas so the ribbon never crosses the intro/CTA copy; the path extends below the `350×350` viewBox via `overflow: visible` and is covered by the marquee (z-index 1, later sibling). `t0 = 0` keeps the top cut at the figure top, below the CTA row.
- Portrait stays above the ribbon (`z-index: 1` vs `0`) and fades into it; ribbon stays solid `ink-950`; no card, shadow, pointer parallax, or WebGL.

### Prototype/measurement helpers (outside the repo)

`C:/Users/dsolutionp/AppData/Local/Temp/opencode/ribbon.mjs` generates ribbon paths from the reference edge cubics (`ribbonPath({ sx, ox, sy, oy, kL, kR, t0, t1 })`). Prototype screenshots live in the same temp folder (`asym-r48-*.png`, `r48-*.png`). They are not part of the repo and should not be committed.

## 4. Other changes from this session

- Typography rollout across:
  `Client/src/app/globals.css`, `Client/src/app/layout.tsx`, `Client/src/components/layout/SiteHeader.module.css`, `Client/src/components/layout/MobileMenu.module.css`, `Client/src/components/sections/About/About.module.css`, `Skills/Skills.module.css`, `Projects/Projects.module.css`, `Contact/Contact.module.css`, `Contact/Contact.tsx`, `Hero/Hero.module.css`, `Hero/Hero.tsx`.
- `Contact.tsx`: duplicated film-still marquee images use `loading="eager"` so both copies decode before the CSS marquee slides in (fixed intermittent QA image-load failures). Comment in code explains why.
- Docs synced for typography and Hero ribbon: `AGENTS.md`, `Docs/project/DESIGN-SYSTEM.md`, `ANIMATION-GUIDELINES.md`, `ASSET-INVENTORY.md`, `DEVELOPMENT-ROADMAP.md`, `PROJECT-OVERVIEW.md`, `PROJECT-RULES.md`.
- Skills docs also updated earlier in the working tree: `.agents/skills/motion-engineering/SKILL.md`, `.agents/skills/portfolio-art-direction/SKILL.md` (pre-existing uncommitted changes from the same effort; review with `git diff` before touching).
- New context docs: `Docs/context/README.md`, `Docs/context/2026-12-18-typography-hero-ribbon.md` (this file).

## 5. Verification

| Check | Result |
| --- | --- |
| `npm run lint` (in `Client/`) | Passed after final asymmetric ribbon edit (no warnings/errors) |
| `npm run build` (in `Client/`) | Passed after final asymmetric ribbon edit (Next.js 16.5.1 Turbopack, static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-typography-hero.mjs`) | Re-run after final asymmetric ribbon edit + docs: `RESULT: 145 passed, 0 failed` (log: `qa-typography-hero.log`) |
| Viewports covered | 360×800, 390×844, 768×1024, 1024×768, 1280×800, 1440×900, 1672×941, 1920×1080, 2560×1440 (plus visual spot checks at 320×568, 480×900, 639×900, 640×900, 844×390, 1024×1366, 1280×1024) |
| QA assertions | Zero horizontal overflow; images loaded; fonts loaded (Inter + Instrument Serif); distinct display sizes per section; hero portrait composition (no card/bg/border radius, portrait present, bottom mask); hero ribbon is filled SVG, responsive placement (desktop overlay ≥640px, figure overlay <640px), desktop SVG ends at hero bottom, mobile path reaches marquee; split headings accessible + reveal cleanup; skip link; mobile focus trap/Escape/focus return; reduced-motion static state; zero console errors. |
| Dev server | `npm run dev` on `http://localhost:3000` — confirm HTTP 200 after any build (kill the port 3000 listener before `npm run build`, then restart `npm run dev`). Note: the OpenCode harness may restart the dev server itself; if port 3000 is already owned by another Next dev process, reuse it or stop the listener first. |

## 6. Blocking owner inputs (unchanged)

Do not invent or build these without owner confirmation:

1. Real project list, descriptions, links, covers (reference names such as `Munshi AI`, `RMS`, `HCM-Lite`, `PEHNAVA` are unconfirmed).
2. Contact email, social URLs, location/timezone, availability status.
3. Confirmed About story and stat accuracy.
4. Confirmed experience/education entries (or approval to omit Experience).
5. Navigation decision: `Contact` instead of `Journal`.
6. Licensed scene photography / camera / film-still assets, or approval to source them.
7. Transparent portrait cutout (already in place) — do not alter the face/generative edit.

Launch hardening still open: automated Lighthouse/axe, 200% zoom, 320px reflow, favicon/OG, final content pass.

## 7. Environment & workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes in this working tree are **uncommitted** (by design so far). Run `git status --short` and `git diff` to review.
- Temp QA scripts/screenshots live only in `C:/Users/dsolutionp/AppData/Local/Temp/opencode/` (outside repo). Do not add QA artifacts, screenshots, or logs to the repo.
- Dev server: `npm run dev` in `Client/` (port 3000). If another dev server is already listening on 3000, Next warns and exits; reuse it or kill the listener. Kill listener before `npm run build` to avoid conflicts; restart dev afterwards and confirm HTTP 200.
- Do not modify `next.config.ts`, `server/`, Tailwind/Turbopack config, or add dependencies without approval.
- Respect skills: `portfolio-art-direction`, `motion-engineering`, `asset-integration`, `frontend-quality-check`, `web-design-guidelines`.

## 8. Suggested next steps

1. Re-check the asymmetric ribbon visually at 1440/1024/390 if further palette/thickness tweaks are requested; adjust only `kR` (right-side width) in the generator/mapping and regenerate both path strings, keeping the geometry comment in sync.
2. Complete launch hardening (Lighthouse/axe/200% zoom/320px reflow) and fill remaining owner-supplied content.
3. Update this context file (or add a new dated file under `Docs/context/`) whenever a new working session changes decisions, files, or verification state.
