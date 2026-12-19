> **Superseded (19 Dec 2026, same day):** the ink plinth + `AM` monogram was rejected by the owner as well; it has been removed. The Hero now uses a curved ink horizon with an oxblood sun disc and a fine inner cream arc. See [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md) for the current implementation and verification. This file is kept as the historical record of the plinth iteration.

# Conversation Context — Hero Ink Plinth & AM Monogram (19 Dec 2026)

> Handoff record for this session. Read this first when resuming. Supersedes the Hero graphic in [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md) (camera-lens disc rejected and removed) and the Hero graphic description in [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md). The Motion Engineering skill fix in [`2026-12-19-motion-skill-fix.md`](./2026-12-19-motion-skill-fix.md) still applies.

## 1. Session objective

The owner rejected the raw camera-lens aperture disc that had just been added behind the Hero portrait. Follow-up request: the Hero needs a graphical element that does two things at once — **cover the portrait's raw bottom fade/background** and **make the Hero feel more immersive** — without being a literal camera lens. Everything stays frontend-only in `Client/`; `server/`, `next.config.ts`, and dependencies are untouched.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Reject lens | Removed the `portraitLens` SVG (circle + barrel rings + iris + focus ticks) and all `.portraitLens` / `.lensLines` CSS, including the tall-viewport `top: 70%` media query. No lens/aperture references remain in source or active docs. |
| First direction | Ink monogram slab rising from the marquee behind the portrait's lower-right with an oversized serif `AM`. Iterated the shape and monogram scale across several screenshots. |
| Refinement | Two issues found in visual QA: (1) the slab only covered the right part of the bottom fade, leaving the grey fade band visible over cream to the left of the slab; (2) the monogram's ascenders rose above the slab's top edge and were clipped/cream-on-cream. |
| Final graphic | **Ink plinth + oversized italic `AM` monogram**: the ink field now spans the portrait's *entire* bottom-fade band, sweeps up from a low rounded left ledge to a high plateau behind the right shoulder, extends right to the viewport edge and down into the ink marquee, and seats the complete monogram fully on ink. It is non-literal, editorial (magazine-cover style), brand-linked (`AM` matches the header wordmark), and makes the Hero feel grounded and immersive. |
| Responsive behaviour | Single inline SVG inside `.portraitFigure` anchored at `inset: 0` with `overflow: visible`; scales with the portrait at every breakpoint. On stacked layouts (`<900px`) the left bleed reaches/passes the viewport's left edge, turning the plinth into a full-bleed ink base under the portrait. On desktop it reads as a rounded ink ledge flowing into the marquee. |

## 3. Files changed this session

- `Client/src/components/sections/Hero/Hero.tsx`
- `Client/src/components/sections/Hero/Hero.module.css`
- `AGENTS.md`
- `.agents/skills/motion-engineering/SKILL.md` (Hero row wording only — lens disc → ink plinth + `AM` monogram)
- `Docs/project/DESIGN-SYSTEM.md`
- `Docs/project/ANIMATION-GUIDELINES.md`
- `Docs/project/ASSET-INVENTORY.md`
- `Docs/project/DEVELOPMENT-ROADMAP.md`
- `Docs/project/PROJECT-OVERVIEW.md`
- `Docs/project/PROJECT-RULES.md`
- `Docs/context/README.md`
- `Docs/context/2026-12-18-typography-hero-ribbon.md` (superseded banner updated)
- `Docs/context/2026-12-19-hero-lens-aperture.md` (superseded banner added)
- `Docs/context/2026-12-19-motion-skill-fix.md` (later-same-day note added)
- `Docs/context/2026-12-19-hero-plinth-monogram.md` (this file)

## 4. Final implementation details

### Markup (`Client/src/components/sections/Hero/Hero.tsx`)

Inside `<figure className={styles.portraitFigure}>`, before the portrait `<Image>`:

```tsx
{/* Ink plinth: an editorial ground rising out of the marquee that
    spans the portrait's whole bottom fade and sweeps up behind its
    right shoulder to seat the oversized monogram. */}
<svg
  className={styles.portraitGraphic}
  viewBox="0 0 600 600"
  aria-hidden="true"
  focusable="false"
>
  <path
    className={styles.graphicField}
    d="M-48 1600 V560 A40 40 0 0 1 -8 520 H40 C170 520 230 250 430 250 H1600 V1600 Z"
  />
  <text className={styles.graphicMonogram} x="390" y="448">
    AM
  </text>
</svg>
```

- One `<path>` only (no `<circle>`, no `<g>`, no linework).
- `viewBox="0 0 600 600"` = the square portrait figure.
- Monogram is decorative (inside `aria-hidden` SVG; `focusable="false"`).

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

.graphicMonogram {
  fill: var(--cream-200);
  font-family: var(--font-editorial), Georgia, serif;
  font-size: 168px;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.03em;
}
```

- Removed: `.portraitLens`, `.lensLines`, and the `@media (min-width: 1440px) and (min-height: 1150px) { .portraitLens { top: 70%; } }` rule.
- Unchanged: `.portraitFigure` (`position: relative; width: 100%; max-width: 40rem; aspect-ratio: 1 / 1; margin: 0;`, overflow visible); `.portrait` (`z-index: 1; object-fit: contain; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 90%, transparent 100%)` + `-webkit-mask-image`; `filter: none`); `.badgeWrap` (`z-index: 2; top/left clamp(...)`); `.marquee` (`position: relative; z-index: 1; margin-top: auto`, later sibling so it paints over the plinth and merges with its ink); `.hero` (`overflow: clip`).
- No animation, no pointer interaction, no WebGL, no new dependency.

### Tokens

- Ink ground / field: `--ink-950` `#121010` (`rgb(18, 16, 16)`), matching the marquee background.
- Monogram: `--cream-200` `#ede6de` (`rgb(237, 230, 222)`), Instrument Serif italic via `--font-editorial`.

### Geometry (viewBox 600 × 600, 1 unit = figure width / 600)

- Path bounding box: x from `-48` to `1600`, y from `250` to `1600` (clipped by hero `overflow: clip`).
- Left ledge: vertical edge at `x=-48` (48-unit bleed left of the figure), 40-unit rounded corner (`A40 40`) into `y=520` horizontal shelf ending at `x=40`.
- Sweep: cubic Bézier `C170 520 230 250 430 250` from `(40, 520)` to `(430, 250)`.
- Plateau: `y=250` from `x=430` to `x=1600` behind the right shoulder/head side; covers to viewport right edge.
- Bottom: `y=1600`, extending well below the square figure so the ink always reaches the marquee regardless of the vertical gap (including tall desktop viewports — no media query needed).
- Fade coverage: the portrait mask begins fading at 90% (`y=540`) and is transparent at 100% (`y=600`). Ink is solid at `y=520` across the full figure width (from `x=-48`), so the whole fade band sits on ink; no grey fade band remains on cream.
- Monogram: `x=390`, `y=448`, size `168px`, italic Instrument Serif; rendered button box in viewBox units is x≈376–587, y≈281–501, i.e. ~31 units below the `y=250` plateau, ~82 units inside the right edge, and fully contained in the ink fill.
- Layering: graphic `z-index: 0` → portrait `z-index: 1` → rotating badge `z-index: 2` → marquee (later sibling, `z-index: 1`) paints over the bottom extension.
- Measured at 1440×900: figure `x=787 y=155 595×595`; path rect `x=748 y=403` → right `2374`, bottom `1742`; monogram on screen `x=1161 y=434 208×217`; marquee top `y=854`.
- Measured at 390×844: figure `x=20 y=411 350×350`; path `x=-3` (clipped at viewport left → full bleed), top `y=557`, right `953`, bottom `1345`; marquee top `y=801`.
- At 320×568: figure `x=20 y=450 280×280`; path `x=-2.4` (full bleed), top `y=566`; marquee top `y=770`.

