# Conversation Context — About Brain + Tool Orbit Build (22 Dec 2026)

> **Handoff record for the implemented About redesign.** Follows [`2026-12-21-about-brain-orbit-idea.md`](./2026-12-21-about-brain-orbit-idea.md) (brief) and [`2026-12-21-atmosphere-second-pass.md`](./2026-12-21-atmosphere-second-pass.md) (previous implemented state). The owner supplied `Docs/UI-images/Brain.png` and the four tool families; both placeholder architecture plates are now replaced by the Tool Orbit. **Read this before touching About or starting the Skills/Projects animation phase.**

## 1. Objective

Owner direction: keep the About copy, mixed headline (`A curious mind,` + serif italic `on a creative journey.`) and 3-stat row unchanged, remove both placeholder architecture plates, and replace them with an owner-supplied **monochrome halftone brain** orbited by a slowly revolving ring of upright **tool tokens** grouped as Development, Editing, Designing and Others. Editorial, minimal motion-design composition; no glass, no WebGL, no new libraries, no invented tool names.

## 2. Request chronology

1. Owner supplied `Docs/UI-images/Brain.png` (1024×1024 RGBA; content bbox x 90..935, y 166..896) and the tool lists:
   - Development: JS, React, Node, Next, Docker, MongoDB
   - Editing: Premiere Pro, After Effects, Blender
   - Designing: Lightroom, Photoshop, Illustrator
   - Others: Claude, GPT (+ TBD productivity tools — **not supplied; do not invent**)
2. Brain processed to warm-ink monochrome WebP via sharp; `.screen` retro-dot layer kept in CSS masked to the brain silhouette.
3. About section rewritten to use new `ToolOrbit` artifact; both monolith plate images and their GSAP parallax removed.
4. Orbit QA (`qa-about-orbit2.mjs`) iterated until zero failures across all viewports.

## 3. Decisions and rationale

- **Brain asset**: `Docs/UI-images/Brain.png` is the only brain source (owner-supplied, stays outside `public/`). Processed with `process-owner-brain.mjs` (sharp):
  - Crop to content bbox + 16px transparent pad → **878×763** RGBA.
  - Luminance remap to warm ink `[24,20,17]` → light `[247,241,232]`; black/white points 6/244; contrast 1.07; output **straight alpha** (un-premultiplied).
  - Encoded `Client/public/assets/scenes/about-brain-monochrome.webp`: WebP quality 88, alphaQuality 92, effort 6 → **87,952 bytes**.
  - Displayed greyscale/clean with `filter: drop-shadow(0 20px 26px rgba(23, 20, 18, 0.1))`, `sizes="(max-width: 639px) 52vw, (max-width: 899px) 38vw, (max-width: 1279px) 24vw, 30vw"`.
  - Earlier abandoned Wikimedia `about-brain-halftone.svg` removed; old `about-monolith-01/02.webp` remain in `public/assets/scenes/` but are unreferenced.
