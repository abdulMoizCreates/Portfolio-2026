# Design System — Portfolio 2026

**Status:** Canonical. Reflects the implemented editorial direction (updated 24 December 2026).  
**Sources:** `Docs/UI-images/` (section references) and `Docs/Inspirations/` (editorial art direction).  
**Implementation home:** `Client/src/app/globals.css` (tokens, shared classes), CSS Modules per section.

---

## 1. Design intent

- **Muted modernist editorial** — generous whitespace, oversized mixed typography, straight landscape media, no decorative clutter.
- **Editorial is not monochrome** — warm cream paper and ink typography carry the frame, but colour photography, the full-colour portrait and the oxblood accent supply the life. Never make the whole page black and white.
- **Restraint** — one accent, two typefaces, one grain overlay, very few labels. Remove anything that does not help the visitor read or navigate.
- **Soft geometry** — no square-shaped containers with sharp borders. Buttons are softly rounded outlined controls (10px radius), media plates and project covers have rounded corners, icon controls are circular; avoid square or sharp-cornered boxes.

---

## 2. Colour

### Core palette

| Token | Hex | Role |
| --- | --- | --- |
| `--cream-50` | `#F8F3EC` | Highest highlight, paper edge |
| `--cream-100` | `#F3ECE4` | Button text, light text on ink |
| `--cream-200` | `#EDE6DE` | **Canonical page canvas** |
| `--cream-300` | `#E4DAD0` | Media mat, inset panel |
| `--cream-400` | `#D8CCC0` | Deeper paper (palette reserve) |
| `--ink-950` | `#121010` | Deepest black (palette reserve) |
| `--ink-900` | `#171412` | **Canonical text / dark Contact surface** |
| `--ink-800` | `#1D1A18` | Secondary dark (reserve) |
| `--ink-700` | `#2A2724` | Header links, button hover |
| `--ink-600` | `#3A3632` | Body copy |
| `--ink-500` | `#55504B` | Secondary body text, metadata, small notes |
| `--grey-400` | `#8A827A` | Muted reserve |
| `--grey-300` | `#B5ACA2` | Disabled reserve |
| `--oxblood-900` | `#3E0D0C` | Accent shadow (reserve) |
| `--oxblood-800` | `#4F1010` | **Canonical accent** |
| `--oxblood-700` | `#5E1612` | Accent hover (reserve) |
| `--oxblood-600` | `#6E1C17` | Focus ring on cream |
| `--sand-500` | `#A98F78` | Warm reserve |
| `--sand-400` | `#C0AC95` | Warm reserve |

### Functional tokens

| Token | Value | Role |
| --- | --- | --- |
| `--line` | `rgba(23, 20, 18, 0.12)` | Hairlines on cream |
| `--focus` | `#6E1C17` | Focus ring on cream |
| `--focus-inverse` | `#F3ECE4` | Focus ring on dark |
| `--gutter` | `clamp(1.25rem, 4vw, 4.5rem)` | Page inset |
| `--section-y` | `clamp(4.5rem, 7vw, 8rem)` | Section rhythm |
| `--header-h` | `clamp(4rem, 4.8vw, 5.25rem)` | Fixed header height |
| `--max-width` | `1600px` | Max content width |
| `--display-serif` | `clamp(2rem, 4.4vw, 4.75rem)` | Shared serif support phrase scale (Instrument Serif italic) |
| `--display-about` | `clamp(2.6rem, 6.2vw, 6.25rem)` | Inter emphasis scale — About |
| `--display-skills` | `clamp(2.5rem, 5.7vw, 5.9rem)` | Inter emphasis scale — Skills chapters |
| `--display-projects` | `clamp(3rem, 8.4vw, 8.75rem)` | Inter emphasis scale — Projects |
| `--display-contact` | `clamp(2.35rem, 11.5vw, 9.5rem)` | Inter emphasis scale — Contact (largest) |
| `--section-clearance` | `clamp(1.25rem, 2.4vw, 2.5rem)` | Space below fixed header at section top |
| `--radius-media` | `12px` | Media plates and covers |
| `--radius-button` | `10px` | Buttons (`.btn`) |
| `--radius-pill` | `999px` | Skip link |

### Usage rules

- Canvas is **cream**, never pure white or neutral grey.
- Body text is `ink-600`; metadata, capability details and small notes `ink-500`; headlines and serif lead phrases `ink-900` at full opacity (never grey or translucent). On the dark Contact surface, both serif and sans display lines use `cream-50` at full opacity; body copy uses `cream-300`; notes/bottom bar use `grey-300`.
- Oxblood is an accent only: hero dot, selection, focus, link hover, mobile-menu emphasis. Roughly 3–7% of a viewport.
- No blue, teal, purple, green, neon, or multi-stop rainbow gradients.
- **Photography keeps its colour.** Plates use a light unifying grade (`saturate(0.72–0.82) sepia(0.08) contrast(1.03) brightness(0.96)`), lifting back toward full colour on hover for project covers.
- The **hero portrait is full colour, unfiltered**. Never grayscale the portrait.
- Dark surface is reserved for the closing **Contact** section only (flat `ink-900`, no gradients).

### Grain

- One fixed SVG `feTurbulence` overlay (`opacity: 0.032`, `mix-blend-mode: multiply`), `aria-hidden`, `pointer-events: none`.

### Viewport atmosphere

