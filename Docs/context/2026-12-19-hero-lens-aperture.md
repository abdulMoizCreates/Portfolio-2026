# Conversation Context — Hero Strip Reset & Camera-Lens Aperture Disc (19 Dec 2026)

> **Superseded (19 Dec 2026, same day):** the owner rejected the raw camera-lens aperture disc as well; it has been removed. The Hero then used an ink plinth with an `AM` monogram (also rejected) and now uses a curved ink horizon with an oxblood sun disc and fine inner cream arc. See [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md) for the current implementation and verification. This file is kept as the historical record of the lens iteration.

> Handoff record for this session. Read this first when resuming. It supersedes the Hero graphic details in [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md); everything else in the 18 Dec record (typography, motion, context rules, blockers) still applies.

## 1. Session objective

The owner rejected the ink ribbon/strip behind the Hero portrait: covering the portrait's raw bottom-right fade with a sweeping strip did not feel right. Request: **"first reset that strip (or whatever we say) and then add another graphical element that should be meaningful and also covering my portrait's bottom right."** All work remains frontend-only in `Client/`; `server/`, `next.config.ts`, and dependencies are untouched.

## 2. What changed

| Step | Decision |
| --- | --- |
| Reset strip | Removed the entire ribbon implementation: `desktopRibbon` / `mobileRibbon` path constants and section-level `.heroStrip` SVG from `Hero.tsx`; `.heroStrip`, `.portraitStrip`, and the 639px display-swap rules from `Hero.module.css`; updated comments. No ribbon/strip code or wording remains in the codebase or active docs. |
| New meaningful graphic | An **ink camera-lens aperture disc** behind the portrait's lower-right. A solid filled circle in `ink-950` with concentric barrel rings, a six-blade iris/aperture and fine focus-ring ticks drawn in thin `cream-200` linework. Meaning: the lens/shutter is the seeing instrument of a filmmaker/creative technologist; the portrait sits in front of the lens, and the lens field covers the portrait's bottom-right background/fade with black and flows into the ink disciplines marquee. |
| One responsive element | Unlike the old two-piece strip, the lens is a single inline SVG inside `.portraitFigure`, so it scales and stays anchored to the portrait at every breakpoint from 320px to ultrawide. |

## 3. Final implementation

### Files touched this session

- `Client/src/components/sections/Hero/Hero.tsx`
- `Client/src/components/sections/Hero/Hero.module.css`
- `AGENTS.md`
- `Docs/project/DESIGN-SYSTEM.md`
- `Docs/project/ANIMATION-GUIDELINES.md`
- `Docs/project/ASSET-INVENTORY.md`
- `Docs/project/DEVELOPMENT-ROADMAP.md`
- `Docs/project/PROJECT-OVERVIEW.md`
- `Docs/project/PROJECT-RULES.md`
- `Docs/context/README.md`
- `Docs/context/2026-12-18-typography-hero-ribbon.md` (superseded banner added)
- `Docs/context/2026-12-19-hero-lens-aperture.md` (this file)

### Markup (`Hero.tsx`)

Inside `<figure className={styles.portraitFigure}>`, before the portrait `<Image>`:

```tsx
<svg className={styles.portraitLens} viewBox="0 0 600 600" aria-hidden="true" focusable="false">
  <circle cx="300" cy="300" r="300" fill="currentColor" />
  <g className={styles.lensLines} fill="none" stroke="currentColor">
    <circle cx="300" cy="300" r="268" strokeWidth="1.6" opacity="0.55" />
    <circle cx="300" cy="300" r="226" strokeWidth="1.2" opacity="0.34" />
    <circle cx="300" cy="300" r="176" strokeWidth="2" opacity="0.62" />
    <circle cx="300" cy="300" r="64" strokeWidth="1.6" opacity="0.5" />
    <path d="six extended hexagon side lines (iris blades)" strokeWidth="1.6" strokeLinejoin="round" opacity="0.54" />
    <path d="48 radial focus ticks at r 280-293" strokeWidth="1.4" opacity="0.4" />
  </g>
</svg>
```

Iris blade path: `M364 300 L332 355.4 L264.5 472.4 M332 355.4 L268 355.4 L133 355.4 M268 355.4 L236 300 L168.5 183 M236 300 L268 244.6 L335.5 127.6 M268 244.6 L332 244.6 L467 244.6 M332 244.6 L364 300 L431.5 417`.

### CSS (`Hero.module.css`)

- `.hero`: unchanged `position: relative; display: flex; min-height: 100svh; flex-direction: column; overflow: clip; padding-top: var(--header-h);`
- `.inner`: `position: relative; z-index: 1;` (unchanged).
- `.portraitFigure`: `position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0;` (unchanged; overflow stays visible so the disc can extend beyond the figure).
- `.portraitLens`:
  - `position: absolute; z-index: 0; top: 55%; left: 52%; width: 84%; height: auto; aspect-ratio: 1 / 1; color: var(--ink-950); pointer-events: none;`