- **Retro dot screen**: `.screen` is an absolutely positioned overlay masked by the brain WebP (`mask-image: url("/assets/scenes/about-brain-monochrome.webp")`, `mask-size: 100% 100%`), `mix-blend-mode: multiply`; `::before` draws an inline SVG dot pattern (7×7 SVG, circle `r=1.2`, fill `#171412` at 0.6 opacity, `background-size: 6.4px 6.4px`) rotated `28deg` on an inset `-35%` layer. Static, no animation, no extra asset.
- **Orbit geometry**: `.orbit` square `aspect-ratio: 1`; `.ring` is a CSS-bordered span (`1px solid rgba(23,20,18,0.24)`, `border-radius: 50%`) at `inset: var(--orbit-inset)` with `--orbit-inset: 12%` (so ring radius = 38% of stage; SVG ring removed). `.track` uses the same inset, so anchors at `top: 0; left: 50%` sit on the ring. Brain widths: 56% base; 53% ≤ 1279px; 52% ≤ 639px.
- **Token sizing** (`--token-size`): base `clamp(0.75rem, 0.44rem + 0.55vw, 0.9375rem)`; 640–899px fixed `0.875rem`; ≤ 639px fluid `clamp(0.65rem, 0.2rem + 2.25vw, 0.75rem)` (10.4px at 320, 11.3px at 360, 12px at 390+).
- **Token style**: borderless pill with `background: var(--cream-200)` (same as canvas, so only masks the ring hairline behind label), `padding: 0.12em 0.2em`, `gap: 0.22em`, `border-radius: 999px`; oxblood dot `0.26em × 0.26em`; Inter 600, `line-height: 1.15`, `letter-spacing: 0.005em`, `white-space: nowrap`; colour `var(--ink-900)`.
- **Angular spacing**: solved in `ToolOrbit.tsx` render from Inter 600 advance widths (`CHAR_EM` table, `+0.005em` per char tracking). Constants mirror CSS: `HALO_EM = 0.2*2 + 0.22 + 0.26 = 0.90`, `HEIGHT_EM = 1.15 + 0.12*2 = 1.39`, `GAP_EM = 0.14`, `TIGHTEST_RATIO = 10.4 / (0.38 * 320) = 0.085526`. Per pair: `reach = (emA + emB)/2 + HALO_EM + GAP_EM`; chord `hypot(reach, HEIGHT_EM) * TIGHTEST_RATIO`; gap angle `2 * asin(chord/2)`; gaps normalised to 360°. Start offset `steps[last]/2` splits the final gap across twelve o'clock so no label sits exactly on the top/bottom axis in the initial/reduced-motion frame. Each token gets `--angle` (clock position), `--counter-start: -angle`, `--counter-end: -angle - 360deg`. (An earlier single-token approximation missed upright-box pair collisions at the top/bottom crossing and was replaced by this pairwise chord solve; `cursor` mutation was also removed to satisfy `react-hooks/immutability`.)
- **Orbit motion**: pure CSS keyframes — `.track` animates `rotate(0 → 360deg)` clockwise, `88s linear infinite`; `.token` animates `translate(-50%, -50%) rotate(-angle → -angle - 360deg)` at the same duration/linear/easing so labels stay upright. `will-change: transform` on `.track` and `.token`.
- **Pause, offscreen, reduced motion**: circular `2.75rem` (44px) pause/play toggle bottom-right (`1px solid currentColor`, transparent bg, opacity 0.78 → 1 on hover/focus; `aria-label` switches “Pause tool orbit” / “Play tool orbit”; `aria-pressed={paused}`); `data-paused="true"` pauses `.track` and `.token`; `IntersectionObserver({ rootMargin: "160px 0px" })` sets `data-offscreen` to pause when far away. Under `prefers-reduced-motion: reduce`: `.track`/`.token` `animation: none`, `.toggle` `display: none`; tokens rest upright at their solved angles.
- **Mobile full-bleed**: ≤ 639px `.visual { width: auto; max-width: none; justify-self: stretch; margin-inline: calc(var(--gutter) * -1) }` so the square stage equals the viewport content width (no 100vw scrollbar issue); toggle offsets `right: clamp(0.5rem, 2vw, 1.25rem)`, `bottom: clamp(0.25rem, 1.5vw, 1rem)` to clear the bottom-right labels.
- **Accessibility**: orbit `role="group" aria-label="Tools orbiting a halftone brain"`; brain `alt="Monochrome ink illustration of a human brain with a retro halftone dot texture"`; sr-only paragraph `Orbiting the brain — Development: JS, …; Editing: …; Designing: …; Others: …`; track and ring `aria-hidden="true"`; toggle has explicit label + pressed state.
- **Kept unchanged**: About copy/headline/stats, heading blur-focus reveal (`blurRevealHeading`, About `h2` at `top 84%`, once, `0.82s`, stagger `0.016`, y `22`, blur `10px`), stat counters (`1.25s`, `power2.out`, `top 88%`, once; `∞` static; `aria-label` final values).
- **No new dependencies, no WebGL, no glass.**

## 4. Exact files changed

New:

