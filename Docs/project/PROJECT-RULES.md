# Project Rules — Portfolio 2026

**Binding rules for all implementation.** Read with `AGENTS.md`, `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, and `ANIMATION-GUIDELINES.md`.

---

## 1. Scope

- Frontend only. `Client/` is the application.
- Do not implement backend, database, authentication, CMS, or server APIs.
- Do not modify or populate `server/`.
- Do not deploy, publish, or connect analytics without owner approval.
- Do not remove the Next.js-generated block in `Client/AGENTS.md`.
- Preserve the working Tailwind/Turbopack configuration in `next.config.ts`.

---

## 2. Source of truth

| Topic | Source |
| --- | --- |
| Personal facts | `src/data/profile.ts` + owner confirmation (original `Docs/data/about.json` was removed) |
| Visual references | `Docs/UI-images/` + `Docs/Inspirations/` |
| Design tokens | `Docs/project/DESIGN-SYSTEM.md` |
| Architecture | `Docs/project/ARCHITECTURE.md` |
| Motion | `Docs/project/ANIMATION-GUIDELINES.md` |
| Assets | `Docs/project/ASSET-INVENTORY.md` |
| Roadmap/status | `Docs/project/DEVELOPMENT-ROADMAP.md` |
| Session context | `Docs/context/` + latest dated handoff file |

If code and documentation disagree, stop and resolve it. Do not silently drift.

---

## 3. Content integrity

- **Never invent** personal details, projects, clients, testimonials, metrics, awards, dates, social links, or job titles.
- Reference content (e.g. Munshi AI, RMS, HCM-Lite, PEHNAVA) is not automatically real. Confirm with the owner.
- Do not propagate the typo `creaive` from `about.json`.
- Do not claim “Available for opportunities” unless the owner confirms it.
- Do not ship dead links (`href="#"`, `#journal`, missing socials, privacy pages that do not exist).
- Project cards must contain real descriptions and covers; if data is missing, show an honest empty/coming-soon state or omit the section.
- Use sentence case for body, navigation and buttons. Avoid uppercase labels and micro-copy.
- Do not use AI to generate personal claims or project results.

---

## 4. Design constraints

### Typography

- Primary: **Inter**. Secondary: **Instrument Serif italic** for expressive support only.
- No third display family.
- Monospace only inside code/terminal artifacts.
- **Emphasis rule:** important words are bold, large Inter sans (weight 800), distinctly larger than the serif support and given a distinct scale per section (Hero fixed; About → Skills → Projects → Contact grows); supporting phrases are italic Instrument Serif; body paragraphs are plain, readable Inter sans. One serif-italic supporting phrase per headline.
- Display type must be real text, never an image.
- Body copy at least 16px on mobile.
- Keep body line length ≤68ch.
- No micro-labels, overlines, counters, or uppercase captions; navigation and buttons are sentence case.

### Colour

- Canvas: cream `#EDE6DE`.
- Text/dark: ink `#171412`.
- Accent: oxblood `#4F1010`.
- Editorial does **not** mean black and white: keep colour photography, and keep the hero portrait full colour and unfiltered. Apply at most a light unifying grade to plates.
- No blue, purple, teal, green, neon, rainbow gradients, or second accent introduced by UI (photography may contain natural colour).
- Oxblood occupies roughly 3–7% of a viewport.
- Do not introduce a dark theme or colour mode without approval; the dark Contact panel is the single approved dark surface.

### Composition

- Every section must have its own composition. Do not repeat the same card arrangement or floating-object pattern.
- Project cards are straight landscape cards. No tilt, rotation, or confusing overlap.
- No decorative glass panels (outside the owner-approved scrolled header glass bar and viewport edge blur), orbiting lines (outside the single approved About Tool Orbit ring), floating tiles, or chrome artifacts.
- Use generous whitespace; do not fill empty space with decorative cards.
- Chapter numbers, kickers and decorative rules are not used; only essential content remains (the Skills chapter index numbers are navigation).
- **No square-shaped containers with sharp borders.** Buttons are softly rounded outlined controls (10px radius, transparent fill, ink hairline border) that fill solid `oxblood-800` with `cream-50` text/icon on hover; media plates and image frames have rounded corners; icon controls are circular; bordered surfaces never have sharp 90° corners.

