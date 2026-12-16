# Architecture — Portfolio 2026

**Status:** Proposed architecture for implementation.  
**Framework:** Next.js 16.5.1 App Router, React 19.3.1, TypeScript strict.  
**Rendering model:** Statically prerendered single page with client-side islands for motion and interaction.  
**Backend:** None. `server/` remains untouched.

---

## 1. Architectural principles

1. **Static first.** All content is known at build time. The page should prerender as static HTML.
2. **Client islands, not a client page.** Only components that need scroll, pointer, menu state, or WebGL become client components.
3. **Content separate from presentation.** Personal facts, projects, and skills live in typed data modules.
4. **One motion system.** GSAP + ScrollTrigger + Lenis, registered once. No second animation library.
5. **One 3D moment.** A single lazy-loaded chrome ring. Everything else is DOM/CSS/SVG.
6. **Scene-specific composition.** Complex layouts use CSS Modules; simple layout/type uses Tailwind utilities.
7. **Assets are local and inventoried.** No runtime dependency on random image hosts.
8. **Accessible by construction.** Semantics and reduced-motion behavior are part of the component API, not an afterthought.
9. **Preserve the working Next.js/Tailwind pipeline.** Do not replace `next.config.ts` or the Turbopack CSS rule.

---

## 2. Proposed folder structure

```text
Client/
├── public/
│   └── assets/
│       ├── portrait/
│       ├── projects/
│       ├── scenes/
│       ├── textures/
│       ├── icons/
│       ├── social/
│       └── og/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # fonts, metadata, providers, header/footer shell
│   │   ├── page.tsx                # composes the sections
│   │   ├── globals.css             # Tailwind import, tokens, base, grain, utilities
│   │   └── not-found.tsx           # optional branded 404
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── SiteFooter.tsx
│   │   │   └── SkipLink.tsx
│   │   ├── providers/
│   │   │   └── SmoothScrollProvider.tsx
│   │   ├── primitives/
│   │   │   ├── Button.tsx
│   │   │   ├── TextLink.tsx
│   │   │   ├── ChapterMarker.tsx
│   │   │   ├── Label.tsx
│   │   │   ├── Hairline.tsx
│   │   │   ├── Sparkle.tsx
│   │   │   ├── OrbitLine.tsx
│   │   │   ├── SectionShell.tsx
│   │   │   └── Reveal.tsx
│   │   ├── artifacts/
│   │   │   ├── AmMonogram.tsx
│   │   │   ├── IconTile.tsx
│   │   │   ├── ToolGlyphs.tsx
│   │   │   ├── GlassPanel.tsx
│   │   │   ├── CodeWindow.tsx
│   │   │   ├── TerminalCard.tsx
│   │   │   ├── BrowserFrame.tsx
│   │   │   ├── TechStackBar.tsx
│   │   │   ├── FilmStrip.tsx
│   │   │   ├── PaletteCard.tsx
│   │   │   ├── ColorWheel.tsx
│   │   │   └── GrainOverlay.tsx
│   │   ├── sections/
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── HeroPortrait.tsx
│   │   │   │   ├── HeroTimeline.tsx
│   │   │   │   └── Hero.module.css
│   │   │   ├── About/
│   │   │   │   ├── About.tsx
│   │   │   │   ├── AboutArt.tsx
│   │   │   │   ├── InterestsRail.tsx
│   │   │   │   └── About.module.css
│   │   │   ├── Skills/
│   │   │   │   ├── Skills.tsx
│   │   │   │   ├── SkillRail.tsx
│   │   │   │   ├── SkillChapter.tsx
│   │   │   │   ├── DevelopmentScene.tsx
│   │   │   │   ├── VisualDesignScene.tsx
│   │   │   │   ├── VideoEditingScene.tsx
│   │   │   │   ├── AiFilmmakingScene.tsx
│   │   │   │   └── Skills.module.css
│   │   │   ├── Projects/
│   │   │   │   ├── Projects.tsx
│   │   │   │   ├── ProjectRail.tsx
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   └── Projects.module.css
│   │   │   ├── Experience/
│   │   │   │   └── Experience.tsx   # only if confirmed content exists
│   │   │   ├── Contact/
│   │   │   │   ├── Contact.tsx
│   │   │   │   └── Contact.module.css
│   │   │   └── Footer/
│   │   │       └── Footer.tsx
│   │   └── three/
│   │       ├── ChromeRing.tsx       # client-only, dynamic import
│   │       └── ChromeRingFallback.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── navigation.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   ├── socials.ts
│   │   └── seo.ts
│   ├── lib/
│   │   ├── gsap.ts
│   │   ├── motion.ts
│   │   ├── cn.ts
│   │   └── format.ts
│   └── types/
│       └── content.ts
├── qa/                              # local Playwright scripts/screenshots (not shipped)
├── next.config.ts                   # preserve existing Turbopack + cache settings
├── package.json
└── tsconfig.json
```

