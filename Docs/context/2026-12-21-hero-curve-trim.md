# Conversation Context — Hero Curved Ink Horizon Trim (21 Dec 2026)

> Handoff record for this session. Read this first when resuming. Supersedes the Hero path geometry in [`2026-12-19-hero-curve-horizon.md`](./2026-12-19-hero-curve-horizon.md) (single curve, previously `M-1200 1342.4 Q300 8.8 1800 265.2 L1800 2800 L-1200 2800 Z`) and all earlier Hero graphic records (`2026-12-19-hero-ink-horizon.md`, `2026-12-19-hero-plinth-monogram.md`, `2026-12-19-hero-lens-aperture.md`, `2026-12-18-typography-hero-ribbon.md`). The single-path reset, removed shapes, motion, typography, context rules, blockers and launch-hardening notes in those files still apply. **Later same day:** a static viewport atmosphere (masked edge blur + warm ink vignette) was added; see [`2026-12-21-viewport-atmosphere.md`](./2026-12-21-viewport-atmosphere.md) — Hero path geometry in this file remains current.

## 1. Session objective

The owner said the solid black curved ink horizon was taking too much area and dominating the Hero, and asked to reduce it a little from its upper part without losing its main purpose: fully covering the cutout portrait's bottom fade and carrying it into the ink marquee. Frontend-only in `Client/`; `server/`, `next.config.ts`, dependencies and motion system untouched.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Baseline (19 Dec) | Single closed quadratic ink path `M-1200 1342.4 Q300 8.8 1800 265.2 L1800 2800 L-1200 2800 Z`; very high crest (`y≈223.85` at `x≈1316.23`) and high right flank (`y=314.48` at figure right `x=600`), covering the whole fade but dominating the lower-right. |
| First trim candidate (v21, not kept) | Path `M-1200 1342.4 Q300 -52.8 1800 450 L1800 2800 L-1200 2800 Z`: rim `y=529.92` at `x=0`, `y≈360` at `x=553`, `y=351.44` at `x=600`; crest `y≈316.80` at `x≈1005.27`. Reduced bbox top by ~129px at 1440, but the 4K view still showed a tall mound; kept as intermediate reference screenshots `v21-*`. |
| Final trim (v22, selected) | Path `M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z`: flattens and lowers the upper-right further while leaving the left rim unchanged at `y=529.94`. Reads as a low, calm convex horizon sweep; still rises from the lower-left, enters from offscreen lower-left, covers the entire bottom fade and runs into the marquee. Selected for best balance across 1440→3840. |
| Coverage safeguard | Rim stays at its highest at `x=0` (`y=529.94`, ~10 units above the fade start `y=540`) and falls to `y=377.91` at `x=553` and `y=371.46` at `x=600`; all 40 fade-band samples (`fx 0.005–0.915 × fy 0.90–0.995`) remain inside the ink. |
| Unchanged | One static SVG child / one path only (no orb, keyline, hairline, arch, monogram, text, circles, ellipses, groups); portrait only fades across its bottom 10%; full-colour unfiltered portrait directly on cream with no card/parallax; badge, copy safeguard, marquee, motion and reduced-motion behaviour unchanged. |

## 3. Files changed

- `Client/src/components/sections/Hero/Hero.tsx` — path `d` changed to the trimmed curve; comment unchanged.
- `AGENTS.md` — direction/rule wording notes low trimmed crest; verification dated 21 Dec 2026 (hero-graphic QA only; other session work remains uncommitted).
- `Docs/project/DESIGN-SYSTEM.md` — Hero portrait composition path and geometry updated.
- `Docs/project/ANIMATION-GUIDELINES.md` — Hero composition item 4 path and geometry updated.
- `Docs/context/README.md` — added 21 Dec row; marked 19 Dec curve row geometry-superseded.
- `Docs/context/2026-12-19-hero-curve-horizon.md` — superseded-for-geometry banner.
- `Docs/context/2026-12-21-hero-curve-trim.md` (this file).

`Client/src/components/sections/Hero/Hero.module.css` was not changed this session (`.portraitGraphic` and `.graphicField` remain from 19 Dec). All earlier uncommitted changes (Hero reset, docs, skill Hero row, context records) remain uncommitted; no commits made.

## 4. Final implementation details

### Markup (`Client/src/components/sections/Hero/Hero.tsx`)

```tsx
<svg
  className={styles.portraitGraphic}
  viewBox="0 0 600 600"
  aria-hidden="true"
  focusable="false"
>
  <path
    className={styles.graphicField}
    d="M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z"
  />
</svg>
```

### CSS (`Client/src/components/sections/Hero/Hero.module.css`, unchanged this session)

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

- `.copy` keeps `position: relative; z-index: 2`; `.portrait` keeps `z-index: 1`, `filter: none`, `object-fit: contain`, `object-position: center bottom`, `mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` (+ `-webkit-mask-image`); `.badgeWrap` keeps `z-index: 2`; `.marquee` keeps `position: relative; z-index: 1; margin-top: auto` as a later sibling; `.hero` keeps `overflow: clip`.

### Geometry (viewBox 600 × 600, 1 unit = figure height / 600)

