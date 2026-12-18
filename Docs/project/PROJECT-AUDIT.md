# Project Audit — Portfolio 2026

**Status:** Historical snapshot (9 December 2026). Implementation has since been completed under the muted modernist editorial direction — see `DESIGN-SYSTEM.md`, `ANIMATION-GUIDELINES.md` and `DEVELOPMENT-ROADMAP.md` for current state. The reference-analysis sections below remain the discovery record.

**Audit date:** 9 December 2026  
**Workspace:** `G:\01_SAYLANI\Abdul-Moiz-WMA-2025-26\My-Projects\Portfolio-2026`  
**Auditor:** Senior creative frontend / design / motion engineering pass  
**Scope:** Frontend audit and preparation only. No page implementation.

---

## 1. Executive summary

The repository is a clean, minimal Next.js 16 scaffold with a separate design-reference folder and an empty future backend folder. There is no existing portfolio implementation to preserve beyond the framework setup. The real project material is:

- A single small personal-data JSON file.
- Eleven UI reference images, including two hero directions and a portrait.
- Fifteen pre-installed AI skills covering general frontend design, GSAP, Three.js, React best practices, web design guidelines, and Playwright testing.

The references establish a strong, coherent editorial/cinematic direction: warm cream canvas, charcoal type, muted oxblood accent, oversized Inter display words paired with Playfair Display italic, floating dark tool tiles, architectural glass, chrome, film strips, and a closing burgundy composition.

**Status:** Ready for implementation after owner approval. Critical blockers are missing personal/project content, social/contact links, and a transparent portrait cutout.

---

## 2. Repository structure

```text
Portfolio-2026/
├── .agents/
│   └── skills/                 # 20 OpenCode skills (15 installed + 5 project custom)
├── .git/                       # single initial commit; current work mostly untracked
├── Client/                     # Next.js frontend (the only application)
│   ├── public/assets/          # created during this audit; portrait source copied
│   ├── src/app/
│   │   ├── globals.css         # one line: @import "tailwindcss";
│   │   ├── layout.tsx          # default create-next-app metadata
│   │   └── page.tsx            # "Hello world!"
│   ├── AGENTS.md               # Next.js 16 agent rules (auto-managed block)
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── README.md
├── Docs/
│   ├── data/about.json         # only verified personal content
│   ├── project/                # empty before this audit
│   └── UI-images/              # 10 page references + 1 portrait
├── server/                     # empty, reserved for future backend
├── .gitignore
└── skills-lock.json            # installed third-party skills manifest
```

### Observations

- `Client/` is a standard Next.js App Router project. No pages, components, data layer, or styles beyond a global Tailwind import exist.
- `Client/public/` did not exist. It has been created with an asset taxonomy under `public/assets/`.
- `server/` is empty. It must remain untouched.
- `Docs/project/` was empty. It now contains the project documentation system.
- The accidental empty root `package-lock.json` was moved to an external backup because it confused Next.js workspace-root detection. `turbopack.root` is now pinned to `Client/` in `next.config.ts`.
- Git has only the initial commit; nearly all project files are untracked. No existing work is at risk.

---

## 3. Framework and dependency audit

### Installed stack

| Area | Package | Version | Status |
| --- | --- | --- | --- |
| Framework | `next` | `16.5.1` | Installed |
| UI | `react` / `react-dom` | `19.3.1` | Installed |
| Language | `typescript` | `^5` | Installed, strict mode |
| Styling | `tailwindcss` | `4.3.3` | Installed |
| Styling pipeline | `@tailwindcss/turbopack` | `4.3.3` | Installed, wired in `next.config.ts` |
| Linting | `eslint` / `eslint-config-next` | `^10` / `16.5.1` | Installed |
| Motion | `gsap` | `^3.15.1` | Installed during audit |
| Motion | `@gsap/react` | `^2.1.2` | Installed during audit |
| Scroll | `lenis` | `^1.3.30` | Installed during audit |
| Icons | `lucide-react` | `^1.89.0` | Installed during audit |
| 3D | `three` | `^0.187.0` | Installed during audit |
| 3D | `@react-three/fiber` | `^9.8.2` | Installed during audit |
| 3D | `@react-three/drei` | `^10.7.9` | Installed during audit |
| Types | `@types/three` | `^0.187.0` | Installed during audit |
| QA | `playwright` | `^1.65.2` | Installed during audit; Chromium and headless shell downloaded and verified |