### Notes

- Co-locate CSS Modules with the scene they style.
- No generic `components/ui` barrel. Import directly to keep dependencies obvious.
- Keep `artifacts/` for reusable physical objects; keep scene-only art inside the section folder if it is not reused.
- `qa/` should be ignored by Git or clearly marked local-only.

---

## 3. Rendering model

### Server components (default)

- `app/layout.tsx`
- `app/page.tsx`
- Static copy blocks and data imports
- SEO/metadata
- Footer (unless it needs scroll state)

### Client components (`"use client"`)

- `SiteHeader` (scroll direction, menu)
- `MobileMenu` (focus trap, Escape)
- `SmoothScrollProvider` (Lenis)
- `Hero` (load timeline, pointer parallax)
- `About` (scroll reveals, terminal line cycling)
- `Skills` scenes (scroll-linked artifacts, interactions)
- `ProjectRail` (filter, drag, arrows, progress)
- `Contact` (copy email, reveal)
- `ChromeRing` (WebGL)
- Anything using `useGSAP`, browser APIs, or state

### Boundary discipline

- Do not mark the whole page `"use client"`.
- Do not pass functions or GSAP instances across the server/client boundary.
- Data modules must be serialisable plain objects.
- `ChromeRing` uses `dynamic(() => import("@/components/three/ChromeRing"), { ssr: false })` inside a client wrapper.

### Next.js 16 notes

- Read the bundled docs before using any API that may have changed.
- `cacheComponents` and `partialPrefetching` are enabled. The page is static; no `use cache` is needed initially.
- Avoid `Date.now()`, `Math.random()`, or browser-only values during render; they cause prerender/hydration issues.
- The footer year should come from verified content (2026) or be computed on the server, not during a client render.
- If `metadataBase` is added, it requires a real deployment URL. Leave it unset until deployment.

---

## 4. Data management

### Typed content modules

All display content lives in `src/data/`. JSX must not contain hardcoded personal facts.

```ts
// types/content.ts
export type Project = {
  slug: string;
  title: string;
  category: "web-app" | "design" | "video" | "ai";
  summary: string;
  role: string;
  year: string;
  href: string | null;
  cover: string | null;
  status: "published" | "pending";
};

export type SkillChapter = {
  id: "development" | "visual-design" | "video-editing" | "ai-filmmaking";
  index: string;
  title: string;
  displaySans: string;
  displaySerif: string;
  summary: string;
  capabilities: { title: string; detail: string }[];
  proofPoints: { title: string; detail: string }[];
};
```

### Source of truth

- Personal facts originate in `Docs/data/about.json`.
- `src/data/profile.ts` mirrors only verified fields and uses `null` for unknowns.
- The JSON uses `"personal-details"` with a hyphen; do not import it directly into UI code. Normalise it in the data module and keep a comment pointing to the source.
- Projects, experience, and socials have no source file yet. They must remain explicitly empty/pending until the owner supplies data.
- Never import `Docs/` into the client bundle. Docs are project documentation, not runtime data.

### Pending content pattern

```ts
export const projects: Project[] = [
  // Add only owner-confirmed projects. Do not fill with reference examples.
];
```

UI should handle an empty projects list gracefully during development, but the production section is not considered complete until real projects exist.

### Navigation

Derive navigation from section ids:

```ts
export const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
```

No dead links. `Journal` is not included until content exists.

---

## 5. Styling architecture

### Layers

