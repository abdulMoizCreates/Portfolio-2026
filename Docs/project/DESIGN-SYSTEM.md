# Design System — Portfolio 2026

**Status:** Canonical. Changes require owner approval.  
**Source:** Sampled from `Docs/UI-images/` and the master brief.  
**Implementation home:** `Client/src/app/globals.css` (design tokens), CSS Modules (scene composition), Tailwind utilities (layout and type).

---

## 1. Design intent

The system combines:

- **Swiss modernism** — rigorous grid, hairlines, asymmetry, typographic scale, whitespace.
- **Editorial art direction** — chapter numbers, pull quotes, serif italic interruptions, printed-matter texture.
- **Cinematic atmosphere** — grain, soft directional light, glass, chrome, film strips, deep oxblood.
- **Tactile physicality** — objects cast long soft shadows and feel placed, not pasted.
- **Restraint** — one accent, two typefaces, a small set of motifs repeated with discipline.

The design is warm and human, not cold-minimal. It is premium without gold, gloss, or neon.

---

## 2. Colour

### Core palette

| Token | Hex | Role |
| --- | --- | --- |
| `--cream-50` | `#F8F3EC` | Highest highlight, paper edge |
| `--cream-100` | `#F3ECE4` | Light panel |
| `--cream-200` | `#EDE6DE` | **Canonical page canvas** |
| `--cream-300` | `#E4DAD0` | Inset panel, soft rule fill |
| `--cream-400` | `#D8CCC0` | Deeper paper, image mat |
| `--ink-950` | `#121010` | Deepest black, video/contact panel |
| `--ink-900` | `#171412` | **Canonical text / dark surface** |
| `--ink-800` | `#1D1A18` | Secondary dark |
| `--ink-700` | `#2A2724` | Charcoal card |
| `--ink-600` | `#3A3632` | Dark neutral |
| `--ink-500` | `#55504B` | Secondary body text |
| `--grey-400` | `#8A827A` | Muted text, metadata |
| `--grey-300` | `#B5ACA2` | Disabled, hairlines on dark |
| `--oxblood-900` | `#3E0D0C` | Deepest accent, shadow |
| `--oxblood-800` | `#4F1010` | **Canonical accent** |
| `--oxblood-700` | `#5E1612` | Hover/active |
| `--oxblood-600` | `#6E1C17` | Small emphasis text on cream |
| `--sand-500` | `#A98F78` | Very sparing earthy warmth |
| `--sand-400` | `#C0AC95` | Hover warmth, illustration tone |

### Functional colours

| Token | Value | Role |
| --- | --- | --- |
| `--line` | `rgba(23, 20, 18, 0.14)` | Hairlines on cream |
| `--line-strong` | `rgba(23, 20, 18, 0.28)` | Strong rules, active underline |
| `--line-inverse` | `rgba(237, 230, 222, 0.18)` | Hairlines on dark |
| `--glass-light` | `rgba(255, 255, 255, 0.34)` | Glass on cream/photo |
| `--glass-dark` | `rgba(18, 16, 15, 0.42)` | Glass on dark/photo |
| `--focus` | `#6E1C17` | Focus ring on cream |
| `--focus-inverse` | `#F3ECE4` | Focus ring on dark |
| `--danger` | `#8C2A22` | Form errors (future) |

### Usage rules

- Canvas is **cream**, never pure white or neutral grey.
- Body text is `ink-900` or `ink-500`; never pure `#000`.
- Oxblood is an accent: strips, rules, dots, one italic phrase, progress fills, hover states. It should occupy roughly 3–7% of any viewport.
- No blue, teal, purple, green, neon, or multi-stop rainbow gradients.
- Sand is optional and must not become a second accent. Use only in photography grading or one small detail.
- Dark sections are justified only for cinematic contrast (e.g. a single contact panel or the inside of a code/edit window). Do not alternate light/dark every section.

### Dark surface recipe

```css
background:
  radial-gradient(120% 90% at 20% 0%, rgba(255,255,255,.06), transparent 55%),
  linear-gradient(160deg, #211D1B 0%, #171412 55%, #121010 100%);
color: var(--cream-100);
border: 1px solid rgba(255,255,255,.08);
```

Use sparingly. The default page remains cream.

### Grain and texture

- Global grain: SVG `feTurbulence` overlay or a small tiling WebP, opacity `0.035–0.06`, `mix-blend-mode: multiply` on cream.
- Paper fibre: very low-opacity repeating linear gradients or noise.
- Film strip frames: fine grain, slightly lifted blacks, warm monochrome grade.
- Never add grain inside text components; apply it to a full-bleed overlay so type stays crisp.

---

## 3. Typography

### Families

**Primary — Inter**