- **Artifact:** `Client/src/components/artifacts/ViewportAtmosphere.tsx` (static server component, no client JS), rendered in `layout.tsx` after page `{children}` and before `GrainOverlay`; `aria-hidden`, `pointer-events: none`. A premium motion-design-style optical frame, not a UI panel.
- **Edge blur (`.edgeBlur`, fixed, `z-index: 70`):** above page content, below fixed header (`80`), mobile menu (`75`) and vignette (`82`), so chrome stays crisp. Eight absolutely positioned spans — two per viewport edge (`top`, `bottom`, `left`, `right` × `wide`, `core`) — apply transparent `backdrop-filter` blur with mask gradients fading toward the centre. No fill, border, tint or card: it reads as depth-of-field at the viewport perimeter, not glass.
  - Wide skirt: `blur(3px)`; top height `clamp(2.5rem, 6.5vh, 5rem)`, bottom height `clamp(1.9rem, 5.25vh, 4rem)`, side width `clamp(1.65rem, 4vw, 5rem)`.
  - Core band: `blur(7.5px)` top (`clamp(1rem, 2.25vh, 1.7rem)`), `blur(6.25px)` bottom (`clamp(0.75rem, 1.65vh, 1.3rem)`), `blur(7px)` on left/right (`clamp(0.6rem, 1.4vw, 1.45rem)`).
  - Masks are linear gradients from `#000` at the edge to transparent, mirrored per edge: wide skirt `0.76 @ 34% → 0.28 @ 70%`; core `0.84 @ 42%` (top/bottom) and `0.82 @ 44%` (sides). The wide skirt's outer tail fades quickly so body copy in the gutter stays crisp, while full-bleed art, the hero marquee edge and content crossing the viewport edge pick up a soft cinematic falloff; the wide skirt + core stack creates a progressive depth-of-field gradient.
