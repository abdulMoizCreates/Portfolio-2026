# Conversation Context — Hero Ink Horizon Disc, Oxblood Sun & Contour Hairline (19 Dec 2026)

> **Superseded for the Hero graphic (19 Dec 2026, later same day):** the owner rejected the ink horizon disc, oxblood sun disc and contour hairline and supplied a reference for a single smooth curved ink horizon. Current implementation is documented in [`2026-12-19-hero-curve-horizon.md`](./2026-12-19-hero-curve-horizon.md). The record below is kept for history; motion, typography, context rules, blockers and launch-hardening notes still apply.

> Handoff record for this session. Read this first when resuming. Supersedes the Hero graphic in [`2026-12-19-hero-plinth-monogram.md`](./2026-12-19-hero-plinth-monogram.md) (ink plinth + `AM` monogram, rejected), [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md) (camera-lens disc, rejected), and [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md). Motion, typography, context rules, blockers and launch-hardening notes in those files still apply.

## 1. Session objective

The owner rejected the ink plinth + `AM` monogram and supplied three shape studies — a tall rounded arch, a wide curved band/crescent, and a low convex hill rising to the right — asking for something in that curved spirit that (1) covers the portrait's raw bottom fade/background and (2) makes the Hero feel more immersive. A first curved-field iteration was then rejected as insufficiently polished ("improvise it please, make it professional and polished, finetuned"), so the Hero graphic was refined into a mathematically clean ink horizon disc. Frontend-only in `Client/`; `server/`, `next.config.ts`, and dependencies untouched.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Reject plinth | Removed the `AM` `<text>` monogram and the S-curve plateau plinth path + `.graphicMonogram` CSS. |
| First curved field | A single closed `ink-950` path with a hard 48-unit left ledge, horizontal shelf at `y=520`, S-curve crest and hairline path arc. Visually had a vertical wall/shelf, arbitrary line endpoint, and felt unrefined. |
| Final geometry — ink horizon disc | Replaced the ad-hoc path with one pure `<circle>`: solid `ink-950` disc `cx=700 cy=1400 r=1150`. Its top rim is a perfectly smooth circular horizon with no corners or vertical walls. It enters as a curved flank from the lower-left, sweeps up behind the right shoulder, extends past the right viewport edge on desktop/4K, and runs down into the ink marquee. It covers the portrait's whole bottom-fade band. |
| Final detail — sun disc | `oxblood-800` sun disc `cx=540 cy=261 r=58` painted behind the ink field. Its centre sits on the horizon rim at `x=540` (rim `y≈261.19`), so the lower half is cleanly bisected by the ink horizon while the upper half reads on cream. |
| Final detail — contour hairline | Concentric `cream-200` circle `cx=700 cy=1400 r=1118` (exactly 32 units inside the rim), `fill: none`, `stroke-width: 1.25`, `opacity: 0.36`, `vector-effect: non-scaling-stroke`. A full closed ring (clipped by Hero/marquee) so it has no arbitrary start or end. |
| Copy safeguard | `.copy` given `position: relative; z-index: 2` so the decorative disc can never paint over text/CTAs. |
| Final graphic | **Giant circular ink horizon disc + bisected oxblood sun disc + concentric cream contour hairline** behind the portrait. No text, no monogram, no camera/lens linework, no animation. |

## 3. Files changed this session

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
- `Docs/context/2026-12-18-typography-hero-ribbon.md` (superseded banner)
- `Docs/context/2026-12-19-hero-lens-aperture.md` (superseded banner)
- `Docs/context/2026-12-19-hero-plinth-monogram.md` (superseded banner)
- `Docs/context/2026-12-19-motion-skill-fix.md` (later-same-day note)
- `Docs/context/2026-12-19-hero-ink-horizon.md` (this file)

## 4. Final implementation details

### Markup (`Client/src/components/sections/Hero/Hero.tsx`)

