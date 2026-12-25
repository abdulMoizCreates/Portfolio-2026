# Asset Inventory — Portfolio 2026

**Last updated:** 25 December 2026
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
| Projects — Feasto | `projects/feasto-cover.webp` | present | Owner-approved live project homepage cover |
| Projects — RMS | `projects/rms-home-cover.webp` | present | Owner-approved live project homepage cover |
| Projects — HCM Lite | `projects/hcm-lite-home-cover.webp` | present | Owner-approved live project homepage cover |

The owner portrait and three owner-approved project homepage covers are the only in-use photographs. The About brain is an owner-supplied monochrome illustration baked to warm ink tones. All four Skills chapters use code-built artifacts and no raster images: `DevTerminal`, `DesignSpecimen`, `VideoTimeline` as a compact Premiere-inspired timeline with thumbnail-free footage strips, and `FilmStoryboard` with a monochrome frame study. Contact has no sample photo strip. The AI Filmmaking visual remains open for a more distinctive direction.

### Removed provisional imagery

All unreferenced generic scene stills and the unconfirmed `Munshi AI` cover were removed from `Client/public/assets/`. The `scenes/` directory now contains only the owner-supplied About brain illustration. Older unused RMS/HCM covers remain stored but are not referenced by the live page.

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
| Skills — Visual Design workspace | `components/artifacts/DesignSpecimen.tsx` + `.module.css` (rounded `cream-300` **monochrome** motion-design workspace illustration: faint dot-grid mat + inset hairline; `cream-50` vertical tool rail (pointer/pen/`T`/frame, active tool solid `ink-950` circle); dark `ink-950` rounded artboard with subtle radial sheen + concentric hairline ring holding oversized Inter 800 `A` (`cream-50`) + Instrument Serif italic `a` (`cream-200`) inside a cream hairline selection box with four solid cream square handles; `cream-50` inspector panel holding a `cream-100` easing-graph card (`M8 53 C24 53 32 11 92 11`, 0.7px 48% ink handles, ink anchor rects, cream/ink control circles, four-part pen nib parked at `translate(92 11)`), three layer rows (active `ink-950`/cream bars) and a pill tone tray of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`); bottom-left `● Inter / Instrument Serif` caption; macOS-style pointer cursor (`ink-950` fill, `cream-50` outline); decorative inline SVG + CSS only — no raster image, canvas, monospace, new font or oxblood/sand accents; autonomous GSAP narrative timeline on mount (pointer drags artboard open, clicks type tool, stamps `Aa`, locks selection, clicks layer row while the pen cursor draws handles/controls/curve/end anchor), statically complete under reduced motion/no-JS) |
| About tool orbit | `components/artifacts/ToolOrbit.tsx` + `.module.css` (warm-ink halftone brain with baked tone-aware screen, hairline CSS ring, counter-rotating upright monochrome logo medallions, offscreen pause, reduced-motion static layout) |
| Tool logos | `components/artifacts/ToolLogos.tsx` — 14 inline 24×24 single-path SVG marks from Simple Icons (`fill: currentColor` → ink `#171412`) mapped by tool label; neutral four-point fallback for future unmapped tools; GPT uses the OpenAI knot mark |
| Hero disciplines marquee | `components/primitives/Marquee.tsx` + `.module.css` (CSS keyframe track, offscreen pause, reduced-motion static row; no manual controls) |
| Rotating badge | `components/primitives/RotatingBadge.tsx` + `.module.css` (SVG `<textPath>` + four-point star; CSS 26s spin) |
| Scroll progress bar | `components/primitives/ScrollProgress.tsx` + `.module.css` (3px oxblood top bar) |
| Heading reveal helper | `lib/blurReveal.ts` (SplitText words/chars + GSAP blur-focus reveal) |
| Pointer effects | `hooks/useMagnetic.ts` (magnetic CTA), inline spotlight/parallax handlers |

---

## 5. Pending / blocking content

| # | Item | Blocks | Owner action |
| --- | --- | --- | --- |
| 1 | Contact email and location/timezone | Optional Contact details; no placeholder is shown | Supply verified values if these details should appear |
| 2 | Photography licence records | Public launch | Supply source/licence details for the owner-approved project covers if they are not owner-created |
| 3 | Higher-resolution portrait | Sharper large screens | Optional owner export |
| 4 | Additional “Others” tool names | About orbit “Others” family | Supply confirmed names (currently only Claude + GPT; do not invent) |
| 5 | Orbit motion confirmation | About orbit preference | Confirm the implemented 88s auto-orbit if a final motion sign-off is required |

---

## 6. Licence log

| File | Source | Author | Licence | Date | Attribution |
| --- | --- | --- | --- | --- | --- |
| `abdul-moiz-portrait-source.png` | Owner-supplied | Abdul Moiz | Owner-owned | 2026-12-09 | None |
| `scenes/about-brain-monochrome.webp` | Derived from owner-supplied `Docs/UI-images/Brain.png` | Abdul Moiz | Owner-owned | 2026-12-22 | None — reference source `Docs/UI-images/Brain.png` stays outside `public/` |
| `components/artifacts/ToolLogos.tsx` (14 tool marks) | Simple Icons (https://simpleicons.org) via Iconify `simple-icons` API | Simple Icons contributors; brand marks owned by their respective companies | CC0 1.0 (icon paths); brand marks remain trademarks of their owners | 2026-12-22 | None — used to identify tools; no endorsement implied |
| `projects/feasto-cover.webp`, `projects/rms-home-cover.webp`, `projects/hcm-lite-home-cover.webp` | Owner-supplied/approved | Abdul Moiz | Owner-owned if captured by owner; otherwise source record pending | 2026-12-25 | None |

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
projects/feasto-cover.webp
projects/rms-home-cover.webp
projects/hcm-lite-home-cover.webp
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