1. **Tokens** — `globals.css` via Tailwind 4 `@theme` and CSS custom properties.
2. **Base** — reset, selection, focus, scrollbar, grain, reduced-motion defaults.
3. **Utilities** — Tailwind for layout, spacing, type, colour.
4. **Scene CSS Modules** — complex absolute positioning, masks, 3D transforms, print artifacts, responsive recomposition.
5. **Component variants** — small `cn()` helper or conditional class maps; no styling library.

### Tailwind 4 setup

Preserve the existing import and Turbopack pipeline:

```css
@import "tailwindcss";

@theme inline {
  --color-cream: var(--cream-200);
  --color-ink: var(--ink-900);
  --color-oxblood: var(--oxblood-800);
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
}
```

Define raw tokens on `:root` so CSS Modules can use them too.

### CSS Modules vs utilities

- Use utilities for: grids, flex, gaps, padding, font sizes, colours, simple borders.
- Use CSS Modules for: hero type overlap, orbit geometry, glass slab stacks, film strip curves, poster collages, project rail transforms, masking.
- Do not mix three styling approaches (no styled-components, no SCSS, no inline style objects for static styling). Inline styles are acceptable only for dynamic transforms driven by JS.

### Class naming

- CSS Modules: semantic camelCase (`.heroStage`, `.orbitLine`, `.monolithStack`).
- Global utilities: use Tailwind.
- Data attributes for JS hooks: `data-hero-name`, `data-monolith`, `data-reveal`. Do not use styling classes as JS selectors.

---

## 6. Component contracts

### `SectionShell`

- Renders `<section id>`, optional chapter marker, optional `aria-labelledby`.
- Handles consistent vertical padding and max-width.
- Does not own animation.

### `Button`

- Polymorphic (`button` or `a`).
- Variants: `primary`, `ghost`, `icon`.
- Requires accessible label for icon-only usage.
- Forwards ref.

### `IconTile`

- Props: `glyph`, `label` (for accessible name if meaningful), `size`, `depth`, `className`.
- Renders decorative tile by default (`aria-hidden`), unless it links somewhere.
- No continuous animation; hover lift only.

### `CodeWindow`

- Props: filename, tree, code lines, status.
- Code is rendered as real text in a `<pre>`/`<code>` with `aria-label`.
- Syntax highlighting uses spans with token classes; no heavy highlighter dependency.
- Typing animation must not hide the full text from assistive tech; provide a visually hidden full version or animate only once after mount.

### `FilmStrip`

- Props: frames (src/alt), direction, curve, speed.
- CSS/SVG frame geometry; frames are `<Image>` or decorative if no meaningful content.
- Pauses when offscreen and under reduced motion.

### `ChromeRing`

- Client-only, lazy.
- Props: `className`, `reducedMotionFallback`.
- Owns renderer lifecycle and disposal.
- Pauses `frameloop` when offscreen.
- Accessible description via a surrounding `<figure>` and caption; canvas `aria-hidden`.

### `ProjectRail`

- Receives published projects.
- Handles filter state, arrow navigation, drag/scroll, keyboard.
- Provides a visible progress indicator and `aria-live` count.
- No tilt/rotation.
- Empty state is a clear message, not fake cards.

---

## 7. Animation architecture

### Registration

`src/lib/gsap.ts`:

```ts
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
export { gsap, ScrollTrigger, SplitText, useGSAP };
```

Import from this module everywhere. Never register plugins twice.

### Smooth scroll

`SmoothScrollProvider` owns the single Lenis instance and syncs it with ScrollTrigger. It also exposes a context for anchor scrolling and `lenis.stop/start` for the mobile menu.

### Scene animation

- Each animated section is a client component with a local ref and `useGSAP({ scope })`.
- Responsive behavior via `gsap.matchMedia()`.
- Reduced motion via `matchMedia` query; render final states.
- SplitText instances reverted on cleanup.
- ScrollTrigger refreshed after `document.fonts.ready` and hero image decode.

### 3D

- Only `ChromeRing`.
- Dynamic import, IntersectionObserver mount, DPR cap, no postprocessing.
- Unmount/dispose when far offscreen or on reduced motion.

Full conventions: `Docs/project/ANIMATION-GUIDELINES.md`.

---

## 8. Asset architecture

