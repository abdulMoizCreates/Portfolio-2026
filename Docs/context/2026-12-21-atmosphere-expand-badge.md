# Conversation Context — Expanded Atmosphere + Badge Placement (21 Dec 2026)

> Handoff record for this session. Read this first when resuming. Follows [`2026-12-21-header-autohide.md`](./2026-12-21-header-autohide.md) and [`2026-12-21-viewport-atmosphere.md`](./2026-12-21-viewport-atmosphere.md); both remain current except for the tuned atmosphere values and badge placement below.
>
> **Later same day:** atmosphere values were tuned further in [`2026-12-21-atmosphere-second-pass.md`](./2026-12-21-atmosphere-second-pass.md) (deeper vignette, stronger/wider edge blur and masks). Badge placement and all other decisions in this file remain current.

## 1. Session objective

Owner requests (verbatim):
1. “improve the vignette + blur effect, may be we need to expand it more”
2. “also place this 'roung stamp badge' at right place.”

Tune the static viewport atmosphere stronger/wider while keeping body copy and the hero marquee legible, and move the Hero rotating round badge from the empty cream area at the portrait's top-left to an anchored bottom-left placement over the shoulder/ink horizon sweep.

## 2. Decisions

| Step | Decision |
| --- | --- |
| Blur expansion | Wide skirt `2px → 2.5px`, larger responsive bands: top `clamp(2.25rem, 6vh, 4.5rem)`, bottom `clamp(1.75rem, 5vh, 3.75rem)`, sides `clamp(1.5rem, 3.8vw, 4.5rem)`. Core: top `blur(6.5px)` `clamp(0.875rem, 2vh, 1.5rem)`, bottom `blur(5.5px)` `clamp(0.65rem, 1.5vh, 1.15rem)`, sides `blur(6px)` `clamp(0.5rem, 1.2vw, 1.25rem)`. |
| Mask tuning | Wide masks use `#000 0% → 0.7 @ 32% → 0.22 @ 68% → transparent 100%` (mirrored per edge) so the expanded skirt falls off quickly enough to keep gutter copy crisp. Core masks `0.78 @ 40%` (top/bottom) and `0.76 @ 42%` (sides) → transparent. |
| Bottom band restraint | First pass used `6.5vh`/`6.5px` on the bottom band; screenshot review showed the hero marquee fully blurred. Pulled bottom back to `5vh`/`5.5px` so the upper marquee stays legible while the baseline gets a soft cinematic fade. |
| Vignette | Expanded/deepened: `radial-gradient(ellipse farthest-corner at 50% 46%, transparent 36%, rgb(23 20 18 / 0.045) 58%, rgb(23 20 18 / 0.105) 79%, rgb(18 16 16 / 0.2) 100%)` (was transparent 48% → `0.14` at 100%). Ink tones only. |
| Badge placement | `.badgeWrap` in `Hero.module.css` moved from top-left to bottom-left: `bottom: clamp(0.75rem, 2.2vw, 1.75rem); left: clamp(0.25rem, 1.5vw, 1.25rem)` (≤899px: `bottom: 0.9rem; left: 0.35rem`). The badge now overlaps the portrait shoulder and ink horizon sweep like a stamp instead of floating in empty cream; reduced-motion/reduced-transparency behaviour unchanged. |
| Unchanged | Hero curve path, portrait colour/mask, marquee/badge loops, header auto-hide, z-index stacking, reduced-transparency fallback (`opacity: 0.6` vignette, edge blur hidden), no new dependencies/animations. |

## 3. Files changed

- `Client/src/components/artifacts/ViewportAtmosphere.module.css` — expanded masks/bands/blur radii and deeper vignette.
- `Client/src/components/sections/Hero/Hero.module.css` — `.badgeWrap` moved to portrait bottom-left.
- `Docs/project/DESIGN-SYSTEM.md` — atmosphere spec values, badge placement lines.
- `Docs/project/ANIMATION-GUIDELINES.md` — atmosphere details + badge bottom-left.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — Hero checklist badge placement.
- `Docs/context/README.md`, `Docs/context/2026-12-21-viewport-atmosphere.md` — cross-reference to this file; this file added.

## 4. Verification

- `npm run lint` — passed; `npm run build` — passed (Next.js 16.5.1, static `/` + `/_not-found`).
- QA suite (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs`) updated for new blur radii, band dimensions, vignette gradient and badge bottom-left check — **1012 passed, 0 failed**.
- Regression header suite (`qa-header-autohide.mjs`) on restarted dev server — **228 passed, 0 failed**.
- Screenshots inspected: `atm4-*` (first pass), `atm5-1440-top/about/work.png`, `atm5-390-top/about.png`, `atm5-1440-reduced.png`, `atm5-1440-rt.png`, `badge-1440x900/1024x768/768x1024/390x844/360x800.png` — expanded soft field-blur at edges with pleasant corner darkening, marquee legible, badge reads as an intentional seal on the portrait/ink sweep at every breakpoint.
- Dev server restarted in background; `http://localhost:3000` confirmed HTTP 200.

## 5. Next steps

- If tuning further: edit only `ViewportAtmosphere.module.css` values and mirror them in `qa-hero-atmosphere.mjs` (`expDims`, backdrop radii, vignette regex); badge placement lives in `Hero.module.css .badgeWrap` with QA assertion in `qa-hero-atmosphere.mjs`.
- All changes remain uncommitted. Owner content blockers and launch hardening continue as listed in prior context files.
