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

The portfolio is an **editorial film about a creative technologist**, not a developer résumé. It should feel like a printed monochrome magazine that learned to move: warm paper, charcoal ink, oxblood accents, oversized typography, architectural linework, glass and chrome artifacts, and cinematic imagery.

Three qualities must coexist:

- **Swiss discipline** — grids, hairlines, generous whitespace, precise alignment.
- **Editorial expression** — asymmetric type compositions, italic serif interruptions, chapter numbering, dramatic scale contrast.
- **Cinematic atmosphere** — grain, soft directional light, film strips, glass monoliths, shallow depth cues.

## Non-negotiable system

### Typography

- Primary: **Inter** for navigation, labels, body copy, and the large grotesque display words.
- Secondary: **Instrument Serif (italic)** for expressive headline fragments only.
- Never introduce a third display family. Functional monospace inside code windows is allowed.
- Display sans is tight and heavy: approximately `letter-spacing: -0.06em`, `line-height: 0.8`.
- Serif italic is large, low-contrast in usage, and never used for body copy.
- Small labels are uppercase, 11–12px, wide tracking, Inter 500. Do not overuse them; they must mark real structure (chapter, field, status), not decorate every block.

### Colour

Canonical tokens live in `Client/src/app/globals.css` and are documented in `Docs/project/DESIGN-SYSTEM.md`.

- Canvas: warm cream `#EDE6DE` family.
- Primary ink: near-black `#171412` family.
- Accent: muted oxblood `#4F1010` family.
- Neutrals: warm greys and sand.
- Glass: neutral white/black translucency, never coloured glass.
- No blue, teal, purple, neon, or rainbow gradients. No second accent colour.

Burgundy is a punctuation mark: a vertical strip, a rule, one italic word, a progress fill, a small mark. It is never a large flat background except for a deliberate, single cinematic contact panel if the approved composition requires it.

### Surface and light

- Paper grain and subtle noise are global and very low opacity.
- Shadows are long, soft, physical, and low-contrast. No glow, no neon, no hard drop shadows.
- Glass is used for **physical artifacts** — a tablet, a card, a terminal panel, a floating tool tile. It is not a default card background for text.
- Chrome should read as real polished metal: high contrast, sharp specular bands, dark environment.
- Max two glass surfaces in one viewport. Backdrop blur should generally stay at or below 16px and only on small-to-medium surfaces.

## Section identity matrix

Visual consistency comes from type, palette, and grid — not from repeating the same composition. Each scene must have a distinct dominant device.

| Section | Dominant composition | Signature device | Must not repeat |
| --- | --- | --- | --- |
| Hero | Asymmetric type block left, portrait right; symmetric recomposition on mobile | Oversized name split between grotesque and italic serif, orbit line, floating tool tiles | About's glass monoliths, project cards |
| About | Horizontal editorial split, art stack centre-right, interests rail far right | Glass architectural monoliths + live code terminal | Hero portrait treatment, floating tool tiles |
| Development | Split copy left, dark code stage right | Real code window, stack bar, single React tile | Other skill scenes' collages |
| Visual Design | Type left, layered print/design artifacts right | Aa poster, glass identity card, palette strip, chrome ring | Video film strip, AI camera rig |
| Video Editing | Copy left, wide cinematic edit bay right | Curved film strip, edit timeline, camera | AI scene's prompt and grade panels |
| AI Filmmaking | Copy left, cinematic still and camera rig right | Prompt overlay, generation chips, grade panel | Video scene's Premiere interface |
| Projects | Sticky editorial title left, straight landscape rail right | Horizontal card rail, oxblood chapter strip, progress controls | Tilted cards, overlapping stacks |
| Contact | Centered-left monumental statement, film strip above/behind | Serif headline with oxblood italic, film strip, arc | Footer's link grid |
| Footer | Four-column editorial close | Nav columns, social circles, copyright rule | Contact's hero-scale statement |

If a new section is requested, assign it a new dominant device before coding. Do not default to a card grid.

## Composition rules

- Use a 12-column grid with a maximum content width of 1680px. Full-bleed media may escape the grid; text may not.
- Prefer a 7/5 or 6/6 split over centered symmetry, except for the contact statement.
- Let type overlap imagery only when contrast and legibility are controlled; never put small body text over a busy photo.
- Use hairlines and crosses to structure space, not as decoration on every edge.
- Keep one clear focal point per viewport. The portrait, the code stage, the film strip, and the project rail are focal points; do not compete with them using extra badges.
- Negative space is a material. A scene may be 45% empty if the type and artifact are strong.
- Align the baseline of labels and arrows with the grid, not with the visual mass of the artwork.
- Chapter numbers are allowed because these sections are genuinely sequential. Do not add numbered markers inside non-sequential lists.

## Project cards

The supplied project reference uses tilted, overlapping cards. The project owner explicitly overrides this: **project cards must be upright, straight, and legible.** Use landscape cards in a horizontal rail or marquee. Keep the reference's editorial title block, oxblood strip, thin arcs, and progress controls, but never tilt or stack the cards.

## Responsive art direction

Do not shrink the desktop composition. Recompose:

- **Desktop (≥1280px):** asymmetric hero, full art stacks, side rails.
- **Tablet (768–1279px):** reduce overlap; move rails below copy; keep large type but prevent collisions.
- **Mobile (<768px):** one dominant idea per screen. Hero becomes the symmetric reference (name behind portrait), icon tiles reduce to two, timeline stacks; skills scenes put the visual below the copy; project cards become 4:5 or 16:10 with one card per view; footer columns stack.
- All display type uses `clamp()`; never set a fixed desktop pixel size that overflows at 360px.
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