- All runtime assets in `Client/public/assets/`.
- Referenced by root-relative paths (`/assets/...`).
- Intrinsic dimensions recorded in data or component props.
- `next/image` for raster; inline SVG for marks and linework.
- Reference images stay in `Docs/UI-images/` and are never served.
- Licence/source log in `Docs/project/ASSET-INVENTORY.md`.
- The portrait source copy is `public/assets/portrait/abdul-moiz-portrait-source.png`; the final optimized cutout will replace it in usage, not overwrite the source without approval.

---

## 9. State management

Use local React state only:

- Mobile menu open/closed.
- Active skill chapter (if a rail highlights the current scene).
- Project filter.
- Project rail progress/index.
- Copy-email confirmation.
- WebGL availability/reduced-motion.

No Redux, Zustand, Jotai, or React Query. There is no server data to cache.

If a value must be shared across distant components (e.g. Lenis instance), use a small React context. Do not create a global store for UI toggles.

---

## 10. Accessibility architecture

- `SkipLink` first in the DOM.
- `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- One `<h1>` in the hero; each section has an `<h2>`.
- Mobile menu: focus trap, Escape closes, focus returns to trigger, `aria-expanded`, `aria-controls`.
- Project filters: tablist semantics or a group of toggle buttons with `aria-pressed`; arrow-key support if tabs.
- Skill chapter rail: anchor links with `aria-current="true"` on the active scene.
- Decorative artifacts `aria-hidden="true"`.
- Code windows have an accessible text alternative.
- Motion respects `prefers-reduced-motion`.
- All focus states visible and tested on both cream and dark surfaces.

---

## 11. SEO and metadata

- Title: `Abdul Moiz — Creative Technologist`.
- Description: derived from verified bio, not invented.
- Open Graph/Twitter image built from the AM identity and a real portrait/scene (later).
- `lang="en"`.
- `robots` default index.
- Add `Person` JSON-LD only with verified `sameAs` social URLs and email; omit unknown fields.
- No fake location or company.

---

## 12. Performance architecture

- Static page, minimal client hydration.
- GSAP + ScrollTrigger + SplitText bundled once; no duplicate imports.
- Three.js/Drei in a separate dynamic chunk.
- Lucide icons imported individually (`import { ArrowUpRight } from "lucide-react"`).
- Images: AVIF/WebP, `sizes`, lazy except hero.
- Fonts: two families, latin subset, `display: swap`.
- CSS: tokens + modules; no CSS-in-JS runtime.
- Grain via SVG filter or small tile, not a huge PNG.
- No smooth-scroll library besides Lenis.
- No video autoplay on mobile unless approved and muted with poster.

Targets: Lighthouse mobile ≥90, LCP ≤2.5s, CLS ≤0.05, INP ≤200ms.

---

## 13. Error and fallback strategy

- If JS fails, the page must still show all content in its final state. Avoid CSS that permanently hides elements until JS runs.
- If WebGL fails, show `ChromeRingFallback` (CSS chrome) or a static composition.
- If `backdrop-filter` is unsupported, glass becomes a translucent solid panel.
- If images fail, show a neutral tonal background and alt text; layout must not collapse.
- Empty projects state: a clear message, not fabricated cards.
- Contact email unavailable: hide the action rather than shipping a broken link.
- 404 page: simple branded return link.

---

## 14. Testing and verification

### Per-section

- `npm run build`
- `npm run lint`
- Playwright screenshots at 390, 768, 1440, 1672×941
- Keyboard walkthrough
- Reduced-motion walkthrough
- Overflow check

### Final

- Full-page screenshot review at 1672×941 and 390×844
- Lighthouse mobile + desktop
- Network panel: no oversized images or unexpected third-party requests
- Console: no errors/warnings
- Link audit: no `href="#"` or dead routes

### Commands

```bash
cd Client
npm run dev
npm run lint
npm run build
node qa/capture.mjs   # local screenshot script, when added
npx playwright test   # if/when a formal test suite is added
```

`playwright` is installed as a local dev dependency; Chromium is installed in the user-level Playwright cache.

---

## 15. Explicit non-goals

- No backend routes, database models, auth, or API clients.
- No CMS integration.
- No deployment configuration until owner approval.
- No multi-page blog/journal.
- No second theme (dark mode toggle) unless requested.
- No automatic generated content or AI-written personal claims.