- `Client/public/assets/scenes/about-brain-monochrome.webp` — processed owner brain (878×763, 87,952 bytes).
- `Client/src/data/tools.ts` — typed owner tool families (`ToolFamily[]`): Development, Editing, Designing, Others with the 14 supplied labels; comment that “Others” awaits confirmed names.
- `Client/src/components/artifacts/ToolOrbit.tsx` — client artifact: brain `<Image>`, dot screen, ring, rotating track/tokens, pause toggle, IntersectionObserver, sr-only description.
- `Client/src/components/artifacts/ToolOrbit.module.css` — stage/brain/screen/ring/track/token/toggle/responsive/reduced-motion styles.
- `Docs/context/2026-12-22-about-brain-orbit-build.md` (this handoff).
- Owner-supplied source `Docs/UI-images/Brain.png` (untracked; do not delete; never shipped).

Modified:

- `Client/src/types/content.ts` — added `ToolFamily` (`id: "development" | "editing" | "designing" | "others"`, `label`, `tools: string[]`).
- `Client/src/components/sections/About/About.tsx` — replaced plate block with `<ToolOrbit families={toolFamilies} />`; removed plate parallax GSAP; kept heading reveal + counters; layout copy → visual → stats (stats left under copy on desktop via grid areas).
- `Client/src/components/sections/About/About.module.css` — new grid: desktop `"copy visual" / "stats visual"` (`minmax(0, 1.02fr) minmax(0, 0.98fr)`), ≤ 899px single column copy → visual → stats (`max-width: 34rem` visual/stats), ≤ 639px `.visual` full-bleed; stats mobile sizes.
- `Docs/project/ASSET-INVENTORY.md` — brain asset in use, monoliths moved to available/unreferenced, code-built orbit row, pending confirmations (#10 Others names, #11 tokens-vs-logos + orbit motion), licence log row, naming sample.
- `Docs/project/DESIGN-SYSTEM.md` — About section composition row, About orbit tokens subsection, motion/reduced-motion lists.
- `Docs/project/ANIMATION-GUIDELINES.md` — About row + full Tool Orbit choreography/spec, reduced-motion bullet, performance/offscreen notes, anti-pattern wording, verification row.
- `Docs/project/ARCHITECTURE.md` — folder tree (`ToolOrbit`, `tools.ts`, `ViewportAtmosphere`), client component list, `ToolFamily` type, data source note, About Tool Orbit subsection, section component contract.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — overall status date, Phase 5 rewritten as complete with remaining confirmations (old pending redesign block removed).
- `Docs/project/PROJECT-OVERVIEW.md` — About chapter description, narrative tension, distinctive idea, motion list, phase-order line.
- `Docs/project/PROJECT-RULES.md` — orbit-line wording qualified to approved About Tool Orbit; filename sample updated.
- `AGENTS.md` — Current status updated (About Tool Orbit, motion, 22 Dec verification, pending confirmations, next phase).
- `Docs/context/README.md` — index row for this file.
- `Docs/context/2026-12-21-about-brain-orbit-idea.md` — implementation note pointing to this handoff.

Removed from active use (files still on disk): `about-monolith-01.webp`, `about-monolith-02.webp` in About; earlier `about-brain-halftone.svg` removed entirely.

## 5. Verification

Environment: Windows, `Client/` workdir, dev server already running on `http://localhost:3000` (HTTP 200) — **do not start a second server on port 3000**. Node QA scripts live in `C:/Users/dsolutionp/AppData/Local/Temp/opencode/` and resolve `sharp`/`playwright` from `Client/node_modules`.

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` (in `Client/`) | Pass — 0 errors/warnings after removing `cursor` reassignment |
| Build | `npm run build` (in `Client/`) | Pass — compiled, TypeScript OK, static `/` + `/_not-found` generated |
| About orbit QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-about-orbit2.mjs"` (in `Client/`) | **ALL PASSED** |
| Atmosphere QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs"` | 1012 passed, 0 failed |
| Header auto-hide QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs"` | 228 passed, 0 failed |

Orbit QA details (`qa-about-orbit2.mjs`):

- Simulates full 360° rotation in 0.5° steps by pausing animations and stepping `currentTime`, measuring real token boxes for token-token gaps, checking canvas alpha prefix sums for brain-ink collisions, measuring pause-toggle gap, stage edge clearance, upright error, image load, scrollX and document overflow.
- Passing viewports (20): 320×700, 360×780, 390×844, 414×896, 480×900, 600×900, 639×900, 640×900, 768×1024, 844×390, 899×900, 900×900, 920×900, 1024×768, 1100×900, 1280×900, 1440×1000, 1672×1000, 1920×1080, 2560×1440. (Script prints PASS per viewport; 320: minTokenGap 1.54px [JS/GPT], minEdge 1.2px [Premiere Pro], minToggleGap 3.0px; 360: gap 2.6px, edge 2.78px; 390: gap 3.33px, edge 3.99px; 900: gap 2.52px, edge 2.6px; 1024+: gap 4.95–15.13px. `brainInkHits: null` everywhere, upright error ≤ 0.5°. 640–899px stage is 544px, labels 14px, minTokenGap 10.24px.)
- Interaction PASS at 1440 and 390: pause → `data-paused="true"`, `aria-pressed="true"`, label “Play tool orbit”, both track and token animation-play-state paused; resume restores running; scrolling away sets `data-offscreen="true"` and pauses; returning resumes; dur `88s`.
- Reduced-motion PASS at 1440 and 390: track/token animation-name `none`, toggle `display: none`, upright true.
- Screenshots reviewed: `about-{320,360,390,414,480,600,639,640,768,844,899,900,920,1024,1100,1280,1440,1672,1920,2560}.png`, `reduced-1440.png`, `reduced-390.png`, `rot-{q1,q2,q3}-{1440,390}.png` in `C:/Users/dsolutionp/AppData/Local/Temp/opencode/about-orbit2/`.
- Existing atmosphere (1012/0) and header auto-hide (228/0) QA suites re-run after the About changes and stayed green.

## 6. Blockers / pending owner inputs

- **Extra “Others” productivity tool names** — only Claude and GPT confirmed; add later to `src/data/tools.ts` (orbit auto-lays-out whatever array contains; re-run spacing QA when changed).
- **Text-vs-logo decision** — typographic labels implemented; brand logos only if owner supplies licensed SVGs.
- **Orbit motion choice** — implemented as slow continuous clockwise auto-orbit (88s/rev) with pause toggle; confirm vs scroll-scrub alternative.
- About story/stat accuracy and earlier content blockers (project links, email, social URLs, timeline) remain pending.
- Animation phase for Skills graphics and real Projects content is still unstarted.

## 7. Environment / workflow notes

- Uncommitted working tree (before/at handoff): modified `About.module.css`, `About.tsx`, `content.ts`; untracked `about-brain-monochrome.webp`, `ToolOrbit.module.css`, `ToolOrbit.tsx`, `tools.ts`, `Docs/UI-images/Brain.png`; docs/context edits from this session (including new context file). Previous committed state is `3b90b28` (atmosphere/header/docs, 21 Dec).
- Temp helper scripts (not project files): `process-owner-brain.mjs`, `qa-about-orbit2.mjs`, screenshots under `about-orbit2/`. Keep temp paths in mind: `C:/Users/dsolutionp/AppData/Local/Temp/opencode/`.
- If changing `ToolOrbit.module.css` token chrome (padding/gap/dot/line-height), update `HALO_EM` / `HEIGHT_EM` / `GAP_EM` in `ToolOrbit.tsx` and re-run orbit QA.
- Brain source path on disk is `Docs/UI-images/Brain.png` (capital B); processing script references lowercase `brain.png` and works on Windows case-insensitive filesystem.

## 8. Next steps

1. If owner supplies extra “Others” tools: append to `src/data/tools.ts`, re-run `qa-about-orbit2.mjs` (check 320–390 tightest viewports for gaps/edge/toggle) and review screenshots.
2. Await owner confirmations (logos vs tokens, orbit motion, About copy/stats).
3. Begin next animation-phase work: Skills graphics (owner-supplied) and real Projects content/covers (see `Docs/context/2026-12-21-animation-phase-audit.md`).
4. Commit when owner asks; do not commit screenshots.