- Navigation, labels, buttons, body, captions, large grotesque display.
- Weights: 300, 400, 500, 600, 700, 800.
- Loaded via `next/font/google` with `subsets: ["latin"]`, `display: "swap"`, CSS variable `--font-inter`.

**Secondary — Playfair Display**

- Expressive italic words and editorial statements only.
- Styles: normal 400–600, italic 400–600.
- CSS variable `--font-playfair`.
- The Visual Design reference explicitly labels the pairing “Inter / Playfair Display”.

**Functional monospace**

- Code windows, terminal, file trees, microseconds/timecodes.
- Use the system monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`).
- Do not load a third web font for code.

### Type roles

| Role | Family | Size | Weight | Line height | Tracking | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Hero name (sans) | Inter | `clamp(5.5rem, 14vw, 14rem)` | 800 | 0.78 | -0.07em | Optical cap-height alignment |
| Hero name (serif) | Playfair italic | `clamp(4.5rem, 12vw, 12rem)` | 500 | 0.78 | -0.02em | Overlaps/continues the sans line |
| Scene display sans | Inter | `clamp(3.25rem, 7.4vw, 7.5rem)` | 800 | 0.84 | -0.06em | “My”, “Visual”, “Video”, “AI” |
| Scene display serif | Playfair italic | `clamp(3rem, 7vw, 7.2rem)` | 500 | 0.88 | -0.015em | “Projects”, “Design”, “Editing” |
| Statement serif | Playfair | `clamp(2.75rem, 6vw, 6.5rem)` | 500 | 0.98 | -0.02em | About/contact statement |
| Section title | Inter | `clamp(2rem, 3.6vw, 3.5rem)` | 700 | 1.0 | -0.04em | Compact section headers |
| Item title | Inter | `clamp(1.05rem, 1.35vw, 1.35rem)` | 600 | 1.25 | -0.015em | Interest/project/capability |
| Lead body | Inter | `clamp(1.05rem, 1.25vw, 1.2rem)` | 400 | 1.6 | -0.005em | Max 58ch |
| Body | Inter | `1rem` | 400 | 1.65 | 0 | Max 68ch |
| Small body | Inter | `0.875rem` | 400 | 1.55 | 0 | Metadata |
| Label | Inter | `0.6875rem` | 500 | 1.2 | 0.18em | Uppercase |
| Micro | Inter | `0.625rem` | 500 | 1.2 | 0.16em | Counters, captions |
| Button | Inter | `0.9375rem` | 500 | 1 | 0.005em | 44–56px height |
| Nav | Inter | `0.9375rem` | 400 | 1 | 0.005em | 15px |
| Code | Mono | `0.8125rem` | 400 | 1.7 | 0 | Syntax colour limited to neutral/burgundy |

### Type rules

- Use **one italic serif phrase per headline**, not every headline.
- Never set Playfair for body copy longer than two sentences.
- Display type must be real text, not an image.
- Use `text-wrap: balance` on headlines and `text-wrap: pretty` on paragraphs where supported.
- Body line length: 45–68 characters.
- Labels are used only for real structure: chapter, section, status, field. Do not label every block.
- Avoid all-caps body copy. All-caps is reserved for small labels.
- Do not use letter-spacing below `-0.07em`; it causes collisions at small sizes.
- At mobile, reduce display scale but preserve the size contrast; never let the hero name wrap awkwardly into three lines.

### Loading

```ts
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});
```

Apply both variables to `<html>` and map them in Tailwind `@theme`:

```css
@theme inline {
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
}
```

---

## 4. Spacing

### Base scale

4px base: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120, 160, 200`.

### Layout spacing

| Token | Value | Usage |
| --- | --- | --- |
| `--gutter` | `clamp(1.25rem, 4.5vw, 4.5rem)` | Page left/right inset |
| `--section-y` | `clamp(5.5rem, 9vw, 10rem)` | Vertical section padding |
| `--section-y-tight` | `clamp(4rem, 6vw, 7rem)` | Compact bands |
| `--header-h` | `clamp(4.5rem, 6vw, 6.25rem)` | Header height |
| `--rail-gap` | `clamp(1.5rem, 3vw, 3rem)` | Column gap |
| `--stack-sm` | `0.5rem` | Label → small text |
| `--stack-md` | `1rem` | Paragraph spacing |
| `--stack-lg` | `clamp(1.5rem, 2.5vw, 2.5rem)` | Headline → body |
| `--stack-xl` | `clamp(2.5rem, 4vw, 4rem)` | Copy → CTA |

### Rules

- Section padding is generous but not uniform: hero is viewport-height; About and Skills breathe; Projects are tighter; footer is compact.
- Use whitespace to isolate a single idea, not to pad every component.
- Maximum content width: `1680px`; optimal reading measure: `1280–1440px`.
- Gutters must increase with viewport, not stay at 16px on desktop.

---

## 5. Grid and layout

### Desktop grid

