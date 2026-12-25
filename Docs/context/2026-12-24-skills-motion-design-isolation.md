# Conversation Context — Skills Motion-Design Workspace + Chapter Isolation (24 Dec 2026)

> **Follow-up to [`2026-12-23-skills-visual-design.md`](./2026-12-23-skills-visual-design.md) (superseded).** Owner asked to make Skills an immersive motion-design-inspired experience: isolate each chapter one-per-screen with larger spacing, rebuild the Visual Design artifact from two owner-pasted monochrome vector/motion reference images, and give every Skills chapter scroll-driven animation working through chapters one by one. Web Development, Video Editing and AI Filmmaking content/assets stay untouched (the two remaining plates keep their existing parallax/spotlight).

## 1. Objective

- Isolate every Skills chapter so essentially one subsection is visible at a time (desktop + stacked layouts, including owner targets 1280×1080 and 1920×1080).
- Replace the previous flat `DesignSpecimen` board (type poster + identity + palette + wireframe, single-glyph kerning scrub) with a straight rounded motion-design workspace illustration built from owner reference inspiration: Aa selection box with square handles, pen-tool nib, bezier curve with anchor/handle nodes, large outlined cursor arrow, vertical tool rail, layers stack, image/landscape placeholder, palette strip, four-point sparkle, faint halo/construction lines, warm cream/ink monochrome with soft paper shadows.
- Every Skills chapter has scroll-driven motion (“MOTION DESIGN Inspired”), reduced-motion/no-JS complete, clean GSAP cleanup, zero console errors, zero layout shift, 320–2560.
- Keep hard rules: muted modernist editorial, cream `#EDE6DE` / ink `#171412` / oxblood `#4F1010`, Inter + Instrument Serif only, no glass cards/chrome rings/WebGL/new dependencies, truthful copy from `Client/src/data/skills.ts` and `profile`, decorative inline SVG/CSS only in the artifact, no commits made.

## 2. Request chronology (this session)

1. Owner requested larger vertical spacing so essentially only one Skills subsection is visible at a time, plus rebuilding the Visual Design graphics from two pasted monochrome motion/vector workspace reference images and adding scroll-driven motion across Skills chapters.
2. Rewrote `Client/src/components/artifacts/DesignSpecimen.tsx` + `DesignSpecimen.module.css` as a code-built motion-design workspace illustration (CSS geometry + decorative inline SVG) with one scrubbed GSAP scene-reveal timeline; updated the ARIA label to describe the full scene including the “four-point sparkle”.
3. Tuned chapter isolation in `Client/src/components/sections/Skills/Skills.module.css`: desktop viewport-scale chapter min-height + centred content + adjusted `scroll-margin-top`, sticky index backdrop extended above the nav, and stacked top/bottom padding split so previous chapter content clears the viewport on anchor clicks.
4. Built/finalised QA suites: static `qa-design-specimen.mjs` (2213/0), dynamic `qa-design-specimen-dynamic.mjs` (78/0), new `qa-skills-isolation.mjs` (1762/0), and re-ran the existing DevTerminal, no-toggle, header and atmosphere suites on the production build.
5. Reviewed isolation + specimen screenshots across desktop/mobile/reduced/no-JS; synced `AGENTS.md`, project docs, project skills and this context file. No new dependencies, no `next.config.ts` changes, no WebGL, no commit.

## 3. Decisions and rationale

