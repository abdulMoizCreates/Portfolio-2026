# Design System — Portfolio 2026

**Status:** Canonical. Reflects the implemented editorial direction (updated 18 December 2026).  
**Sources:** `Docs/UI-images/` (section references) and `Docs/Inspirations/` (editorial art direction).  
**Implementation home:** `Client/src/app/globals.css` (tokens, shared classes), CSS Modules per section.

---

## 1. Design intent

- **Muted modernist editorial** — generous whitespace, oversized mixed typography, straight landscape media, no decorative clutter.
- **Editorial is not monochrome** — warm cream paper and ink typography carry the frame, but colour photography, the full-colour portrait and the oxblood accent supply the life. Never make the whole page black and white.
- **Restraint** — one accent, two typefaces, one grain overlay, very few labels. Remove anything that does not help the visitor read or navigate.
- **Soft geometry** — no square-shaped containers with sharp borders. Buttons are pills, media plates and project covers have rounded corners, icon controls are circular; avoid bordered rectangular boxes entirely.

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
| `--display-section` | `clamp(2.25rem, 4.6vw, 4.6rem)` (`clamp(2.15rem, 7vw, 4.25rem)` ≤ 899px) | Shared section display scale |
| `--section-clearance` | `clamp(1.25rem, 2.4vw, 2.5rem)` | Space below fixed header at section top |
| `--radius-media` | `12px` | Media plates and covers |
| `--radius-pill` | `999px` | Buttons, skip link |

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
| Section display sans | Inter | `--display-section` (shared by every section) | 800 | 0.94 | -0.055em |
| Section display serif | Playfair italic | 1.04× sans | 500 | 0.92–1.0 | -0.025em |
| Lead phrase (“I am”, “About me”) | Playfair italic | Hero `clamp(1.5rem, 2.6vw, 2.4rem)`; About `clamp(1.3rem, 1.8vw, 1.7rem)` | 500 | 1.0 | — |
| Stat value | Inter | `clamp(2rem, 3.2vw, 3.2rem)` | 800 | 1.0 | -0.05em |
| Card title | Inter | `clamp(1.35rem, 1.6vw, 1.75rem)` | 700 | 1.08 | -0.035em |
| Body | Inter | `clamp(1rem, 1.08vw, 1.125rem)` | 400 | 1.65 | 0 |
| Capability detail / meta | Inter | `0.875–0.9375rem` | 400 | 1.4–1.5 | 0 |
| Navigation | Inter | `0.875–0.99rem` | 400 | 1 | 0 |
| Button | Inter | `1rem` | 500 | 1.2 | 0, sentence case, pill |

### Type rules

- One serif-italic supporting phrase per headline; emphasis words are always sans-bold. All section headlines share `--display-section` so type scale stays consistent from About through Contact.
- Body copy is Inter, max ~46ch (hero ~34ch), `text-wrap: pretty`. Serif lead phrases and display lines are full-ink/full-cream at 100% opacity.
- No micro-labels, overlines, counters, chapter numbers or uppercase captions; buttons and navigation are sentence case.
- Do not set Playfair for body copy longer than one line.
- Display line-height stays ≤ 0.98; keep descender clearance (`padding-bottom`/negative margin) on headings so italic tails are not clipped.
- Mobile: reduce display scale with `clamp()`; never let the hero name wrap across three lines.

---

## 4. Spacing and layout

