---
name: Frontend Quality Check
description: Verify the portfolio before calling any phase complete — build, lint, responsive layouts, visual fidelity, accessibility, reduced motion, performance, and content integrity. Use after every section and before final delivery.
---

# Frontend Quality Check

## Principle

A section is not complete because it renders. It is complete when it builds, lints, matches the reference, works at every breakpoint, is keyboard accessible, respects reduced motion, performs acceptably, and contains only verified content.

## Read first

- `Docs/project/PROJECT-RULES.md`
- `Docs/project/DEVELOPMENT-ROADMAP.md`
- `Docs/project/ANIMATION-GUIDELINES.md`
- `.agents/skills/ui-reference-implementation/SKILL.md`
- `.agents/skills/asset-integration/SKILL.md`

## Commands

```bash
cd Client
npm run lint
npm run build
npm run dev
```

Playwright is available via `npx playwright`. Capture screenshots at the reference and responsive sizes.

Suggested screenshot script outline (run from `Client` with the dev server running):

```js
// qa/capture.mjs — development-only, not shipped
import { chromium } from "playwright";

const sizes = [
  [360, 800], [390, 844], [768, 1024],
  [1024, 768], [1280, 800], [1440, 900],
  [1672, 941], [1920, 1080], [2560, 1440],
];

const browser = await chromium.launch();
for (const [width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: `qa/${width}x${height}.png`, fullPage: true });
  await page.close();
}
await browser.close();
```

Do not commit QA screenshots unless the owner asks for a visual record.

## 1. Build and type safety

- [ ] `npm run build` succeeds with zero errors.
- [ ] `npm run lint` has no errors; warnings are reviewed.
- [ ] No TypeScript `any` added to silence real issues.
- [ ] No unused imports or dead components.
- [ ] No console errors or hydration warnings in the browser.

## 2. Responsive matrix

Test at minimum:

| Width | Device class | Focus |
| --- | --- | --- |
| 360 / 390 | Small phone | No overflow, readable type, stacked scenes, tap targets |
| 768 | Tablet portrait | Copy/art reflow, no clipped rails |
| 1024 | Tablet landscape | Header, grids, project rail |
| 1280 / 1440 | Standard desktop | Reference proportions |
| 1672×941 | Reference canvas | Visual fidelity comparison |
| 1920 / 2560 | Large desktop | Max-width behaviour, whitespace |

Checks:

- [ ] `document.documentElement.scrollWidth <= window.innerWidth + 1` at every size.
- [ ] No horizontal scrollbar except intentional project rail.
- [ ] No text clipped by fixed heights, overflow hidden, or transforms.
- [ ] Images crop intentionally; faces and key subjects are not cut.
- [ ] Sticky/fixed header does not cover anchors or headings.
- [ ] Project cards remain straight and legible.
- [ ] Mobile menu opens, traps focus, closes on Escape, and restores focus.
- [ ] Touch targets are at least 44×44px.
- [ ] Hover-only information is available on touch.

## 3. Visual fidelity

Compare each section against its reference at 1672×941:

- [ ] Layout structure and reading order match.
- [ ] Display type line breaks and optical weight match.
- [ ] Gutters, header height, and column proportions match.
- [ ] Artifact cluster placement matches.
- [ ] Cream/ink/oxblood values match the sampled tokens.
- [ ] Hairlines, dots, and accents align to the grid.
- [ ] No complete reference screenshot is used as an asset.
- [ ] Documented deviations (straight project cards, normalised numbering, replaced placeholder brands) are intentional.

Use an image diff or side-by-side view. Record any remaining differences and why they exist.

## 4. Accessibility

- [ ] One `<h1>`; sections use `<h2>` and logical heading order.
- [ ] Landmarks: `header`, `nav`, `main`, `section`, `footer`.
- [ ] Skip-to-content link is first in the tab order.
- [ ] All interactive elements are keyboard reachable with a visible focus ring.
- [ ] Focus order follows visual order.
- [ ] All meaningful images have descriptive alt text; decorative images are `alt=""`.
- [ ] Icon-only buttons have `aria-label`.
- [ ] Tabs/filters use appropriate roles, `aria-selected`, and arrow-key behavior.
- [ ] Form fields have labels and error messages tied with `aria-describedby`.
- [ ] Text contrast passes WCAG AA (4.5:1 body, 3:1 large).
- [ ] No information conveyed by colour alone.
- [ ] Page remains usable at 200% zoom and with 320px reflow.
- [ ] `prefers-reduced-motion` shows the full composed page with no essential motion.
- [ ] Decorative artifacts expose one accessible `role="img"` figure with a descriptive `aria-label` and hide their inner visuals (`aria-hidden`, zero focusable children): `DevTerminal` and `DesignSpecimen`.
- [ ] Split text does not duplicate or hide text from screen readers.
- [ ] Video is muted by default, has controls if meaningful, and no flashing content.

