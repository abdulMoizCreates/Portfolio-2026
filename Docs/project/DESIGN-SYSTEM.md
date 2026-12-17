# Design System — Portfolio 2026

**Status:** Canonical. Reflects the implemented editorial direction (updated 17 December 2026).  
**Sources:** `Docs/UI-images/` (section references) and `Docs/Inspirations/` (editorial art direction).  
**Implementation home:** `Client/src/app/globals.css` (tokens, shared classes), CSS Modules per section.

---

## 1. Design intent

- **Muted modernist editorial** — generous whitespace, oversized mixed typography, straight landscape media, no decorative clutter.
- **Editorial is not monochrome** — warm cream paper and ink typography carry the frame, but colour photography, the full-colour portrait and the oxblood accent supply the life. Never make the whole page black and white.
- **Restraint** — one accent, two typefaces, one grain overlay, very few labels. Remove anything that does not help the visitor read or navigate.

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
| `--ink-500` | `#55504B` | Secondary body text, leads, metadata |
| `--grey-400` | `#8A827A` | Muted reserve |
| `--grey-300` | `#B5ACA2` | Disabled reserve |
| `--oxblood-900` | `#3E0D0C` | Accent shadow (reserve) |
| `--oxblood-800` | `#4F1010` | **Canonical accent** |
| `--oxblood-700` | `#5E1612` | Accent hover (reserve) |
| `--oxblood-600` | `#6E1C17` | Focus ring on cream |
| `--sand-500` | `#A98F78` | Warm reserve |
| `--sand-400` | `#C0AC95` | Serif lead lines on dark Contact |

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

### Usage rules

- Canvas is **cream**, never pure white or neutral grey.
- Body text is `ink-600`; leads and metadata `ink-500`; headlines `ink-900`.
- Oxblood is an accent only: hero dot, selection, focus, link hover, mobile-menu emphasis. Roughly 3–7% of a viewport.
- No blue, teal, purple, green, neon, or multi-stop rainbow gradients.
- **Photography keeps its colour.** Plates use a light unifying grade (`saturate(0.72–0.82) sepia(0.08) contrast(1.03) brightness(0.96)`), lifting back toward full colour on hover for project covers.
- The **hero portrait is full colour, unfiltered**. Never grayscale the portrait.
- Dark surface is reserved for the closing **Contact** section only (flat `ink-900`, no gradients).

### Grain

- One fixed SVG `feTurbulence` overlay (`opacity: 0.032`, `mix-blend-mode: multiply`), `aria-hidden`, `pointer-events: none`.

---

## 3. Typography

### Families

- **Inter** — everything structural: display emphasis words, navigation, body, buttons, metadata. Weights 400–800. CSS variable `--font-inter`.
- **Playfair Display** — italic expressive emphasis only: lead-in phrases, supporting headline lines, one menu link. Weights 500. CSS variable `--font-playfair`.
- No third display family. System monospace only inside code-style artifacts (none currently shipped).

### Emphasis rule (core to the direction)

1. **Important words** are **bold, large, Inter sans** (`font-weight: 800`, tight tracking).
2. **Supporting phrases** are **italic Playfair serif** at a similar or slightly smaller size.
3. **Body paragraphs** are plain, highly readable Inter sans.

Examples in the live page:

| Section | Serif italic (support) | Bold sans (emphasis) |
| --- | --- | --- |
| Hero | “I am” | “Abdul Moiz.” |
| About | “on a creative journey.” | “A curious mind,” |
| Skills | “From logic to” / “Visual” / “Video” / “AI” | “Reality.” / “Design” / “Editing” / “Filmmaking” |
| Projects | “My” | “Projects” |
| Contact | “Let's Create Something” | “Extraordinary.” |

### Type roles

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero name | Inter | `clamp(4.2rem, 10.8vw, 11.25rem)` | 800 | 0.82 | -0.065em |
| Hero lead (“I am”) | Playfair italic | `clamp(1.5rem, 2.6vw, 2.4rem)` | 500 | 1.0 | — |
| Section display sans | Inter | `clamp(2.4rem–3.4rem … 5.5rem–8rem)` per section | 800 | 0.86–0.94 | -0.055em |
| Section display serif | Playfair italic | ~1.04× sans | 500 | 0.92–0.98 | -0.025em |
| Contact display sans | Inter | `clamp(2.6rem, 8.6vw, 8.5rem)` | 800 | 0.9 | -0.055em |
| Lead phrase | Playfair italic | `clamp(1.3rem, 1.8vw, 1.7rem)` | 500 | 1.0 | — |
| Stat value | Inter | `clamp(2rem, 3.2vw, 3.2rem)` | 800 | 1.0 | -0.05em |
| Card title | Inter | `clamp(1.4rem, 1.9vw, 1.95rem)` | 700 | 1.05 | -0.035em |
| Body | Inter | `clamp(1rem, 1.08vw, 1.125rem)` | 400 | 1.65 | 0 |
| Capability detail / meta | Inter | `0.875–0.9375rem` | 400 | 1.4–1.5 | 0 |
| Navigation | Inter | `0.875–0.99rem` | 400 | 1 | 0 |
| Button | Inter | `0.75rem` | 600 | 1 | 0.14em, uppercase |

### Type rules

- One serif-italic supporting phrase per headline; emphasis words are always sans-bold.
- Body copy is Inter, max ~46ch (hero ~34ch), `text-wrap: pretty`.
- No micro-labels, overlines, counters, chapter numbers or uppercase captions beyond the button style and navigation.
- Do not set Playfair for body copy longer than one line.
- Display line-height stays ≤ 0.98; `padding-bottom`/negative margin on mask wrappers prevents descender clipping.
- Mobile: reduce display scale with `clamp()`; never let the hero name wrap across three lines.

