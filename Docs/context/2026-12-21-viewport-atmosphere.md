# Conversation Context — Viewport Atmosphere (Edge Blur + Vignette) (21 Dec 2026)

> Handoff record for this session. Read this first when resuming. Follows [`2026-12-21-hero-curve-trim.md`](./2026-12-21-hero-curve-trim.md) (trimmed single Hero curve geometry remains current; this session adds a static viewport-wide lens frame). **Later same day:** auto-hiding header (hide after Hero on downward scroll; reveal on scroll up or pointer near top) added — see [`2026-12-21-header-autohide.md`](./2026-12-21-header-autohide.md); then the atmosphere was expanded (wider/stronger edge blur, deeper vignette) and the Hero badge moved to the portrait bottom-left — see [`2026-12-21-atmosphere-expand-badge.md`](./2026-12-21-atmosphere-expand-badge.md) for current values. Motion, typography, context rules, blockers and launch-hardening notes in earlier files still apply.

## 1. Session objective

After trimming the Hero ink curve, the owner asked: “now add a vignette + blur effect on edges inspired from premium motion design.” Add a refined, static peripheral lens treatment to the page — soft depth-of-field blur at the viewport edges plus a warm photographic vignette — without glass panels, extra motion, readability loss in the reading area, or disruption of the Hero graphic/curve/copy. Frontend-only in `Client/`; no dependencies, `server/`, `next.config.ts` or motion system changes.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Baseline | Single trimmed Hero ink curve (`M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z`) in `Hero.tsx`; Hero QA at 753/0. Global overlays were grain only (`z 90`). |
| Direction | Interpret “vignette + blur effect on edges inspired from premium motion design” as a viewport-level optical frame: **progressive edge blur** (depth-of-field at the screen perimeter) + **warm ink radial vignette** (photographic falloff), built in a dedicated `ViewportAtmosphere` artifact. |
| First blur draft (atm1, not kept) | Single 3px wide skirt + 8px core, bottom skirt `7vh`; visually strong but blurred the hero marquee too heavily, especially on mobile (unreadable baselines). |
| Second draft (atm2, not kept) | Wide 2.5px / core 6px, bottom `6vh`; better, but still too soft over the hero marquee in normal and reduced-motion views. |
| Final tuning (atm3, selected) | Wide skirt `2px`; core `5px` top/bottom and `4.5px` sides; shorter bands (`top wide clamp(1.5rem, 3.6vh, 2.75rem)`, `bottom wide clamp(1.5rem, 4vh, 2.75rem)`, side wide `clamp(1.1rem, 2.8vw, 3.25rem)`). The marquee top/base stay legible while the bottom edge and full-bleed film stills get a soft peripheral depth. |
| Vignette tuning | Warm ink radial gradient (`ink-900`/`ink-950` tones only), `ellipse farthest-corner at 50% 47%`, transparent to 48%, `0.032` @ 68%, `0.08` @ 86%, `0.14` @ 100%. Reads as a lens falloff on cream, almost invisible at center; slightly reduced from first draft `0.16`. |
| Layering | Edge blur (`z-index: 70`) above page content but **below** header (`80`) and mobile menu (`75`) so fixed chrome stays crisp. Vignette (`z-index: 82`) above sections/header/menu but **below** `ScrollProgress` (`86`), grain (`90`) and skip link (`200`). |
| Glass/readability guard | Blur spans have no background fill, no border, no tint — pure `backdrop-filter` + gradient masks, `pointer-events: none`, `aria-hidden`. No glass card/panel added. Side bands mostly sit inside the page gutter; copy stays crisp. `prefers-reduced-transparency: reduce` hides edge blur and softens vignette to `opacity: 0.6`. Static under reduced motion. |
| Unchanged | Hero curve path/geometry, portrait cutout (full colour, unfiltered), copy, marquee, badge, headings-only reveals, scroll progress, grain, project cards, section compositions, dependencies. |

## 3. Files changed

- `Client/src/components/artifacts/ViewportAtmosphere.tsx` (new) — static server component returning `.edgeBlur` (8 spans) + `.vignette`.
- `Client/src/components/artifacts/ViewportAtmosphere.module.css` (new) — fixed layers, masks, backdrop blurs, vignette, reduced-transparency fallback.
- `Client/src/app/layout.tsx` — imports `ViewportAtmosphere`; renders `<ViewportAtmosphere />` after `{children}` and before `<GrainOverlay />` inside `SmoothScrollProvider`.
- `AGENTS.md` — direction bullet, verified line (1012/0), glass rule exception wording for the optical edge-blur strips.
- `Docs/project/DESIGN-SYSTEM.md` — new “Viewport atmosphere” section under Colour; accessibility notes; QA checklist item.
- `Docs/project/ANIMATION-GUIDELINES.md` — motion inventory row; `ViewportAtmosphere` global primitive details; reduced-motion bullet; performance note.
- `Docs/project/PROJECT-RULES.md` — artifacts list, reduced motion/transparency rule, accessibility line, performance rule replacing “small glass surfaces” with the edge-blur-only rule.
- `Docs/project/PROJECT-OVERVIEW.md` — static lens frame added to visual story.
- `Docs/project/ASSET-INVENTORY.md` — code-built asset row for the atmosphere.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — shell checklists name `ViewportAtmosphere`.
- `.agents/skills/motion-engineering/SKILL.md` — global primitive row + reduced-motion note for the static atmosphere.
- `Docs/context/README.md` — added 21 Dec atmosphere row; `Docs/context/2026-12-21-viewport-atmosphere.md` (this file); `Docs/context/2026-12-21-hero-curve-trim.md` — note pointing to this later addition.

