# Architecture — Portfolio 2026

**Status:** Implemented architecture (updated 24 December 2026).  
**Framework:** Next.js 16.5.1 App Router, React 19.3.1, TypeScript strict.  
**Rendering model:** Statically prerendered single page with client-side islands for motion and interaction.  
**Backend:** None. `server/` remains untouched.

---

## 1. Architectural principles

1. **Static first.** All content is known at build time. The page prerenders as static HTML.
2. **Client islands, not a client page.** Only components that need scroll, menu state, or `useGSAP` become client components.
3. **Content separate from presentation.** Personal facts, projects, and skills live in typed data modules.
4. **One motion system.** GSAP + ScrollTrigger + Lenis, registered once. No second animation library.
5. **No WebGL in the current direction.** The earlier chrome-ring / skill-scene artifacts were removed in favour of straight photographic plates plus the code-built Skills artifacts (`DevTerminal` for Web Development, `DesignSpecimen` for Visual Design). `three`, `@react-three/fiber`, `@react-three/drei` remain installed but unused; do not remount a canvas without owner approval.
6. **Scene-specific composition.** Layouts live in CSS Modules per section; shared tokens and a small shared class set live in `globals.css`.
7. **Assets are local and inventoried.** No runtime dependency on random image hosts.
8. **Accessible by construction.** Semantics and reduced-motion behavior are part of the component API, not an afterthought.
9. **Preserve the working Next.js/Tailwind pipeline.** Do not replace `next.config.ts` or the Turbopack CSS rule.

---

## 2. Proposed folder structure

```text
Client/
├── public/
│   └── assets/
│       ├── portrait/              # original source + transparent cutout webp
│       ├── scenes/                # about, skills and contact film stills
│       ├── projects/              # project covers
│       ├── textures/
│       ├── icons/
│       ├── social/
│       └── og/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # fonts, metadata, provider, skip link, progress, header, grain
│   │   ├── page.tsx                # composes Hero, About, Skills, Projects, Contact
│   │   └── globals.css             # Tailwind import, tokens, shared classes, split helpers, grain
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx / .module.css
│   │   │   ├── MobileMenu.tsx / .module.css
│   │   │   └── SkipLink.tsx
│   │   ├── providers/
│   │   │   └── SmoothScrollProvider.tsx
│   │   ├── primitives/
│   │   │   ├── AmMonogram.tsx
│   │   │   ├── Marquee.tsx / .module.css
│   │   │   ├── RotatingBadge.tsx / .module.css
│   │   │   └── ScrollProgress.tsx / .module.css
│   │   ├── artifacts/
│   │   │   ├── DesignSpecimen.tsx / .module.css
│   │   │   ├── DevTerminal.tsx / .module.css
│   │   │   ├── GrainOverlay.tsx
│   │   │   ├── SocialGlyphs.tsx
│   │   │   ├── ToolLogos.tsx
│   │   │   ├── ToolOrbit.tsx / .module.css
│   │   │   └── ViewportAtmosphere.tsx / .module.css
│   │   └── sections/
│   │       ├── Hero/      (Hero.tsx, Hero.module.css)
│   │       ├── About/     (About.tsx, About.module.css)
│   │       ├── Skills/    (Skills.tsx, Skills.module.css)
│   │       ├── Projects/  (Projects.tsx, Projects.module.css)
│   │       └── Contact/   (Contact.tsx, Contact.module.css)
│   ├── hooks/
│   │   └── useMagnetic.ts
│   ├── data/
│   │   ├── profile.ts
│   │   ├── navigation.ts
│   │   ├── skills.ts
│   │   ├── tools.ts
│   │   ├── projects.ts
│   │   └── socials.ts
│   ├── lib/
│   │   ├── gsap.ts
│   │   ├── blurReveal.ts
│   │   └── cn.ts
│   └── types/
│       └── content.ts
├── qa-temp/                          # local-only Playwright scripts/screenshots (deleted after review)
├── next.config.ts                    # preserve existing Turbopack + cache settings
├── package.json
└── tsconfig.json
```

### Notes