---

## 4. Spacing and layout

- 4px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64`.
- Section vertical rhythm `--section-y`; stacked mobile sections tighten to `clamp(3.5rem, 12vw, 4.5rem)`.
- Container max width 1600px, centred, with `--gutter` padding.

### Section compositions

| Section | Composition |
| --- | --- |
| **Hero** | Full-height two-column split: serif “I am” + oversized two-line name + intro + button on the left; full-colour portrait anchored flush right, bottom-aligned with the copy block. Stacks to name → portrait → intro on mobile. |
| **About** | Split spread: serif lead, two-line mixed headline, body, 3-stat row on the left; tall 4:5 architecture plate on the right. |
| **Skills** | Four alternating chapters (copy left / plate right, then reversed). Each has serif lead + bold focus word, body, and a three-row capability list (bold Inter title + muted detail). One straight landscape plate per chapter. |
| **Projects** | Intro row (serif “My” + bold “Projects” left, supporting sentence right), then three straight 16:10 landscape cards in a flat grid with title, subtitle and one meta line. A single “Project links are coming soon.” note closes the section while destinations are pending. |
| **Contact** | Full-bleed dark ink closing panel: three-line display headline (serif support + bold sans emphasis), supporting sentence, Explore and Connect columns, copyright bar. |

### Rules

- Every section has a distinct composition; no repeated card grid or floating-object arrangement.
- Project cards stay straight — never tilt, rotate or overlap.
- Show whitespace; do not fill empty space with decorative cards.
- On tablet (≤ 899px) Skills stacks copy then plate; Projects becomes two columns with the third card full-width, then one column ≤ 639px.

---

## 5. Components

### Buttons (`.btn`)

- Rectangular (radius 0), ink fill, cream uppercase Inter 600 `0.75rem`, `0.14em` tracking, min-height `3.1rem`, padding `0.95rem 1.35rem`.
- Arrow icon 16px; on hover the background lifts to `ink-700` and the arrow translates 3px up-right.
- Active scales to 0.985. Focus uses the global 2px oxblood ring with 3px offset.

### Navigation

- Fixed header; transparent over the hero, cream with a bottom hairline once scrolled.
- Left: Playfair “AM” monogram. Centre: Work / About / Skills / Contact with an animated underline on hover/active. Right: ink dot + availability status.
- ≤ 900px: monogram + circular outlined menu button (Menu icon → X when open).
- Mobile menu: full-screen cream overlay, oversized bold sans links (Contact in Playfair italic), closing line and primary button. Traps focus, closes on Escape, returns focus to the trigger.

### Media plates

- Sharp corners (radius 0), `cream-300` mat, `next/image` cover fill.
- Subtle graded colour filter; images inside overflow-hidden figure wrappers with a slow vertical parallax scrub (disabled for reduced motion).
- Captions are removed; `alt` text carries meaning for assistive tech.

### Project cards

- Straight 16:10 cover, title, subtitle, one meta line (`year · role`).
- Title becomes an underlined link only when a verified `href` exists; until then the section shows one pending-links note.

### Footer / Contact

- Disabled social buttons stay visible but inert while URLs are pending; a short note says links are coming soon.
- No forms; email remains pending owner input.

---

## 6. Motion

- GSAP + ScrollTrigger + `@gsap/react`; one Lenis instance; `useGSAP` per section with `gsap.matchMedia()`.
- **Hero:** lead fade-up, masked line reveals (`yPercent: 114`), portrait clip-path reveal, image settle scale, intro/button fade.
- **Sections:** masked headline reveals, short copy fades, plate clip-path reveals with subtle image parallax scrub.
- **Tokens:** micro 180–260ms; reveals 600–1100ms; ease `power3.out` / `expo.out`; no bounce, elastic or overshoot.
- Animate only `transform`, `opacity`, `clip-path`.
- `prefers-reduced-motion: reduce`: all content renders in final state, Lenis is not initialized, CSS transitions collapse. No WebGL scene is currently mounted.

---

## 7. Accessibility

- One `<h1>` (hero); each section has an `<h2>`; card titles are `<h3>`; Contact column titles are `<h2>` inside `<footer>`.
- Skip link first in DOM; focus-visible ring 2px `--focus` (cream) / `--focus-inverse` (dark), 3px offset.
- Contrast: ink on cream ≈ 13:1; cream on ink ≈ 13:1; muted copy kept ≥ 4.5:1.
- All images have descriptive alt text; decorative grain/iconography is `aria-hidden`.
- Mobile menu focus trap + Escape + focus return; disabled socials are skipped in tab order.
- Anchor scrolling lands section tops below the fixed header because each section owns its top padding.

---

## 8. Design QA checklist

- [ ] Canvas is cream `#EDE6DE`; ink `#171412`; oxblood accent only.
- [ ] Only Inter + Playfair italic.
- [ ] Hero portrait is full colour and aligned to the right gutter on desktop.
- [ ] Emphasis words bold sans; supporting phrases serif italic; body plain Inter.
- [ ] No stray micro-labels, overlines, counters or decorative rules.
- [ ] Every section composition is distinct; cards are straight.
- [ ] Photography keeps colour with a light unifying grade.
- [ ] Motion respects reduced motion; no console errors; no horizontal overflow.
- [ ] Pending content shown honestly (no invented links or details).