### Configuration findings

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, configures Tailwind through Turbopack, and pins `turbopack.root` to `Client/`. This is a non-standard but working Tailwind 4 setup. **Preserve it.**
- `tsconfig.json` uses strict mode, `@/*` → `./src/*`, bundler resolution, and the Next.js plugin.
- `layout.tsx` still uses default metadata and does not load fonts.
- `page.tsx` is a placeholder.
- There is no `opencode.json`; OpenCode project guidance should live in root `AGENTS.md`.
- Next.js 16 is a moving target. The bundled docs at `Client/node_modules/next/dist/docs/` are the source of truth for API conventions. The auto-generated `Client/AGENTS.md` must not be removed.

### Build verification

**Before dependency repair:** `npm run build` failed because a stray, corrupted `node_modules/@types/three/index.d.ts` was present but not declared in `package.json`.

**After installing the declared stack:** `npm run build` succeeds.

```text
✓ Compiled successfully
✓ TypeScript passed
✓ Static pages generated (3/3)
Route / and /_not-found are static
```

### Dev-server / package resolution fix (2026-12-09)

The reported `Error: Could not find the Next.js package (next/package.json)` came from a stale Turbopack dev server. The accidental empty root `package-lock.json` made Next.js infer the repository root as the workspace root, while the `next` package lives in `Client/node_modules`.

Resolution applied:

- Moved the empty root `package-lock.json` to an external backup (not deleted from history, not present in the repo).
- Added `turbopack.root: path.resolve(__dirname)` to `Client/next.config.ts`.
- Cleared the stale `.next` build cache and `node_modules/.cache`.
- Re-ran `npm install` in `Client/` (0 vulnerabilities) and restarted the dev server.

Verification after the fix:

```text
✓ next.config.ts loaded without warnings
✓ npm run build passes
✓ Route / and /_not-found are static
✓ Dev server ready at http://localhost:3000
✓ HTTP 200 and Playwright screenshot confirmed
```

Three optional `sharp`/WASM packages appear as `extraneous` in `npm ls`; they are platform-optional artifacts, not runtime errors, and are left in place so Next.js image optimization remains available.

---

## 4. Existing data audit

`Docs/data/about.json` is the only content source:

```json
{
  "personal-details": {
    "name": "Abdul Moiz",
    "role": "Creative Technologist",
    "about": "I am Abdul Moiz, passionate in helping Businesses to grow through problem-solving, creaive thinking and Visual storytelling using AI."
  }
}
```

### Verified facts

- Name: **Abdul Moiz**
- Role: **Creative Technologist**
- Positioning: problem-solving, creative thinking, visual storytelling with AI.

### Issues

- The bio is one sentence and contains a typo (`creaive`). It is not sufficient for an About section.
- No email, phone, location, timezone, social links, résumé, project data, experience, education, skills inventory, or availability status exists.
- The hero reference contains two timeline entries: “Web Development — Saylani Mass IT Training” and “First Year — Forman Christian College.” These are visible in the reference but not present in the data file. They must be confirmed before being treated as facts.
- The reference shows three projects: Munshi AI, RMS, and HCM-Lite. They are not in any data file. They cannot be shipped as real work without owner confirmation and real descriptions/links/screenshots.

---

## 5. UI reference analysis

All page references are **1672 × 941 PNG**. The portrait is **756 × 756 PNG, 8-bit RGBA but fully opaque** (white background, alpha channel is 255 everywhere).

### 5.1 Hero — asymmetrical

`Docs/UI-images/Hero-section-Asymetrical.png`

