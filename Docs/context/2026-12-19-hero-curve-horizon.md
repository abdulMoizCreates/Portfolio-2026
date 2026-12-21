# Conversation Context — Hero Curved Ink Horizon Reset (19 Dec 2026)

> **Superseded for Hero curve geometry (21 Dec 2026):** the owner found the single curve below too dominant and asked to trim its upper part while keeping full bottom-fade coverage. The current path is `M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z`, documented in [`2026-12-21-hero-curve-trim.md`](./2026-12-21-hero-curve-trim.md). The single-path reset, removed shapes and all other decisions below still apply.

> Handoff record for this session. Read this first when resuming. Supersedes the Hero graphic in [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md) (ink horizon disc + oxblood sun + contour hairline, rejected), [`2026-12-19-hero-plinth-monogram.md`](./2026-12-19-hero-plinth-monogram.md) (ink plinth + `AM` monogram, rejected), [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md) (camera-lens disc, rejected), and [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md) (ink ribbon/strip, rejected). Motion, typography, context rules, blockers and launch-hardening notes in those files still apply.

## 1. Session objective

The owner rejected every previous Hero graphic treatment — ink ribbon, camera-lens disc, ink plinth + `AM` monogram, giant ink horizon disc with oxblood sun and contour hairline, and the tall paper arch + oxblood keyline + ink mound — as not feeling right. They supplied an exact reference image and asked to follow it and remove the current graphics: one smooth, uninterrupted dark ink horizon rising from the lower-left to the right, filling the lower-right behind the portrait and carrying the portrait's bottom fade into the ink marquee. Frontend-only in `Client/`; `server/`, `next.config.ts`, dependencies and motion system untouched.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Rejected v19 arch + mound | Removed the tall `cream-400` arch panel (`.graphicArch`), its inset `oxblood-700` keyline (`.graphicArchLine`) and the low convex ink ellipse mound (`<ellipse>` `.graphicField`). |
| Supplied reference direction | One solid dark ink mass beneath a single smooth curve rising from lower-left to right; no orb, sun disc, hairline, keyline, arch, monogram, text or secondary shape. |
| Shape iteration | Tried pure ellipse mounds (`cx=480 cy=962 rx=1000 ry=500`, then steeper `cx=1330 rx=1300 ry=868`); edge-rim QA failed and the ellipse read too lens-like/oval at 4K. Replaced with one closed quadratic path whose horizontal coordinate is linear in the Bézier parameter, giving a clean sweep with no straight walls or corners. |
| Final graphic — curved ink horizon | One solid `ink-950` closed path `M-1200 1342.4 Q300 8.8 1800 265.2 L1800 2800 L-1200 2800 Z` inside the single portrait SVG. It enters from the lower-left, rises to the right behind the portrait, covers the entire bottom-fade band and merges into the ink marquee; extends past the right viewport edge on desktop/4K and well below the marquee top. |
| Removed extras | No `circle`, `ellipse`, `<g>`, `<text>`, keyline, hairline, arch or orb remain; the SVG contains exactly one `<path class="graphicField">`. |
| Preserved | Full-colour unfiltered cutout portrait directly on cream (no card/container/shadow), portrait-only bottom mask `linear-gradient(to bottom, #000 90%, transparent 100%)`, rotating badge top-left, magnetic CTA, heading-only blur reveal, pausable marquee, reduced-motion static page, no pointer parallax. |

## 3. Files changed

- `Client/src/components/sections/Hero/Hero.tsx`
- `Client/src/components/sections/Hero/Hero.module.css`
- `AGENTS.md`
- `.agents/skills/motion-engineering/SKILL.md` (Hero row wording only; note: the `motion-engineering` skill ID is no longer available in the harness and must not be invoked)
- `Docs/project/DESIGN-SYSTEM.md`
- `Docs/project/ANIMATION-GUIDELINES.md`
- `Docs/project/ASSET-INVENTORY.md`
- `Docs/project/DEVELOPMENT-ROADMAP.md`
- `Docs/project/PROJECT-OVERVIEW.md`
- `Docs/project/PROJECT-RULES.md`
- `Docs/context/README.md`
- `Docs/context/2026-12-19-hero-ink-horizon.md` (superseded banner)
- `Docs/context/2026-12-19-hero-curve-horizon.md` (this file)

All changes are uncommitted in the working tree; no commits were made.

## 4. Final implementation details

### Markup (`Client/src/components/sections/Hero/Hero.tsx`)

Inside `<figure className={styles.portraitFigure}>`, before the portrait `<Image>`:

```tsx
{/* Ink horizon: one smooth curved mass entering from the
    lower-left, rising to the right and carrying the portrait's
    bottom fade into the marquee. */}
<svg
  className={styles.portraitGraphic}
  viewBox="0 0 600 600"
  aria-hidden="true"
  focusable="false"
>
  <path
    className={styles.graphicField}
    d="M-1200 1342.4 Q300 8.8 1800 265.2 L1800 2800 L-1200 2800 Z"
  />
</svg>
```

- Exactly one `<path>`; zero circles, ellipses, groups or text.
- `viewBox="0 0 600 600"` = square portrait figure; decorative (`aria-hidden="true"`, `focusable="false"`).

### CSS (`Client/src/components/sections/Hero/Hero.module.css`)

```css
.portraitGraphic {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.graphicField {
  fill: var(--ink-950);
}
```

- Removed: `.graphicArch`, `.graphicArchLine`, and the earlier `.graphicOrb` / `.graphicArc` / `.graphicMonogram`.
- Unchanged: `.copy` (`position: relative; z-index: 2` overlap safeguard); `.portraitFigure` (`position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0`); `.portrait` (`z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` + `-webkit-mask-image`; `filter: none`); `.badgeWrap` (`z-index: 2`); `.marquee` (`position: relative; z-index: 1; margin-top: auto`, later sibling painting over the ink tail); `.hero` (`overflow: clip`).