## 5. Motion

- [ ] No animation blocks reading or delays content beyond 400ms.
- [ ] Scroll-typed terminal artifact (`DevTerminal`) reveals all 141 verified chars as the chapter scrolls, reverses on scroll back, and renders complete static without caret under reduced motion/no-JS; zero layout shift.
- [ ] Scroll-scrubbed Visual Design artifact (`DesignSpecimen`) is **monochrome-only** inside the frame (cream/ink/grey tokens; no oxblood/sand accents) and builds its workspace on one scroll-parallel timeline (`scrub: 0.4`, 1.60s): pointer drags the dark artboard `clip-path` open with its shadow, clicks the `T` tool (highlight swaps from pointer to type and back), stamps Inter `A` then serif `a` (selection box + four handles pop), clicks the first layer row (three layer rows unfold with stagger, four tone dots pop, pointer returns to rest); in parallel the pen cursor enters the inspector graph, pops the start anchor, draws both handle lines, pops the control circles, draws the easing curve while riding its tip via `getPointAtLength`, and pops the end anchor. Reverses on scroll back, stays fully contained with zero overlaps/focusable children and zero layout shift, graph endpoints/pen settle at `(92,11)`, and the complete final scene renders statically under reduced motion/no-JS with zero inline animation styles (including pen inline `style`). Aspect 5:4 → 4:3 → 1:1.
- [ ] Skills chapters are isolated one-per-screen: desktop ≥ 900px `min-height: calc(100svh - var(--header-h) - 7rem)`, sticky index with opaque `cream-200` backdrop extended above the index (`box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)`); stacked ≤ 899px `scroll-margin-top: calc(var(--header-h) + 1.25rem)` and non-last chapter bottom padding ≥ 84px so only the target chapter is visible after an anchor click; active link scroll-spy uses `aria-current="location"`.
- [ ] No infinite motion except the approved marquees, rotating badges and About Tool Orbit; loops pause offscreen with no manual controls, and all stop under reduced motion.
- [ ] No motion sickness triggers: no large parallax on text, no continuous zoom.
- [ ] ScrollTrigger pins release correctly and do not trap the page.
- [ ] All GSAP contexts, triggers, Lenis, SplitText, observers, and RAF loops clean up.
- [ ] Resizing does not duplicate triggers or leave elements transformed.
- [ ] Reduced motion disables pinning, scrub, marquee, and 3D rotation.
- [ ] 3D canvas pauses when offscreen and disposes on unmount.
- [ ] No layout shift from split text, late fonts, or images.

## 6. Performance

- [ ] Lighthouse mobile performance ≥90 (or documented reason).
- [ ] LCP ≤2.5s on a mid-range mobile profile.
- [ ] CLS ≤0.05.
- [ ] INP ≤200ms.
- [ ] No long tasks over 200ms during initial load.
- [ ] Hero LCP image is optimized and prioritized; other images lazy.
- [ ] Three.js is dynamically imported and only loaded near its scene.
- [ ] `backdrop-filter` is limited to small surfaces.
- [ ] Fonts are self-hosted via `next/font`, `display: swap`, latin subset.
- [ ] No unnecessary dependencies, icon packs, or duplicate animation libraries.
- [ ] Test with 4× CPU throttling and Fast 3G; the page remains usable.

## 7. Content integrity

- [ ] Only verified personal data is displayed.
- [ ] Skills Web Development `DevTerminal` uses only confirmed capabilities from `src/data/skills.ts` (no invented commands, packages, metrics or output); Skills Visual Design `DesignSpecimen` uses only the truthful chapter copy/capabilities, the stated monochrome tone swatches and the `Inter / Instrument Serif` type caption (decorative inline SVG/CSS only; no raster image, invented brands, monospace or new fonts; no oxblood/sand accents or invented palette entries); the Video Editing and AI Filmmaking Skills placeholder images remain untouched until the owner directs the next chapter.
- [ ] No invented projects, clients, metrics, testimonials, awards, or dates.
- [ ] Placeholder brands from references are not presented as real.
- [ ] Every link has a real destination; no dead `href="#"`.
- [ ] Email/social links are correct and use `mailto:`/external targets safely.
- [ ] Availability status is confirmed by the owner.
- [ ] Copy has no typos; the `about.json` typo is not propagated.
- [ ] Project descriptions and images match owner-supplied material.

## 8. Final report format

Report concisely:

- Build/lint status.
- Breakpoints tested and screenshots captured.
- Any remaining visual deltas against references.
- Accessibility findings and fixes.
- Performance numbers and bottlenecks.
- Missing assets/data and blocked items.
- Files changed.
- Explicit statement of what is complete vs not complete.

Never say "done" when a check is failing or untested. If a tool cannot run, say so and provide the manual alternative.