### Motion

- GSAP is the only animation engine. No Framer Motion, AOS, Locomotive Scroll, or CSS animation libraries.
- One Lenis instance. No WebGL canvas is active in the current direction; do not add one without approval. No scroll hijacking of the whole page.
- Respect `prefers-reduced-motion` and `prefers-reduced-transparency` (static atmosphere layers have no animation; reduced transparency removes edge blur and softens the vignette).
- If the page is not beautiful with animation off, fix the static design.

---

## 5. Coding standards

### TypeScript

- Strict mode is required. Do not weaken `tsconfig.json`.
- No `any` to silence errors. Use proper types, discriminated unions, or `unknown` + narrowing.
- Prefer `type` for data shapes and `interface` for extendable component props.
- Use `as const satisfies` for static data arrays.
- All exported functions/components have clear inferred or explicit return types where it aids readability.
- Do not leave unused imports, variables, or dead code.

### React / Next.js

- Default to server components. Add `"use client"` only for state, effects, browser APIs, or GSAP.
- Do not mark the page or layout as a client component.
- Use the App Router. No pages router.
- One component per file; file name matches the component.
- Server/client boundaries must not pass functions or class instances.
- Do not use `useEffect` for rendering logic that can be computed during render.
- Do not use `Date.now()` or `Math.random()` during render; prerender/hydration risk.
- Read the bundled Next.js 16 docs before using a framework API that may have changed.
- Preserve `cacheComponents` and `partialPrefetching` behavior.

### Components

- Keep components focused. Extract reusable presentational pieces (grain overlay, viewport atmosphere, monogram, glyphs) into `components/artifacts` or `components/primitives`; keep section-only markup inside the section.
- Props are explicit and typed. Avoid sprawling `...props` unless wrapping a primitive.
- Use `forwardRef` where a primitive needs a DOM ref.
- Use semantic HTML first; ARIA only when necessary.
- Decorative visuals are `aria-hidden="true"` and `pointer-events-none` unless interactive.
- No inline static styles; use Tailwind or CSS Modules. Inline styles are allowed only for JS-driven transforms.
- No giant `page.tsx`; compose sections.

### Styling

- Tailwind 4 is installed for utility classes (e.g. monogram styling); section layout and art direction live in CSS Modules.
- Shared tokens and small base classes (`container`, `btn`, `displaySans`, `displaySerif`, `grain-overlay`, `skip-link`) live in `globals.css`.
- CSS Modules for section-specific composition (hero split, heading reveal wrappers, plate parallax, chapter index, card grid, mobile overlay, marquee and badge primitives).
- Tokens live in `globals.css`; do not hardcode hex values in components.
- Use `clamp()` for fluid type and spacing.
- No SCSS, styled-components, Emotion, or CSS-in-JS runtime.
- Use `cn()` only for conditional class composition; do not add `clsx`/`tailwind-merge` unless justified.

### Imports

- Use the `@/*` alias for `src`.
- Import icons individually: `import { ArrowUpRight } from "lucide-react"`.
- Import GSAP from `@/lib/gsap`, not directly in each section.
- Keep import order: external → internal → relative → styles.

### Naming

| Type | Convention | Example |
| --- | --- | --- |
| Components | PascalCase | `ProjectCard.tsx` |
| Hooks | `use` + PascalCase | `useSmoothScroll` |
| Data modules | camelCase | `projects.ts` |
| CSS Modules | camelCase classes | `.portraitFrame` |
| Constants | SCREAMING_SNAKE | `MAX_PROJECTS` |
| Types | PascalCase | `Project` |
| Data attributes | kebab-case | `data-project-title` |
| Assets | kebab-case | `about-brain-monochrome.webp` |
| Section ids | kebab-case | `#work`, `#skills` |

- No abbreviations except widely understood ones (`CTA`, `SEO`, `SVG`).
- No `utils.ts` dumping ground; use focused files (`format.ts`, `cn.ts`, `blurReveal.ts`).

### Comments