- Quadratic path: `M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z`.
- Parameterisation: `x(t) = -1200 + 3000t`, `y(t) = 1342.4 − 2857t + 2064.6t²` (`t ∈ [0,1]`); rim height at unit `x` = `1342.4 − 2857·((x+1200)/3000) + 2064.6·((x+1200)/3000)²`.
- Rim samples: `x=0 → y=529.94`; `x=300 → y=430.05`; `x=480 → y≈389.94`; `x=553 → y≈377.91`; `x=600 → y=371.46`.
- Crest (minimum `y`): `t* = 2857 / 4129.2 ≈ 0.69190`, `x* ≈ 875.70`, `y* ≈ 354.02` units (to the right of the figure); end `y=550` at `x=1800`.
- Bounding box: `x=-1200..1800`, `y≈354.02..2800`, size `3000 × 2445.98` units.
- Fade coverage: rim ≤ `529.94` across `x=0..553`, so the full bottom-fade band (`y=540–600`) sits on ink; margin at the left edge `x=0` is ~10 units.
- Reduction vs 19 Dec baseline: rim at `x=553` +51.1 units lower, at `x=600` +57.0 units lower; crest +130.2 units lower; end point +284.8 units lower; bbox top +130.2 units lower (~129px at 1440×900, ~139px at 2560×1440 and 3840×2160). Left rim essentially unchanged (~530).
- Right reach: `x=1800` units extends past the right viewport edge at every tested viewport including 3840×2160 (measured right `3928px` > 3840).
- Bottom reach: `y=2800` units extends well below the marquee top at every tested viewport.
- Layering unchanged: graphic `z-index: 0` → portrait `z-index: 1` → copy `z-index: 2` safeguard / badge `z-index: 2` → marquee later z-index-1 sibling.
- Measured path bboxes (screenshot helper):
  - 1440×900: figure `x=787 y=155 595×595`; path `x=-403 y=506 2975×2426` (right 2572, bottom 2932); marquee top `854`.
  - 390×844: figure `x=20 y=411 350×350`; path `x=-680 y=618 1750×1427` (right 1070, bottom 2045); marquee top `801`.
  - 1024×768: figure `x=560 y=174 423×423`; path `x=-286 y=424 2116×1725` (right 1829, bottom 2149); marquee top `722`.
  - 2560×1440: figure `x=1368 y=411 640×640`; path `x=88 y=789 3200×2609` (right 3288, bottom 3398); marquee top `1394`.
  - 3840×2160: figure `x=2008 y=771 640×640`; path `x=728 y=1149 3200×2609` (right 3928, bottom 3758); marquee top `2114`.
- Only the single path's `d` changed; portrait mask, card-less figure, badge, copy layers, marquee, motion, typography and all other sections unchanged.

## 5. Verification (21 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-trim.mjs`) | **753 passed, 0 failed** (log: `qa-hero-trim.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200, 3840×2160 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; no separate overlay/strip; one decorative SVG (`aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`); exactly 1 path, 0 ellipses/circles/groups/text; trimmed path `d` exact, fill `ink-950`; copy z-index 2; graphic absolute z0, fills figure square, pointer-events none, overflow visible; path bbox matches quadratic curve + closing mass in figure space; reaches past right viewport edge and marquee top; rim above `y=540` across portrait width; `isPointInFill` spot checks at left edge `(0,530)`, midpoint `(300,430)`, figure right `(600,371.5)` and right fade `(553,377.9)` inside vs points just above outside; 40 samples across full bottom-fade band all inside ink; 6 outside samples all outside; 9-point sampling of title, lead, intro and each action link confirms zero overlap with ink; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1; figure no card styling; badge z 2 top-left; marquee pause/resume toggles; rotating badge animation runs; hero SplitText reveal settles cleanly with accessible label; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu focus trap/Escape/focus return/scroll lock; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit heading, hidden marquee toggle, visible static ink horizon graphic (`display: block`, `animationName: none`), no overflow/errors. |
| Visual QA screenshots (temp only) | Selected `final-trim-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-trim-reduced-1440.png`; iteration `v22-{1440x900,390x844,1024x768,2560x1440,3840x2160}.png`; prior candidate `v21-*`. Inspected 320×568, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080, 1920×1200, 2560×1440, 3840×2160 and reduced-motion 1440×900. |
| Dev server | Listener on port 3000 stopped before build; `npm run dev` restarted after build; `http://localhost:3000` responds **HTTP 200**. |

## 6. Blockers / open items

Owner-supplied content still pending (not blockers for the Hero graphic): real project list/descriptions/links/covers and confirmed project names, contact email and social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes uncommitted in the working tree; no commits made; QA artifacts/screenshots stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`.
- Stop the port 3000 listener (child `next dev` PID, found with `netstat -ano | grep ":3000 " | grep LISTENING`) before `npm run build`, then restart `npm run dev` and confirm HTTP 200.
- No new dependencies, no WebGL, no animation added to the Hero graphic. `motion-engineering` skill ID is unavailable and must not be invoked.

## 8. Next steps

1. If further tweaks are requested, only the `<path className={styles.graphicField}>` `d` in `Hero.tsx` needs changing. Keep rim `y ≤ 540` for `x=0..553`, keep the bbox passing the right viewport edge and marquee top, update `qa-hero-trim.mjs` path/geometry constants, and re-run the suite.
2. Continue launch hardening and owner content follow-ups.
3. Persist future sessions in `Docs/context/` as usual.