- Co-locate CSS Modules with the section they style.
- No generic `components/ui` barrel. Import directly to keep dependencies obvious.
- Keeping the root lean: no unused artifacts, primitives, or section folders.
- Temporary QA scripts/screenshots live in `qa-temp/` and are removed after review (never committed).

---

## 3. Rendering model

### Server components (default)

- `app/layout.tsx`, `app/page.tsx`
- `SkipLink`, `AmMonogram`, `GrainOverlay`, `SocialGlyphs` (pure SVG/static)

### Client components (`"use client"`)

- `SiteHeader` (scroll-spy active section, scrolled state, auto-hide/reveal state, menu state)
- `MobileMenu` (focus trap, Escape, scroll lock)
- `SmoothScrollProvider` (Lenis + ScrollTrigger sync + scroll-margin-aware anchor scrolling)
- `ScrollProgress` (rAF-throttled progress bar)
- `Marquee` (offscreen observer; no manual control)
- `DevTerminal` (rendered inside `Skills` for Web Development; scrubbed GSAP typing timeline + inline caret; static complete reduced-motion/no-JS state)
- `DesignSpecimen` (rendered inside `Skills` for Visual Design; single scrubbed GSAP narrative timeline for the monochrome motion-design workspace illustration, runtime-measured graph handle/curve draw-on, pointer cursor drag/click choreography + pen cursor riding the curve; complete static reduced-motion/no-JS state)
- `ToolOrbit` (rendered inside `About`; CSS orbit + offscreen observer; evenly spaced logo medallions; icons from local `ToolLogos.tsx`)
- `Hero`, `About`, `Skills`, `Projects`, `Contact` (GSAP heading reveals / parallax / counters / pointer spotlight / scroll-to)
- `lib/gsap.ts`, `lib/blurReveal.ts`, `hooks/useMagnetic.ts` (client-only helpers)

### Boundary discipline

- Do not mark the whole page `"use client"`.
- Do not pass functions or GSAP instances across the server/client boundary.
- Data modules are serialisable plain objects.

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