### Tokens

- Ink horizon: `--ink-950` `#121010` (`rgb(18, 16, 16)`), matching the marquee.
- No other graphic colours: no oxblood orb, keyline or cream contour on the Hero graphic.

### Geometry (viewBox 600 × 600, 1 unit = figure height / 600)

- Path: `M-1200 1342.4 Q300 8.8 1800 265.2 L1800 2800 L-1200 2800 Z`.
- Quadratic sweep parameterisation: `x(t) = -1200 + 3000t`, `y(t) = 1342.4 − 2667.2t + 1590t²` (`t ∈ [0,1]`). Because `x` is linear in `t`, the rim height at any unit `x` is `y(x) = 1342.4 − 2667.2·((x+1200)/3000) + 1590·((x+1200)/3000)²`.
- Rim heights: `x=0 → y=529.92`; `x=480 → y=347.39`; `x=553 → y≈326.81`; `x=600 → y=314.48`. All are above the fade start `y=540`, so the ink covers the whole bottom-fade band (`y=540–600`) across the portrait's opaque width (`x≈0–553`).
- Curve crest (minimum `y`): `t*=3334/3975≈0.83874`, `x*≈1316.23`, `y*≈223.85` units (to the right of the 600-unit figure). Bounding box: `x=-1200..1800`, `y≈223.85..2800`, size `3000 × 2576.15` units.
- Left edge: enters from lower-left, far left of the figure; on desktop the bbox starts offscreen left (e.g. `x=-403px` at 1440×900) and curves up into view. On larger viewports the visible curve still enters from below/left and rises right.
- Right edge: path runs to `x=1800` units, past the right viewport edge at every tested viewport including 2560×1440 and 3840×2160.
- Bottom: path runs to `y=2800` units, far below the marquee top at every viewport (e.g. `y≈2932px` at 1440×900, `y≈2044px` at 390×844), so the ink merges seamlessly into the ink marquee.
- Layering: graphic `z-index: 0` → portrait `z-index: 1` → copy `z-index: 2` safeguard / rotating badge `z-index: 2` → marquee later z-index-1 sibling above.
- Measured at 1440×900: figure `x=787 y=155 595×595`; path bbox `x=-403 y=377 2975×2555` (right 2572, bottom 2932); marquee top `y=854`.
- Measured at 390×844: figure `x=20 y=411 350×350`; path bbox `x=-680 y=542 1750×1503` (right 1070, bottom 2045); marquee top `y=801`.
- Measured at 1024×768: figure `x=560 y=174 423×423`; path bbox `x=-286 y=332 2116×1817`; marquee top `y=722`.
- Measured at 2560×1440: figure `x=1368 y=411 640×640`; path bbox `x=88 y≈650 3200×2748`; marquee top `y=1394`.
- Rest of page: portrait mask fades the bottom 10% into ink; typography, sections, motion and content unchanged.

## 5. Verification (19 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-curve.mjs`) | **753 passed, 0 failed** (log: `qa-hero-curve.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200, 3840×2160 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; no separate overlay/strip; one decorative SVG (`aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`); exactly 1 path, 0 ellipses/circles/groups/text; path `d` exact, fill `ink-950`; copy z-index 2; graphic absolute z0, fills figure square, pointer-events none, overflow visible; path bbox matches quadratic curve + closing mass in figure space; reaches past right viewport edge and marquee top; rim above `y=540` across portrait width; `isPointInFill` spot checks at left edge `(0,529.9)`, midpoint `(300,406.3)`, figure right `(600,314.5)` and right fade `(553,326.8)` inside vs 2–4 units above outside; 40 samples across full bottom-fade band all inside ink; 6 outside samples all outside; 9-point sampling of title, lead, intro and each action link confirms zero overlap with ink; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1; figure no card styling; badge z 2 top-left; marquee pause/resume toggles; rotating badge animation runs; hero SplitText reveal settles cleanly with accessible label; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu focus trap/Escape/focus return/scroll lock; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit heading, hidden marquee toggle, visible static ink horizon graphic (`display: block`, `animationName: none`), no overflow/errors. |
| Visual QA screenshots (temp only) | `final-curve-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-curve-reduced-1440.png`; iteration shots `v20-*` including 3840×2160; inspected 320×568, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080, 1920×1200, 2560×1440, 3840×2160. |
| Dev server | Stopped listener before build; restarted `npm run dev`; `http://localhost:3000` responds **HTTP 200**. |

## 6. Blockers / open items

Owner-supplied content still pending (not blockers for the Hero graphic): real project list/descriptions/links/covers and confirmed project names, contact email and social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes uncommitted in the working tree; no commits made; screenshots/QA stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`.
- Stop the port 3000 listener before `npm run build`, then restart `npm run dev` and confirm HTTP 200.
- No new dependencies, no WebGL, no animation added to the Hero graphic. `motion-engineering` skill ID is unavailable and must not be invoked.

## 8. Next steps

1. If further tweaks are requested, the Hero graphic is isolated to the single `<path className={styles.graphicField}>` in `Hero.tsx` and `.portraitGraphic` / `.graphicField` in `Hero.module.css`. Keep the rim at or below `y=540` for unit `x=0..553`, keep the bbox extending past the right viewport edge and below the marquee top, and keep the SVG anchored to `.portraitFigure` with `overflow: visible`.
2. Continue launch hardening and owner content follow-ups.
3. Persist future sessions in `Docs/context/` as usual.