- **Owner references recreated as code, not raster copies.** Both reference images existed only as conversation attachments. The workspace is built from HTML/CSS geometry and decorative inline SVG marks (no raster image, canvas, monospace or new font), consistent with the portfolio’s code-built artifact rule and keeping it crisp at every size.
- **One authored motion idea for the artifact, not multiple competing effects.** A single scrubbed timeline builds the whole scene in reading order — atmosphere, pen/bezier, identity/tools/palette, selection/type, cursor, layers, image, sparkle — so scroll back reverses naturally and reduced motion/no-JS show the complete final scene.
- **Runtime dash measurement instead of `pathLength`.** `getTotalLength()` is read once per matchMedia context and written as inline `strokeDasharray: "${length}px"` in path user units; the bezier/handle paths deliberately avoid `pathLength`, `non-scaling-stroke` and CSS dasharray so dash lengths stay geometrically correct at all frame widths. Cleanup removes inline `stroke-dasharray` / `stroke-dashoffset` before `mm.revert()`.
- **Isolation is responsive, not just margin.** Desktop uses viewport-scale chapter height + centring + a sticky-index anchor offset; the sticky index `::before` extends the opaque `cream-200` backdrop above the nav with a box-shadow so previous-chapter tails cannot peek through the header-height band while the header is auto-hidden. Stacked layouts instead rely on split top/bottom padding with non-last bottom padding always ≥ the 84px anchor offset, so anchor clicks land with previous content above the viewport. `Skills.tsx` render logic was unchanged for this pass.
- **Truthful content.** Copy/capability rows remain `src/data/skills.ts`; identity card uses `profile.name` / `profile.role`; palette uses the five real site tokens (`#171412`, `#8A827A`, `#C0AC95`, `#E4DAD0`, `#4F1010`); all other marks are decorative.
- **Accessibility.** Single `figure role="img"` with a descriptive label covering every scene element (selection box, bezier/nodes/pen, cursor, tool rail, layers, landscape placeholder, four-point sparkle, palette swatches, AM monogram/name/role); inner stage `aria-hidden="true"`; zero focusable children; no manual motion controls.

## 4. Final implementation details

### `Client/src/components/artifacts/DesignSpecimen.tsx` (client component)