Inside `<figure className={styles.portraitFigure}>`, before the portrait `<Image>`:

```tsx
{/* Ink horizon: a curved field rising out of the marquee that
    spans the portrait's whole bottom fade and sweeps up behind
    its right side, traced by a fine interior arc. */}
<svg
  className={styles.portraitGraphic}
  viewBox="0 0 600 600"
  aria-hidden="true"
  focusable="false"
>
  <circle className={styles.graphicOrb} cx="540" cy="261" r="58" />
  <circle className={styles.graphicField} cx="700" cy="1400" r="1150" />
  <circle className={styles.graphicArc} cx="700" cy="1400" r="1118" />
</svg>
```

- Paint order: orb (back) → ink disc (covers the orb's lower half) → concentric hairline (inside ink).
- One SVG, three `<circle>` elements, zero paths, zero `<g>`, zero `<text>`.
- `viewBox="0 0 600 600"` = square portrait figure.

### CSS (`Client/src/components/sections/Hero/Hero.module.css`)

```css
.copy {
  position: relative;
  z-index: 2;
  min-width: 0;
  max-width: 46rem;
}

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

.graphicOrb {
  fill: var(--oxblood-800);
}

.graphicArc {
  fill: none;
  stroke: var(--cream-200);
  stroke-width: 1.25;
  opacity: 0.36;
  vector-effect: non-scaling-stroke;
}
```

- Removed: `.graphicMonogram` (and earlier `.portraitLens` / `.lensLines`).
- Unchanged: `.portraitFigure` (`position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0;`, overflow visible); `.portrait` (`z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` + `-webkit-mask-image`; `filter: none`); `.badgeWrap` (`z-index: 2`); `.marquee` (`position: relative; z-index: 1; margin-top: auto`, later sibling painting over the ink tail); `.hero` (`overflow: clip`).

### Tokens

- Ink horizon disc: `--ink-950` `#121010` (`rgb(18, 16, 16)`), matching the marquee.
- Sun disc: `--oxblood-800` `#4f1010` (`rgb(79, 16, 16)`).
- Contour hairline: `--cream-200` `#ede6de` (`rgb(237, 230, 222)`).

### Geometry (viewBox 600 × 600, 1 unit = figure height / 600)

- Ink field circle: `cx=700 cy=1400 r=1150`. Bounding box: left `x=-450`, top `y=250`, width/height `2300`. Crest at the circle's top `y=250`, i.e. `250` units below the figure top; at portrait left `x=0` the rim sits at `y=487.6`; at portrait right fade `x=553` the rim sits at `y≈259`. No straight edges or corners.
- Fade coverage: portrait mask fades 90%→100% (`y=540→600`) and portrait opaque content spans `x≈0–553`. The disc rim is above `y=540` across that entire width, so the whole fade band sits on ink. Sampled at 40 points across `fy 0.90–0.995 × fx 0.005–0.915` — all inside.
- Sun disc: `cx=540 cy=261 r=58`. Horizon rim at `x=540`: `1400 − √(1150² − 160²) = 261.19`, so the centre lies within 0.2 units of the rim. Upper half (`y=203–261`) shows on cream; lower half (`y=261–319`) is tucked behind ink. Spans `x=482–598`, width 116 units.
- Contour hairline: `cx=700 cy=1400 r=1118`, 32 units inside the ink rim; bbox left `-418`, top `282`, width/height `2236`.
- Layering: graphic `z-index: 0` → portrait `z-index: 1` → copy `z-index: 2` safeguard / rotating badge `z-index: 2` → marquee later sibling above.
- Responsive: anchored to the square figure at all breakpoints. On desktop the curved disc flank enters from the lower centre (bbox extends far offscreen below/right); on `<900px` stacked layouts it runs full-bleed off the left edge under the portrait. Circle right edge `x=1850` reaches past the viewport right edge even at 3840×2160 (viewport right relative ≈1717 units); circle bottom `y=2550` reaches the marquee at every tested height.
- Measured at 1440×900: figure `x=787.31 y=155 595.09×595.09`; ink circle bbox `x=340.99 y=402.96 2281.19×2281.19` (right 2622.19 > 1440, bottom 2684.15 > marquee top 854); hairline bbox `x=372.73 y=434.69 2217.72×2217.72`; orb bbox `x=1265.37 y=356.34 115.05×115.05`; marquee top `y=854`.
- Measured at 390×844: figure `x=20 y=411 350×350`; ink disc bbox extends to `left=-242.5` (full-bleed), top `y≈556.8`, right `1030.8`, bottom `~1762`; marquee top `y=801`; orbit rim full-bleed below portrait.
- Measured at 2560×1440: figure `x=1368 y=411 640×640`; ink disc still reaches right edge (`x≈3341`) and bottom past marquee top `y=1394`.

## 5. Verification (19 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-disc.mjs`) | **915 passed, 0 failed** (log: `qa-hero-disc.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200, 3840×2160 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; no separate overlay/strip; one decorative SVG (`aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`); exactly 3 circles, 0 paths/groups/text; ink disc `(700,1400) r=1150` fill ink-950; contour circle `(700,1400) r=1118` cream-200, 1.25px, opacity 0.36, `non-scaling-stroke`; orb `(540,261) r=58` oxblood-800; DOM paint order orb → field → arc; copy z-index 2; orb fill-sampled as cleanly bisected by rim (top/upper-mid on cream, bottom/lower-mid inside ink); graphic abs z0, pointer-events none, overflow visible; SVG fills figure square; ink-disc bbox matches circle in figure space, crest 250 units, reaches right viewport edge and marquee; contour bbox matches concentric circle and spans right edge; orb rendered centre/radius in figure space; horizon passes through sun centre at x=540; 40 `isPointInFill` samples across full bottom-fade band all inside ink; 5 outside samples all outside ink; 9-point sampling of title, lead, intro and each action link confirms zero overlap with ink disc; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1; figure no card styling; badge z 2 top-left; marquee pause/resume toggles; rotating badge animation runs; hero SplitText reveal settles cleanly with accessible label; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu focus trap/Escape/focus return/scroll lock; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit heading, hidden marquee toggle, visible static disc graphic (`display: block`, `animationName: none`), no overflow/errors. |
| Visual QA screenshots (temp only) | `final-disc-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-disc-reduced-1440.png`; iteration shots `v9` (center x=650) and `v10` (center x=700 final); inspected 320×568, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080, 1920×1200, 2560×1440. |
| Dev server | Restarted after build; `http://localhost:3000` responds **HTTP 200**. |

## 6. Blockers / open items

Owner-supplied content still pending (not blockers for the Hero graphic): real project list/descriptions/links/covers and confirmed project names, contact email and social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes are uncommitted in the working tree (no commits made).
- QA scripts/logs/screenshots stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`; current Hero QA suite is `qa-hero-disc.mjs`.
- Stop the port 3000 listener before `npm run build`, then restart `npm run dev` and confirm HTTP 200.
- No new dependencies, no WebGL, no animation added to the Hero graphic. `motion-engineering` skill ID is no longer available and must not be invoked.

## 8. Next steps

1. If further tweaks are requested, the graphic is isolated to the three `<circle>` elements in the `<svg className={styles.portraitGraphic}>` block and `.portraitGraphic` / `.graphicField` / `.graphicOrb` / `.graphicArc` CSS. Keep the ink disc covering the full bottom-fade band (`x≈0–553`, `y=540–600`), anchored to `.portraitFigure` with `overflow: visible`, and maintain paint order orb → field → arc. If moving the disc centre, re-solve the rim height at `x=0..553` to stay above `y=540` and re-centre the sun on the rim.
2. Continue launch hardening and owner content follow-ups.
3. Persist future sessions in `Docs/context/` as usual.