All changes (including earlier uncommitted Hero reset/trim work) remain uncommitted; no commits made.

## 4. Final implementation details

### Component (`Client/src/components/artifacts/ViewportAtmosphere.tsx`)

```tsx
import styles from "./ViewportAtmosphere.module.css";

export function ViewportAtmosphere() {
  return (
    <>
      <div className={styles.edgeBlur} aria-hidden="true">
        <span data-edge="top" data-layer="wide" />
        <span data-edge="top" data-layer="core" />
        <span data-edge="bottom" data-layer="wide" />
        <span data-edge="bottom" data-layer="core" />
        <span data-edge="left" data-layer="wide" />
        <span data-edge="left" data-layer="core" />
        <span data-edge="right" data-layer="wide" />
        <span data-edge="right" data-layer="core" />
      </div>
      <div className={styles.vignette} aria-hidden="true" />
    </>
  );
}
```

No hooks, state, effects, listeners, observers, timers or animations.

### CSS (`ViewportAtmosphere.module.css`)

- `.edgeBlur`: `position: fixed; inset: 0; z-index: 70; pointer-events: none;`.
- `.edgeBlur span`: `position: absolute; display: block; pointer-events: none;` `backdrop-filter` / `-webkit-backdrop-filter: blur(var(--edge-blur))`; no background colour, no border.
- 8 spans: `[data-edge="top|bottom|left|right"][data-layer="wide|core"]`, each with `-webkit-mask-image` + `mask-image` linear gradients fading from `#000` at the edge through opacity to transparent toward the centre. Transparent background (`rgba(0, 0, 0, 0)`), so no glass fill.
- Geometry/blur:
  - Top wide: height `clamp(1.5rem, 3.6vh, 2.75rem)`, `--edge-blur: 2px`; mask `to bottom` (`#000 0%`, `0.62` @ 35%, `0.16` @ 72%, transparent 100%).
  - Top core: height `clamp(0.5rem, 1.4vh, 0.9rem)`, `--edge-blur: 5px`; mask `#000 0%`, `0.7` @ 42%, transparent 100%.
  - Bottom wide: height `clamp(1.5rem, 4vh, 2.75rem)`, `--edge-blur: 2px`; mirrored mask `to top`.
  - Bottom core: height `clamp(0.5rem, 1.2vh, 0.85rem)`, `--edge-blur: 5px`; mirrored mask `to top`.
  - Left/right wide: width `clamp(1.1rem, 2.8vw, 3.25rem)`, `--edge-blur: 2px`; masks `to right` / `to left`.
  - Left/right core: width `clamp(0.35rem, 0.8vw, 0.9rem)`, `--edge-blur: 4.5px`; masks `to right` / `to left`.
- `.vignette`: `position: fixed; inset: 0; z-index: 82; pointer-events: none;` background:
  `radial-gradient(ellipse farthest-corner at 50% 47%, transparent 48%, rgb(23 20 18 / 0.032) 68%, rgb(23 20 18 / 0.08) 86%, rgb(18 16 16 / 0.14) 100%)`.
- `@media (prefers-reduced-transparency: reduce)`: `.edgeBlur { display: none; }` and `.vignette { opacity: 0.6; }`.
- No animations/transitions on either layer; reduced motion leaves both visible and static.

### Layering / stacking (root context)

| Layer | z-index | Notes |
| --- | --- | --- |
| Page content (`main`, `footer`) | default | sections as before |
| Edge blur `.edgeBlur` | 70 | above content, below header/menu |
| Mobile menu overlay | 75 | crisp above blur |
| Fixed header | 80 | crisp above blur |
| Vignette `.vignette` | 82 | tints corners of content/header/menu |
| ScrollProgress | 86 | unchanged top bar |
| Grain overlay | 90 | unchanged |
| Skip link | 200 | unchanged |

DOM order in `body`: `SmoothScrollProvider` wraps `SkipLink`, `#top`, `ScrollProgress`, `SiteHeader`, `{children}`, `ViewportAtmosphere` (`.edgeBlur` + `.vignette`), `GrainOverlay`. Measured at 1440×900 (atm3/QA):

- Top wide `1440×32.4` at `y=0`, top core `1440×12.6` at `y=0`.
- Bottom wide `1440×36` at `y=864`, bottom core `1440×10.8` at `y=889.2`.
- Left wide `40.32×900` and core `11.52×900` at `x=0`; right mirrored at `x=1399.68` / `x=1428.48`.
- Vignette full viewport `1440×900`. No overflow at any tested viewport (320×568 → 3840×2160).

