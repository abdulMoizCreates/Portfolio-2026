# Asset Inventory — Portfolio 2026

**Last updated:** 24 December 2026  
**Asset root:** `Client/public/assets/`  
**Reference roots:** `Docs/UI-images/` (section references), `Docs/Inspirations/` (editorial direction) — never shipped.

---

## 1. Status legend

| Status | Meaning |
| --- | --- |
| **In use** | Referenced by the live page |
| **Available** | Present in the repository, not currently referenced |
| **Source** | Kept as origin material; never shipped |
| **Pending** | Not supplied; content stays honestly pending |

---

## 2. Portrait

| File | Format | Dimensions | Status | Use |
| --- | --- | --- | --- | --- |
| `portrait/abdul-moiz-portrait-source.png` | PNG RGBA | 756×756 | Source | Preserved original (white background, opaque) |
| `portrait/abdul-moiz-portrait.webp` | WebP RGBA | 756×756, ~30KB | **In use** | Hero cutout portrait in front of a single curved `ink-950` horizon path rising from lower-left to right (portrait bottom mask fade) — **full colour, no filter** |
| `portrait/abdul-moiz-portrait-cutout.png` | PNG RGBA | 756×756, ~600KB | Available | Earlier high-quality cutout; kept for reference |

Rules:

- The portrait is never grayscaled, regenerated, or face-altered.
- Source resolution is 756×756; at desktop sizes beyond ~640px CSS the image is upscaled. A higher-resolution owner export would improve sharpness.
- Background removal was performed earlier; hair/suit edges sit cleanly on the oxblood card.

---

## 3. Scene and project photography

### In use

| Section | File | Dimensions | Notes |
| --- | --- | --- | --- |
| About — halftone brain | `scenes/about-brain-monochrome.webp` | 878×763, ~124KB WebP RGBA | Owner-supplied `Docs/UI-images/Brain.png` (1024×1024 RGBA; content bbox x 90–935 / y 166–896) processed locally with sharp: cropped to the content bbox + 16px transparent pad, luminance remapped to warm ink `#181411` → light `#F7F1E8` (black/white points 6/244, contrast 1.07), straight alpha preserved. Tone-aware 28° AM halftone print screen baked into the pixels (9.5px pitch at intrinsic size, dot radius from local darkness, strength 0.5, base gamma 1.06; WebP quality 88 / alphaQuality 92 / effort 6 → 127,056 bytes); no CSS overlay, no colour grade. |
| Skills — Video Editing | `scenes/film-still-desert.webp` | present | Layered mountain ridges in peach sunrise haze |
| Skills — AI Filmmaking | `scenes/ai-still-tree.webp` | present | Sunlit forest path |
| Projects — Munshi AI | `projects/munshi-ai-cover.webp` | present | General-store interior |
| Projects — RMS | `projects/rms-cover.webp` | present | Restaurant interior |
| Projects — HCM-Lite | `projects/hcm-lite-cover.webp` | present | Modern glass office corridor |
| Contact — film band | `scenes/contact-film-01.webp`, `contact-film-02.webp`, `contact-film-03.webp` | present | Offscreen-paused film-still marquee (no manual pause control); `alt=""` (group labelled + described in sr-only text), darker unifying grade |

All in-use photography retains colour with a light unifying CSS grade (`saturate(0.72–0.82) sepia(0.08) contrast(1.03) brightness(0.95)`); project covers and the remaining two Skills plates (Video Editing, AI Filmmaking) lift back toward full colour on hover. Contact film stills use a slightly darker grade (`saturate(0.62) sepia(0.08) contrast(1.04) brightness(0.82)`), lifting on hover. No grayscale filter. The About brain is an owner-supplied monochrome illustration baked to warm ink tones (not a colour photograph). The Skills Web Development and Visual Design chapters use code-built artifacts (`DevTerminal`, `DesignSpecimen`) and reference no raster images; the monochrome `DesignSpecimen` decorative marks (easing graph curve/handle lines/anchor + control nodes, pen nib, pointer cursor arrow, tool-rail icons) are inline SVG in ink/cream/grey tokens only (no oxblood or sand inside the specimen) with no new font dependency.

### Available, not currently referenced

The former placeholder About architecture plates are no longer used:

