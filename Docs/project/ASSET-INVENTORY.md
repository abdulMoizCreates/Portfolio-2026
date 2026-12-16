# Asset Inventory — Portfolio 2026

**Last updated:** 9 December 2026  
**Asset root:** `Client/public/assets/`  
**Reference root:** `Docs/UI-images/` (design reference only — never shipped)

---

## 1. Status legend

| Status | Meaning |
| --- | --- |
| **Available** | Present in the repository and usable |
| **Needs processing** | Present but not yet in the right format/cutout |
| **Needed** | Required but not supplied |
| **Proposed** | Direction identified; source/licence not yet approved |
| **Code-built** | No raster asset required; build with HTML/CSS/SVG/WebGL |
| **Blocking** | Section cannot be completed honestly without it |

---

## 2. Reference images

These are art-direction references, not public assets.

| File | Dimensions | Target | Status |
| --- | --- | --- | --- |
| `Hero-section-Asymetrical.png` | 1672×941 | Desktop hero | Reference only |
| `Hero-Section-symetrical.png` | 1672×941 | Mobile/alternate hero | Reference only |
| `about-section.png` | 1672×941 | About | Reference only |
| `Developement-subsection.png` | 1672×941 | Skill 01 Development | Reference only |
| `Web-developement-subsection.png` | 1672×941 | Development alternate | Reference only |
| `Visual-design-subsection.png` | 1672×941 | Skill 02 Visual Design | Reference only |
| `Video-editing-subsection.png` | 1672×941 | Skill 03 Video Editing | Reference only |
| `AI Filmmaking_ Cinematic Storytelling.png` | 1672×941 | Skill 04 AI Filmmaking | Reference only |
| `Minimalist Portfolio Projects Showcase.png` | 1672×941 | Projects | Reference only |
| `Cinematic Burgundy Portfolio Footer.png` | 1672×941 | Contact + footer | Reference only |
| `Professional picture White BG 1 by 1.png` | 756×756 | Portrait source | **Needs processing** |

### Reference rules

- Never use a full reference image as a page background.
- Never crop a reference screenshot into a final project cover or UI asset.
- Reference placeholder brands and project names are not facts.

---

## 3. Portrait

| Item | Detail |
| --- | --- |
| Source | `Docs/UI-images/Professional picture White BG 1 by 1.png` |
| Working copy | `Client/public/assets/portrait/abdul-moiz-portrait-source.png` |
| Format | PNG, RGBA, 8-bit |
| Dimensions | 756×756 |
| Alpha | **None** — every pixel is opaque; background is white |
| Status | **Needs processing / blocking for the hero overlap** |

### Required final derivatives

| File | Format | Use | Notes |
| --- | --- | --- | --- |
| `abdul-moiz-portrait.webp` | WebP with alpha | Hero LCP | 1200–1600px tall, ≤450KB |
| `abdul-moiz-portrait@2x.webp` | WebP with alpha | High-DPI | 2000–2400px tall, ≤700KB |
| `abdul-moiz-portrait.png` | PNG with alpha | Fallback | Only if WebP alpha support is a concern |

### Processing policy

1. Prefer an owner-supplied transparent export.
2. If a cutout is produced locally, use a trusted background-removal tool and manually review hair, ears, shoulders, suit edges, and the tie.
3. Do not regenerate the face, change identity, add makeup, slim the face, or alter skin.
4. Match the reference lighting: neutral, soft, with the subject lit from the front/side.
5. Until a clean cutout exists, use a cream panel or `mix-blend-mode: multiply` on the cream canvas. Never place the opaque white rectangle over dark graphics.

### Portrait art direction

- Hero desktop: right side, chest-up, bottom-anchored, overlapping the `MOIZ` line and orbit.
- Hero mobile: centered, name behind the head, reduced tool tiles.
- About: **do not repeat the portrait.** Use architecture/code/glass instead.
- Contact: no portrait unless a real secondary editorial image is supplied.

---

## 4. Section-by-section assets