export type ToolFamily = {
  id: "development" | "editing" | "designing" | "others";
  label: string;
  tools: string[];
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

- Personal facts were originally supplied in `Docs/data/about.json` (since removed) and are mirrored in `src/data/profile.ts`; `null` marks unknown fields.
- About tool families live in `src/data/tools.ts` (`ToolFamily[]`, owner-supplied 21 Dec 2026: Development, Editing, Designing, Others). Only 14 confirmed tool labels are present; the “Others” group awaits additional owner-confirmed names — never invent names in JSX or data.
- Derive verifiable values only; do not invent fields the source did not confirm.
- Projects, experience, and socials have no final source data yet. They remain explicitly empty/pending until the owner supplies verified content.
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
  --font-serif: var(--font-editorial);
}
```

Define raw tokens on `:root` so CSS Modules can use them too.

### CSS Modules vs utilities

- Use utilities sparingly (Tailwind 4 is installed; most composition lives in CSS Modules).
- Use CSS Modules for: hero split and marquee, heading reveal wrappers, plate parallax, sticky chapter index, card spotlight hovers, mobile menu overlay, section-specific grids.
- Do not mix three styling approaches (no styled-components, no SCSS, no inline style objects for static styling). Inline styles are acceptable only for JS-driven dynamic custom properties (e.g. `--progress`, `--spot-x`, `--marquee-duration`).

### About Tool Orbit

- `ToolOrbit` is a client component under `components/artifacts/` consumed by `About`; its layout/motion lives in `ToolOrbit.module.css`. `ToolLogos.tsx` holds the inline monotone Simple Icons paths keyed by tool label (plus a neutral fallback mark) — no icon-library dependency or external requests.
- Layers are isolated (`isolation: isolate`): brain figure `z-index: 0` (processed WebP with baked tone-aware halftone screen), hairline ring `z-index: 1`, rotating track `z-index: 2`.
- Dynamic values (`--angle`, `--counter-start`, `--counter-end`) are inline CSS custom properties; all other styling is in the CSS Module. Angles are evenly spaced deterministically during render (`(index + 0.5) × 360 / count`), so new owner tools slot in without hand-tuned positions; medallion size is CSS `--token-size`, logo scale `58%`.
- No physics/animation loop; orbit motion and offscreen pause are CSS + `IntersectionObserver` with the `data-offscreen` attribute.

### Skills code-built artifacts

- `DevTerminal` and `DesignSpecimen` are client components under `components/artifacts/` rendered by `Skills` in place of the Web Development and Visual Design plates; layout/motion lives in each `.module.css`. The remaining two chapters (Video Editing, AI Filmmaking) keep `next/image` colour plates. Decorative illustration in `DesignSpecimen` is monochrome-only and uses inline SVG (easing graph curve/handles/nodes/pen nib, pointer cursor arrow, tool-rail icons), CSS geometry and an HTML/CSS `● Inter / Instrument Serif` caption; it adds no raster, canvas, font or dependency.
- Skills chapter isolation (`Skills.module.css`): desktop `≥ 900px` each `.chapter` is `min-height: calc(100svh - var(--header-h) - 7rem)`, grid `align-items: center`, `scroll-margin-top: calc(var(--header-h) + 5.65rem)`; `nav[aria-label="Skill chapters"]` is sticky at `top: var(--header-h)` with `::before` opaque `cream-200` backdrop (`box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)`) covering the gutters and the header-height band above so previous chapter tails are hidden. Stacked `≤ 899px`: single column with `row-gap: clamp(2rem, 5vw, 2.75rem)`, `padding-top: clamp(3.25rem, 10vw, 5rem)`, `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)`, `scroll-margin-top: calc(var(--header-h) + 1.25rem)`; non-last bottom padding ≥ 84px anchor offset clears the previous chapter from the viewport (first top / last bottom reset; stats row tightens to `padding-bottom: clamp(3.5rem, 12vw, 4.5rem)` ≤ 899px).
- `Skills` selector `.chapter:nth-child(even) > figure { order: -1 }` places the Development terminal and Video Editing plate left on desktop (even children); Visual Design (3rd child, odd) shows copy left / specimen right; AI Filmmaking (5th, odd) shows copy left / plate right. Below 900px all chapters stack copy then artifact/plate.

#### Development — `DevTerminal`

- Copy is the confirmed stack in `src/data/skills.ts` (Frontend: React, Tailwind, GSAP; Backend: Node.js, Express, MongoDB; API & Systems: REST APIs, integrations, scalable architecture) — 3 command lines + 4 output lines = 141 character spans; no invented commands/packages/metrics.
- `figure.terminal` is `role="img"` with an `aria-label` summarising the stack; the inner window is `aria-hidden="true"`; no focusable elements. Tokens: `ink-950` (#121010) window, `ink-900` (#171412) title bar, `cream-100` output, 58% cream command lines, oxblood/sand/grey title dots, `--radius-media` (12px), soft shadow. System monospace stack only inside this artifact.
- Sizing: `container-type: inline-size`; fluid font/padding via `clamp` + `cqw`; aspect 5:4 ≥ 900px, 16:10 ≤ 899px, auto height ≤ 639px. Hook/test attributes: `data-dev-terminal`, `data-terminal-window`, `data-terminal-path`, `data-terminal-dot`, `data-terminal-body`, `data-terminal-line`, `data-terminal-char`, `data-terminal-caret`.
- Motion: single GSAP timeline scrubbed at `0.35`; ScrollTrigger desktop `top 85% → top 22%`, mobile `top 88% → bottom 66%`; `gsap.matchMedia()` conditions reduceMotion / desktop / mobile (see `ANIMATION-GUIDELINES.md`). Reduced motion skips hiding/timeline and CSS hides the caret; SSR/no-JS renders the complete transcript.

#### Visual Design — `DesignSpecimen`

- Copy/capabilities remain the truthful `src/data/skills.ts` content; the illustration is a **monochrome-only** code-built motion-design workspace made from HTML/CSS plus decorative inline SVG (no raster image, canvas, monospace, new font, oxblood or sand accents; cream/ink/grey tokens only).
- Structure: root `<figure role="img" aria-label="Monochrome motion-design workspace illustration: a pointer cursor drags out a dark artboard holding an oversized Aa type specimen in Inter and Instrument Serif, selected inside a bounding box with four corner handles; a vertical tool rail sits beside it; an inspector panel holds an easing graph whose bezier handles, anchor points and curve are drawn by a pen cursor, three stacked layer rows and four tonal swatches; a caption reads Inter / Instrument Serif.">` wrapping an `aria-hidden="true"` stage; `container-type: inline-size`, aspect 5:4 ≥ 900px, 4:3 640–899px, 1:1 ≤ 639px; internal geometry uses `cqw` with `clamp()` floors, `isolation: isolate`, `overflow: hidden`, `--radius-media` (12px) frame, soft shadow, 1px inner inset hairline. Scene: quiet dot-grid mat (`stage::before`, radially masked); `cream-50` vertical tool rail (top 8.4cqw, left 5cqw; pointer, pen, `T`, frame; active tool solid `ink-950` circle + `cream-50` glyph); dark `ink-950` artboard (top 8.4cqw, left 12.2cqw, width 47cqw, height `--design-panel-h: 47.94cqw`, `--design-radius: clamp(10px, 1.5cqw, 18px)`) with radial sheen (`ink-800 → ink-950 58%`), 1px 7% cream inset hairline, top-right concentric hairline ring (36cqw), separate shadow layer, opened on scroll via `clip-path`; oversized `Aa` (`29.5cqw`, line-height 0.74): Inter 800 `A` `cream-50` + Instrument Serif italic `a` `cream-200`; cream hairline selection box (72% `cream-50`, inset -2.6/-2.1/-2.2/-2.2cqw) with four solid `cream-50` square handles (`clamp(6px, 1.25cqw, 11px)`); `cream-50` inspector (top 8.4cqw, left 62.6cqw, width 32.2cqw, height `--design-panel-h`) with `cream-100` easing-graph card (SVG `viewBox="0 0 100 64"`, grid, handle lines `M8 53 L24 53` / `M92 11 L32 11` at 0.7px 48% ink, curve `M8 53 C24 53 32 11 92 11` at 1.3px `ink-950`, ink anchor rects at `6.4,51.4` / `90.4,9.4`, `cream-50`/ink control circles r 1.8 at `24,53` / `32,11`, four-part pen nib parked at `transform="translate(92 11)"`), hairline rule, three layer rows (active first row `ink-950`/cream bars; inactive `cream-100`/ink bars 54%/68%/42%), hairline rule, pill tone tray (`cream-100`) of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`); bottom-left `● Inter / Instrument Serif` caption (bottom 4.4cqw, left 5.2cqw, Inter 500 `ink-500`, `ink-900` dot); macOS-style pointer cursor (`ink-950` fill + 1.7px `cream-50` non-scaling outline, `viewBox="0 0 17 24"`, rest top 46.8cqw, left 54.8cqw, width `clamp(1.35rem, 5.4cqw, 3.1rem)`, `transform-origin: 24% 18%`, tip hotspot `(4, 4.2)`) inside a full-stage cursor track.
- Hook/test attributes: `data-design-specimen`, `data-design-stage`, `data-design-caption`, `data-design-toolbar`, `data-design-tool="pointer"|"pen"|"type"|"frame"`, `data-design-artboard-shadow`, `data-design-artboard`, `data-design-selection`, `data-design-handle`, `data-design-glyph="sans"|"serif"`, `data-design-inspector`, `data-design-graph-handle`, `data-design-graph-curve`, `data-design-graph-node="start"|"end"|"control"`, `data-design-pen`, `data-design-layers`, `data-design-layer`, `data-design-tone="ink"|"charcoal"|"grey"|"cream"`, `data-design-cursor-track`, `data-design-cursor`.
- Motion: one scrubbed `gsap.timeline` (defaults `ease: "none"`, total 1.60s) in `useGSAP` + `gsap.matchMedia()` conditions (`reduceMotion`, `desktop` ≥ 900px, `tablet` 640–899.98px, `mobile` ≤ 639.98px); reduced-motion returns before measuring/drawing. ScrollTrigger `trigger` root; `start: "top 88%"` desktop / `"top 92%"` tablet+mobile; `end: "top 40%"` desktop / `"top 56%"` tablet+mobile; `scrub: 0.4`; `onRefresh` derives pen placement from trigger progress when mounted already scrolled past (guarded by an `active` flag). Narrative: pointer enters/presses and drags artboard clip open 0.00–0.43; moves to `T` tool 0.48–0.61, click + highlight swap 0.61–0.76; clicks sans stamp point 0.67–0.79, Inter `A` stamps 0.78–0.98; clicks serif stamp point 0.84–0.94, serif `a` slides 0.94–1.16, selection 0.96–1.14, four handles pop 1.00; clicks first layer row 1.02–1.15, tool returns to pointer 1.16–1.30, layer rows unfold 1.17–1.47, tone dots pop 1.25, pointer returns to rest 1.26–1.42. Parallel pen: enters graph 0.78–0.94, start anchor 0.92–1.08, handle lines draw 0.94/0.98 (runtime `getTotalLength()` dash lengths in user units), control circles 1.04, curve draws 1.04–1.38 with pen riding `getPointAtLength` via `onUpdate`, end anchor 1.36–1.52; hold to 1.60. Copy/capabilities remain truthful `src/data/skills.ts` content; reduced motion/no-JS renders the complete final scene statically with no inline animation styles.
- Cleanup: removes inline `stroke-dasharray`/`stroke-dashoffset` from handle lines + curve, clears pen inline style and resets `transform="translate(92 11)"`, then `mm.revert()` reverts all tweened styles (transform/opacity/visibility/colors); no listeners or observers.