- 12 columns.
- Column gap: `clamp(16px, 2vw, 32px)`.
- Page gutter: `var(--gutter)`.
- Full-bleed art may escape the grid; text columns align to it.

### Common splits

- Hero: `5.2 / 6.8` (copy / portrait), with the portrait allowed to bleed right.
- About: `4.6 / 4.4 / 3` (copy / glass art / interests rail).
- Skills: `4.4 / 7.6` (copy / artifact stage); feature row full width.
- Projects: `3.6 / 8.4` (sticky title / horizontal rail).
- Contact: `7 / 5` (statement / actions), with the film strip bleeding top-right.
- Footer: `5 / 2.4 / 2.4 / 2.2` (identity / explore / more / social).

### Asymmetry rules

- Asymmetry must be balanced by visual weight, not equal columns.
- A large empty left column is acceptable if a heavy artifact sits right.
- Avoid centering everything; only the Contact statement may be roughly centered.
- Align optical edges (cap heights, icon centres), not just bounding boxes.

### Section structure

Every scene should contain:

1. **Chapter marker** — index + name, or a meaningful label.
2. **Display statement** — the one thing the visitor reads first.
3. **Supporting copy** — short, specific.
4. **Artifact stage** — the visual proof.
5. **Detail row** — capabilities, stats, or features.
6. **Transition** — a hairline, counter, or pager that leads to the next scene.

Not every scene needs all six, but the rhythm should be consistent.

---

## 6. Components

### Buttons

**Primary pill**

- Height: 48–56px.
- Padding: `0 1.5rem` (24px).
- Radius: 999px.
- Background: `ink-900`.
- Text: `cream-100`, Inter 500, 15px.
- Arrow: 16px, 8px gap, slight diagonal.
- Hover: background `ink-700`, arrow translates 3px right and 3px up.
- Active: scale 0.98.
- Focus-visible: 2px oxblood ring, 3px offset.
- Transition: 220ms `power2.out`.

**Ghost text link**

- No box.
- Underline via 1px bottom border or an animated line.
- Hover: line grows from left; arrow shifts.
- Focus: visible ring.

**Round icon button**

- 44–48px diameter.
- 1px border, transparent or cream fill.
- Hover: ink fill, cream icon.
- Used for carousel arrows, social links, menu close.

**Filter tab**

- Text + animated underline.
- Active: ink text, 2px oxblood/ink underline.
- Inactive: grey text, transparent underline.
- Keyboard: arrow keys move between tabs.

### Cards

- **Project card:** straight, landscape (16:10 or 16:9), radius 4–6px, dark image area, thin inner border, metadata below or overlaid at the bottom. No tilt, no rotation, no overlapping stack.
- **Interest row:** icon + title + subtitle, separated by hairlines; no card background.
- **Feature row:** icon + title + subtitle in a 3–4 column row with vertical rules; no boxes.
- **Stat:** large number (sans or serif) + small label; no card.
- **Tool tile:** dark squircle, 84–120px, radius ~26%, layered gradient, brand glyph, soft shadow. Used only in Hero and selected skill artifacts; do not repeat in every section.
- **Glass panel:** 12–16px radius, 1px translucent border, inner highlight, restrained blur.

### Navigation

- Fixed/sticky header, transparent or cream with a subtle bottom hairline after scroll.
- Left: AM monogram, serif, overlapping letterforms.
- Center: Work, About, Skills, Contact (pending approval).
- Right: availability dot + text.
- Active link: short underline, 1px or 2px.
- Mobile: monogram + menu button; full-screen cream menu with large serif/sans links, social row, email.
- Header hides on scroll down, reveals on scroll up; reduced motion keeps it visible.

### Forms

- Not required in the first implementation if contact uses `mailto:`.
- If added: large underlined fields, cream background, ink text, oxblood focus line, no rounded boxes.
- Labels always visible; placeholder is not a label.

---

## 7. Radius and borders

| Element | Radius |
| --- | --- |
| Pill buttons | `999px` |
| Project cards | `4px` |
| Media frames | `6px` |
| Glass panels | `14px` |
| Tool tiles | `26%` |
| Small chips | `999px` |
| Code/terminal windows | `10–14px` |
| Browser mockups | `12px` |
| Inputs (if any) | `0` (underline style) |

Borders are hairlines: `1px solid var(--line)`. Never use thick decorative borders. On dark surfaces, use `rgba(255,255,255,.10–.18)`.

---

## 8. Shadows and elevation

Shadows must feel like soft studio light, not CSS defaults.

