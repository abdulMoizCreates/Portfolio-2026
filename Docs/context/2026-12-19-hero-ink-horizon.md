# Conversation Context — Hero Curved Ink Horizon & Oxblood Sun Disc (19 Dec 2026)

> Handoff record for this session. Read this first when resuming. Supersedes the Hero graphic in [`2026-12-19-hero-plinth-monogram.md`](./2026-12-19-hero-plinth-monogram.md) (ink plinth + `AM` monogram, rejected), [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md) (camera-lens disc, rejected), and [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md). Motion, typography, context rules, blockers and launch-hardening notes in those files still apply.

## 1. Session objective

The owner was not satisfied with the ink plinth + `AM` monogram. They supplied three rough shape studies — a tall rounded arch, a wide curved band/crescent, and a low convex hill rising to the right — and asked us to create something in that curved spirit that (1) covers the portrait's raw bottom fade/background and (2) makes the Hero feel more immersive. Frontend-only in `Client/`; `server/`, `next.config.ts`, and dependencies untouched.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Reject plinth | Removed the `AM` `<text>` monogram and the S-curve plateau plinth path + `.graphicMonogram` CSS. |
| Curved direction | Prototyped a **curved ink horizon** (synthesis of the owner's hill/arc studies): an organic solid `ink-950` field rising from a low left ledge up to a crest behind the right shoulder, extending to the viewport edge and down into the marquee, covering the full bottom fade. |
| Interior detail | Added a fine `cream-200` hairline arc running parallel inside the ink horizon (`fill: none`, `1.25px`, 42% opacity, non-scaling stroke), giving the mass a crafted orbit-like contour without a literal lens. |
| Colour accent | Added an `oxblood-800` sun disc peeking over the crest. Tested fully floating then half-tucked; final `cy=238` sits half above the horizon (on cream) with its lower half tucked behind the ink crest — a classic sunrise/sunset motive echoing the oxblood full stop after “Moiz”. |
| Ultrawide safety | Extended both the ink field and hairline arc to `x=2600` so the ink still reaches the right viewport edge on 3840px/4K screens while staying clipped by the Hero's `overflow: clip`. |
| Final graphic | **Curved ink horizon + oxblood sun disc + inner cream hairline arc** behind the portrait. No text, no monogram, no camera/lens linework, no animation. |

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
- `Docs/context/2026-12-18-typography-hero-ribbon.md` (superseded banner updated)
- `Docs/context/2026-12-19-hero-lens-aperture.md` (superseded banner updated)
- `Docs/context/2026-12-19-hero-plinth-monogram.md` (superseded banner added)
- `Docs/context/2026-12-19-motion-skill-fix.md` (later-same-day note updated)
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
  <circle className={styles.graphicOrb} cx="540" cy="238" r="58" />
  <path
    className={styles.graphicField}
    d="M-48 1600 V560 A40 40 0 0 1 -8 520 H40 C220 520 270 250 620 235 C960 220 1250 255 1600 320 C1800 353 2050 385 2600 430 V1600 Z"
  />
  <path
    className={styles.graphicArc}
    d="M80 540 C200 540 235 278 600 262 C930 248 1240 282 1600 348 C1850 382 2150 414 2600 458"
  />
</svg>
```

- Paint order: orb (back) → ink field (covers the orb's lower half) → hairline arc (inside ink).
- One SVG, two `<path>` elements, one `<circle>`, no `<g>`, no `<text>`.
- `viewBox="0 0 600 600"` = square portrait figure.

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

.graphicOrb {
  fill: var(--oxblood-800);
}

.graphicArc {
  fill: none;
  stroke: var(--cream-200);
  stroke-width: 1.25;
  opacity: 0.42;
  vector-effect: non-scaling-stroke;
}
```

- Removed: `.graphicMonogram` (and earlier `.portraitLens` / `.lensLines`).
- Unchanged: `.portraitFigure` (`position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0;`, overflow visible); `.portrait` (`z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` + `-webkit-mask-image`; `filter: none`); `.badgeWrap` (`z-index: 2`); `.marquee` (`position: relative; z-index: 1; margin-top: auto`, later sibling painting over the ink tail); `.hero` (`overflow: clip`).

### Tokens

- Ink horizon: `--ink-950` `#121010` (`rgb(18, 16, 16)`), matching the marquee.
- Sun disc: `--oxblood-800` `#4f1010` (`rgb(79, 16, 16)`), the brand accent oxblood.
- Hairline arc: `--cream-200` `#ede6de` (`rgb(237, 230, 222)`).

### Geometry (viewBox 600 × 600, 1 unit = figure height / 600)

- Ink field path: bleeds `x=-48` (48 units left of figure) with a 40-unit rounded top-left corner up to `y=520`; horizontal shelf `y=520` to `x=40`; smooth sweep via `C220 520 270 250 620 235` to `x=620 y=235`; crest curve `C960 220 1250 255 1600 320`; continuation `C1800 353 2050 385 2600 430`; right edge `x=2600`; bottom `y=1600`. Bounding-box crest ≈ `y=231.5`.
- Fade coverage: portrait mask fades 90%→100% (`y=540→600`). Ink at `y=520` across `x=-48…40` and above `y=520` further right (crest ~232), so the entire bottom fade sits on ink.
- Sun disc: `cx=540 cy=238 r=58`; ink horizon at `x=540` is `y≈243`, so the top half of the disc (`y=180–243`) shows on cream while the lower portion (`y=243–296`) tucks behind the ink crest.
- Hairline arc: starts `(80, 540)`, runs parallel ~26–28 units inside the ink boundary to `(2600, 458)`.
- Layering: graphic `z-index: 0` → portrait `z-index: 1` → rotating badge `z-index: 2` → marquee later sibling above.
- Responsive: anchored to the square figure at all breakpoints. Stacked layouts `<900px`: left bleed reaches/passes the viewport left edge (full-bleed ink base under portrait). Desktop: rounded ink ledge 48 units (~8% of figure width) left of the portrait.
- Measured at 1440×900: figure `x=787 y=155 595×595`; ink field rect `x=740 y=385` → right `2374`, bottom `1742` (clipped by viewport/hero); marquee top `y=854`; orb screen centre ≈ `(1322, 391)`, radius ≈ `57.5px`.
- Measured at 390×844: figure `x=20 y=411 350×350`; ink field rect left ≈ `-8` (full bleed), top `y=546`, right `953`, bottom `1345`; marquee top `y=801`; orb screen centre ≈ `(335, 550)`, radius ≈ `33.8px`.
- At 3840×2160: path extends to `x=2600` so ink still reaches the far right viewport edge (QA verified).

## 5. Verification (19 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-horizon.mjs`) | **969 passed, 0 failed** (log: `qa-hero-horizon.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200, 3840×2160 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; no separate overlay/strip; one decorative SVG (`aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`); exactly two paths + one circle, no group/text; exact ink field `d` in ink-950; exact hairline arc `d` (`fill:none`, cream-200, opacity 0.42, `non-scaling-stroke` resolution); orb `(540,238) r=58` oxblood-800; DOM paint order orb → field → arc; orb upper half above ink, bottom tucked behind ink (fill sampling); graphic abs z0, pointer-events none, overflow visible; SVG fills figure square; field left = figure left − 8% (48 units), crest in 220–245 units, reaches right viewport edge and marquee; full-bleed left on `<900px`, rounded ledge on desktop; hairline arc starts 80 units into figure and spans to right edge; orb rendered centre/radius in figure space; 40 `isPointInFill` samples across the full bottom-fade band (`fy` 0.90–0.995 × 8 x positions) all inside ink; 5 outside samples all outside ink; ink horizon clear of lead/name/intro/actions; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1; figure no card styling; badge z 2 top-left; marquee pause/resume toggles; rotating badge animation runs; hero SplitText reveal settles cleanly with accessible label; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu focus trap/Escape/focus return/scroll lock; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit heading, hidden marquee toggle, visible static horizon graphic (`display: block`, `animationName: none`), no overflow/errors. |
| Visual QA screenshots (temp only) | `final-horizon-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-horizon-reduced-1440.png`; iteration shots `v6`/`v7`/`v8`; inspected 1440×900, 1024×768, 768×1024, 390×844, 320×568, 1920×1080, 1920×1200, 2560×1440. |
| Dev server | Restarted after build; `http://localhost:3000` responds **HTTP 200**. |

## 6. Blockers / open items

Owner-supplied content still pending (not blockers for the Hero graphic): real project list/descriptions/links/covers and confirmed project names, contact email and social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes are uncommitted in the working tree (no commits made).
- QA scripts/logs/screenshots stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`; current Hero QA suite is `qa-hero-horizon.mjs`.
- Stop the port 3000 listener before `npm run build`, then restart `npm run dev` and confirm HTTP 200.
- No new dependencies, no WebGL, no animation added to the Hero graphic. `motion-engineering` skill ID is no longer available and must not be invoked.

## 8. Next steps

1. If further tweaks are requested, the graphic is isolated to the `<svg className={styles.portraitGraphic}>` block and `.portraitGraphic` / `.graphicField` / `.graphicOrb` / `.graphicArc` CSS. Keep the ink field covering the full bottom-fade band, anchored to `.portraitFigure` with `overflow: visible`, and maintain paint order orb → field → arc.
2. Continue launch hardening and owner content follow-ups.
3. Persist future sessions in `Docs/context/` as usual.
