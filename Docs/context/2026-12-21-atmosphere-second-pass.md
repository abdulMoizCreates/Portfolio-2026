# Conversation Context — Atmosphere Second Pass: Deeper Vignette + Blur (21 Dec 2026)

> Handoff record for this session. Follows [`2026-12-21-atmosphere-expand-badge.md`](./2026-12-21-atmosphere-expand-badge.md) and [`2026-12-21-animation-phase-audit.md`](./2026-12-21-animation-phase-audit.md). Supersedes the atmosphere values recorded in the earlier expanded-atmosphere session; badge placement, header auto-hide, Hero curve and all other decisions remain unchanged.

## 1. Objective

Owner request (verbatim): “a last thing more I need in my website, increase the vignette a little more along with blur”.

Tune the static viewport atmosphere (edge blur + warm radial ink vignette) one modest step stronger/wider than the expanded first pass, keeping body copy, hero marquee and fixed chrome legible.

## 2. Decisions and rationale

- Applied a modest ~15–20% increment rather than a large jump, so the frame deepens without overpowering the editorial layout.
- Bottom blur band kept restrained (wide `5vh → 5.25vh`, core blur `5.5px → 6.25px`) because the earlier session showed the hero marquee fully blurring when the bottom band reached `6.5vh`/`6.5px`.
- Vignette centre stays at `50% 46%`; transparent start moved inward `36% → 33%` and outer stops deepened (`0.045 → 0.05`, `0.105 → 0.12`, `0.2 → 0.235`). Ink-only warm colours unchanged (no new hues).
- `prefers-reduced-transparency: reduce` behaviour unchanged (`.edgeBlur` hidden, vignette `opacity: 0.6`); static under reduced motion; z-index layering unchanged (blur `70`, vignette `82`).

### Final values (before → after)

| Property | Previous | New |
| --- | --- | --- |
| Wide skirt blur | `2.5px` | `3px` |
| Wide top height | `clamp(2.25rem, 6vh, 4.5rem)` | `clamp(2.5rem, 6.5vh, 5rem)` |
| Wide bottom height | `clamp(1.75rem, 5vh, 3.75rem)` | `clamp(1.9rem, 5.25vh, 4rem)` |
| Wide side width | `clamp(1.5rem, 3.8vw, 4.5rem)` | `clamp(1.65rem, 4vw, 5rem)` |
| Core top blur / height | `6.5px` / `clamp(0.875rem, 2vh, 1.5rem)` | `7.5px` / `clamp(1rem, 2.25vh, 1.7rem)` |
| Core bottom blur / height | `5.5px` / `clamp(0.65rem, 1.5vh, 1.15rem)` | `6.25px` / `clamp(0.75rem, 1.65vh, 1.3rem)` |
| Core side blur / width | `6px` / `clamp(0.5rem, 1.2vw, 1.25rem)` | `7px` / `clamp(0.6rem, 1.4vw, 1.45rem)` |
| `--edge-blur` fallback | `6.5px` | `7.5px` |
| Wide masks | `#000 0% → 0.7 @ 32% → 0.22 @ 68% → transparent 100%` | `#000 0% → 0.76 @ 34% → 0.28 @ 70% → transparent 100%` |
| Core top/bottom masks | `#000 0% → 0.78 @ 40% → transparent 100%` | `#000 0% → 0.84 @ 42% → transparent 100%` |
| Core side masks | `#000 0% → 0.76 @ 42% → transparent 100%` | `#000 0% → 0.82 @ 44% → transparent 100%` |
| Vignette gradient | `transparent 36%, rgb(23 20 18 / 0.045) 58%, rgb(23 20 18 / 0.105) 79%, rgb(18 16 16 / 0.2) 100%` | `transparent 33%, rgb(23 20 18 / 0.05) 56%, rgb(23 20 18 / 0.12) 78%, rgb(18 16 16 / 0.235) 100%` |

All mask directions remain mirrored per edge (`top/bottom/left/right`, wide/core).

## 3. Exact files changed

- `Client/src/components/artifacts/ViewportAtmosphere.module.css` — final values above.
- `Docs/project/DESIGN-SYSTEM.md` — § Viewport atmosphere blur bands, masks and vignette values updated.
- `Docs/project/ANIMATION-GUIDELINES.md` — `ViewportAtmosphere` bullet updated with new radii, bands, masks and vignette.
- `Docs/context/2026-12-21-atmosphere-second-pass.md` (this file).
- `Docs/context/README.md` — added index row.
- `Docs/context/2026-12-21-atmosphere-expand-badge.md` — added “Later same day” cross-reference note (atmosphere values superseded; badge stays).
- Temp only (not committed): `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs` (expectations updated to new values), `shot-atm6.mjs`, `atm6-*.png`, QA logs.

No other production code touched; badge placement, header auto-hide, Hero curve and content unchanged.

## 4. Verification

- Screenshot review (`shot-atm6.mjs`): 1440×900 top/about/work/contact, 1024×768, 768×1024, 390×844 top/about, reduced motion, reduced transparency. Corners and gutters visibly deeper; hero copy, nav and marquee remain crisp; badge unchanged at portrait bottom-left.
- `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs"` (from `Client/`): **1012 passed, 0 failed**.
- `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs"`: first two runs hit an existing timing flake (header measured ~1px before completing its 380ms reveal transition after Lenis scroll-up); clean rerun **228 passed, 0 failed**. No header/scroll code was changed.
- `npm run lint && npm run build` in `Client/`: passed (Next.js 16.5.1, static `/` and `/_not-found`).
- Dev server restarted in background; `http://localhost:3000` responds HTTP 200.

## 5. Blockers / notes

- Content blockers unchanged (see `2026-12-21-animation-phase-audit.md`): real project data/links/covers, Skills graphics, About story/stats, contact/socials, timeline confirmation.
- All changes remain uncommitted in the working tree.
- Dev server runs on port 3000; before any build, stop the listener (`netstat -ano | grep ":3000 " | grep LISTENING` → `taskkill //PID <pid> //F`) then restart `npm run dev`.

## 6. Next steps

- Await owner's visual approval of this strength; if more is requested, increase in small steps and keep the bottom band restrained (hero marquee legibility threshold observed around `6.5vh`/`6.5px`).
- Resume the animation phase once owner supplies the pending content/graphics and approves the plan outlined in `2026-12-21-animation-phase-audit.md`.