- Root `<figure ref={rootRef} className={styles.specimen} role="img" aria-label={ariaLabel} data-design-specimen>`; inner `<div className={styles.stage} aria-hidden="true">`.
- `ariaLabel` = `"Motion-design workspace illustration: an oversized Aa type specimen in Inter and Instrument Serif selected inside a bounding box with corner handles, a bezier curve with anchor points drawn by a pen nib, a large cursor arrow, a vertical tool rail, stacked layers, a landscape image placeholder, a four-point sparkle, a strip of real site palette swatches (ink #171412, grey #8A827A, sand #C0AC95, cream #E4DAD0, oxblood #4F1010), and the AM monogram with Abdul Moiz, Creative Technologist."`
- `swatches` data: `ink #171412`, `grey #8A827A`, `sand #C0AC95`, `cream #E4DAD0`, `oxblood #4F1010` → `data-design-swatch={key}`.
- Hook attributes: `data-design-specimen`, `data-design-halo`, `data-design-grid="h"|"v"`, `data-design-guide`, `data-design-shadow`, `data-design-bezier`, `data-design-bezier-handle` (×2), `data-design-node` (×4), `data-design-identity`, `data-design-toolbar`, `data-design-palette`, `data-design-swatch`, `data-design-selection`, `data-design-handle` (×4), `data-design-glyph="sans"|"serif"`, `data-design-cursor`, `data-design-pen`, `data-design-layers`, `data-design-layer` (×3), `data-design-image`, `data-design-sparkle`.
- Inline SVGs: bezier `viewBox="0 0 100 44"`, handle lines `M8 36 L30 8` and `M92 22 L64 4`, main curve `M8 36 C30 8 64 4 92 22`, nodes at `(8,36)` square, `(30,8)` circle, `(64,4)` circle, `(92,22)` square; pen nib `viewBox="0 0 60 96"`; cursor `viewBox="0 0 40 52"`; toolbar icons `viewBox="0 0 24 24"` (cursor, pen nib, letter `T`, rounded square); image placeholder `viewBox="0 0 100 68"` (sun circle + two mountain paths); sparkle `viewBox="0 0 32 32"` four-point path.
- Motion: `useGSAP(..., { scope: rootRef })` → `gsap.matchMedia().add({ reduceMotion: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 900px)", mobile: "(max-width: 899.98px)" }, ...)`; callback returns immediately if `context.conditions?.reduceMotion`. One `gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: isDesktop ? "top 88%" : "top 92%", end: isDesktop ? "top 40%" : "top 56%", scrub: 0.4 } })`.
- Timeline phases (seconds):
  - Atmosphere: halo `scale 0.82→1, autoAlpha 0→1` at 0 (`0.4s power2.out`); gridH `scaleX 0→1` (origin left center) at 0.02; gridV `scaleY 0→1` (origin center top) at 0.04; guide `scale 0.94→1, autoAlpha 0→0.85` at 0.12; floor shadow `scaleX 0.6→1, autoAlpha 0→1` at 0.16 (`0.36–0.42s`).
  - Pen/bezier: measure handle lines + main bezier with `getTotalLength()`, set inline `el.style.strokeDasharray = "${length}px"`; handle lines tween `strokeDashoffset: length→0` (`0.26s power2.out`) at `0.08 + index * 0.04`; main bezier at 0.14 (`0.46s power2.inOut`); four nodes `scale 0→1, autoAlpha 0→1` at 0.10 (`0.16s`, stagger `0.11`, `back.out(1.8)`); pen from `xPercent 36, yPercent -36, rotation 18, autoAlpha 0` to final at 0.20 (`0.34s power2.out`).
  - Identity/tools: identity from `xPercent -18, yPercent -12, alpha 0` at 0.12 (`0.3s`); toolbar from `xPercent -34, alpha 0` at 0.14; palette from `xPercent 10, yPercent -36, alpha 0` at 0.18; swatches `scale 0.2, alpha 0 → 1` at 0.24 (`0.14s`, stagger `0.035`, `back.out(1.6)`).
  - Selection/type: box `scale 0.92, alpha 0 → 1` at 0.20 (`0.24s`); Inter `A` from `yPercent 9, alpha 0` at 0.20 (`0.28s`); four handles `scale 0, alpha 0 → 1` at 0.28 (`0.16s`, stagger `0.04`, `back.out(1.8)`); Instrument Serif `a` from `xPercent 42, autoAlpha 0` to `xPercent 0, autoAlpha 1` at 0.34 (`0.28s power2.out`).
  - Cursor: from `xPercent 42, yPercent 38, scale 0.82, autoAlpha 0` to final at 0.34 (`0.3s power2.out`); press `scale 0.92` at 0.66 (`0.05s power1.inOut`), release `scale 1` at 0.71 (`0.07s power1.out`).
  - Layers/image/sparkle: wrapper `autoAlpha 0, scale 0.9 → 1` at 0.34; layers fade at 0.36 (`0.16s`, stagger `0.05`); second layer `xPercent/yPercent -11→0`, third `-22→0` at 0.36 / 0.40 (`0.24s`); image `xPercent 10, yPercent 32, alpha 0 → 1` at 0.46 (`0.28s`); sparkle `scale 0, rotation -90, alpha 0 → 1` at 0.50 (`0.2s back.out(1.6)`); trailing hold 0.08s at 0.92 → timeline duration 1.0.
- Cleanup: matchMedia callback returns cleanup removing inline `stroke-dasharray` and `stroke-dashoffset` from handle + bezier paths; outer `useGSAP` returns `() => mm.revert()` which kills the timeline/ScrollTrigger and reverts all tweened inline styles (transform/opacity/visibility). Reduced motion/no-JS never run the callback → complete final scene from CSS with no inline props.

### `Client/src/components/artifacts/DesignSpecimen.module.css`