- Explain *why*, not *what*.
- Comment non-obvious motion timing, z-index stacking, and asset fallbacks.
- Do not leave commented-out code.
- Keep TODO comments actionable and dated.

---

## 6. Data rules

- All personal/project content lives in `src/data/`, typed in `src/types/content.ts`.
- No hardcoded names, emails, project titles, or stats in JSX.
- Missing values are `null` or an explicit `status: "pending"`, not plausible fiction.
- Do not import `Docs/` into the runtime bundle.
- Keep data serialisable.
- When content changes, update `Docs/project/ASSET-INVENTORY.md` and `DEVELOPMENT-ROADMAP.md` if status changes.

---

## 7. Asset rules

- Assets live under `Client/public/assets/` in the documented taxonomy.
- Use `next/image` for raster images with `width`, `height`, `sizes`, and meaningful `alt`.
- Only the hero LCP image gets `priority`.
- SVG for marks, icons, arcs, and linework; CSS for simple geometry.
- Photos: AVIF/WebP, optimized, ≤300KB per scene image.
- No reference screenshots as final assets.
- No unlicensed stock or AI-generated imagery.
- Record every third-party asset in the licence log.
- Never overwrite the original portrait source; create derivatives.
- Background removal is allowed; facial alteration/regeneration is not.

---

## 8. Motion rules

- GSAP + ScrollTrigger + SplitText + `useGSAP`; Lenis for smooth scroll; CSS keyframes only for marquee/badge loops and short state transitions.
- Register plugins once in `src/lib/gsap.ts`.
- One Lenis instance in `SmoothScrollProvider`.
- Reveals animate **headings only** through `blurRevealHeading` (SplitText words/chars, opacity + y + blur → sharp in place, `clearProps`). No entrance tweens on copy, buttons, stats, cards or plates.
- Marquees pause automatically offscreen (`IntersectionObserver`) and expose no manual controls, collapsing to a static wrapped row under reduced motion; rotating badges stop under reduced motion. Those and the 3px scroll progress bar are the only continuous/idle motion.
- Every Skills chapter has one scroll-driven motion idea (all reversible, reduced-motion/no-JS complete): Web Development `DevTerminal` types its 141 verified stack characters (`autoAlpha` per char, `scrub: 0.35`); Visual Design `DesignSpecimen` builds its **monochrome** motion-design workspace on one scrubbed narrative timeline (`scrub: 0.4`, total 1.60s): pointer cursor enters, presses and drags the dark artboard clip-path open with its shadow; moves to and clicks the `T` tool (highlight swaps from pointer to type and back); clicks the sans stamp point (Inter `A` stamps in) then the serif stamp point (serif `a` slides in, selection box fades in, four handles pop); clicks the first layer row (rows unfold with stagger, tone dots pop, pointer returns to rest); in parallel the pen cursor enters the inspector graph, pops the start anchor, draws both handle lines, pops the control circles, draws the easing curve while riding its tip via `getPointAtLength`, and pops the end anchor; Video Editing and AI Filmmaking scrub plate parallax with pointer spotlight/hover warmth.
- The Skills Visual Design `DesignSpecimen` is the only multi-part narrative timeline and must stay **monochrome-only**: cream/ink/grey site tokens inside the frame (no oxblood, sand, gradient blobs, sparkle, image placeholder, identity card or decorative clutter), decorative inline SVG + CSS only (no raster image, canvas, monospace or new font). Graph handle-line/curve dash lengths are measured at runtime via `getTotalLength()` in path user units; the pen position is computed with `getPointAtLength` (no `vector-effect: non-scaling-stroke` on handle/curve paths so dash offsets render correctly); cleanup removes inline `stroke-dasharray`/`stroke-dashoffset`, clears the pen's inline style and resets `transform="translate(92 11)"`; all copy stays truthful to `src/data/skills.ts` and tone swatches use the four stated monochrome hex values. Under reduced motion/no-JS the timeline is never created and the complete final scene renders statically with no inline animation styles.
- The Skills Web Development `DevTerminal` remains the only character-typing motion: one scrubbed ScrollTrigger timeline reveals its 141 verified stack characters (`autoAlpha` per char, `scrub: 0.35`) and tracks the active char with an inline caret; no manual controls. Reduced motion and no-JS render the complete transcript statically with no caret; the caret/timeline clean up on unmount. Never invent terminal commands, packages, metrics or output outside the confirmed capabilities in `src/data/skills.ts`.
- No manual pause/play controls in any Skills artifact or marquee; no fade-up entrances on Skills copy/capability rows.
- Animate transform/opacity (plus short-lived heading-char blur); avoid layout properties, large blur filters and animating box-shadow.
- No bounce/elastic easing.
- No pinned sections in the current direction; prefer focus reveals + parallax + hover craft over pinning.
- Every animation needs a reduced-motion final state; stat counters keep the final value in `aria-label`.
- Clean up triggers, Lenis, observers, pointer listeners, RAF loops, and timeouts; revert SplitText.
- No WebGL/Three.js chunk is loaded in the current build; do not add one without approval.
- Do not use animation to hide missing content.

