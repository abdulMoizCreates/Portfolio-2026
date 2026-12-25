---
name: Asset Integration
description: Manage, optimize, and compose the portfolio's raster, SVG, video, and 3D assets inside Client/public/assets. Use when adding images, portraits, textures, film strips, project covers, icons, video, or when an asset is missing.
---

# Asset Integration

## Read first

- `Docs/project/ASSET-INVENTORY.md`
- `Docs/project/DESIGN-SYSTEM.md`
- `Docs/project/PROJECT-RULES.md`

## Asset root

All public assets live under:

```text
Client/public/assets/
├── portrait/        # approved portrait cutouts only
├── projects/        # real project covers/screenshots
├── scenes/          # photographic/3D artifacts used in skill and about scenes
├── textures/        # grain, paper, film, smoke, glass noise
├── icons/           # custom SVG marks not available from lucide
├── social/          # social platform SVGs
└── og/              # Open Graph and favicon derivatives
```

Rules:

- `Docs/UI-images/` is reference material. It is **not** a public asset directory and must not be shipped.
- Never use a complete UI reference screenshot as a website background.
- Do not crop reference screenshots into final assets. Rebuild artifacts as components or source/licence replacement imagery.
- Keep source files (PSD, AI, large PNG) outside `public/`; only optimized derivatives belong there.
- Record every added asset in `Docs/project/ASSET-INVENTORY.md` with source, licence, dimensions, and usage.

## Naming

Use lowercase kebab-case, descriptive, with dimensions or role when helpful:

```text
abdul-moiz-portrait.webp
about-brain-monochrome.webp
contact-film-01.webp
film-still-desert.webp
am-monogram.svg
```

Never use spaces, capitals, or ambiguous names such as `image1.png`, `final-final.png`, or reference filenames.

## Format matrix

| Asset | Format | Notes |
| --- | --- | --- |
| Portrait cutout | WebP or AVIF with alpha; PNG fallback | Preserve facial identity; no regeneration |
| Photographic scenes | AVIF/WebP | Provide 1× and 2×; target ≤250KB each |
| Project covers | AVIF/WebP | 16:10 or 16:9 source; provide 800/1200/1600 widths |
| UI artifacts | Real HTML/CSS/SVG components | Do not export screenshots |
| Logos/marks | SVG | Inline or `<img>`; optimize with SVGO |
| Film strip perforations/arcs/sparkles | SVG or CSS | Prefer code; keep crisp at all sizes |
| Grain/paper | SVG filter or small tiling WebP | Low opacity; avoid huge textures |
| Video | MP4 (H.264) + optional WebM | Poster required; muted, loop, playsInline; no autoplay with sound |
| 3D | R3F scene | No external model files unless justified; environment built from lightformers |

Size ceilings for a standard desktop view:

- Hero portrait: ≤450KB optimized.
- Any single scene image: ≤300KB.
- Project cover: ≤250KB.
- Texture tile: ≤150KB.
- Total initial image payload above the fold: ≤1.2MB.

## Transparency and the portrait

The supplied portrait `Docs/UI-images/Professional picture White BG 1 by 1.png` is **756×756 RGBA but fully opaque** — it has a white background, not an alpha cutout. The hero needs a cutout.

Approved policy:

1. Prefer a transparent PNG/WebP export supplied by the owner.
2. If a cutout must be produced, use a trusted local background-removal tool and manually review hair, ears, shoulders, and suit edges. Background removal is allowed; altering facial identity or generative retouching is not.
3. Until a clean cutout exists, use a controlled cream background panel or `mix-blend-mode: multiply` on the cream canvas. Do not place the opaque white rectangle over dark art or moving graphics.
4. Document the treatment and its limitation in `ASSET-INVENTORY.md`.

## next/image usage

```tsx
import Image from "next/image";

<Image
  src="/assets/portrait/abdul-moiz-portrait.webp"
  alt="Portrait of Abdul Moiz"
  width={1200}
  height={1200}
  priority
  sizes="(max-width: 768px) 90vw, 45vw"
  className="..."
/>
```

Rules:

- Always provide intrinsic `width` and `height`.
- Use `sizes` for responsive images; otherwise Next serves oversized files.
- Only the hero portrait may use `priority`. Everything else is lazy by default.
- Use `fetchPriority="high"` only for the LCP image.
- Do not use raw `<img>` for large raster assets.
- For decorative images, `alt=""`; for meaningful images, describe the content, not the file name.
- Preload only the LCP asset; do not preload every scene image.

## Composition techniques

### Current artifact treatments

- Code-built examples: `DevTerminal` (straight rounded `ink-950` window, system monospace only inside it, CSS/HTML only) and `DesignSpecimen` (rounded `cream-300` **monochrome** motion-design workspace frame: quiet dot-grid mat + inset hairline; `cream-50` vertical tool rail (pointer/pen/`T`/frame; active tool solid `ink-950` circle with `cream-50` glyph); dark `ink-950` rounded artboard with subtle radial sheen + concentric hairline ring holding oversized Inter 800 `A` (`cream-50`) + Instrument Serif italic `a` (`cream-200`) in a cream hairline selection box with four solid cream square handles; `cream-50` inspector panel with a `cream-100` easing-graph card (`M8 53 C24 53 32 11 92 11`, 0.7px 48% ink handle lines, ink anchor squares, cream/ink control circles, four-part pen nib at `translate(92 11)`), three layer rows (active `ink-950`/cream bars), a pill tone tray of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`) and the bottom-left `● Inter / Instrument Serif` caption; cream/ink/grey tokens only — no oxblood/sand accents, sparkle, image placeholder or identity card; CSS plus decorative inline SVG only, no raster image, canvas, monospace or new font). Build artifacts as HTML/CSS/SVG components, never exported screenshots.
- No glass cards, floating tool tiles, chrome/metal rings or R3F scenes in the current direction. The only `backdrop-filter` surfaces are the owner-approved scrolled header bar (`rgb(255 255 255 / 0.78)` + `blur(22px) saturate(1.25)`, opaque cream fallback under reduced transparency) and the static viewport edge-blur spans.
- Film strips: the Contact film band uses three graded colour stills (`contact-film-01/02/03.webp`) inside a CSS keyframe marquee (offscreen-paused, static wrapped row under reduced motion); do not ship a full film-strip PNG.

### Layering and masking

- Use `isolation: isolate` on scenes to control stacking.
- Prefer CSS masks and `clip-path` over exporting masked PNGs.
- Keep shadows separate from the asset so they can respond to layout.
- Use `object-fit: cover` with intentional focal points for portrait/photo crops; never squash.

## Missing-asset policy

If an asset is unavailable:

1. Stop and record it in `ASSET-INVENTORY.md` under "Missing / blocking".
2. Build the layout with a clearly provisional neutral treatment (typographic cover, flat tone, line placeholder).
3. Do not invent a project screenshot, client logo, testimonial, or photograph and present it as real.
4. Do not use an unrelated image from the references or the web without a recorded licence.
5. Ask the owner for the missing asset or approval to source a licensed alternative.

## Optimization workflow

- Resize to the largest rendered size ×2, then compress.
- Strip metadata.
- Convert photographs to AVIF/WebP with a quality around 70–82.
- Keep PNG only for transparency or crisp UI exports.
- Run SVGO on custom icons; remove editor metadata.
- Verify visual quality at 100% zoom on the cream canvas; watch for banding in gradients and halos on cutouts.
- Use `next build` and Lighthouse to confirm image payload and LCP.

## Licensing log

Every third-party raster/video asset must have:

- Source URL or owner.
- Licence (Unsplash, Pexels, public domain, commissioned).
- Attribution requirement, if any.
- Date downloaded.
- Local file path.

If the licence is unclear, do not use it.

## QA checklist

- [ ] All assets exist under `Client/public/assets/` with kebab-case names.
- [ ] No reference screenshots are shipped.
- [ ] Portrait treatment preserves the face and looks clean on cream.
- [ ] Every image has width/height and a correct `sizes`.
- [ ] Only the LCP image is prioritized.
- [ ] No image is stretched or unintentionally cropped.
- [ ] Filenames and licence records match `ASSET-INVENTORY.md`.
- [ ] Total initial image payload is within budget.
- [ ] SVG logos scale cleanly and have accessible labels when meaningful.
- [ ] Video is muted, has a poster, and does not autoplay with sound.