- `.specimen`: `position: relative; width: 100%; aspect-ratio: 5 / 4; margin: 0; overflow: hidden; border-radius: var(--radius-media)` (12px); `background: var(--cream-300)` (`#E4DAD0`); `box-shadow: 0 24px 60px rgba(23, 20, 18, 0.1)`; `container-type: inline-size; isolation: isolate`. Media: `≤ 899px` aspect `4 / 3`; `≤ 639px` aspect `1 / 1`, bezier stroke-width `1.1px` / handle `0.55px` (desktop `0.56px` / `0.32px`).
- Desktop geometry: halo `top -2%; left 7.5%; width 55%`; gridH `top 59.5%`, gridV `left 62.8%` 1px; floorShadow `top 59.6%; left 10%; width 52%`; bezier SVG `top 52%; left 11%; width 50%`; selection `top 9.5%; left 12.5%; width 48%`; type pair font-size `35.5cqw`; identity `top 22.5%; left 65.5%; width 29.5%`; palette `top 41.5%; left 65.5%; width 29.5%`; image `top 62.5%; left 65.5%; width 29.5%`; toolbar `top 13%; left 4.2%`; cursor `top 40%; left 54.5%; width 7.2%`; pen `top calc(52% + 1.5cqw); left 53.9%; width 6.2%`; layers `top 5.5%; left 83.5%; width 11.5%`; sparkle `top 6.5%; left 7.6%; width 3.4%`.
- Mobile `≤ 639px` repositioning: toolbar `top 9%; left 3.2%`; sparkle `top 3.5%; left 5.5%`; selection `top 8%; left 12%; width 46%; height 40%`; cursor `top 38%; left 51%; width 8.6%`; bezier `top 58%; left 12%; width 48%`; pen `top calc(58% + 1.05cqw); left 53.1%`; layers `top 5%; left 82%; width 14%`; identity `top 22%; left 62%; width 34%`; palette `top 43%; left 62%; width 34%`; image `top 63%; left 62%; width 34%`; halo `top 1%; left 5%; width 62%`; gridH `top 58%`, gridV `left 60%`; guide `inset 4% 3.5%`; floorShadow `top 46%; left 11%; width 44%`.
- Cards/layers use 10px radius; palette strip rounded; tool rail rounded; cursor outlined cream with soft shadow; text contrast from `ink-950` identity card + cream monogram/name/role.

### `Client/src/components/sections/Skills/Skills.module.css` (isolation)

- Base `.chapter`: `display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); align-items: center; column-gap: clamp(2rem, 6vw, 6rem); padding-block: clamp(1.5rem, 4vh, 3.25rem); scroll-margin-top: calc(var(--header-h) + 1.25rem);` first top / last bottom reset; `.chapter:nth-child(even) > figure { order: -1; }` keeps Web Development terminal left and Video Editing plate left, Visual Design copy left / workspace right, AI Filmmaking copy left / plate right.
- Desktop `@media (min-width: 900px)`: `.chapterNav { position: sticky; z-index: 6; top: var(--header-h); background: var(--cream-200); }`; `.chapterNav::before { position: absolute; z-index: -1; inset: 0 calc(-1 * var(--gutter)); background: var(--cream-200); box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200); content: ""; }` extends the opaque cream backdrop over the gutters and the header-height strip above the nav. `.chapter { min-height: calc(100svh - var(--header-h) - 7rem); scroll-margin-top: calc(var(--header-h) + 5.65rem); }`.
- Stacked `@media (max-width: 899px)`: `.chapter, .chapter:nth-child(even) { grid-template-columns: minmax(0, 1fr); row-gap: clamp(2rem, 5vw, 2.75rem); padding-top: clamp(3.25rem, 10vw, 5rem); padding-bottom: clamp(5.5rem, 12vw, 6.5rem); }`; first top / last bottom reset; even `figure` order reset to 0; `.plate { aspect-ratio: 4 / 3; }`; `≤ 639px` nav 2 columns, `.skills` bottom padding `clamp(3.5rem, 12vw, 4.5rem)`.
- `Skills.tsx` unchanged in structure for this pass: chapters remain `<article data-skill-scene>`, index links `aria-current="location"`, scroll-spy line `innerHeight * 0.42`, rendering `DevTerminal` for `development`, `DesignSpecimen` for `visual-design`, `next/image` plates only for `video-editing` / `ai-filmmaking` (parallax + spotlight retained), heading blur reveals via `data-skill-heading`.

## 5. Exact files changed in this session (working tree; no commit made)

Code (2 files modified on top of HEAD `ead4b78`):

- `Client/src/components/artifacts/DesignSpecimen.tsx` — ARIA label adds “a four-point sparkle” (rebuild itself already at HEAD).
- `Client/src/components/sections/Skills/Skills.module.css` — sticky nav backdrop `box-shadow` band above the index; stacked chapter padding split into top/bottom with deeper bottom padding.

Docs & skills synced (uncommitted):