- Cream canvas with a large vertical grey architectural bar behind the portrait.
- Header: `AM` serif monogram left, centered nav (`Work`, `About`, `Skills`, `Journal`), oxblood dot + “Available for opportunities” right.
- Left editorial block: `WEB DEVELOPER / CREATIVE MIND` label; “Hi, I’m” in italic serif; `ABDUL` in huge heavy grotesque; `MOIZ` in overlapping italic serif; supporting sentence; pill CTA “View My Work”.
- Portrait on the right, cut out, from the chest up, in a black suit and tie.
- Orbiting thin ellipse line around the portrait.
- Three floating dark rounded-square tool tiles: code glyph, Figma, After Effects. Soft 3D shadows.
- Fine crosshair/sparkle at upper right.
- Vertical “Design. Develop. Create.” with a hairline, right side.
- Bottom-left: `NOW` timeline with two nodes and entries.
- Bottom-right: “Scroll” with a thin down arrow and a soft dark blur in the corner.
- Distinctive device: type/portrait overlap + orbit + floating tool totems.

### 5.2 Hero — symmetrical

`Docs/UI-images/Hero-Section-symetrical.png`

- Same design system and elements.
- Portrait centered; `ABDUL` and `MOIZ` sit on one line behind the portrait, with `ABDUL` in grotesque and `MOIZ` in italic serif.
- Code tile upper right, Figma lower left, Ae lower right.
- Grey translucent vertical columns behind the left and right type.
- Best used as the mobile recomposition or as an alternate art direction.

### 5.3 About

`Docs/UI-images/about-section.png`

- Header with `About` active.
- Label `ABOUT ME` + rule.
- Two-line display statement: “A curious mind,” in serif, “on a creative journey.” in italic serif.
- Body paragraph; pill CTA “Explore My Journey”.
- Art stack: translucent architectural glass monoliths with building/tree imagery, a floating dark macOS code window with syntax-highlighted `const dream = createImpact()` snippet, thin orbital circle, sparkle.
- Right rail `MY INTERESTS` with rules and four items: Web Development / MERN Stack & Beyond, Video Editing / Crafting Visual Stories, Graphic Design / Designing with Purpose, Filmmaking / Capturing Emotions. Icons: code, play, pen, camera.
- Bottom: `01 / 02` page counter; stats `01+ Years Experience`, `100% Passion`, `∞ Ideas`.
- Distinctive device: architectural glass slabs + live code + interests rail. **No portrait repeat.**

### 5.4 Skills — Development

`Docs/UI-images/Developement-subsection.png`

- Skills header; vertical chapter rail `01 / 04` with Development active and Design, Video Editing, AI Filmmaking below.
- Label `DEVELOPMENT` + rule.
- Display: “From Logic to / Reality.” (sans + italic serif).
- Body + CTA “Explore My Development”.
- Right art: dark code editor with file tree and TSX code, translucent glass slabs, React tile, horizontal glass “Tech Stack” bar with React, JS, Node, MongoDB, TypeScript logos.
- Background: architectural concrete/glass facade.
- Bottom feature row: MERN Stack / Scalable Systems / Modern Web Apps.
- Lower right: “Scroll to explore” with mouse cue.
- Distinctive device: code editor as the hero artifact, technical glass UI.

### 5.5 Skills — Web Development alternate

`Docs/UI-images/Web-developement-subsection.png`

- Header `03 / WEB DEVELOPMENT`, right “Design · Create · Inspire”.
- Label `BUILDING DIGITAL SOLUTIONS`.
- Display “Web / Development” (sans + italic serif).
- Body + three rows: Frontend Development, Backend Development, API & Systems.
- Right art: browser mockup (“Build. Innovate. Grow.” + building), code editor, glass tech stack bar (Next.js, Tailwind, Node.js, MongoDB), React tile, TypeScript tile, chrome ring, terminal card `npm run dev`.
- Bottom features: Fast Performance, Secure & Reliable, Scalable Architecture; pager `03 / 04`.
- **Interpretation:** this is a second, richer Development treatment, not a separate category in the master brief. Merge its useful artifacts (stack bar, terminal, chrome) into the Development scene or use it as the primary Development composition. Do not create a fifth skill chapter without approval.

