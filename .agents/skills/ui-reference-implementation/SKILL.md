---
name: UI Reference Implementation
description: Recreate the portfolio's supplied UI reference screenshots with React and CSS at high visual fidelity, then compare and refine. Use when building or reviewing any section that has a reference image in Docs/UI-images.
---

# UI Reference Implementation

## Purpose

The references in `Docs/UI-images/` are compositions to reproduce, not mood boards. Implement the actual layout, type hierarchy, spacing, and artifacts with real components. Never place a full reference screenshot behind the page as a background.

## Source hierarchy

When instructions conflict, resolve in this order:

1. The owner's explicit section directions in the master brief.
2. This project's docs in `Docs/project/`.
3. The specific UI reference image.
4. General design taste.

Known, approved deviations:

- The projects reference shows tilted, overlapping cards. The owner requires **straight landscape cards** in a flat grid; remove the tilt, overlap and rail while keeping the editorial title block and oxblood-accented numbering.
- The references use placeholder brand details (`PEHNAVA`, `Munshi AI`, etc.). Do not present placeholder names as real projects or clients without owner confirmation.
- Reference chapter numbering is inconsistent (`01/04`, `03/04`, `04/04`, `05/06`). Normalise skill chapters to `01–04` unless the owner says otherwise.
- Reference navigation includes `Journal` but no journal content exists. Do not ship dead links.
- Reference buttons are dark pills; current direction uses **outlined, softly rounded controls** (10px radius, transparent fill, ink hairline border) that fill solid `oxblood-800` with `cream-50` text/icon on hover.
- Reference glass cards / chrome rings / tilted code windows / Photoshop panels are replaced by straight seated artifacts (`DevTerminal`, monochrome `DesignSpecimen` motion-design workspace illustration built from CSS + decorative inline SVG); glass is limited to the scrolled header bar and static viewport edge blur.

## Reference map

| Reference | Target | Reproduce faithfully | Allowed adaptation |
| --- | --- | --- | --- |
| `Hero-section-Asymetrical.png` | Desktop hero | Portrait right, stacked ABDUL/MOIZ left, orbit line, tool tiles, timeline, vertical credo | Real full-colour cutout portrait; single static `ink-950` curved horizon path covering bottom fade and joining the marquee; rotating badge; no card/parallax |
| `Hero-Section-symetrical.png` | Mobile/alternate hero | Portrait centered, name behind, symmetric orbit and tools | Mobile recomposition stacks name/copy → portrait → marquee |
| `about-section.png` | About | Editorial split, glass monoliths, code terminal, interests rail, stats, 01/02 | Implemented as Tool Orbit (owner brain + 14 monochrome logo medallions); no monoliths |
| `Developement-subsection.png` | Skill 01 Development | Copy left, code editor, glass slabs, React tile, stack bar, feature row | Implemented as straight `DevTerminal` (warm-ink window, verified stack transcript typed on scroll); no glass/React tiles/chrome ring |
| `Web-developement-subsection.png` | Skill 01 detail / alternate | Browser mockup, chrome ring, stack bar, terminal card, feature row | Use only if it strengthens Development; do not create a fifth category unless approved |
| `Visual-design-subsection.png` + owner motion-design vector references (conversation attachments, 24 Dec 2026; superseded by owner monochrome-only direction same day) | Skill 02 Visual Design | Aa poster, Photoshop panel, glass identity card, palette strip, chrome ring, pager; owner references add selection bounding box with square handles, pen nib, bezier curve with anchor/handle nodes, large cursor arrow, vertical tool rail (pointer/nib/T/square), stacked layers, rounded palette strips, landscape image placeholder, four-point sparkle, faint circular backdrop/construction lines | Rejected as too scattered/multi-colour; reconstructed as the restrained **monochrome** `DesignSpecimen` workspace (cream/ink/grey only; no oxblood/sand): dot-grid `cream-300` mat, `cream-50` tool rail with `ink-950` active-tool circle, dark artboard with sheen + hairline ring holding Inter `A` + Instrument Serif italic `a` in a cream hairline selection box with four cream handles, `cream-50` inspector with easing graph card (handles, curve, anchors, control circles, pen nib), three layer rows, four monochrome tone swatches, `● Inter / Instrument Serif` caption and outlined pointer cursor; one scrubbed scroll-parallel cursor narrative (pointer drags artboard → clicks `T` → stamps `Aa` → clicks layer row; pen draws graph); CSS + decorative inline SVG only; no Playfair, glass, chrome ring, raster image, sparkle, image placeholder, identity card or PEHNAVA; all other marks decorative |
| `Video-editing-subsection.png` | Skill 03 Video Editing | Film strip, edit bay, camera, Adobe tool tiles, feature row, pager | Currently provisional straight graded colour plate (`film-still-desert.webp`) with parallax/spotlight; await owner graphics/licence |
| `AI Filmmaking_ Cinematic Storytelling.png` | Skill 04 AI Filmmaking | Camera rig, cinematic still, prompt panel, AI tool chips, grade panel, pager | Currently provisional straight graded colour plate (`ai-still-tree.webp`) with parallax/spotlight; await owner graphics/licence |
| `Minimalist Portfolio Projects Showcase.png` | Projects | Sticky title block, filters, oxblood strip, arcs, dark cards, progress | **Straight cards in a flat grid; no tilt/overlap/rail**; real projects pending owner |
| `Cinematic Burgundy Portfolio Footer.png` | Contact + footer | Film strip, burgundy semicircle, monumental serif statement, link columns, socials | Contact doubles as closing footer: dark `ink-900` panel, mixed serif + bold sans headline, rotating dark badge, 46s film-still marquee, Explore/Connect columns, circular back-to-top; no separate footer |