- `Docs/project/DESIGN-SYSTEM.md`, `ANIMATION-GUIDELINES.md`, `ARCHITECTURE.md`, `ASSET-INVENTORY.md`, `DEVELOPMENT-ROADMAP.md`, `PROJECT-OVERVIEW.md`, `PROJECT-RULES.md`.
- `AGENTS.md`.
- `.agents/skills/asset-integration/SKILL.md`, `frontend-quality-check/SKILL.md`, `motion-engineering/SKILL.md`, `portfolio-art-direction/SKILL.md`, `ui-reference-implementation/SKILL.md`.
- `Docs/context/2026-12-24-skills-motion-design-isolation.md` (this file) + index row in `Docs/context/README.md`; superseded banner added to `Docs/context/2026-12-23-skills-visual-design.md`.

Temporary QA tooling (outside repo; never commit):

- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen.mjs` (+ `.out`) — 13 viewports (2560×1440, 1920×1080, 1440×900, 1280×1080, 1024×768, 900×800, 899×800, 768×1024, 640×900, 639×900, 390×844, 320×568, 844×390) + 6 reduced-motion + 3 no-JS; role/ARIA/focusables, truthful copy/profile/hexes/fonts, gradients/glass/borders not present, aspect ratios, geometry containment/zero overlaps, pen/bezier alignment, scene scrub phases, reverse scrub, no layout shift, static reduced/no-JS.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen-dynamic.mjs` (+ `.out`) — Lenis wheel down/up scrub & reverse, p0/p50/p100 states, handle/bezier completion, resize 1440→1180→390→1440, runtime reduced-motion toggle + restore, cleanup, zero console errors.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-skills-isolation.mjs` (+ `.out`) — desktop 6 viewports (1280×1080, 1920×1080, 1440×900, 1024×768, 900×800, 2560×1440) + stacked 7 viewports (899×800, 768×1024, 640×900, 639×900, 390×844, 320×568, 844×390) + reduced motion; anchor click landings, scroll-margin, active nav/aria-current, 42% scroll-spy, only-active-chapter visibility, desktop min-height/centring/sticky index backdrop, stacked bottom-padding rules, overflow/console errors.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/probe-skills-isolation.mjs` / `.out`, `probe-skills-shots.mjs`, `skills-isolation-shots/*.png` — geometry probes + screenshots.
- Existing suites re-run unchanged/updated: `qa-dev-terminal.mjs`, `qa-dev-terminal-dynamic.mjs`, `qa-no-toggle.mjs`, `qa-header-autohide.mjs`, `qa-hero-atmosphere.mjs`.

## 6. Verification (production build, 24 Dec 2026)

Commands run from `Client/`: `npm run lint`, `npm run build`, then `npm run start` on `http://localhost:3000`; QA scripts run from `Client/`.

| Suite | Result |
| --- | --- |
| `npm run lint` | Pass (0 errors/warnings) |
| `npm run build` | Pass (Next 16.5.1, TypeScript OK, static `/`) |
| `qa-design-specimen.mjs` (static) | **2213 passed, 0 failed — ALL PASSED** |
| `qa-design-specimen-dynamic.mjs` | **78 passed, 0 failed — ALL PASSED** |
| `qa-skills-isolation.mjs` | **1762 passed, 0 failed — ALL PASSED** |
| `qa-dev-terminal.mjs` | **1183 passed, 0 failed — ALL PASSED** |
| `qa-dev-terminal-dynamic.mjs` | **26 passed, 0 failed — ALL PASSED** |
| `qa-no-toggle.mjs` | **ALL PASSED** |
| `qa-header-autohide.mjs` | **256 passed, 0 failed** |
| `qa-hero-atmosphere.mjs` | **1010 passed, 0 failed** |

Implementation facts verified in production QA:

- Specimen role/ARIA exact match (includes four-point sparkle), inner stage `aria-hidden`, zero focusable descendants; zero raster/canvas/monospace text inside `#visual-design`; truthful copy/profile/palette hexes (`rgb(23,20,18)`, `rgb(138,130,122)`, `rgb(192,172,149)`, `rgb(228,218,208)`, `rgb(79,16,16)`).
- Aspect ratios verified: `5 / 4` at ≥ 900px, `4 / 3` at 640–899px, `1 / 1` at ≤ 639px; zero overflow/overlaps at 320–2560 (including 844×390); bezier/handle completion and pen/nib alignment verified; no layout shift.
- Scrub phases verified across progress samples (atmosphere → pen/bezier/nodes → identity/toolbar/palette → selection/type slide → cursor glide/press → layers → image → sparkle) and reverse on scroll up; dynamic resize and runtime reduced-motion toggle clean; cleanup leaves no inline scene transforms/dashes and no duplicate ScrollTriggers.
- Reduced motion/no-JS: zero inline dash/transform/opacity props; complete final scene statically rendered at 1440/1024/768/390/320/844×390.
- Isolation: desktop chapters have `min-height = 100svh - header-h - 7rem` with `scroll-margin-top = header-h + 5.65rem` and centred content; sticky nav backdrop opaque `cream-200` with the header-height box-shadow; stacked chapters land at `header-h + 1.25rem` (84px measured) and previous-chapter content is outside the viewport; scroll-spy updates active link/`aria-current="location"` and reduced-motion anchors work.
- Screenshots reviewed: `skills-isolation-shots/{1024x768-video-editing,1440x900-video-editing,1280x1080-visual-design,1920x1080-ai-filmmaking,390x844-visual-design}.png` (clean band above sticky nav, only target chapter visible) and specimen captures across viewports/reduced/no-JS (`design-specimen-qa/`).

## 7. Blockers / pending owner inputs

- **Owner review needed** on the motion-design workspace `DesignSpecimen`, its scrubbed timeline and the new chapter isolation/spacing before next Skills steps.
- Video Editing and AI Filmmaking Skills chapters still await owner-supplied graphics/direction one chapter at a time (currently straight graded colour plates with parallax/spotlight).
- Carry-over owner inputs unchanged: real Projects content/links/covers, contact email/social URLs/location/timezone/availability, confirmed About story/stats/timeline, extra “Others” tool names, monochrome logo mark confirmation, 88s orbit approval, photography licensing records.
- Launch hardening still pending: automated Lighthouse/axe, 200% zoom + 320px reflow checks, screen-reader spot check, dark-panel contrast tool check.

## 8. Environment / workflow notes

- Git HEAD is `ead4b78 skills subsection pending:`; the DesignSpecimen rebuild + DevTerminal + header/atmosphere work are committed in recent history. Working tree currently has only the 2 small code tweaks + doc/skill/context edits above, uncommitted. Do not commit unless owner asks.
- Production server was started in background on port 3000 with a long timeout for QA; if navigation to `http://localhost:3000/` fails, check the listener (`Get-NetTCPConnection -LocalPort 3000 -State Listen` in PowerShell) and restart `npm run start` from `Client/`. After doc-only edits no rebuild is required; if code changes, kill the port-3000 listener → `npm run lint && npm run build` → restart `npm run start` and wait ~3s.
- Dev/build overlap can corrupt `Client/.next`; stop the server and clear `.next` if Turbopack/Next diagnostics complain.
- Temp QA scripts import Playwright via absolute `file:///.../Client/node_modules/playwright/index.mjs`; run from `Client/`. Static specimen suite takes ~2–3 min, isolation suite ~2–3 min, dynamic ~45s. Temp scripts/screenshots stay outside the repo.
- `.agents/skills/gsap-*`, `threejs-*` etc. still contain generic third-party `wireframe` mention in unrelated GSAP tips; no project relevance.

## 9. Next steps

1. Owner reviews the Visual Design motion-design workspace, scrub timeline and chapter isolation spacing (live production/dev or screenshots); tune only on request.
2. Await owner direction for the next Skills chapter (Video Editing or AI Filmmaking) — one at a time, static composition first, then one motion idea + QA; keep untouched plates as-is.
3. When owner supplies remaining content/assets, update data/docs and re-run the QA suites (update expectations if copy/tokens/plates change).
4. Launch hardening when requested: Lighthouse/axe, zoom/reflow, contrast; commit only when owner asks (exclude temp scripts/screenshots).