### 5.6 Skills — Visual Design

`Docs/UI-images/Visual-design-subsection.png`

- Header `02 / VISUAL DESIGN`, right “Design · Create · Inspire”.
- Label `SHAPING IDEAS`; display “Visual / Design” (sans + italic serif); short red rule at left.
- Body; three indexed rows: Brand Identity, Typography, UI/UX Design.
- Right art: large paper poster with `Aa` and “Inter / Playfair Display”, burgundy card behind, Photoshop-style panel with a lily photo, glass identity card with `PEHNAVA` mark, colour palette card (charcoal/greys/cream/oxblood), large chrome ring weaving through the composition.
- Bottom features: Creative Direction, Minimalism, Premium Aesthetics; pager `02 / 04`; arrow.
- **Placeholder brand:** `PEHNAVA` is reference content. Replace with the AM identity unless the owner confirms it as a real brand project.

### 5.7 Skills — Video Editing

`Docs/UI-images/Video-editing-subsection.png`

- Header `04 / VIDEO EDITING`, right “Design · Create · Inspire”.
- Label `EDITING STORIES`; display “Video / Editing” (sans + italic serif); short red rule.
- Body; three rows: Non-Linear Editing, Color Grading, Motion Graphics.
- Right art: spiralling film strip with mountain/desert stills, Premiere-style edit bay with colour wheels and timeline, professional camera, floating glass tiles for Pr, Ae, Figma.
- Bottom features: Cinematic Vision, Creative Workflow, Professional Tools, Story-Driven Edits; pager `04 / 04`.
- Distinctive device: curved film strip and edit-bay UI.

### 5.8 Skills — AI Filmmaking

`Docs/UI-images/AI Filmmaking_ Cinematic Storytelling.png`

- Header `05 / AI FILMMAKING`, right “Design · Create · Inspire”.
- Label `STORYTELLING WITH AI`; display “AI / Filmmaking” (sans + italic serif); short red rule.
- Body; three rows: AI Video Generation, Cinematic Editing, Storyboarding.
- Right art: cinema camera rig, film strip, cinematic stills (tree, figure at sunset), prompt/terminal overlay (“generate cinematic scene… applying film grain… color grading… done.”), Runway/OpenAI/Pika tiles, colour-grading panel with three wheels, editing timeline.
- Bottom features: Cinematic Vision, AI Creativity, Visual Composition, Next-Gen Tools; pager `05 / 06`.
- Distinctive device: AI prompt + cinematic result + camera hardware.

### 5.9 Projects

`Docs/UI-images/Minimalist Portfolio Projects Showcase.png`

- Header `06 / MY WORK`, right filters `All`, `Web Apps`, `Design`, `Video`.
- Left: label `FEATURED PROJECTS`; display “My / Projects” (sans + italic serif); body; oxblood dot + “Turning ideas into impactful solutions.”; `03 Projects` counter with arc.
- Right: three dark project cards, tilted and overlapping in 3D perspective. Cards: Munshi AI (Smart Khata for Modern General Stores), RMS (Restaurant Management System), HCM-Lite (HR Management System). Each has an image, title, description, “Explore Project” link.
- Background collage: vintage building, oxblood vertical strip, translucent building photos, thin circular arc, star sparkle.
- Bottom-right: circular prev/next arrows, progress bar, oxblood fill.
- **Explicit owner override:** straight landscape cards, no tilt/overlap. Keep the title block, filters, oxblood strip, arcs, and progress, but use a clean horizontal rail/marquee.
- **Data needed:** the three projects in the reference are not confirmed. Do not invent URLs, roles, results, or screenshots.

### 5.10 Contact + footer

`Docs/UI-images/Cinematic Burgundy Portfolio Footer.png`