---

## 9. Responsive rules

Required breakpoints:

```text
360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560
```

- No horizontal overflow at 360px. Projects use a flat grid (3 → 2 → 1 columns), not a horizontal rail.
- Recompose, do not shrink.
- Hero: desktop uses the text split on the left and the enlarged full-colour cutout portrait on the right with a single curved `ink-950` horizon path behind its lower-right: one smooth quadratic sweep enters from the lower-left and rises to the right, covering the portrait's entire bottom fade (not just the bottom-right) and flowing into the marquee (no card container, no pointer parallax, no secondary orb/keyline/arch). Below 900px it stacks name/copy → portrait, with the disciplines marquee below. The graphic is a single inline SVG anchored to the square portrait figure at every breakpoint (no separate mobile/desktop graphic), so it scales and stays behind the portrait from 320px to 4K ultrawide. The desktop nav hides below 901px in favour of the circular menu trigger.
- Skills chapter index is sticky below the header at ≥ 900px (`top: var(--header-h)`, opaque `cream-200` backdrop extended across the gutters and above the index via `box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)`) and becomes a static in-flow row on smaller screens (2 columns ≤ 639px).
- Skills chapter isolation: desktop ≥ 900px each chapter has `min-height: calc(100svh - var(--header-h) - 7rem)`, vertically centred content and `scroll-margin-top: calc(var(--header-h) + 5.65rem)`; stacked ≤ 899px uses `row-gap: clamp(2rem, 5vw, 2.75rem)`, `padding-top: clamp(3.25rem, 10vw, 5rem)`, `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)` (first top / last bottom reset) and `scroll-margin-top: calc(var(--header-h) + 1.25rem)`, with non-last bottom padding ≥ 84px so anchor landings show only the target chapter. Inner artifact frame radius stays 10–12px (`--radius-media`).
- Move side content below copy on tablet/mobile.
- Simplify plates or spacing when content crowds.
- Touch targets ≥44×44px (social buttons, back-to-top and menu trigger are 44px circles).
- Sticky header must not cover anchors.
- Auto-hide header after leaving Hero: hides above the viewport on downward scroll, returns on upward scroll or a pointer within 32px of the top edge, stays visible while focus is inside or the mobile menu is open; hidden state is inert and click-through. Once scrolled (>24px) the header uses the owner-approved translucent-white glass bar (`rgb(255 255 255 / 0.78)`, `backdrop-filter: blur(22px) saturate(1.25)`, soft drop shadow `0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline) so page content blurs cleanly beneath nav text and the shadow separates it from content; transparent at top and while the menu is open, opaque `cream-200` with no blur under `prefers-reduced-transparency: reduce`.
- Test with browser zoom at 200%.

---

## 10. Accessibility rules

- `SkipLink` first in DOM.
- One `<h1>`; logical `<h2>`/`<h3>` order.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Split headings keep an `aria-label` equal to readable text; decorative split spans are hidden.
- Stat counters keep the final value as `aria-label` while counting.
- Marquees expose `role="group"`, label and sr-only description; duplicated tracks are `aria-hidden`; no manual pause controls.
- Every input has a visible label.
- Icon-only controls have `aria-label`.
- Keyboard focus is always visible.
- Mobile menu traps focus, closes on Escape, returns focus.
- Hidden header is inert/click-through and not in the accessibility tree; reveal paths (scroll up, top-edge pointer, focus within, menu open) restore it.
- Filters/tabs use correct roles and keyboard behavior.
- Meaningful images have alt text; decorative art is `alt=""`/`aria-hidden`.
- Contrast meets WCAG AA.
- `prefers-reduced-motion` is fully supported; header hide/reveal snaps (no slide) while all triggers still work. `prefers-reduced-transparency: reduce` removes the viewport edge blur and the scrolled header's backdrop blur (header falls back to opaque `cream-200` with no blur) and softens the vignette.
- No information is conveyed by colour alone.
- Test with keyboard only and a screen reader for primary flows.

---

## 11. Performance rules

- Static page; keep client components small.
- No duplicate libraries.
- No Three.js/WebGL chunk is loaded in the current build.
- Lazy-load offscreen imagery; keep the hero portrait as the only prioritized image.
- Two font families, latin subset, `display: swap`.
- No huge PNGs, no unoptimized video, no remote runtime assets.
- Grain via SVG filter or small tile.
- `backdrop-filter` is allowed only for the fixed scrolled header glass bar (owner-approved: `rgb(255 255 255 / 0.78)`, `blur(22px) saturate(1.25)`, soft drop shadow `0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline; transparent at top/with menu open) and the fixed, transparent, mask-faded viewport edge-blur strips (no fill, border, card or glass panel). Under `prefers-reduced-transparency: reduce`, the header falls back to opaque `cream-200` with no blur and the edge strips hide. The vignette is a plain radial gradient. No other glass surfaces.
- Budget: initial JS ≤ ~250KB gzipped, images within inventory ceilings.
- Targets: Lighthouse mobile ≥90, LCP ≤2.5s, CLS ≤0.05, INP ≤200ms.
- Test with 4× CPU throttling and Fast 3G.