### 4.1 Hero

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Portrait cutout | Raster | Needs processing | `public/assets/portrait/` |
| Tool tiles (code, Figma, Ae) | Code + SVG | Code-built | `IconTile.tsx`, `ToolGlyphs.tsx` |
| Orbit ellipse | SVG | Code-built | `OrbitLine.tsx` |
| Crosshair sparkle | SVG | Code-built | `Sparkle.tsx` |
| AM monogram | SVG / type | Code-built | `AmMonogram.tsx` |
| Architectural grey columns | CSS | Code-built | `Hero.module.css` |
| Timeline nodes | CSS/SVG | Code-built | `HeroTimeline.tsx` |
| Soft corner blur | CSS gradient | Code-built | `Hero.module.css` |
| Grain | SVG filter | Code-built | `GrainOverlay.tsx` |

### 4.2 About

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Glass monolith 01 (architecture) | Raster | **Needed** | `public/assets/scenes/about-monolith-01.webp` |
| Glass monolith 02 (tower/glass) | Raster | **Needed** | `public/assets/scenes/about-monolith-02.webp` |
| Glass monolith 03 (tree reflection) | Raster | **Needed** | `public/assets/scenes/about-monolith-03.webp` |
| Code window | HTML/CSS | Code-built | `CodeWindow.tsx` |
| Interest icons | Lucide | Code-built | `InterestsRail.tsx` |
| Arc / sparkle | SVG | Code-built | `OrbitLine.tsx`, `Sparkle.tsx` |
| Stats | Type | Code-built | Verify numbers first |

**Photography direction:** monochrome or desaturated architectural glass, concrete, tower reflections, one soft tree branch. Warm grey, high structure, minimal sky. No people.

### 4.3 Skills — Development

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Code editor UI | HTML/CSS | Code-built | `CodeWindow.tsx` |
| File tree, tabs, line numbers | HTML/CSS | Code-built | `CodeWindow.tsx` |
| Glass slabs | CSS | Code-built | `Skills.module.css` |
| React tile | SVG | Code-built | `ToolGlyphs.tsx` |
| Tech stack bar | HTML/CSS + SVG | Code-built | `TechStackBar.tsx` |
| Stack logos (Next, JS, Node, Mongo, TS, Tailwind, React) | SVG | Code-built | `ToolGlyphs.tsx` |
| Browser mockup | HTML/CSS | Code-built | `BrowserFrame.tsx` |
| Terminal card | HTML/CSS | Code-built | `TerminalCard.tsx` |
| Chrome ring | WebGL/CSS | Code-built | `ChromeRing.tsx` (Visual Design primary; optional here) |
| Concrete/glass facade texture | Raster | **Needed** | `public/assets/scenes/dev-facade.webp` |

### 4.4 Skills — Visual Design

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| `Aa` poster | HTML/CSS | Code-built | `Skills.module.css` |
| Paper texture | SVG/CSS | Code-built | `GrainOverlay` + gradients |
| Photoshop-style panel | HTML/CSS | Code-built | `Skills.module.css` |
| Lily photo inside panel | Raster | **Needed** | `public/assets/scenes/visual-lily.webp` |
| Glass identity card | CSS | Code-built | `GlassPanel.tsx` |
| AM mark on card | SVG | Code-built | `AmMonogram.tsx` |
| Colour palette card | HTML/CSS | Code-built | `PaletteCard.tsx` |
| Chrome ring | WebGL/CSS | Code-built | `ChromeRing.tsx` |
| Background paper/panel | CSS | Code-built | `Skills.module.css` |

**Note:** `PEHNAVA` is reference-only. Replace with the AM identity unless the owner confirms it.

### 4.5 Skills — Video Editing

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Film strip geometry | SVG/CSS | Code-built | `FilmStrip.tsx` |
| Film stills (mountain/desert) | Raster | **Needed / Proposed** | `public/assets/scenes/film-still-*.webp` |
| Camera / rig | Raster | **Needed** | Transparent WebP or approved licensed stock |
| Premiere-style panel | HTML/CSS | Code-built | `Skills.module.css` |
| Color wheels | SVG/CSS | Code-built | `ColorWheel.tsx` |
| Timeline | HTML/CSS | Code-built | `Skills.module.css` |
| Pr / Ae / Figma tiles | SVG | Code-built | `ToolGlyphs.tsx` |
| Playback glass bar | CSS | Code-built | `Skills.module.css` |