### Class naming

- CSS Modules: semantic camelCase (`.portraitFrame`, `.titleSerif`, `.cardMedia`).
- Shared classes in `globals.css`: `.container`, `.btn`, `.displaySans`, `.displaySerif`, `.grain-overlay`, `.skip-link`.
- Data attributes for JS hooks: `data-hero-heading`, `data-about-heading`, `data-skill-heading`, `data-project-title`, `data-contact-heading`. Do not use styling classes as JS selectors.

---

## 6. Component contracts

### `SiteHeader`

- Fixed header; `data-scrolled` toggles the translucent-white frosted backdrop (`background: rgb(255 255 255 / 0.78)`, `backdrop-filter: blur(22px) saturate(1.25)`, soft drop shadow `0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline; `box-shadow` transitions `260ms ease`) once `scrollY > 24`; transparent at top and while the mobile menu is open (`data-menu-open="true"` sets background transparent, `box-shadow: none`, `backdrop-filter: none`). Under `prefers-reduced-transparency: reduce`, the scrolled header falls back to opaque `cream-200` with no blur.
- Auto-hides above the viewport (`data-hidden="true"` → `translateY(calc(-100% - 2px))`, `380ms cubic-bezier(0.22, 1, 0.36, 1)`, `inert`, `pointer-events: none`) once `#hero` has left the header line and scrolling down (`>= 4px` delta). Reveals on upward scroll (`>= 4px` delta), non-touch pointer within top `32px` (held while over the visible header), keyboard focus inside, or menu open; deep links start visible.
- Tracks the active section with a rAF-throttled scroll-spy over `[data-section]` (line at 42% viewport; bottom forces last section) and sets `aria-current="location"`.
- Anchors call `preventDefault()` and use `scrollTo()` from `SmoothScrollProvider` (Lenis when motion is allowed, scroll-margin-aware instant fallback under reduced motion). Pointer activations blur the clicked header control so the header can hide.
- Menu button swaps `Menu`/`X` icons, sets `aria-expanded`/`aria-controls`, and closes on desktop breakpoint change.

### `MobileMenu`

- Rendered only while open (`role="dialog"`, `aria-modal`).
- Locks body scroll, stops Lenis, focuses the first link, traps Tab/Shift+Tab, closes on Escape.
- Cleanup restores overflow and restarts Lenis; `SiteHeader.closeMenu({ restoreFocus })` returns focus to the trigger for Escape/keyboard closes and skips it for pointer closes/navigations so the header can auto-hide.
- Navigation links use bold sans; Contact is Instrument Serif italic.

### Section components (`Hero`, `About`, `Skills`, `Projects`, `Contact`)

- Each owns its layout CSS Module and a scoped `useGSAP` block wrapped in `gsap.matchMedia()`.
- Heading-only blur-focus reveals (`blurRevealHeading`) fire once on load/scroll; image parallax scrubs the two remaining photographic Skills plates (Video Editing, AI Filmmaking); `DevTerminal` types its verified stack via a scrubbed timeline and `DesignSpecimen` builds its motion-design workspace via one scrubbed scene timeline; About renders `ToolOrbit` (CSS orbit, offscreen pause, reduced-motion static state) and counters count once; Skills chapter isolation/sticky index and header active nav use scroll-spy listeners.
- Under reduced motion, `matchMedia` skips all tweens/listeners so the final layout renders immediately.
- `Contact` is the closing `<footer id="contact">`; the other four sit inside `<main>`.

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
- Heading reveals go through `blurRevealHeading` (SplitText `words,chars`, `tag:"span"`, `aria:"auto"`, `autoSplit:false`); cleanup kills tween + reverts split.
- Responsive/reduced-motion behavior via `gsap.matchMedia()`.
- Image parallax scrubs with `fromTo` + `scrub: true` for the two remaining photographic Skills plates; `DevTerminal` uses a scrubbed `gsap.timeline` toggling char `autoAlpha` with caret updates; `DesignSpecimen` uses one scrubbed `gsap.timeline` (`scrub: 0.4`) animating transforms, opacity, tool highlight colours and dashoffset across its monochrome workspace parts, with runtime-measured graph handle/curve dash lengths in path user units and a pen cursor riding the curve via `getPointAtLength`; stat counters keep final value in `aria-label`.
- Marquees and rotating badges use plain CSS keyframes (offscreen-paused, static under reduced motion), no JS ticker.
- `ScrollTrigger.refresh()` once after `document.fonts.ready`; `SmoothScrollProvider` destroys Lenis and ticker callback on unmount.

### 3D

- **None active.** The previous chrome ring and custom skill scenes were removed; Three.js packages remain installed but are not imported anywhere. Do not add another canvas without approval.

Full conventions: `Docs/project/ANIMATION-GUIDELINES.md`.

---

## 8. Asset architecture

- All runtime assets in `Client/public/assets/`.
- Referenced by root-relative paths (`/assets/...`).
- Intrinsic dimensions recorded in data or component props.
- `next/image` for raster; inline SVG for marks and linework.
- Reference images stay in `Docs/UI-images/` and are never served.
- Licence/source log in `Docs/project/ASSET-INVENTORY.md`.
- The portrait source copy is `public/assets/portrait/abdul-moiz-portrait-source.png`; `abdul-moiz-portrait.webp` is the transparent derivative used in the hero (full colour). Never overwrite the source.

---

## 9. State management

Use local React state only:

- Mobile menu open/closed (`SiteHeader`).
- Header scrolled flag, auto-hide/reveal flags (`scrollHidden`, `pointerActive`, `focusWithin`) and active section id.
- Scroll lock / focus management inside `MobileMenu`.

No Redux, Zustand, Jotai, or React Query. There is no server data to cache.

If a value must be shared across distant components (e.g. Lenis instance), use a small React context. Do not create a global store for UI toggles.

---

## 10. Accessibility architecture

- `SkipLink` first in the DOM.
- `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- One `<h1>` in the hero; each section has an `<h2>`.
- Mobile menu: focus trap, Escape closes, focus returns to trigger, `aria-expanded`, `aria-controls`.
- Project filters: tablist semantics or a group of toggle buttons with `aria-pressed`; arrow-key support if tabs.
- Skill chapter rail: anchor links with `aria-current="location"` on the active scene; only one chapter lands per screen (desktop sticky index + opaque backdrop covering previous tails; stacked layouts clear previous chapter via ≥ 84px bottom padding).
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
- Three.js/Drei are not imported in the current build (no WebGL canvas).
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

- If JS fails, the page must still show all content in its final state. CSS never hides content awaiting JS; heading reveal tweens only run client-side after mount inside a `matchMedia` gate and fully revert on cleanup/reduced motion.
- No WebGL to fail over; if one is reintroduced later it needs a static fallback.
- If images fail, the `cream-300` mat and alt text remain; layout does not collapse.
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
node qa-temp/capture.mjs   # local screenshot script, when added
npx playwright test        # if/when a formal test suite is added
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