```css
--shadow-tile:
  0 40px 70px -28px rgba(15, 12, 10, 0.55),
  0 14px 28px -14px rgba(15, 12, 10, 0.42),
  inset 0 1px 0 rgba(255, 255, 255, 0.14);

--shadow-glass:
  0 30px 70px -34px rgba(30, 24, 20, 0.38),
  0 8px 18px -12px rgba(30, 24, 20, 0.20),
  inset 0 1px 0 rgba(255, 255, 255, 0.55);

--shadow-paper:
  0 34px 80px -40px rgba(30, 24, 20, 0.34),
  0 2px 4px rgba(30, 24, 20, 0.06);

--shadow-text:
  0 1px 0 rgba(255, 255, 255, 0.18);
```

Rules:

- No glow.
- No coloured shadows except a very subtle oxblood tint under accent strips.
- Large artifacts can cast long shadows; small text never does.
- Use inner top highlights on glass and metal.
- Shadows should not animate on scroll; transform the whole object instead.

---

## 9. Glass, chrome, and material recipes

### Glass

```css
.glass {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.42),
    rgba(255, 255, 255, 0.12) 45%,
    rgba(255, 255, 255, 0.26)
  );
  border: 1px solid rgba(255, 255, 255, 0.48);
  box-shadow: var(--shadow-glass);
  backdrop-filter: blur(12px) saturate(105%);
}
```

- Limit to small/medium artifacts.
- Do not use glass for long text.
- Provide a solid fallback when `backdrop-filter` is unsupported.

### Chrome

- R3F: metalness 1, roughness 0.06–0.12, sharp environment bands.
- CSS fallback: layered `conic-gradient` + `radial-gradient` highlights, not rainbow iridescence.
- Chrome should reflect a neutral studio, not colours from the page.

### Paper

- Slight warm cast, fine noise, soft edge shadow.
- Paper cards may have a 1px cream border and a subtly deckled/rough edge only if it does not hurt performance.

### Film

- Warm monochrome, lifted blacks, fine grain, no heavy vignette.
- Perforations and frame edges should be crisp; stills can be softer.
- Use real stills only with a recorded licence.

---

## 10. Icons

- Use Lucide React for UI icons (arrow, play, pen, camera, code, layers, etc.).
- Use custom inline SVG for brand/tool marks and the AM monogram.
- Stroke width: 1.25–1.5px at 24px.
- Icon size: 18–24px in rows, 28–40px in feature blocks.
- Icons inherit text colour; no multi-colour icons except brand glyphs.
- Decorative icons are `aria-hidden`; icon-only controls require `aria-label`.

---

## 11. Motion tokens

Defined fully in `ANIMATION-GUIDELINES.md`.

- Micro: 180–260ms.
- Reveal: 500–700ms.
- Scene: 800–1100ms.
- Stagger: 50–80ms.
- Ease: `power2.out`, `power3.out`, `power3.inOut`, `expo.out`.
- No bounce, elastic, or overshoot.
- Scroll scrub: `1` for atmosphere; precise only when necessary.

---

## 12. Responsive rules

### Breakpoints

| Name | Min width | Behaviour |
| --- | --- | --- |
| `xs` | 0 | Single column, 20px gutter, 15px body |
| `sm` | 480 | Larger type, two-up feature rows |
| `md` | 768 | Copy/art stack, 24px gutter |
| `lg` | 1024 | Asymmetric splits begin, rail appears |
| `xl` | 1280 | Full desktop composition |
| `2xl` | 1600 | Maximum whitespace, content capped |

### Rules

- Use `clamp()` for type and spacing; test at 360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560.
- Recompose, don't shrink: rails move below, portraits recenter, artifacts simplify, decorative elements hide.
- Never allow horizontal overflow. The project rail is the only intentional horizontal scroll region.
- Body text never below 16px on mobile.
- Touch targets at least 44×44px.
- Keep display type from colliding with the header on short screens.

---

## 13. Accessibility

- Contrast: ink on cream ≈ 13:1; cream on oxblood ≈ 8:1; muted grey only for secondary text ≥4.5:1.
- Focus-visible ring: 2px `--focus`, 3px offset.
- Respect `prefers-reduced-motion`.
- All images have alt text; decorative art is `alt=""`.
- One H1; logical heading order.
- Filters and skill chapters use proper tab semantics.
- Do not rely on hover for essential information.
- No text baked into images except inside clearly decorative artifacts.

---

## 14. Design QA checklist

- [ ] Canvas is cream `#EDE6DE`, not white/grey.
- [ ] Only Inter + Playfair italic; no third display font.
- [ ] One oxblood accent, used sparingly.
- [ ] No purple/blue gradients or neon.
- [ ] Each section has a distinct composition.
- [ ] Type scale is fluid and survives 360px.
- [ ] Hairlines align across columns.
- [ ] Glass appears only on physical artifacts.
- [ ] Shadows are soft and directional.
- [ ] Buttons and focus states match the system.
- [ ] Project cards are straight.
- [ ] Motion is restrained and purposeful.
- [ ] Reduced-motion view is complete.
- [ ] No generic card grid or repeated floating-object pattern.