## 5. Verification (19 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, no warnings/errors |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript OK; static `/` and `/_not-found`) |
| Playwright QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-plinth.mjs`) | **815 passed, 0 failed** (log: `qa-hero-plinth.log`) |
| Viewports | 320×568, 360×800, 390×844, 480×900, 639×900, 640×900, 768×1024, 844×390, 1024×768, 1280×800, 1280×1024, 1440×900, 1672×941, 1920×1080, 2560×1440, 1440×1200, 1920×1200 |
| QA coverage | Zero horizontal overflow (document + body); 200 response; no console/page errors; Inter + Instrument Serif loaded; hero title intact; marquee present with pause control; no separate strip/overlay; exactly one decorative graphic SVG, `aria-hidden`, `focusable=false`, `viewBox 0 0 600 600`; one path only with exact plinth `d`, no circle/group; `fill` ink-950; monogram `AM` in cream-200 Instrument Serif italic; graphic absolute z 0, `pointer-events: none`, `overflow: visible`; SVG fills figure square; path bbox left = figure left − 8% (48 units), plateau top = figure top + 250/600; path reaches right viewport edge and marquee top; full-bleed left on `<900px` and rounded ledge on desktop; 40 `isPointInFill` samples across the whole bottom-fade band (`fy` 0.90–0.995 × 8 x positions) all inside ink; 4 outside samples (copy area / above plateau) all outside ink; monogram bbox contained inside ink fill with margins; graphic clear of lead/name/intro/actions; portrait loaded, `filter: none`, `object-fit: contain`, bottom position, 90% mask, z-index 1; figure no card background/border/radius/shadow; badge z-index 2 at top-left; marquee pause/resume toggles `aria-pressed`, `data-paused`, `animation-play-state`; rotating badge animation runs; hero SplitText reveal settles to opacity 1 with clean filter/transform and accessible `aria-label`; skip link first/visible on focus; all images load after full-page scroll; one `h1`; all five sections present; no empty/`#` anchors; mobile menu opens, focus trap holds over 12 Tabs, Escape closes, focus returns to trigger, scroll lock restored; reduced motion at 1440×900 and 390×844 shows static marquee/badge, unsplit final heading, hidden marquee toggle, visible static ink plinth (`display: block`, `animationName: none`), no overflow/errors. |
| Visual QA screenshots (temp only) | `final-plinth-{320x568,390x844,768x1024,1024x768,1440x900,1920x1080,2560x1440,1920x1200}.png`, `final-plinth-reduced-1440.png`; iteration shots `v1`–`v5` and crops. Inspected 1440×900, 1024×768, 768×1024, 390×844, 320×568, 844×390, 1920×1080, 1920×1200, 2560×1440. |
| Dev server | Restarted after build; `http://localhost:3000` responds **HTTP 200**. |

## 6. Blockers / open items

Owner-supplied content still pending (not blockers for the Hero graphic): real project list/descriptions/links/covers and confirmed project names, contact email and social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 7. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`.
- All changes are uncommitted in the working tree (no commits made).
- QA scripts/logs/screenshots stay outside the repo in `C:/Users/dsolutionp/AppData/Local/Temp/opencode`.
- Stop the port 3000 listener before `npm run build`, then restart `npm run dev` and confirm HTTP 200. The harness may clean the temp folder between sessions; `qa-hero-plinth.mjs` is the current Hero QA suite.
- No new dependencies, no WebGL, no animation added to the Hero graphic.

## 8. Next steps

1. If the owner wants a different motif, the swap is isolated to the `<svg className={styles.portraitGraphic}>` block and `.portraitGraphic` / `.graphicField` / `.graphicMonogram` CSS; keep the ink field covering the entire fade band (full width at ≥90% figure height), anchored to `.portraitFigure` with `overflow: visible` so it reaches the marquee, and z-order graphic 0 → portrait 1 → badge 2 → marquee above.
2. Continue launch hardening and owner content follow-ups.
3. Persist future sessions in `Docs/context/` as usual.