---

## 12. Build and verification

Run before considering any phase complete:

```bash
cd Client
npm run lint
npm run build
```

Then:

- Dev server check at `http://localhost:3000`.
- Playwright screenshots at 390, 768, 1440, 1672×941.
- Keyboard walkthrough.
- Reduced-motion walkthrough.
- Overflow check.
- Console check.
- Link/content audit.

Do not claim completion if any check is failing or untested.

---

## 13. Git and file safety

- Do not delete existing files without inspecting them and stating a reason.
- Do not overwrite user content or reference images.
- Do not commit secrets, `.env` files, or `node_modules`.
- Keep the working tree clean and commits scoped.
- Do not rewrite git history.
- Do not run destructive shell commands.
- Do not deploy or publish.

---

## 14. Change approval

Ask the owner before:

- Changing the typography pair, palette, or art direction.
- Adding a fifth skill chapter or a new page.
- Adding a dependency that duplicates an existing one.
- Removing a section.
- Using third-party photography or fonts.
- Modifying the portrait beyond background removal.
- Deploying or configuring a domain/analytics.

Minor implementation choices (class names, component split, easing within tokens) do not require approval.

---

## 15. Definition of done

A section is done only when:

- It matches its reference or documented deviation.
- It is responsive at 360–2560px.
- It is keyboard accessible and reduced-motion complete.
- It contains only verified content.
- It has no horizontal overflow or clipping.
- It performs smoothly.
- Build and lint pass.
- Documentation and asset inventory are updated.
- The owner has reviewed a screenshot or live preview.

---

## 16. Conversation context

- Every session that changes or investigates the project must create or update a handoff file at `Docs/context/YYYY-MM-DD-<short-topic>.md` and add it to `Docs/context/README.md`.
- Read the latest context file when resuming work; it is the continuity record across models and sessions.
- Write or refresh it **before** the context window is nearly full or the session ends. Do not rely on chat history alone.
- Record: objective, request chronology, decisions and rationale, files touched, exact implementation details (selectors, tokens, breakpoints, geometry/path values), verification results, open blockers, environment notes, and next steps.
- Keep it accurate: if code and context disagree, update the context file; never store secrets, credentials, or unnecessary personal data.