- Cream canvas, fine horizontal and vertical rules.
- Top band: large oxblood semicircle on the left with a thin extending arc; diagonal film strip with vintage city frames on the right; oxblood vertical strip behind; star sparkle on the right.
- Lower band: `ABDUL MOIZ` label with oxblood square; giant serif/italic statement “Let’s Create Something Extraordinary.” with the last word in oxblood italic.
- Supporting line: “Ideas, pixels and stories — building a creative future together.”
- Columns: `EXPLORE` (Projects, Skills, Experience, About, Contact), `MORE` (Blog, Resources, FAQs, Privacy Policy, Terms of Service), `STAY CONNECTED` (GitHub, YouTube, LinkedIn, X circles).
- Bottom rule with center sparkle; copyright `© 2026 Abdul Moiz. All rights reserved.`; right “Designed & Developed with Passion.” with oxblood dash.
- **Content issue:** Blog, Resources, FAQs, Privacy, Terms, and the social URLs do not exist. Do not ship dead links.
- The master brief asks for separate Contact and Footer sections. Preserve this closing composition but split it: Contact = monumental statement + real contact actions; Footer = nav/social/copyright.

---

## 6. Visual language extraction

### Sampled palette

| Token | Value | Usage |
| --- | --- | --- |
| Cream canvas | `#EDE6DE` (range `#ECE3DB`–`#F1EAE2`) | Page background |
| Warm paper light | `#F6F1EA` | Cards, highlights |
| Cream deep | `#E3D9CF` | Inset panels, rules |
| Ink | `#171412` / `#1D1A18` | Type, dark art |
| Charcoal | `#2A2724` / `#393531` | Secondary dark surfaces |
| Warm grey | `#8A827A` / `#B5ACA2` | Secondary text, metal |
| Oxblood deep | `#4F1010` / `#430D0D` | Accent strips, arcs, italic emphasis |
| Oxblood mid | `#5B1513` / `#6A1B17` | Hover/progress |
| Sand | `#A98F78` | Very sparing earthy warmth |

### Typography

- **Inter** — primary. Heavy, tight display words; clean body; 11–12px tracked labels.
- **Playfair Display Italic** — secondary. Large expressive headline fragments. The visual-design reference explicitly shows “Inter / Playfair Display”.
- Functional monospace only inside code/terminal artifacts. No third web font.

### Recurring motifs

- 1px hairlines, dots, and crosshair sparkles.
- Thin orbital ellipses and large arcs.
- Chapter numbers and page counters.
- Oxblood vertical strips and short rules.
- Floating dark squircle tool tiles with brand glyphs.
- Glass slabs/tablets, chrome rings, film strips.
- Paper grain and low-opacity noise.
- Soft, long, physical shadows.
- Asymmetric editorial grids with oversized type.

### Explicit anti-patterns

- Generic developer cards, rainbow gradients, purple AI glows, SaaS badges.
- Repeating the same floating-object composition in every section.
- Glassmorphism as a global surface treatment.
- Tilted/overlapping project cards (explicitly overridden).
- Portrait background alteration beyond background removal.
- Using reference screenshots as full backgrounds.

---

## 7. Asset inventory summary

### Available

| Asset | Path | Notes |
| --- | --- | --- |
| Portrait source | `Docs/UI-images/Professional picture White BG 1 by 1.png` | 756×756, opaque white background, no alpha cutout |
| Portrait working copy | `Client/public/assets/portrait/abdul-moiz-portrait-source.png` | Copied unchanged; not yet web-optimized |
| UI references | `Docs/UI-images/*.png` | 1672×941; design reference only, not shippable |
| Personal data | `Docs/data/about.json` | Name, role, one-sentence bio only |

### Missing / needs creation

**Content and data**

- Confirmed bio/story, location, email, social URLs.
- Confirmed projects (names, descriptions, categories, roles, links, cover images).
- Confirmed experience/education details.
- Availability status and timezone.
- Résumé/CV, if desired.
- Contact form endpoint (backend not in scope; use `mailto:` or a later integration).

**Visual assets**

- Transparent portrait cutout (or approval to use a cream/multiply treatment).
- Project cover images.
- Licensed photographic textures: architectural glass, building facade, tree reflection, lily still life, cinematic landscape/figure stills, vintage city film frames.
- Camera/rig image or a decision to render a stylized camera in CSS/SVG/3D.
- Optional stock/commissioned film strip stills.
- Social icons (can be inline SVG).
- Favicon and Open Graph image.
- Paper/grain texture (can be procedural SVG noise; no raster required).

