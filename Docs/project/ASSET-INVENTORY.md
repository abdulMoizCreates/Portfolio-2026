# Asset Inventory — Portfolio 2026

**Last updated:** 18 December 2026  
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
| About — main plate (4:5) | `scenes/about-monolith-02.webp` | present | Glass towers under a stormy sky; light grade |
| About — overlapping detail plate | `scenes/about-monolith-01.webp` | present | Angular white/glass facade against pale sky; light grade |
| Skills — Web Development | `scenes/ai-still-city.webp` | present | Aerial city skyline over water |
| Skills — Visual Design | `scenes/visual-lily.webp` | present | Hands holding a bouquet of pink/yellow flowers on pink |
| Skills — Video Editing | `scenes/film-still-desert.webp` | present | Layered mountain ridges in peach sunrise haze |
| Skills — AI Filmmaking | `scenes/ai-still-tree.webp` | present | Sunlit forest path |
| Projects — Munshi AI | `projects/munshi-ai-cover.webp` | present | General-store interior |
| Projects — RMS | `projects/rms-cover.webp` | present | Restaurant interior |
| Projects — HCM-Lite | `projects/hcm-lite-cover.webp` | present | Modern glass office corridor |
| Contact — film band | `scenes/contact-film-01.webp`, `contact-film-02.webp`, `contact-film-03.webp` | present | Pausable film-still marquee; `alt=""` (group labelled + described in sr-only text), darker unifying grade |

All in-use photography retains colour with a light unifying CSS grade (`saturate(0.72–0.82) sepia(0.08) contrast(1.03) brightness(0.95)`); project covers and Skills plates lift back toward full colour on hover. Contact film stills use a slightly darker grade (`saturate(0.62) sepia(0.08) contrast(1.04) brightness(0.82)`), lifting on hover. No grayscale filter.

### Available, not currently referenced

| File | Notes |
| --- | --- |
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
| Icon set | `lucide-react` (`ArrowRight`, `ArrowUpRight`, `ArrowUp`, `Menu`, `X`, `Play`, `Pause`) |
| Marquee band / film strip | `components/primitives/Marquee.tsx` + `.module.css` (CSS keyframe track, pause toggle, offscreen pause, reduced-motion static row) |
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

---

## 6. Licence log

| File | Source | Author | Licence | Date | Attribution |
| --- | --- | --- | --- | --- | --- |
| `abdul-moiz-portrait-source.png` | Owner-supplied | Abdul Moiz | Owner-owned | 2026-12-09 | None |
| `scenes/*`, `projects/*-cover.webp` (including `contact-film-*` used in Contact) | Supplied earlier in project | Pending record | Pending record | — | — |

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
scenes/about-monolith-02.webp
scenes/ai-still-city.webp
scenes/visual-lily.webp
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