**Camera decision:** a photoreal transparent camera asset gives the closest fidelity. If unavailable, use a stylized CSS/SVG camera silhouette or a 3D model; do not paste a low-quality PNG.

### 4.6 Skills — AI Filmmaking

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Cinema camera rig | Raster | **Needed** | Shared with Video Editing, transparent WebP |
| Cinematic stills (tree, figure at sunset) | Raster | **Needed / Proposed** | `public/assets/scenes/ai-still-*.webp` |
| Film strip | SVG/CSS | Code-built | `FilmStrip.tsx` |
| Prompt overlay | HTML/CSS | Code-built | `Skills.module.css` |
| AI tool chips (Runway, OpenAI, Pika) | SVG | Code-built | `ToolGlyphs.tsx` |
| Color grade panel | HTML/CSS | Code-built | `ColorWheel.tsx` |
| Timeline | HTML/CSS | Code-built | `Skills.module.css` |
| Background arc/grid | SVG/CSS | Code-built | `Skills.module.css` |

### 4.7 Projects

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Project 01 cover | Raster | **Blocking** | `public/assets/projects/<slug>-cover.webp` |
| Project 02 cover | Raster | **Blocking** | same |
| Project 03 cover | Raster | **Blocking** | same |
| Project metadata | Data | **Blocking** | `src/data/projects.ts` |
| Card UI | HTML/CSS | Code-built | `ProjectCard.tsx` |
| Filters, arrows, progress | HTML/CSS | Code-built | `ProjectRail.tsx` |
| Oxblood strip, arcs, sparkle | CSS/SVG | Code-built | `Projects.module.css` |

**Minimum project data:** title, category, one-line description, role, year, link (or null), cover, alt text. No invented metrics.

### 4.8 Contact + Footer

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Film strip with vintage city frames | SVG + raster stills | **Needed / Proposed** | `public/assets/scenes/contact-film-*.webp` |
| Burgundy semicircle | CSS/SVG | Code-built | `Contact.module.css` |
| Thin arcs and rules | SVG/CSS | Code-built | `Contact.module.css` |
| Star sparkle | SVG | Code-built | `Sparkle.tsx` |
| Social icons | SVG | Code-built | `public/assets/social/` or inline |
| AM identity | Type/SVG | Code-built | `AmMonogram.tsx` |
| Grain | SVG filter | Code-built | `GrainOverlay.tsx` |

### 4.9 Global

| Asset | Type | Status | Path / plan |
| --- | --- | --- | --- |
| Favicon | SVG/PNG | Needed | `public/assets/og/favicon.svg` |
| Apple touch icon | PNG | Needed | `public/assets/og/apple-touch-icon.png` |
| Open Graph image | PNG/WebP | Needed (later) | `public/assets/og/og-image.png` |
| Paper/grain | SVG filter | Code-built | `GrainOverlay.tsx` |
| Selection/focus styles | CSS | Code-built | `globals.css` |
| Scrollbar | CSS | Code-built | `globals.css` |

---

## 5. Missing assets — blocking summary

| # | Asset | Blocks | Owner action |
| --- | --- | --- | --- |
| 1 | Transparent portrait cutout | Hero overlap | Supply transparent export or approve local removal |
| 2 | Project covers + metadata | Projects section | Supply real projects |
| 3 | About monolith photography (3) | About art | Approve licensed sources or supply |
| 4 | Development facade texture | Development background | Approve licensed source or simplify |
| 5 | Lily still life | Visual Design panel | Approve licensed source or simplify |
| 6 | Film stills (3–5) | Video/AI/Contact | Approve licensed/public-domain sources |
| 7 | Camera/rig transparent image | Video/AI scenes | Supply asset or approve stylized fallback |
| 8 | Favicon/OG | Brand finishing | Can be generated from AM mark locally |
| 9 | Contact email/social URLs | Contact/footer | Supply links |
| 10 | Experience data | Experience section | Confirm entries or omit section |

---

## 6. Licensed photography — proposed direction