- `.lensLines { color: var(--cream-200); }` (linework inherits this via `stroke="currentColor"`; disc base uses the SVG's ink-950 `currentColor`).
- `.portrait`: unchanged `position: relative; z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` (+ `-webkit-mask-image`).
- `.badgeWrap`: unchanged `position: absolute; z-index: 2; top/left: clamp(0.25rem, 1vw, 0.85rem)`.
- `.marquee`: unchanged `position: relative; z-index: 1; margin-top: auto;` — later sibling, so it paints over the bottom of the lens and merges with its ink.
- Tall desktop rule:
  ```css
  @media (min-width: 1440px) and (min-height: 1150px) {
    .portraitLens { top: 70%; }
  }
  ```
  Ensures the disc's lower edge still meets the ink marquee when the vertically-centred portrait leaves extra room (e.g. 1440×1200, 1920×1200, 2560×1440). At standard desktop sizes (1440×900, 1920×1080) it stays at `top: 55%`.
- Removed: `.heroStrip`, `.portraitStrip`, and the `@media (max-width: 639px)` swap block.

### Geometry at 1440×900

- Figure: 595×595 at x=787, y=155.
- Lens: 500×500 (84% of figure), left = figure.left + 52% (1097), top = figure.top + 55% (482); disc centre ≈ (1347, 732), radius 250. It reads as a black disc emerging beside the right shoulder and running past the figure's right/bottom edges into the marquee; the page/hero clips overflow.
- At 2560×1440 (with the tall rule): lens 538×538, bottom ≈1397 vs marquee top 1394.
- Because the lens is anchored to the figure, the disc covers the portrait's bottom-right sample region `(0.60w, 0.98h) → (0.90w, 0.78h)` in figure coordinates at every tested viewport, verified geometrically in QA.
- No changes to the portrait asset, its mask, its filter (`filter: none`), or the rotating badge.

## 4. Documentation updates

- All active docs reworded from "broad ink ribbon" to "ink camera-lens aperture disc behind the portrait's lower-right (solid ink field settles the bottom-right fade on black and flows into the marquee)".
- `DESIGN-SYSTEM.md` §4 Hero row, §5 "Hero portrait composition", §8 checklist updated with exact positioning rules.
- `ANIMATION-GUIDELINES.md` §Hero row and §Hero item 4 updated (disc is static, no animation).
- `2026-12-18-typography-hero-ribbon.md` carries a superseded banner pointing here; `Docs/context/README.md` index includes this file.

## 5. Verification (19 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed after final edits (Next.js 16.5.1 Turbopack; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-lens.mjs`) | **730 passed, 0 failed** (log: `qa-hero-lens.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; old strip overlay absent; single lens SVG, `aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`, solid disc `r=300` in `ink-950`; `portraitLens` geometry (84% width, 52% left, 55%/70% top, square); ink disc covers portrait lower-right sample points; lens bottom meets marquee at all viewports; lens clear of lead/name/intro/CTA; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1 above lens z-index 0; no card background/border/radius/shadow; badge z-index 2 at top-left; lens pointer-events none; marquee pause/resume toggles `aria-pressed`, `data-paused` and `animation-play-state`; rotating badge animation runs; hero SplitText reveal settles to opacity 1 with clean filter/transform and accessible `aria-label`; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu opens, focus trap holds over 12 Tabs, Escape closes, focus returns to trigger, scroll lock restored; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit final heading, hidden marquee toggle, visible static lens, no overflow/errors. |
| Dev server | Restarted after build; `http://localhost:3000` responds **HTTP 200**. |
| Visual QA screenshots (temp only) | `C:/Users/dsolutionp/AppData/Local/Temp/opencode/final-lens-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-lens-reduced-1440.png`; inspected 1440, 1024, 390, 480, 640, 768, 844×390, 1280, 1920, 2560, 1440×1200, 1920×1200 during iteration. |

Note: the temp folder was cleaned by the environment between sessions, so the older `qa-typography-hero.mjs` and `ribbon.mjs` helper are gone; the new QA script above is the current suite for the Hero lens work.

## 6. Open items / blockers (unchanged)

Owner-supplied content still pending (not blockers for the lens work): real project list/links/covers/names, contact email and social URLs, location/timezone, availability confirmation, confirmed About stats/timeline/experience, navigation decision (`Contact` vs `Journal`), asset licensing approvals. Launch hardening remains: Lighthouse/axe, 200% zoom, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes are uncommitted in the working tree (no commits made).
- QA scripts, logs, screenshots stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`.
- Port 3000 is held by the Next dev server; stop the listener before `npm run build`, then restart `npm run dev` and confirm HTTP 200. The OpenCode harness may restart/clean the server and temp folder.
- Respect skills: `portfolio-art-direction`, `frontend-quality-check`; no new dependencies, no WebGL, no animations added to the lens.

## 8. Next steps

1. If the owner wants a different motif, the swap is isolated to the `<svg className={styles.portraitLens}>` block + `.portraitLens`/`.lensLines` CSS; keep the solid ink base covering the lower-right and the z-order (lens 0, portrait 1, badge 2, marquee above).
2. Continue launch hardening and owner content follow-ups.
3. Update this file or add a new dated context file for any further changes.