- 4px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64`.
- Section vertical rhythm `--section-y`; stacked mobile sections tighten to `clamp(3.5rem, 12vw, 4.5rem)`.
- Container max width 1600px, centred, with `--gutter` padding.

### Section compositions

| Section | Composition |
| --- | --- |
| **Hero** | Full-height two-column split: serif “I am” + oversized two-line name + intro + pill CTA/text link on the left; full-colour cutout portrait anchored on the right inside an oxblood rounded card with a rotating badge overlapping its top-left corner. A full-bleed ink disciplines marquee (Web Development · Visual Design · Video Editing · AI Filmmaking · Creative Technologist) closes the viewport. Stacks on mobile as name → copy → portrait, with the marquee below. |
| **About** | Split spread: serif lead, two-line mixed headline, body and 3-stat row on the left; tall 4:5 architecture plate on the right with a smaller square architectural detail plate overlapping its lower-left corner. |
| **Skills** | A four-column chapter index (01–04; sticky below the header on desktop, static on mobile) heads four alternating chapters (copy left / plate right, then reversed). Each has serif lead + bold focus word, body, and a three-row capability list (bold Inter title + muted detail). One straight landscape plate per chapter with pointer spotlight and hover colour warmth. |
| **Projects** | Intro stack: serif “My” + bold “Projects”, supporting sentence below, then three straight 16:10 landscape cards in a flat grid with index numeral, title, subtitle, summary and one meta line. A single “Project links are coming soon.” note closes the section while destinations are pending. |
| **Contact** | Full-bleed dark ink closing panel: rotating dark badge at top-right, two-line display headline (serif “Let's Create Something” + bold sans “Extraordinary.”), supporting sentence, Explore and Connect columns, a full-width slow film-still marquee (three graded city stills) and a hairline bottom bar with circular back-to-top control. On very narrow phones the serif line may wrap naturally. |

### Rules

- Every section has a distinct composition; no repeated card grid or floating-object arrangement.
- Project cards stay straight — never tilt, rotate or overlap.
- Show whitespace; do not fill empty space with decorative cards.
- On tablet (≤ 899px) Skills stacks copy then plate; the chapter index becomes a static in-flow row. Projects becomes two columns with the third card full-width, then one column ≤ 639px.

---

## 5. Components

### Buttons (`.btn`)

- Pill shape (`border-radius: 999px`; never a sharp-cornered rectangle), ink fill, cream Inter 500 `1rem`, sentence case, no letter-spacing, min-height `3rem`, padding `0.85rem 1.4rem`.
- Arrow icon 16px; on hover the background lifts to `ink-700` and the arrow translates 3px up-right.
- Active scales to 0.985. Focus uses the global 2px oxblood ring with 3px offset.
- Header Contact button uses the same pill style at compact height (`2.75rem`).

### Shape rule

- **No square-shaped containers with sharp borders.**
- Media plates and project covers: `border-radius: var(--radius-media)` (12px) with `overflow: hidden`.
- Icon controls (social buttons, menu trigger): circular (`border-radius: 50%`).
- Skip link and interactive pills: `border-radius: 999px`.
- Any container that does not need a border should not have one.

### Navigation

- Fixed header; transparent over the hero, cream with a bottom hairline once scrolled.
- Left: Playfair “AM” monogram. Centre: Work / About / Skills / Contact with an animated underline on hover/active. No nav link is active on the hero; the underline follows the section in view. Right: ink pill **Contact** button (same `.btn` style at compact height) linking to `#contact`.
- ≤ 900px: monogram + circular outlined menu button on the right (Menu icon → X when open); the desktop nav and Contact pill hide.
- Mobile menu: full-screen cream overlay, oversized bold sans links (Contact in Playfair italic), closing line and primary button. Traps focus, closes on Escape, returns focus to the trigger.

### Media plates

- Rounded corners (`--radius-media`, 12px), `cream-300` mat, `next/image` cover fill.
- Subtle graded colour filter; images inside overflow-hidden figure wrappers with a slow vertical parallax scrub (disabled for reduced motion).
- Captions are removed; `alt` text carries meaning for assistive tech.

### Shared primitives

- **Scroll progress bar (`ScrollProgress`)** — fixed 3px oxblood hairline along the top edge (`z-index: 86`, `pointer-events: none`, `aria-hidden`), tracking document scroll via `transform: scaleX`.
- **Marquee (`Marquee`)** — pausable horizontal band in two variants: `band` (ink surface, cream text, border hairlines — used for Hero disciplines) and `film` (transparent on the dark Contact panel — used for city stills). Circular 44px pause/play control (`aria-label`, `aria-pressed`), automatic offscreen pause, sr-only description, reduced-motion static wrapped row.
- **Rotating badge (`RotatingBadge`)** — circular typographic seal (`textPath` + four-point star center, `aria-hidden`), light on cream / dark on ink, 26s rotation, static under reduced motion. Max two per viewport (Hero portrait card corner, Contact panel).
- **Hero portrait card** — oxblood rounded media plate (`--radius-media`) holding the full-colour, unfiltered cutout portrait; circular badge overlaps the top-left; pointer parallax on fine pointers only.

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