## Workflow

### 1. Inspect, do not guess

- Open the full 1672×941 image and, if needed, make crops for the header, type block, artifact cluster, and footer.
- Record the reference's overall proportions: header height, left and right margins, column boundaries, type block width, portrait width, artifact cluster bounds.
- Note the focal point, the reading order, and the exact line breaks in display type.
- List every visible artifact and decide: code, SVG, raster asset, or WebGL.

### 2. Measure at reference scale

Use the reference canvas as the measurement frame:

- Reference: `1672 × 941` (16:9-ish).
- Header: approximately 100–105px tall; content starts around 180–220px.
- Page gutter: approximately 60–80px on desktop.
- Hero display name: roughly 200–230px cap height; the serif line is slightly smaller and overlaps the sans line's optical bounds.
- Body copy: 17–19px at reference scale, line-height approximately 1.5.
- Labels: 12–13px, tracking approximately 0.18em.
- Buttons: 48–56px tall, pill radius, 18–20px horizontal padding.
- Feature rows: 1px top rule, 64–90px tall, icon at left, label + sublabel stacked.

Convert to fluid CSS with a `clamp()` based on viewport width. Do not hardcode `1672px` layouts. Use percentages and grid fractions for positions.

### 3. Build the static composition first

- No animation until the static layout matches.
- Use real semantic text, not image text.
- Build artifacts as components: `CodeWindow`, `BrowserFrame`, `FilmStrip`, `IconTile`, `TechStackBar`, `PaletteCard`, `ProjectCard`.
- Use CSS modules for complex art-directed scenes; Tailwind utilities for layout and type. Keep tokens in `globals.css`.
- Preserve the reference's negative space. If a column feels empty, do not fill it with a card; adjust scale or alignment.
- For photographic artifacts, use licensed local assets and record them in `Docs/project/ASSET-INVENTORY.md`. If missing, use an obviously provisional neutral treatment and mark it, never a fake screenshot.

### 4. Compare at the reference viewport

Run the dev server and capture a screenshot at `1672 × 941` (or a 16:9 equivalent) with Playwright. Compare:

- Header alignment and nav spacing.
- Left/right margins and column widths.
- Display type line breaks and optical weight.
- Distance from label to headline, headline to body, body to CTA.
- Artifact cluster position and scale.
- Feature row alignment and pager position.
- Background value and accent placement.

Fix the largest discrepancy first. Repeat until the remaining differences are intentional (real asset substitution, accessibility, responsive needs).

### 5. Recompose for breakpoints

Check 1440, 1280, 1024, 768, 390, and 360. A reference layout is not acceptable if it only works at 1672px. Move rails below copy, reduce overlap, hide non-structural decoration, and adjust type scale. Do not reduce body copy below 16px.

### 6. Add motion last

Once static fidelity is approved, add motion following `.agents/skills/motion-engineering/SKILL.md`. Motion must not move the composition so far that the reference becomes unrecognisable.

## Fidelity checklist

- [ ] The full reference is not used as an image background.
- [ ] Display type is real text with the correct line breaks.
- [ ] Type hierarchy matches: label → display → italic emphasis → body → CTA.
- [ ] Header height, gutters, and column proportions are within a reasonable tolerance.
- [ ] The focal artifact cluster occupies the same relative area.
- [ ] Accent rules and dots land on the same grid lines.
- [ ] Buttons are outlined, softly rounded controls (10px radius, transparent fill, ink hairline border, real arrow icon; hover fills solid `oxblood-800` with `cream-50` text/icon), not solid dark pills.
- [ ] Background is cream, not white or grey.
- [ ] Shadows are soft and directional; artifacts stay matte/solid (glass only on the scrolled header bar and static viewport edge blur).
- [ ] Every artifact is code/SVG/licensed asset — no screenshot crops.
- [ ] All content is real or clearly marked provisional.
- [ ] The section is legible at 390px and 200% zoom.
- [ ] Reduced-motion mode preserves the composition.

## Common failures

- Turning a designed composition into a generic two-column section.
- Using `text-6xl` everywhere instead of a fluid display scale.
- Placing body copy inside glass cards.
- Replacing complex artifacts with flat rectangle placeholders without documenting them.
- Copying reference placeholder brands as if they were real.
- Matching colours by eye instead of sampling the reference.
- Adding motion before the static layout is accurate.
- Ignoring the reference's line breaks; they carry the composition.
