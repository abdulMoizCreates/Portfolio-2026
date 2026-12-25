---
name: Portfolio Art Direction
description: Preserve and extend the Abdul Moiz portfolio's editorial, cinematic art direction — typography, palette, composition, and section-specific visual identity. Use when designing, building, or reviewing any section, layout, visual treatment, or new component.
---

# Portfolio Art Direction

## Read first

Before making visual decisions, read:

1. `Docs/project/PROJECT-OVERVIEW.md`
2. `Docs/project/DESIGN-SYSTEM.md`
3. `Docs/project/ASSET-INVENTORY.md`
4. `Docs/project/PROJECT-RULES.md`
5. The relevant image in `Docs/UI-images/`

The references in `Docs/UI-images/` are the visual source of truth. This skill explains how to interpret them without turning the site into a template.

## North star

The portfolio is an **editorial film about a creative technologist**, not a developer résumé. It should feel like a printed warm-paper magazine that learned to move: cream paper, charcoal ink, oxblood accents, oversized mixed typography, straight seated artifacts (warm-ink terminal, cream motion-design workspace illustration), colour photography, and a single curved ink horizon.

Three qualities must coexist:

- **Swiss discipline** — grids, hairlines, generous whitespace, precise alignment.
- **Editorial expression** — asymmetric type compositions, italic serif interruptions, chapter numbering, dramatic scale contrast.
- **Cinematic atmosphere** — grain, soft directional light, film strips, a static viewport edge blur + warm radial vignette, shallow depth cues.

## Non-negotiable system

### Typography

- Primary: **Inter** for navigation, labels, body copy, and the large grotesque display words.
- Secondary: **Instrument Serif (italic)** for expressive headline fragments only.
- Never introduce a third display family. System monospace is permitted only inside the code/terminal artifact (`DevTerminal`); the `DesignSpecimen` workspace illustration uses Inter + Instrument Serif only plus decorative inline SVG marks in ink/cream.
- Display sans is tight and heavy: approximately `letter-spacing: -0.06em`, `line-height: 0.86–0.9`.
- Serif italic is large, low-contrast in usage, and never used for body copy.
- No micro-labels, overlines, counters or uppercase captions; navigation and buttons are sentence case. Functional numerals appear only in the Skills chapter index (Instrument Serif italic 01–04).

### Colour

Canonical tokens live in `Client/src/app/globals.css` and are documented in `Docs/project/DESIGN-SYSTEM.md`.

- Canvas: warm cream `#EDE6DE` family.
- Primary ink: near-black `#171412` family.
- Accent: muted oxblood `#4F1010` family.
- Neutrals: warm greys and sand.
- Glass: only the owner-approved scrolled header bar (translucent white + blur, with opaque cream fallback under reduced transparency) and the static viewport edge blur; never glass cards or panels.
- No blue, teal, purple, neon, or rainbow gradients. No second accent colour.

Burgundy is a punctuation mark: a vertical strip, a rule, one italic word, a progress fill, a small mark. It is never a large flat background except for a deliberate, single cinematic contact panel if the approved composition requires it.

### Surface and light

- Paper grain and subtle noise are global and very low opacity.
- Shadows are long, soft, physical, and low-contrast. No glow, no neon, no hard drop shadows.
- Surfaces are matte paper or solid ink: warm-ink terminal (`ink-950`), cream specimen frame (`cream-300`) with `cream-50`/`ink-950` cards, photographic plates with rounded corners. No glass cards, glass slabs, chrome rings or floating tiles.
- `backdrop-filter` is limited to the owner-approved scrolled header bar (`blur(22px) saturate(1.25)` over `rgb(255 255 255 / 0.78)`, opaque `cream-200` fallback under reduced transparency) and the static viewport edge blur; never build glass UI with it.

## Section identity matrix

Visual consistency comes from type, palette, and grid — not from repeating the same composition. Each scene must have a distinct dominant device.