**Code-based, no asset required**

- All typography and layout.
- Nav, buttons, filters, progress controls.
- Code editor/terminal/browser windows.
- Tech stack bar, colour wheels, timeline, prompt overlay.
- Glass panels, icon tiles, arcs, sparkles, film perforations.
- Chrome ring (R3F).
- Grain/paper noise (SVG filter).

---

## 8. Skills audit

### Pre-installed (discoverable through OpenCode)

| Skill | Source | Relevance |
| --- | --- | --- |
| `frontend-design` | anthropics/skills | Aesthetic direction, anti-generic UI |
| `gsap-core` | greensock/gsap-skills | Core tweens, easing |
| `gsap-timeline` | greensock/gsap-skills | Sequencing |
| `gsap-scrolltrigger` | greensock/gsap-skills | Scroll-driven motion, pinning |
| `gsap-react` | greensock/gsap-skills | `useGSAP`, cleanup |
| `gsap-plugins` | greensock/gsap-skills | Plugin usage |
| `gsap-performance` | greensock/gsap-skills | Animation performance |
| `threejs-fundamentals` | CloudAI-X/threejs-skills | Scene setup |
| `threejs-lighting` | CloudAI-X/threejs-skills | Lighting |
| `threejs-materials` | CloudAI-X/threejs-skills | Materials/chrome |
| `threejs-performance` | CloudAI-X/threejs-skills | 3D performance |
| `threejs-react-three-fiber` | CloudAI-X/threejs-skills | R3F composition |
| `vercel-react-best-practices` | vercel-labs/agent-skills | React/Next performance |
| `web-design-guidelines` | vercel-labs/agent-skills | UX/accessibility review |
| `webapp-testing` | anthropics/skills | Playwright QA |

### Created during this audit

| Skill | Purpose |
| --- | --- |
| `portfolio-art-direction` | Project-specific art direction, section identity matrix, anti-generic guardrails |
| `ui-reference-implementation` | Screenshot measurement, reconstruction, comparison workflow |
| `motion-engineering` | GSAP/ScrollTrigger/Lenis/R3F conventions, reduced motion, cleanup |
| `asset-integration` | Asset taxonomy, formats, transparency, layering, licensing, missing-asset policy |
| `frontend-quality-check` | Build, responsive, accessibility, performance, content and final QA gates |

All five were verified as discoverable by OpenCode during this session.

### Skill category coverage