| File | Notes |
| --- | --- |
| `scenes/ai-still-city.webp` | Former Skills Web Development placeholder plate (aerial city skyline at dusk); replaced by the code-built `DevTerminal` on 23 Dec 2026, kept in `public/` unreferenced |
| `scenes/visual-lily.webp` | Former Skills Visual Design placeholder plate (hands holding a bouquet of pink/yellow flowers on pink); replaced by the code-built `DesignSpecimen` on 23 Dec 2026, kept in `public/` unreferenced |
| `scenes/about-monolith-01.webp` | Former About overlapping detail plate (angular white/glass facade) |
| `scenes/about-monolith-02.webp` | Former About main 4:5 plate (glass towers under a stormy sky) |
| `scenes/about-monolith-03.webp` | Tree-reflection facade |
| `scenes/dev-facade.webp` | Duplicate of `about-monolith-03.webp` |
| `scenes/film-still-mountain.webp` | Mountain still |

### Licence status

The scene and project covers were supplied/committed earlier in the project. Their source URLs, authors and licences are not yet recorded in the licence log below — **record before public launch**.

---

## 4. Code-built assets

| Asset | Implementation |
| --- | --- |
| AM monogram | `components/primitives/AmMonogram.tsx` (serif type) |
| Social glyphs (GitHub, YouTube, LinkedIn, X) | `components/artifacts/SocialGlyphs.tsx` (inline SVG) |
| Grain overlay | `components/artifacts/GrainOverlay.tsx` + `.grain-overlay` in `globals.css` |
| Viewport atmosphere | `components/artifacts/ViewportAtmosphere.tsx` + `.module.css` (static masked backdrop-filter edge spans + radial ink vignette; no assets, no animation) |
| Icon set | `lucide-react` (`ArrowRight`, `ArrowUpRight`, `ArrowUp`, `Menu`, `X`) |
| Skills — Web Development terminal | `components/artifacts/DevTerminal.tsx` + `.module.css` (CSS-built rounded `ink-950` window, 141 character spans typed by a scrubbed GSAP ScrollTrigger timeline, system monospace only inside the artifact, static complete under reduced motion/no-JS; no image, no new font, no WebGL) |
| Skills — Visual Design workspace | `components/artifacts/DesignSpecimen.tsx` + `.module.css` (rounded `cream-300` **monochrome** motion-design workspace illustration: faint dot-grid mat + inset hairline; `cream-50` vertical tool rail (pointer/pen/`T`/frame, active tool solid `ink-950` circle); dark `ink-950` rounded artboard with subtle radial sheen + concentric hairline ring holding oversized Inter 800 `A` (`cream-50`) + Instrument Serif italic `a` (`cream-200`) inside a cream hairline selection box with four solid cream square handles; `cream-50` inspector panel holding a `cream-100` easing-graph card (`M8 53 C24 53 32 11 92 11`, 0.7px 48% ink handles, ink anchor rects, cream/ink control circles, four-part pen nib parked at `translate(92 11)`), three layer rows (active `ink-950`/cream bars) and a pill tone tray of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`); bottom-left `● Inter / Instrument Serif` caption; macOS-style pointer cursor (`ink-950` fill, `cream-50` outline); decorative inline SVG + CSS only — no raster image, canvas, monospace, new font or oxblood/sand accents; one scrubbed GSAP narrative timeline (pointer drags artboard open, clicks type tool, stamps `Aa`, locks selection, clicks layer row while the pen cursor draws handles/controls/curve/end anchor), statically complete under reduced motion/no-JS) |
| About tool orbit | `components/artifacts/ToolOrbit.tsx` + `.module.css` (warm-ink halftone brain with baked tone-aware screen, hairline CSS ring, counter-rotating upright monochrome logo medallions, offscreen pause, reduced-motion static layout) |
| Tool logos | `components/artifacts/ToolLogos.tsx` — 14 inline 24×24 single-path SVG marks from Simple Icons (`fill: currentColor` → ink `#171412`) mapped by tool label; neutral four-point fallback for future unmapped tools; GPT uses the OpenAI knot mark |
| Marquee band / film strip | `components/primitives/Marquee.tsx` + `.module.css` (CSS keyframe track, offscreen pause, reduced-motion static row; no manual controls) |
| Rotating badge | `components/primitives/RotatingBadge.tsx` + `.module.css` (SVG `<textPath>` + four-point star; CSS 26s spin) |
| Scroll progress bar | `components/primitives/ScrollProgress.tsx` + `.module.css` (3px oxblood top bar) |
| Heading reveal helper | `lib/blurReveal.ts` (SplitText words/chars + GSAP blur-focus reveal) |
| Pointer effects | `hooks/useMagnetic.ts` (magnetic CTA), inline spotlight/parallax handlers |

---

## 5. Pending / blocking content

| # | Item | Blocks | Owner action |
| --- | --- | --- | --- |
| 1 | Real project links | Project cards / "Explore" links | Supply URLs (cards show one “Project links are coming soon.” note) |
| 2 | Contact email | Contact action | Supply email address |
| 3 | Social profile URLs | Contact Connect row | Supply URLs (currently disabled buttons + note) |
| 4 | Confirmed About story, stats and timeline | About copy/stats and optional Experience section | Confirm entries or keep omitted |
| 5 | Confirm `Munshi AI`, `RMS`, `HCM-Lite` names/roles/years | Projects | Owner confirmation |
| 6 | Favicon / Apple touch icon / OG image | Launch polish | Can be generated from the AM mark |
| 7 | Photography licence records | Public launch | Supply source/licence details |
| 8 | Higher-resolution portrait | Sharper large screens | Optional owner export |
| 9 | Contact email/location/timezone/availability | Contact detail | Supply verified values |
| 10 | Additional “Others” tool names | About orbit “Others” family | Supply confirmed names (currently only Claude + GPT; do not invent) |
| 11 | Orbit motion (auto-orbit vs scroll) | About orbit confirmation | Current implementation is an 88s auto-orbit, offscreen-paused with no manual control (owner requested monochrome logos on 22 Dec 2026, now implemented); confirm motion choice |
| 12 | Owner graphics/direction for remaining Skills chapters | Video Editing & AI Filmmaking Skills visuals | Currently provisional straight graded colour plates (`film-still-desert.webp`, `ai-still-tree.webp`); replace one chapter at a time when the owner directs |

---

## 6. Licence log

| File | Source | Author | Licence | Date | Attribution |
| --- | --- | --- | --- | --- | --- |
| `abdul-moiz-portrait-source.png` | Owner-supplied | Abdul Moiz | Owner-owned | 2026-12-09 | None |
| `scenes/about-brain-monochrome.webp` | Derived from owner-supplied `Docs/UI-images/Brain.png` | Abdul Moiz | Owner-owned | 2026-12-22 | None — reference source `Docs/UI-images/Brain.png` stays outside `public/` |
| `components/artifacts/ToolLogos.tsx` (14 tool marks) | Simple Icons (https://simpleicons.org) via Iconify `simple-icons` API | Simple Icons contributors; brand marks owned by their respective companies | CC0 1.0 (icon paths); brand marks remain trademarks of their owners | 2026-12-22 | None — used to identify tools; no endorsement implied |
| `scenes/*` (excl. brain), `projects/*-cover.webp` (including `contact-film-*` used in Contact) | Supplied earlier in project | Pending record | Pending record | — | — |

---

## 7. Optimization rules

- Use `next/image` with `width`/`height` or `fill`, `sizes`, and meaningful `alt`.
- Only the hero portrait is `priority`; everything else lazy-loads.
- Keep scene images ≤ 2,000px on the long edge and under ~400KB; project covers 16:10.
- Renders from `next/image` produce AVIF/WebP automatically; no remote image hosts.
- Do not add new assets without recording source, author, licence and date here.

---

## 8. File naming

```text
portrait/abdul-moiz-portrait.webp
scenes/about-brain-monochrome.webp
scenes/film-still-desert.webp
scenes/ai-still-tree.webp
projects/munshi-ai-cover.webp
```

Lowercase kebab-case, descriptive, no `final`/`new`/dates in shipped filenames. Keep originals outside `public/`.

---

## 9. Asset QA checklist

- [x] Every in-use asset is referenced and has alt text.
- [x] No reference screenshots shipped.
- [x] Portrait renders full colour on cream with clean edges.
- [x] Only the hero portrait is prioritized.
- [ ] Project links and cover content confirmed by owner.
- [ ] Photography licences recorded before public launch.
- [ ] Favicon and OG image generated before launch.