Do not download or commit until approved. When approved:

- Prefer **Unsplash** (free license) or **Pexels** for architectural, still-life, and landscape photography.
- Prefer **public domain** sources (e.g. Wikimedia Commons, Library of Congress) for vintage film frames.
- Avoid watermarked, "free download" aggregator, AI-generated, or unclear-license images.
- Record source URL, photographer, license, and download date in the log below.
- Grade images consistently: warm monochrome or desaturated warm grey, lifted blacks, fine grain. Do not mix colour temperatures.

### Visual direction per scene

| Scene | Direction |
| --- | --- |
| About monoliths | Glass/concrete architecture, strong vertical lines, reflections, no logos, no people |
| Development facade | Modern glass tower or concrete grid, low sky, high contrast |
| Visual Design lily | Single lily or botanical still life on dark background, editorial, macro |
| Video/AI stills | Cinematic landscape, lone figure, warm dusk, mountain/desert, film grain |
| Contact film frames | Vintage city, tower, street, architecture, monochrome, scratched film feel |

---

## 7. Licence log

| File | Source | Author | Licence | Date | Attribution |
| --- | --- | --- | --- | --- | --- |
| `abdul-moiz-portrait-source.png` | Owner-supplied | Abdul Moiz | Owner-owned | 2026-12-09 | None |
| _pending_ | _pending_ | _pending_ | _pending_ | _pending_ | _pending_ |

---

## 8. Optimization rules

### Images

- Hero portrait: WebP/AVIF with alpha, quality 80–86, 1200–1600px tall, priority.
- Scene images: max 1600px wide, quality 72–82, lazy.
- Project covers: 1600×1000 (16:10) max, quality 78–84.
- Film stills: 1200px wide max, quality 70–78.
- Texture tiles: ≤1024px, quality 70.
- Strip metadata.
- Provide `width`, `height`, and `sizes`.
- Use `next/image` for all large rasters.
- Do not preload anything except the LCP portrait.

### SVG

- Run SVGO on custom files.
- Keep viewBox; avoid fixed width/height where possible.
- Use `currentColor` for monochrome icons.
- Inline small marks (AM, sparkle, arrows) to avoid requests.
- Use `<title>`/`aria-label` only for meaningful images; decorative SVGs are `aria-hidden`.

### Video

- MP4 H.264 + optional WebM.
- Muted, loop, playsInline.
- Poster required.
- No autoplay with sound.
- Pause offscreen.
- Max 6–10 seconds per decorative loop; target ≤2MB.

### Grain/texture

- Prefer SVG `feTurbulence` with a small tile and low opacity.
- If raster, use a 256–512px seamless tile, ≤150KB.
- Apply as a full-page overlay with `pointer-events: none`.
- Do not bake grain into text.

---

## 9. File naming

```text
portrait/abdul-moiz-portrait.webp
portrait/abdul-moiz-portrait@2x.webp
scenes/about-monolith-01.webp
scenes/dev-facade.webp
scenes/visual-lily.webp
scenes/film-still-mountain.webp
scenes/ai-still-figure.webp
scenes/contact-film-01.webp
projects/<slug>-cover.webp
textures/paper-grain.webp
og/og-image.png
```

Rules:

- Lowercase kebab-case.
- No spaces or capitals.
- Descriptive, stable names.
- Do not use `final`, `new`, `copy`, or dates in production filenames.
- Keep source files outside `public/`.

---

## 10. Asset QA checklist

- [ ] Every asset in `public/assets/` is referenced by the site or documentation.
- [ ] No reference screenshots shipped.
- [ ] Portrait cutout reviewed at 100% and looks clean on cream.
- [ ] Project covers are real and owner-approved.
- [ ] All raster images have dimensions and `sizes`.
- [ ] Only the LCP image is prioritized.
- [ ] SVG marks are crisp and accessible.
- [ ] Film stills/camera assets have a recorded licence.
- [ ] Image payloads are within budget.
- [ ] Grain does not degrade text crispness.
- [ ] Dark scenes use consistent grade.
- [ ] No placeholder brand (`PEHNAVA`) remains without approval.
- [ ] Favicon and OG image exist before launch.