| Required category | Installed / created coverage | Decision |
| --- | --- | --- |
| Frontend design | `frontend-design` + `portfolio-art-direction` | Covered. No duplicate general design skill installed. |
| UI reference implementation | `webapp-testing` + `ui-reference-implementation` | Covered. Screenshot capture via Playwright; visual interpretation via vision + the custom workflow. |
| Motion design | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-plugins`, `gsap-performance` + `motion-engineering` | Fully covered by official GreenSock skills plus project conventions. |
| Three.js / WebGL | `threejs-fundamentals`, `threejs-lighting`, `threejs-materials`, `threejs-performance`, `threejs-react-three-fiber` | Covered. One R3F scene only, so no additional 3D skill needed. |
| Frontend QA | `webapp-testing`, `web-design-guidelines`, `vercel-react-best-practices` + `frontend-quality-check` | Covered. Playwright Chromium installed and verified; `npm run build` and lint pass. |
| Asset integration | `asset-integration` | Created because no trusted official skill addressed this project's transparent portrait, film, glass, licensing, and layering needs. |

### Not installed / not needed

- No duplicate animation library (Framer Motion, AOS, Locomotive Scroll).
- No second icon library.
- No extra 3D abstraction layer.
- No backend/auth/database skills.
- No unrelated design or marketing skills.
- No additional external image-generation skill: the project forbids invented assets and the owner must supply or approve real photography.

### Verification

- All 15 pre-installed skills appeared in OpenCode's available skill list.
- All 5 custom skills appeared in OpenCode's available skill list after creation.
- Playwright `1.65.2` is installed locally as a dev dependency; Chromium and headless shell were downloaded and a scripted launch/screenshot succeeded.

---

## 9. Gaps, risks, and decisions needed

### Blocking content

1. **Projects:** confirm whether Munshi AI, RMS, and HCM-Lite are real. If not, supply the real project list with descriptions, categories, links, roles, and covers.
2. **Contact:** email, social URLs, location/timezone, availability.
3. **About:** a real 2–3 paragraph story, interests wording, and the accuracy of “01+ years”, “100% passion”, “∞ ideas”.
4. **Experience/education:** confirm Saylani Mass IT Training and Forman Christian College entries, dates, and whether an Experience section is wanted.
5. **Navigation:** confirm replacing `Journal` with `Contact`, or supply journal content.
6. **Footer links:** confirm which of Blog/Resources/FAQs/Privacy/Terms actually exist. Do not ship dead links.
7. **Hero role label:** reference says `WEB DEVELOPER / CREATIVE MIND`; data says `Creative Technologist`. Confirm final wording.

### Visual blockers

8. **Portrait cutout:** the supplied file has a white background. Supply a transparent PNG/WebP or approve a local, reviewed background removal. Facial identity will not be altered.
9. **Project covers and scene photography:** supply real assets or approve licensed sources (Unsplash/Pexels/public domain) with credits recorded.
10. **Camera rig image:** supply a transparent asset or approve a stylized code/3D interpretation.
11. **Reference placeholder brand `PEHNAVA`:** replace with AM identity unless it is a real project.

### Documented deviations

12. **Projects layout:** straight cards, not the reference's tilted stack. This is an explicit owner instruction.
13. **Skills numbering:** normalise to 01–04; the references mix 01/04, 03/04, 04/04, and 05/06.
14. **Contact/footer split:** the reference is one closing composition; the brief requires two sections. Preserve the visual language across both.
15. **Journal:** no content exists; propose Contact instead.

### Technical risks

16. The portrait has no alpha; hero overlap requires a cutout or a controlled blend fallback.
17. Four dense skill scenes plus a WebGL ring can hurt mobile performance. Mitigation: code-built UI, lazy 3D, no postprocessing, single canvas, reduced DPR.
18. `backdrop-filter` on large surfaces can cause scroll jank. Limit to small glass artifacts.
19. Next.js 16 and Tailwind 4.3 are newer than common training data. Always consult the bundled Next docs; preserve the existing Turbopack CSS pipeline.
20. Root and client lockfiles cause a non-fatal workspace warning. Resolve only with owner approval.

---

## 10. Preparation completed in this phase

- [x] Inspected every project directory, config, source file, and data file.
- [x] Opened and analysed all 11 UI images.
- [x] Verified framework/dependency versions and build behavior.
- [x] Repaired the corrupted 3D type package by installing the declared stack cleanly.
- [x] Installed GSAP, `@gsap/react`, Lenis, Lucide, Three.js, R3F, Drei, `@types/three`, and Playwright.
- [x] Verified `npm run build` and `npm run lint` pass.
- [x] Verified local Playwright/Chromium screenshot capability.
- [x] Verified OpenCode skill discovery conventions in `.agents/skills`.
- [x] Verified the 15 pre-installed skills are discoverable.
- [x] Created and verified 5 project-specific skills.
- [x] Created `Client/public/assets/` taxonomy and copied the portrait source.
- [x] Created the project documentation system in `Docs/project/`.
- [x] Created root `AGENTS.md` enforcing the docs and rules.

---

## 11. Audit conclusion

The technical foundation is sound and intentionally minimal. The visual direction is unusually well specified and should be treated as a reconstruction job, not an open-ended design exercise. The main risks are content gaps, not code: the site cannot be finished honestly without confirmed projects, contact details, biography, and a usable portrait cutout.

**Recommendation:** approve the architecture and art-direction plan, supply the missing content/assets, then implement in the roadmap order — foundation, hero, about, skills, projects, experience/contact/footer, motion polish, responsive QA.