| Section | Dominant composition | Signature device | Must not repeat |
| --- | --- | --- | --- |
| Hero | Asymmetric split: serif “I am” + two-line name + intro + outlined CTA left, full-colour cutout portrait right; symmetric stack on mobile | Single `ink-950` curved horizon rising from lower-left to right behind the portrait's lower-right covering its whole bottom fade and flowing into the ink disciplines marquee; rotating badge at portrait bottom-left | Glass cards, orbs/keylines, pointer parallax, other sections' artifacts |
| About | Split spread: serif lead + two-line mixed headline + body + 3-stat row left; Tool Orbit right | Owner-supplied warm-ink halftone brain (tone-aware screen baked into the WebP) inside one hairline circle, orbited by 14 upright monochrome tool-logo medallions on an 88s clockwise CSS track | Hero portrait/curve, glass plates |
| Skills — Web Development | Copy + straight seated artifact (figure left on desktop via even-chapter alternation) | Rounded `ink-950` `DevTerminal` window; truthful 141-character stack transcript typed on scroll with inline caret (system monospace only here) | Glass slabs, tilted code windows, other chapters' media |
| Skills — Visual Design | Copy left, artifact right on desktop (third chapter, odd child) | Rounded `cream-300` **monochrome** `DesignSpecimen` motion-design workspace illustration (cream/ink/grey tokens only — no oxblood/sand accents): quiet dot-grid mat + inset hairline; `cream-50` vertical tool rail (pointer/pen/`T`/frame; active tool solid `ink-950` circle with `cream-50` glyph); dark `ink-950` rounded artboard with subtle radial sheen + concentric hairline ring holding oversized Inter 800 `A` + Instrument Serif italic `a` inside a cream hairline selection box with four solid cream square handles; `cream-50` inspector panel with a `cream-100` easing-graph card (grid, handle lines, `M8 53 C24 53 32 11 92 11` curve, ink anchor squares, cream/ink control circles, four-part pen nib parked at the endpoint), three layer rows (active `ink-950`/cream bars) and a pill tone tray of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`); bottom-left `● Inter / Instrument Serif` caption; macOS-style pointer cursor (`ink-950` fill, `cream-50` outline, `17×24` viewBox); one scrubbed scroll-parallel cursor narrative builds it (pointer drags artboard open → clicks `T` → stamps `Aa` → locks selection → clicks layer row → layers/tones; pen draws graph handles, controls, curve and end anchor) | Raster image, canvas, monospace, oxblood/sand accents inside the specimen, sparkle, image placeholder, AM identity card, glass cards, chrome rings, Playfair, PEHNAVA, scattered multi-colour collage |
| Skills — Video Editing | Copy left / straight plate right on desktop | Straight landscape colour plate (`film-still-desert.webp`) with scrubbed parallax, pointer spotlight and hover colour warmth | Typographic artifacts, film-strip UI |
| Skills — AI Filmmaking | Copy left / straight plate right on desktop (fifth chapter, odd child) | Straight landscape colour plate (`ai-still-tree.webp`) with scrubbed parallax, pointer spotlight and hover colour warmth | Camera rigs, prompt chips, grade panels |
| Projects | Intro stack + flat grid of straight landscape cards | 16:10 covers, serif index numerals, pointer spotlight + gentle zoom/warmth; one honest pending-links note | Tilted/overlapping cards, horizontal rail |
| Contact | Full-bleed dark `ink-900` closing panel (doubles as footer) | Serif “Let's Create Something” + bold “Extraordinary.”, rotating dark badge, 46s film-still marquee, Explore/Connect columns, hairline bottom bar with circular back-to-top | Separate footer, other sections' artifacts |

If a new section is requested, assign it a new dominant device before coding. Do not default to a card grid.

## Composition rules

- Use a 12-column grid with a maximum content width of 1600px. Full-bleed media may escape the grid; text may not.
- Prefer a 7/5 or 6/6 split over centered symmetry, except for the contact statement.
- Let type overlap imagery only when contrast and legibility are controlled; never put small body text over a busy photo.
- Use hairlines and crosses to structure space, not as decoration on every edge.
- Keep one clear focal point per viewport. The portrait, the code stage, the film strip, and the project rail are focal points; do not compete with them using extra badges.
- Negative space is a material. A scene may be 45% empty if the type and artifact are strong.
- Align the baseline of labels and arrows with the grid, not with the visual mass of the artwork.
- Chapter numbers are allowed because these sections are genuinely sequential. Do not add numbered markers inside non-sequential lists.

## Project cards

The supplied project reference uses tilted, overlapping cards. The project owner explicitly overrides this: **project cards must be upright, straight, and legible.** Current implementation is a flat 3 → 2 → 1 column grid of straight 16:10 landscape cards; no tilt, overlap, rail or marquee. Keep the reference's editorial title block and oxblood-accented indexing, but never tilt or stack the cards.

## Responsive art direction

Do not shrink the desktop composition. Recompose:

- **Desktop (≥ 900px):** split spreads; Skills chapters alternate copy/artifact sides via DOM order; header shows full nav + outlined Contact button.
- **Tablet (640–899px):** Skills stack copy then artifact (board 4:3, terminal 16:10); projects 2 columns (third full width); header collapses to monogram + circular menu trigger.
- **Mobile (< 640px):** single column; Hero stacks name/copy → portrait with marquee below; Skills `DesignSpecimen` becomes a square 1:1 frame (`--design-panel-h: 58cqw`) with the tool rail, artboard and inspector raised to `top: 14.5cqw` (left 4.5 / 13 / 64.3cqw), caption at `bottom: 4.8cqw` and cursor rest at `top: 57.6cqw / left: 55.5cqw` (zero overlaps at 320px); terminal auto height; projects 1 column; Contact columns stack, badge hidden.
- All display type uses `clamp()`; never set a fixed desktop pixel size that overflows at 320–360px.
- Hide purely atmospheric elements when they cause clutter; keep structural linework only if it aids hierarchy.

## Anti-generic guardrails

Reject these unless the reference explicitly demands them:

- Repeated rounded cards with icon + heading + paragraph in every section.
- A single italic word in every headline as a formula. Use serif emphasis where the reference does, not everywhere.
- Floating blurred gradient blobs.
- Generic "Available for freelance" pill repeated in multiple sections.
- Glassmorphism applied to the whole page.
- Tilted project cards, overlapping illegible stacks, or carousels that hide content.
- Animated counters and skill percentages without real data.
- Stock "developer at laptop" imagery.
- Emoji as icons.
- Purple/blue AI gradients.

## Review test

Before approving a section, answer:

1. Could this section be lifted into another portfolio unchanged? If yes, it is not specific enough.
2. Does it share type, palette, and grid with the rest of the site? If not, it is off-system.
3. Is the composition distinct from the section above and below? If not, redesign it.
4. Is every decorative element doing structural or narrative work?
5. Does it still read at 390px wide and at 200% zoom?
6. Would the supplied reference be recognisable in the result, allowing for the documented deviations?