- GSAP + ScrollTrigger + SplitText + `@gsap/react`; one Lenis instance; `useGSAP` per section with `gsap.matchMedia()`; pausable CSS marquees and badges. Full specification in `Docs/project/ANIMATION-GUIDELINES.md`.
- **Headings only:** Hero, section, card-title and Contact-subheading headings split to words/chars and focus in from blurred, slightly low, transparent (`filter: blur()`, `y`, `opacity`) to sharp in place. No entrance animation on copy, buttons, stats, cards, notes or image plates.
- **Hero:** blur-in name on load; pointer parallax on portrait + badge (fine pointers only); magnetic CTA pill; 36s disciplines marquee.
- **About / Skills / Projects:** plate image scrub parallax; About stat counters; Skills sticky chapter index with scroll-spy; pointer spotlight hovers on Skills plates and Project covers; 26s rotating badges.
- **Contact:** 46s film-still marquee; rotating dark badge.
- **Global:** 3px oxblood scroll progress bar; header scroll state and active-link underline follow scroll listeners.
- **Tokens:** micro 180–260ms; heading reveals 0.5–0.9s with `power3.out`; counters 1.25s; ambient 26s; marquees 36–46s linear. No bounce, elastic or overshoot.
- **Reduced motion:** all content renders in final state — no Lenis (native anchors), no split chars, no parallax/counters/marquee animation/badge spin, toggles hidden; static marquee row remains complete. No WebGL scene is mounted.

---

## 7. Accessibility

- One `<h1>` (hero); each section has an `<h2>`; card titles are `<h3>`; Contact column titles are `<h2>` inside `<footer>`.
- Skip link first in DOM; focus-visible ring 2px `--focus` (cream) / `--focus-inverse` (dark), 3px offset.
- Contrast: ink on cream ≈ 13:1; cream on ink ≈ 13:1; muted copy kept ≥ 4.5:1.
- All images have descriptive alt text; decorative film stills use `alt=""`; grain/iconography/badges are `aria-hidden`.
- Split headings keep an `aria-label` equal to the readable heading text; split char spans are hidden from assistive tech.
- Stat counters keep the final value as `aria-label` while digits animate; reduced motion shows final values directly.
- Marquees expose `role="group"` + label + sr-only description + labelled pause/play toggle (`aria-pressed`).
- Mobile menu focus trap + Escape + focus return; disabled socials are skipped in tab order.
- Anchor scrolling lands section tops below the fixed header because each non-hero section owns top padding of `calc(var(--header-h) + var(--section-clearance))`; Skills chapters also set `scroll-margin-top: calc(var(--header-h) + 5.65rem)` to clear the sticky chapter index on desktop. Lenis and the reduced-motion fallback both honour CSS `scroll-margin-top`. The header Contact pill hides on mobile so the menu trigger stays in the header row.

---

## 8. Design QA checklist

- [ ] Canvas is cream `#EDE6DE`; ink `#171412`; oxblood accent only.
- [ ] Only Inter + Playfair italic.
- [ ] Hero portrait is full colour and unfiltered inside the oxblood rounded card on desktop.
- [ ] Emphasis words bold sans; supporting phrases serif italic; body plain Inter.
- [ ] No stray micro-labels, overlines, counters or decorative rules.
- [ ] Every section composition is distinct; cards are straight; no square bordered containers.
- [ ] Photography keeps colour with a light unifying grade.
- [ ] Only headings use the blur-focus reveal; copy/buttons/cards appear immediately.
- [ ] Marquees pause on toggle and offscreen; reduced motion is static and complete; no console errors; no horizontal overflow.
- [ ] Pending content shown honestly (no invented links or details).