### Hero at rest (unchanged from curve trim)

- Path `d="M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z"` in `Hero.tsx`; `.portraitFigure` mask 90–100%; portrait unfiltered; copy z 2; badge z 2; marquee z 1.

## 5. Verification (21 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, 0 errors/warnings |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA suite (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs`) | **1012 passed, 0 failed** (log: `qa-hero-atmosphere.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200, 3840×2160 |
| Hero checks (retained) | Single trimmed curve path `d`, fill `ink-950`, 40/40 fade-band sample coverage, copy-clear 9-point sampling, portrait unfiltered, no card, marquee, fonts, scroll width, heading reveal, images, anchors, mobile menu focus trap/Escape/focus return, reduced-motion static state — all still pass. |
| Atmosphere checks (added) | Layers exist and `aria-hidden`, non-focusable; fixed, full-viewport, click-through; exact z-layering (70 < header 80 / menu 75 < vignette 82 < progress 86 < grain 90); DOM after `main`, before grain; 8 spans in exact order with `top/bottom/left/right × wide/core`; spans transparent (`rgba(0,0,0,0)`), no animation, pointer-events none; exact backdrop radii (wide `blur(2px)`, top/bottom core `blur(5px)`, side core `blur(4.5px)`); all masks are linear gradients; span positions/sizes match responsive clamp formulas at all 18 viewports; core inside wide skirt; vignette computed background matches radial gradient; hit tests at center and corner never land in atmosphere; mobile menu z 75 between blur 70 and vignette 82. |
| Reduced motion checks | At 1440×900 and 390×844: static marquee/badge/heading/hero graphic unchanged, plus atmosphere remains visible/static (blur layers displayed with 8 masked spans, vignette opacity 1, no animation). |
| Reduced transparency checks | Via CDP `Emulation.setEmulatedMedia` `prefers-reduced-transparency: reduce` at 1440×900: `.edgeBlur` `display: none`, 8 spans still in DOM, `.vignette` `display: block` with `opacity: 0.6`, radial gradient intact, no overflow/errors. |
| Visual QA screenshots (temp only) | `final-atm-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-atm-reduced-1440.png`; scroll tour `atmtour-1440-{about,skills,work,contact}.png`, `atmtour-390-{about,menu}.png`, `atmtour-1440-reduced-motion.png`; iteration shots `v21-*`, `v22-*`, `atm1-*`, `atm2-*`, `atm3-*`. Inspected 320/390/768/1024/1440/2560 and scrolled About/Skills/Projects/Contact, mobile menu, reduced motion. |
| Dev server | Port 3000 listener stopped before build; `npm run dev` restarted in background and `http://localhost:3000` responded **HTTP 200**. |

## 6. Notes / observations

- Bottom edge blur intentionally softens the baseline of the hero marquee and full-bleed stills; after tuning, the top of marquee text stays legible. If further blur reduction is requested, lower `--edge-blur` on core spans or the `bottom` wide/core clamp heights in `ViewportAtmosphere.module.css`; if more depth is requested, raise them modestly (watch marquee legibility).
- Left/right blur bands are sized to sit mostly within the page gutter (`--gutter`), so normal body/copy text stays unaffected; they read most clearly on full-bleed art (Contact film marquee, hero marquee edges) and when content crosses edges during scroll.
- Top edge blur sits under the fixed header (crisp chrome); at page top the header is transparent over cream, so the visible top-edge effect is mostly the vignette corners.
- Screenshot artifacts are not in the repo. No commits created.

## 7. Blockers / pending (unchanged)

Owner-supplied content still pending (not blockers for atmosphere): real project list/descriptions/links/covers and confirmed project names, contact email/social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 8. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- QA scripts and screenshots live under `C:/Users/dsolutionp/AppData/Local/Temp/opencode` (not committed).
- `motion-engineering` skill ID is unavailable in the skill tool; its project file is `.agents/skills/motion-engineering/SKILL.md`.
- To rerun atmosphere QA: ensure dev server on port 3000, then `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs"` from `Client/`.
- Before build, terminate the port 3000 listener (`netstat -ano | grep ":3000 " | grep LISTENING`, then `taskkill //PID <pid> //F`), run `npm run lint && npm run build`, restart `npm run dev` and confirm HTTP 200.
- No new packages, no WebGL, no animation added.

## 9. Next steps

1. If the owner wants stronger/weaker edge treatment, tune only `ViewportAtmosphere.module.css` values (blur radii, clamp band sizes, mask stops, vignette alpha stops) and update the QA constants/formulas in `qa-hero-atmosphere.mjs`; screenshot before/after at 1440×900, 390×844 and reduced-motion.
2. Possible optional polish: no further code needed unless requested (e.g., reducing bottom blur in reduced-motion static marquee).
3. Continue launch hardening and owner-content follow-ups; persist future sessions in `Docs/context/`.