- **Vignette (`.vignette`, fixed, `z-index: 82`):** warm ink radial falloff above sections, header and menu, below `ScrollProgress` (`86`), grain (`90`) and skip link (`200`): `radial-gradient(ellipse farthest-corner at 50% 46%, transparent 33%, rgb(23 20 18 / 0.05) 56%, rgb(23 20 18 / 0.12) 78%, rgb(18 16 16 / 0.235) 100%)`. Deepened again toward the centre and corners; photographic ink-only falloff — no extra hues.
- **Preferences:** static (no animation or transitions). Under `prefers-reduced-transparency: reduce`, `.edgeBlur` is `display: none` and the vignette softens to `opacity: 0.6`; under `prefers-reduced-motion: reduce`, both remain visible and static.
- **Glass rule:** `backdrop-filter` is used by the transparent viewport edge blur and the owner-approved scrolled header bar (`rgb(255 255 255 / 0.78)`, `blur(22px) saturate(1.25)`, drop shadow `0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline). Do not reuse backdrop blur to build any other glass panels or tiles. Under `prefers-reduced-transparency: reduce`, the edge blur hides, the vignette softens, and the scrolled header falls back to opaque `cream-200` with no blur.

---

## 3. Typography

### Families

- **Inter** — everything structural: oversized display emphasis words, section headings, navigation, body, buttons, metadata. Weights 400–800. CSS variable `--font-inter`.
- **Instrument Serif** — italic expressive support only: lead-in phrases, supporting headline lines, monogram, chapter numerals, project indexes, one menu link. Weight 400. CSS variable `--font-editorial` (mapped to Tailwind's `--font-serif`).
- No third display family. System monospace only inside code/terminal artifacts (currently the Skills Web Development terminal, `DevTerminal`); the Visual Design `DesignSpecimen` uses Inter + Instrument Serif only (its decorative workspace vector marks are inline SVG in monochrome ink/cream/grey with no new font). No new font dependency.

### Emphasis rule (core to the direction)

1. **Important words** are **bold, monumental, Inter sans** (`font-weight: 800`, tight tracking). Each non-hero section has its own larger Inter emphasis scale (`--display-about`, `--display-skills`, `--display-projects`, `--display-contact`) so the page builds in typographic drama toward Contact instead of repeating one size.
2. **Supporting phrases** are **elegant italic Instrument Serif** at the shared, clearly smaller `--display-serif` scale — a refined counterpoint above/below the bold sans.
3. **Body paragraphs** are plain, highly readable Inter sans.

Examples in the live page:

| Section | Instrument Serif italic (support) | Bold Inter sans (emphasis) |
| --- | --- | --- |
| Hero | “I am” | “Abdul Moiz.” |
| About | “on a creative journey.” | “A curious mind,” |
| Skills | “From logic to” / “Visual” / “Video” / “AI” | “Reality.” / “Design” / “Editing” / “Filmmaking” |
| Projects | “My” | “Projects” |
| Contact | “Let's Create Something” | “Extraordinary.” |

### Type roles

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero name | Inter | `clamp(4rem, 10.2vw, 10.25rem)` | 800 | 0.82 | -0.065em |
| Hero lead (“I am”) | Instrument Serif italic | `clamp(1.85rem, 3.2vw, 3rem)` | 400 | 1.0 | -0.01em |
| Supporting display serif | Instrument Serif italic | `var(--display-serif)` `clamp(2rem, 4.4vw, 4.75rem)` | 400 | 0.95–1.0 | -0.01em |
| About display sans | Inter | `var(--display-about)` `clamp(2.6rem, 6.2vw, 6.25rem)` | 800 | 0.9 | -0.058em |
| Skills display sans | Inter | `var(--display-skills)` `clamp(2.5rem, 5.7vw, 5.9rem)` | 800 | 0.88 | -0.058em |
| Projects display sans | Inter | `var(--display-projects)` `clamp(3rem, 8.4vw, 8.75rem)` | 800 | 0.86 | -0.058em |
| Contact display sans | Inter | `var(--display-contact)` `clamp(2.35rem, 11.5vw, 9.5rem)` | 800 | 0.86 | -0.058em |
| Section lead phrase (“About me”) | Instrument Serif italic | `clamp(1.45rem, 2.1vw, 2rem)` | 400 | 1.0 | -0.01em |
| Stat value | Inter | `clamp(2.2rem, 3.6vw, 3.6rem)` | 800 | 1.0 | -0.05em |
| Card title | Inter | `clamp(1.5rem, 1.85vw, 2.05rem)` | 700 | 1.06 | -0.04em |
| Body | Inter | `clamp(1rem, 1.08vw, 1.125rem)` | 400 | 1.65 | 0 |
| Capability title | Inter | `1rem` | 600 | 1.4 | -0.01em |
| Capability detail / meta | Inter | `0.875–0.9375rem` | 400 | 1.4–1.5 | 0 |
| Navigation | Inter | `0.875–0.99rem` | 400 | 1 | 0 |
| Button | Inter | `1rem` | 500 | 1.2 | 0, sentence case, outlined, 10px radius |

### Type rules

- One serif-italic supporting phrase per headline; emphasis words are always sans-bold. Hero keeps its own fixed scale; each non-hero section gets a distinct Inter emphasis scale (About → Skills → Projects → Contact grows larger), always well above its serif support line.
- Body copy is Inter, max ~46ch (hero ~36ch), `text-wrap: pretty`. Serif lead phrases and display lines are full-ink/full-cream at 100% opacity.
- No micro-labels, overlines, counters, chapter numbers or uppercase captions; buttons and navigation are sentence case. (The Skills index numerals and project card indexes are functional navigation/metadata in Instrument Serif italic.)
- Do not set Instrument Serif for body copy longer than one line.
- Display line-height stays ≤ 0.98; keep descender clearance (`padding-bottom`/negative margin) on serif display lines so italic tails are not clipped.
- Mobile: scales use `clamp()`; never let the hero name or Contact emphasis word overflow at 360px.

---

## 4. Spacing and layout

- 4px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64`.
- Section vertical rhythm `--section-y`; stacked mobile sections tighten to `clamp(3.5rem, 12vw, 4.5rem)`.
- Container max width 1600px, centred, with `--gutter` padding.

### Section compositions

| Section | Composition |
| --- | --- |
| **Hero** | Full-height two-column split: serif “I am” + oversized two-line name + intro + outlined CTA/text link on the left; enlarged full-colour cutout portrait on the right standing directly on the cream canvas, backed by a single `ink-950` curved horizon sweep (one quadratic path entering from the lower-left and rising to the right) behind its lower-right; the ink covers the portrait's entire bottom fade and flows into the ink disciplines marquee at the bottom edge (rotating badge anchored at its bottom-left). No container card and no pointer parallax. A full-bleed ink disciplines marquee (Web Development · Visual Design · Video Editing · AI Filmmaking · Creative Technologist) closes the viewport. Stacks on mobile as name → copy → portrait, with the marquee below. |
| **About** | Split spread: serif lead, two-line mixed headline, body and 3-stat row on the left; right holds the Tool Orbit — an owner-supplied warm-ink monochrome halftone brain with a tone-aware halftone print screen baked into the image inside a single hairline circle (`38%` radius), orbited by 14 upright monochrome logo medallions (single-colour ink marks in circular cream halos) that counter-rotate against an 88s clockwise track. No manual pause control; no glass, cards or gradients. On phones ≤ 639px the orbit stage runs full-bleed between padded copy and stats. |
| **Skills** | A four-column chapter index (01–04; sticky below the header on desktop with an opaque cream backdrop extended across the gutters and above the index, static in-flow on mobile) heads four alternating chapters (copy left / visual right, then reversed). Chapters are isolated one-per-screen: on desktop each chapter has viewport-scale `min-height: calc(100svh - var(--header-h) - 7rem)` with vertically centred content and `scroll-margin-top: calc(var(--header-h) + 5.65rem)`; below 900px chapters stack with `padding-top: clamp(3.25rem, 10vw, 5rem)`, `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)` and `scroll-margin-top: calc(var(--header-h) + 1.25rem)`, so previous chapter content clears the viewport when an anchor lands. Each has serif lead + bold focus word, body, and a three-row capability list (bold Inter title + muted detail). Web Development uses a straight rounded `ink-950` terminal window (`DevTerminal`, 5:4 desktop, 16:10 ≤ 899px, auto height ≤ 639px) whose system-monospace transcript types in on scroll (cream keywords, oxblood-tinted `$` prompt, warm title dots, inline caret). Visual Design uses a straight code-built **monochrome** motion-design workspace (`DesignSpecimen`: `cream-300` frame with a faint dot-grid mat, 5:4 ≥ 900px, 4:3 640–899px, 1:1 ≤ 639px) — a vertical `cream-50` tool rail (pointer/pen/`T`/frame; active tool a solid `ink-950` circle with `cream-50` glyph), a dark `ink-950` rounded artboard with subtle radial sheen and concentric hairline ring holding oversized Inter 800 `A` (`cream-50`) + Instrument Serif italic `a` (`cream-200`) inside a cream hairline selection box with four solid cream square handles, a `cream-50` inspector panel with an easing graph card (`cream-100`; 0.7px 48% ink handle lines, 1.3px ink bezier `M8 53 C24 53 32 11 92 11`, ink anchor rects, cream/ink control circles, cream/ink pen nib parked at the endpoint), three stacked layer rows (active row `ink-950`/cream bars, inactive `cream-100`/ink bars) and a pill tone tray of four monochrome circles (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`), the bottom-left `● Inter / Instrument Serif` caption, and a pointer cursor that drags the artboard open, switches the tool, clicks the `Aa` glyph positions and the first layer row while a pen cursor draws the graph; one scrubbed ScrollTrigger timeline builds it in a scroll-parallel narrative while every element remains contained. No oxblood, sand or multi-colour accents inside the specimen. The other two chapters keep one straight landscape colour plate each (Video Editing, AI Filmmaking) with pointer spotlight and hover colour warmth. |
| **Projects** | Intro stack: serif “My” + bold “Projects”, supporting sentence below, then three straight 16:10 landscape cards in a flat grid with index numeral, title, subtitle, summary and one meta line. A single “Project links are coming soon.” note closes the section while destinations are pending. |
| **Contact** | Full-bleed dark ink closing panel: rotating dark badge at top-right, two-line display headline (serif “Let's Create Something” + bold sans “Extraordinary.”), supporting sentence, Explore and Connect columns, a full-width slow film-still marquee (three graded city stills) and a hairline bottom bar with circular back-to-top control. On very narrow phones the serif line may wrap naturally. |

### Rules

- Every section has a distinct composition; no repeated card grid or floating-object arrangement.
- Project cards stay straight — never tilt, rotate or overlap.
- Show whitespace; do not fill empty space with decorative cards.
- On tablet (≤ 899px) Skills stacks copy then artifact/plate with generous per-chapter separation (bottom padding ≥ anchor offset); the chapter index becomes a static in-flow row. Projects becomes two columns with the third card full-width, then one column ≤ 639px.

---

## 5. Components

### Buttons (`.btn`)

- Outlined rounded shape (`border-radius: var(--radius-button)` = `10px`; never a sharp-cornered rectangle), transparent fill, `1px solid color-mix(in srgb, var(--ink-900) 36%, transparent)` border, ink Inter 500 `1rem`, sentence case, no letter-spacing, min-height `3rem`, padding `0.85rem 1.4rem`.
- Arrow icon 16px; on hover the button fills solid `oxblood-800` with `cream-50` text, the border shifts to `oxblood-800`, and the arrow translates 3px up-right (220ms ease).
- Active scales to 0.985. Focus uses the global 2px oxblood ring with 3px offset.
- Header Contact button uses the same outlined style at compact height (`2.75rem`).

### About tool orbit medallions

- Each token is a borderless circular medallion: `background: var(--cream-200)` (same as canvas, so the halo only masks the ring hairline behind it), single-colour ink icon (`color: var(--ink-900)`) at `58%` of the medallion, no visible text label.
- Medallion size (`--token-size`): `2.5rem` (40px) base; `2.25rem` (36px) at 640–899px; `clamp(1.8rem, 1.5rem + 1.5vw, 2.1rem)` at ≤ 639px (28.8px at 320px → 33.6px at 639px). Logo box ≈ 23.2px desktop, 20.9px tablet, 16.7–19.5px phones.
- Icons: `components/artifacts/ToolLogos.tsx` holds 14 inline 24×24 Simple Icons paths (single `currentColor` fill, monochrome ink) keyed by exact tool label — JS, React, Node, Next, Docker, MongoDB, Premiere Pro, After Effects, Blender, Lightroom, Photoshop, Illustrator, Claude, GPT (OpenAI knot mark). Unknown future tools fall back to a neutral four-point ink mark until a path is added. Brand colours are never used; no second icon library dependency.
- Tokens are evenly spaced around the ring (`360 / count`, half-step offset so no mark sits dead top/bottom in the initial frame), so the compact circles stay clear at every rotation. Accessible names live in the sr-only family/tool list; track and logos are `aria-hidden`.

### Shape rule

- **No square-shaped containers with sharp borders.**
- Media plates, project covers and the `DesignSpecimen` frame: `border-radius: var(--radius-media)` (12px) with `overflow: hidden`; inner specimen surfaces use fluid rounded corners (`--design-radius` `clamp(10px, 1.5cqw, 18px)`, `--design-card-radius` `clamp(8px, 1.05cqw, 13px)`).
- Icon controls (social buttons, menu trigger): circular (`border-radius: 50%`).
- Buttons (`.btn`): `border-radius: var(--radius-button)` (10px), transparent fill, 1px ink-mix border; hover fills solid `oxblood-800` with `cream-50` text and `oxblood-800` border.
- Skip link: `border-radius: 999px`.
- Any container that does not need a border should not have one.

### Navigation

- Fixed header; transparent over the hero. Once scrolled past `24px`, it becomes a translucent-white frosted bar (`background: rgb(255 255 255 / 0.78)`, `-webkit-backdrop-filter` / `backdrop-filter: blur(22px) saturate(1.25)`, soft drop shadow `0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline) so scrolling content is blurred beneath the nav and cannot visually collide with its links; the shadow (no outline) provides the separation edge. While the mobile menu is open (`data-menu-open="true"`), the header returns to transparent with no blur; under `prefers-reduced-transparency: reduce`, the scrolled header falls back to opaque `cream-200` with no blur. After leaving the Hero on downward scroll it tucks above the viewport (`translateY(calc(-100% - 2px))`, `380ms cubic-bezier(0.22, 1, 0.36, 1)`) and returns on upward scroll or when a pointer enters the top `32px` zone; it also stays visible while the pointer is over the visible header, keyboard focus is inside it, or the mobile menu is open. Hidden state is `inert` + `pointer-events: none`; deep links/reloads mid-page start visible until the next downward scroll.
- Left: Instrument Serif “AM” monogram. Centre: Work / About / Skills / Contact with an animated underline on hover/active. No nav link is active on the hero; the underline follows the section in view. Right: outlined **Contact** button (same `.btn` style at compact height) linking to `#contact`.
- ≤ 900px: monogram + circular outlined menu button on the right (Menu icon → X when open; hover fills the circle solid `oxblood-800` with a `cream-50` icon); the desktop nav and Contact button hide.
- Mobile menu: full-screen cream overlay, oversized bold sans links (Contact in Instrument Serif italic), closing line and primary button. Traps focus, closes on Escape, returns focus to the trigger.

### Media plates

- Rounded corners (`--radius-media`, 12px), `cream-300` mat, `next/image` cover fill. Applied to the two remaining Skills photographic plates (Video Editing, AI Filmmaking), Project covers and Contact film stills.
- Subtle graded colour filter; images inside overflow-hidden figure wrappers with a slow vertical parallax scrub (disabled for reduced motion).
- Captions are removed; `alt` text carries meaning for assistive tech.

### Skills motion-design workspace (`DesignSpecimen`)

- `DesignSpecimen` (`components/artifacts/DesignSpecimen.tsx` + `.module.css`) fills the Visual Design chapter with a restrained, **monochrome-only**, code-built motion-design workspace illustration — no raster image, canvas, monospace or new font dependency; every coloured accent of the earlier version (oxblood selection/active tool/palette, sand layers, sparkle, image placeholder, identity card) is removed. Decorative vector shapes are inline SVG/CSS only (graph curve/handles/nodes/pen nib, cursor arrow, tool-rail icons). The specimen itself uses only warm cream/ink/grey site tones (`cream-50`, `cream-100`, `cream-200`, `cream-300`, `ink-500`–`ink-950`, `grey-400`); no oxblood or sand inside the frame.
- Frame: rounded `cream-300` (`#E4DAD0`) mat (`--radius-media` 12px, soft shadow, `overflow: hidden`), 5:4 at ≥ 900px, 4:3 at 640–899px, 1:1 at ≤ 639px; internal sizing uses container query units (`cqw`) with `clamp()` floors; `isolation: isolate`. The stage carries a quiet dot-grid mat (`radial-gradient` dots at 9% ink, `clamp(11px, 2.5cqw, 24px)` pitch, radially masked so it fades toward the edges) and a 1px inner inset hairline (`stage::after`), so the pieces read as one surface.
- Scene (monochrome, soft paper shadows on a `cream-300` ground):
  - **Tool rail** (`.toolbarPos` top 8.4cqw / left 5cqw): vertical `cream-50` pill with four tools — pointer, pen nib, `T`, rounded frame square. Active tool is a solid `ink-950` circle with `cream-50` glyph; inactive icons `ink-500`. Pointer is active at rest; the timeline swaps the highlight to `T` while the `Aa` is stamped and back to pointer as the layer stack appears.
  - **Artboard** (`.artboardPos` top 8.4cqw, left 12.2cqw, width 47cqw, height `--design-panel-h: 47.94cqw`): dark `ink-950` rounded panel (`--design-radius` `clamp(10px, 1.5cqw, 18px)`) with subtle radial sheen (`radial-gradient(120% 110% at 22% 10%, ink-800, ink-950 58%)`), 1px 7% cream inset hairline, and a concentric hairline ring clipped into the top-right corner (36cqw diameter, 11%/7% cream lines). A separate shadow layer sits behind the clip layer so the artboard can be dragged open via `clip-path: inset(0% 100% 100% 0%) → inset(0%)` without shadowing the hidden area.
  - **Type specimen**: oversized `Aa` (`font-size: 29.5cqw`, line-height 0.74, centred) — Inter 800 `A` in `cream-50` with slight negative tracking and Instrument Serif italic `a` in `cream-200` tucked at `margin-left: -0.075em`. Inside the artboard, the `cream-50` hairline selection box (72% opacity, 0.45cqw radius, inset -2.6cqw top / -2.1cqw right / -2.2cqw bottom / -2.2cqw left) carries four solid `cream-50` square handles (`clamp(6px, 1.25cqw, 11px)`, 0.22cqw radius) at its corners.
  - **Inspector** (`.inspectorPos` top 8.4cqw, left 62.6cqw, width 32.2cqw, height equal to the artboard panel): `cream-50` rounded panel (same radius/height as the artboard, inset hairline, soft shadow) containing, top to bottom: an easing-graph card (`cream-100`, inner radius `--design-card-radius` `clamp(8px, 1.05cqw, 13px)`) with SVG `viewBox="0 0 100 64"`, `overflow: visible` — hairline grid (`M8 11 H92 M8 32 H92 M8 53 H92 M8 11 V53 M50 11 V53 M92 11 V53`), two handle lines `M8 53 L24 53` / `M92 11 L32 11` (0.7px, 48% ink), the cubic curve `M8 53 C24 53 32 11 92 11` (1.3px `ink-950`, round caps, no `vector-effect`), two ink anchor squares (`3.2 × 3.2`, rx 0.6 at `6.4,51.4` and `90.4,9.4`), two `cream-50`/ink control circles (r 1.8 at `24,53` and `32,11`) and the four-part cream/ink pen nib (`band/body/dot/slit`, drop-shadow) parked at the curve endpoint via `transform="translate(92 11)"`; a hairline rule; three stacked layer rows (active first row `ink-950` with thumb/track/bar/dot in cream; inactive rows `cream-100` with ink thumb/bar at 54% / 68% / 42% widths); a hairline rule; and a pill tone tray (`cream-100`) of four monochrome swatches — `ink #121010`, charcoal `#3A3632` (`ink-600`), grey `#8A827A` (`grey-400`), cream `#E4DAD0` (`cream-300`, inset hairline) with the hex value as a `title`.
  - **Caption** (bottom 4.4cqw, left 5.2cqw): small monochrome `● Inter / Instrument Serif` caption (Inter 500, `ink-500`, `clamp(0.62rem, 1.15cqw, 0.76rem)`, `ink-900` dot).
  - **Pointer cursor** (`.cursorRest` top 46.8cqw, left 54.8cqw, width `clamp(1.35rem, 5.4cqw, 3.1rem)`, `transform-origin: 24% 18%`): macOS-style `ink-950` arrow with 1.7px `cream-50` outline and soft drop shadow (`viewBox="0 0 17 24"`, tip hotspot `(4, 4.2)` so clicks land on the tip), moving inside a full-stage `cursorTrack` layer driven in stage percentages measured from the resting hotspot.
- Motion (one scroll-parallel narrative idea): a single scrubbed GSAP timeline (`trigger` root; start `top 88%` desktop / `top 92%` tablet+mobile; end `top 40%` desktop / `top 56%` tablet+mobile; `scrub: 0.4`; default `ease: "none"`; total length 1.60s). Two cursors narrate the build as the visitor scrolls: the pointer enters, presses and drags the artboard open (clip-path + shadow), releases, clicks the `T` tool (highlight swaps), clicks the sans stamp point (Inter `A` lands), clicks the serif stamp point (serif `a` slides in while the selection box fades in and the four handles pop), then clicks the first layer row (rows unfold, tone dots pop, tool returns to pointer, pointer returns to its rest beside the artboard) — in parallel the pen cursor enters the inspector graph, draws both handle lines, pops the control circles, draws the easing curve while riding its tip via `getPointAtLength`, and places the end anchor. Reverse scrolling reverses every phase.
- Reduced motion / no-JS: the timeline is never created and all scene parts render statically complete in their final positions (artboard unclipped with shadow, `Aa` complete, selection + handles on, full graph with pen parked at `translate(92 11)`, layers and tones visible, pointer active, zero inline animation styles).
- Responsive: desktop Visual Design is copy left / artifact right (chapter 3, odd child); ≤ 899px stacks copy then illustration; ≤ 639px square 1:1 frame with `--design-panel-h: 58cqw`, shifted rail/artboard/inspector (`top: 14.5cqw`; left 4.5 / 13 / 64.3cqw; inspector width 31.5cqw), caption at `bottom: 4.8cqw`, cursor rest at `top: 57.6cqw / left: 55.5cqw`; verified 320–2560.
- Accessibility: root `<figure role="img" aria-label="Monochrome motion-design workspace illustration: a pointer cursor drags out a dark artboard holding an oversized Aa type specimen in Inter and Instrument Serif, selected inside a bounding box with four corner handles; a vertical tool rail sits beside it; an inspector panel holds an easing graph whose bezier handles, anchor points and curve are drawn by a pen cursor, three stacked layer rows and four tonal swatches; a caption reads Inter / Instrument Serif.">`; inner stage `aria-hidden="true"`; zero focusable children; no manual motion controls.

### Shared primitives

- **Scroll progress bar (`ScrollProgress`)** — fixed 3px oxblood hairline along the top edge (`z-index: 86`, `pointer-events: none`, `aria-hidden`), tracking document scroll via `transform: scaleX`.
- **Marquee (`Marquee`)** — horizontal band in two variants: `band` (ink surface, cream text, border hairlines — used for Hero disciplines) and `film` (transparent on the dark Contact panel — used for city stills). No manual controls; automatic offscreen pause, sr-only description, reduced-motion static wrapped row.
- **Rotating badge (`RotatingBadge`)** — circular typographic seal (`textPath` + four-point star center, `aria-hidden`), light on cream / dark on ink, 26s rotation, static under reduced motion. Max two per viewport (Hero portrait bottom-left, Contact panel).
- **Hero portrait composition** — enlarged full-colour, unfiltered cutout portrait standing directly on the cream canvas, backed by a single static inline SVG (`viewBox="0 0 600 600"`, absolute `inset: 0`, `z-index: 0`, `overflow: visible`, `pointer-events: none`) inside the square portrait figure. One child only: `.graphicField` — a solid `ink-950` closed path `M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z`, a single smooth quadratic horizon with no straight walls, corners or secondary shapes. It enters from the lower-left and rises to a low, trimmed crest on the right (rim `y=529.94` at `x=0`, `y=377.91` at `x=553`, `y=371.46` at `x=600`; crest `y≈354.02` at `x≈875.70`; end `y=550` at `x=1800`), spans `x=-1200..1800` (past the right viewport edge on desktop and 4K) and extends down to `y=2800` into the ink marquee. It covers the entire portrait bottom fade (fade spans 90%–100% / `y=540–600`). The graphic is anchored to the portrait figure so it scales at every breakpoint. Portrait (`z-index: 1`) sits above the graphic; copy gets `position: relative; z-index: 2` as an overlap safeguard; the rotating badge sits anchored to the portrait's bottom-left (`z-index: 2`, over the shoulder/ink sweep); the marquee is a later z-index-1 sibling that paints over the bottom. The portrait alone fades into the ink across its bottom 10%; the single-path graphic is static with no animation. No container, background card, shadow or pointer parallax.

### Project cards

- Straight 16:10 cover, index numeral (`01 / 03`), title, subtitle, summary, one meta line (`year · role`).
- Hover: soft-light pointer spotlight over the cover, gentle image zoom (`scale 1.04`) with warmth toward full colour, index tinting oxblood.
- Title becomes an underlined link only when a verified `href` exists; until then the section shows one pending-links note.

### Footer / Contact

- Disabled circular social buttons stay visible but inert while URLs are pending; a short note says links are coming soon.
- Film stills marquee uses `alt=""` because the group is labelled and described in sr-only text; the three stills are colour-graded, rounded 3:2 plates.
- No forms; email remains pending owner input.

---

## 6. Motion

- GSAP + ScrollTrigger + SplitText + `@gsap/react`; one Lenis instance; `useGSAP` per section with `gsap.matchMedia()`; offscreen-paused CSS marquees, rotating badges and About tool orbit with no manual pause controls. Full specification in `Docs/project/ANIMATION-GUIDELINES.md`.
- **Headings only:** Hero, section, card-title and Contact-subheading headings split to words/chars and focus in from blurred, slightly low, transparent (`filter: blur()`, `y`, `opacity`) to sharp in place. No entrance animation on copy, buttons, stats, cards, notes or image plates.
- **Hero:** blur-in name on load; magnetic CTA button; 36s disciplines marquee. Portrait is static (no parallax).
- **About:** heading blur reveal; 88s clockwise tool orbit (upright counter-rotated monochrome logo medallions, offscreen-paused, static upright under reduced motion); stat counters. No plate parallax.
- **Skills / Projects:** Skills sticky chapter index with scroll-spy and isolated per-chapter spacing; scroll-scrubbed keyword typing in the Web Development `DevTerminal` (scroll-driven, reversible, reduced-motion static complete, no caret); scroll-scrubbed monochrome Visual Design `DesignSpecimen` workspace (single timeline, `scrub: 0.4`, pointer drags artboard open → clicks type tool → stamps `Aa` + selection/handles → clicks layer row → layers/tones unfold; pen cursor enters graph → handle lines → control points → draws easing curve with pen riding the path → end anchor; reduced-motion/no-JS static complete); plate image scrub parallax for the two remaining photographic Skills plates (Video Editing, AI Filmmaking) and pointer spotlight hovers on those plates and Project covers.
- **Contact:** 46s film-still marquee; rotating dark badge.
- **Global:** 3px oxblood scroll progress bar; header scroll state (transparent → frosted translucent-white glass bar with drop shadow and no outline; opaque cream fallback under reduced transparency), auto-hide/near-top reveal and active-link underline follow scroll/pointer listeners (`380ms` slide, instant snap under reduced motion).
- **Tokens:** micro 180–260ms; heading reveals 0.5–0.9s with `power3.out`; counters 1.25s; ambient 26s; marquees 36–46s linear; tool orbit 88s linear; DesignSpecimen scrub `0.4` with a 1.60s narrative timeline (0.08–0.52s phases; 0.34s easing-curve draw). No bounce, elastic or overshoot (small `back.out` pops on selection handles, graph anchor/control nodes, layer tones and the tool click inside the scrubbed timeline only).
- **Reduced motion:** all content renders in final state — no Lenis (native anchors), no split chars, no parallax/counters/marquee animation/badge spin/tool-orbit rotation/terminal typing (full transcript shown without caret)/DesignSpecimen timeline (complete static workspace illustration); static marquee row remains complete and the tool orbit stays upright. No WebGL scene is mounted.

---

## 7. Accessibility

- One `<h1>` (hero); each section has an `<h2>`; card titles are `<h3>`; Contact column titles are `<h2>` inside `<footer>`.
- Skip link first in DOM; focus-visible ring 2px `--focus` (cream) / `--focus-inverse` (dark), 3px offset.
- Contrast: ink on cream ≈ 13:1; cream on ink ≈ 13:1; muted copy kept ≥ 4.5:1.
- All images have descriptive alt text; decorative film stills use `alt=""`; grain, viewport edge blur/vignette and iconography/badges are `aria-hidden` and `pointer-events: none`.
- Viewport atmosphere never takes focus or pointer events; copy and controls stay sharp in the reading area, and `prefers-reduced-transparency: reduce` removes the edge and header backdrop blur (the scrolled header falls back to opaque `cream-200`) and softens the vignette.
- The scrolled header's translucent backdrop keeps nav links ink-dark over a blurred light surface (`rgba(255, 255, 255, 0.78)` over worst-case dark content still exceeds AA for nav text); active focus rings remain visible on the glass surface.
- Hidden header is `inert` and click-through (removed from tab order and the accessibility tree) and slides fully above the viewport; it returns on scroll up, top-edge pointer reveal, keyboard focus inside, or opening the mobile menu. Pointer-closed menus/nav clicks blur focus so the header can tuck away; reduced motion snaps without sliding.
- Split headings keep an `aria-label` equal to the readable heading text; split char spans are hidden from assistive tech.
- Stat counters keep the final value as `aria-label` while digits animate; reduced motion shows final values directly.
- Marquees expose `role="group"` + label + sr-only description; no manual pause controls.
- The `DevTerminal` figure is a single `role="img"` with an `aria-label` listing the typed stack (React, Tailwind, GSAP; Node.js, Express, MongoDB; REST APIs, integrations, scalable architecture); the visual window is `aria-hidden` and has no focusable children; reduced motion/no-JS renders the transcript complete without the caret.
- The `DesignSpecimen` figure is a single `role="img"` with an `aria-label` describing the monochrome motion-design workspace (a pointer cursor dragging out a dark artboard holding an oversized `Aa` type specimen in Inter and Instrument Serif selected inside a bounding box with four corner handles; a vertical tool rail; an inspector panel holding an easing graph whose bezier handles, anchor points and curve are drawn by a pen cursor, three stacked layer rows and four tonal swatches; and the `Inter / Instrument Serif` caption); the inner stage is `aria-hidden="true"` and contains zero focusable children. Reduced motion/no-JS show the complete final scene statically.
- Mobile menu focus trap + Escape + focus return; disabled socials are skipped in tab order.
- Anchor scrolling lands section tops below the fixed header because each non-hero section owns top padding of `calc(var(--header-h) + var(--section-clearance))`; Skills chapters also set `scroll-margin-top: calc(var(--header-h) + 5.65rem)` on desktop (with sticky index backdrop extended above the nav to hide previous chapter tails) and `calc(var(--header-h) + 1.25rem)` on stacked layouts where non-last chapters carry bottom padding `clamp(5.5rem, 12vw, 6.5rem)` so neighbouring chapters stay out of the viewport. Lenis and the reduced-motion fallback both honour CSS `scroll-margin-top`. The header Contact button hides on mobile so the menu trigger stays in the header row.

---

## 8. Design QA checklist

- [ ] Canvas is cream `#EDE6DE`; ink `#171412`; oxblood accent only.
- [ ] Only Inter + Instrument Serif.
- [ ] Hero portrait is full colour and unfiltered, with the single `ink-950` curved horizon path rising from lower-left to right behind its lower-right covering the portrait's entire bottom fade and joining the marquee, and no container card or parallax.
- [ ] Emphasis words are bold sans, distinctly larger than the serif support and scaled per section (Hero fixed; About → Skills → Projects → Contact larger).
- [ ] Emphasis words bold sans; supporting phrases serif italic; body plain Inter.
- [ ] No stray micro-labels, overlines, counters or decorative rules.
- [ ] Every section composition is distinct; cards are straight; no square bordered containers.
- [ ] Photography keeps colour with a light unifying grade.
- [ ] Only headings use the blur-focus reveal; copy/buttons/cards appear immediately.
- [ ] Skills Web Development shows the straight rounded `ink-950` DevTerminal (no placeholder city image); transcript types 0→141 chars as the chapter scrolls, reverses on scroll back, and renders complete static without a caret under reduced motion/no-JS.
- [ ] Skills Visual Design shows the straight rounded **monochrome** `DesignSpecimen` motion-design workspace (no placeholder flower image, no raster/canvas/monospace, no oxblood/sand accents inside the frame): dot-grid `cream-300` mat, `cream-50` tool rail (pointer/pen/`T`/frame; active tool solid `ink-950` circle), dark rounded artboard with radial sheen + concentric hairline ring holding oversized Inter `A` + Instrument Serif italic `a` inside a cream hairline selection box with four solid cream handles, `cream-50` inspector with easing graph (`M8 53 C24 53 32 11 92 11`, 0.7px 48% ink handles, ink anchors, cream/ink control circles, pen nib at the endpoint), three layer rows (active `ink-950`/cream), four monochrome tone swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`) and the `● Inter / Instrument Serif` caption; two cursors narrate the build in one scrubbed timeline (pointer drags artboard → clicks `T` → stamps `Aa` → locks selection → clicks layer row → layers/tones; pen draws handles, control points, curve and end anchor in parallel), reverses on scroll back, all parts stay contained, and the scene is statically complete under reduced motion/no-JS with zero inline animation styles; zero focusable children.
- [ ] Skills chapters are isolated one-per-screen: on desktop chapter `min-height` is `calc(100svh - var(--header-h) - 7rem)` with centred content and sticky index backdrop; on ≤ 899px generous bottom padding clears the next anchor; clicking each chapter index link shows only that chapter's copy/figure (sticky index nav and its cream backdrop hide previous content on desktop).
- [ ] Remaining two photographic Skills chapters (Video Editing, AI Filmmaking) keep their straight landscape plates with parallax/spotlight/warmth.
- [ ] Marquees pause offscreen; reduced motion is static and complete; no console errors; no horizontal overflow.
- [ ] Scrolled header shows the translucent-white backdrop-blur bar with soft drop shadow and no outline; transparent at top and with the mobile menu open; opaque `cream-200` with no blur under reduced transparency.
- [ ] Header tucks away above the viewport after Hero on downward scroll; returns on upward scroll or near-top pointer (`32px`), stays while focused or menu open, hidden state is inert/click-through, and reduced motion snaps without sliding.
- [ ] Viewport atmosphere is present and static: 8 transparent masked blur spans at z 70 (under header/menu) and warm radial vignette at z 82 (under progress/grain), none intercepting pointers; reduced transparency hides the edge blur and softens the vignette.
- [ ] Pending content shown honestly (no invented links or details).
