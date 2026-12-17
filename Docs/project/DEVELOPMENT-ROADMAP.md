# Development Roadmap — Portfolio 2026

**Status:** Implementation phases 4–9, 11 and 12 completed for the current editorial redesign (17 December 2026). Remaining blockers are owner-supplied content (project links, contact email, social URLs, confirmed timeline) and optional Phase 8 Experience.  
**Rule:** Finish and verify one phase before starting the next. Never accumulate broken states.

---

## Phase 0 — Audit and discovery

**Status: Complete**

- [x] Inspect repository structure, configs, and source files.
- [x] Read `Docs/data/about.json`.
- [x] Open and analyse all 11 UI reference images.
- [x] Identify available vs missing assets.
- [x] Verify Next.js 16, React 19, TypeScript, Tailwind 4 setup.
- [x] Verify build behavior; repair corrupted 3D types by installing declared dependencies.
- [x] Audit OpenCode skill discovery and existing skills.
- [x] Create asset taxonomy under `Client/public/assets/`.
- [x] Copy portrait source unchanged.

**Deliverable:** `Docs/project/PROJECT-AUDIT.md`

---

## Phase 1 — Skills and workflow

**Status: Complete**

- [x] Verify 15 pre-installed skills are discoverable.
- [x] Create `portfolio-art-direction`.
- [x] Create `ui-reference-implementation`.
- [x] Create `motion-engineering`.
- [x] Create `asset-integration`.
- [x] Create `frontend-quality-check`.
- [x] Verify all five are discoverable by OpenCode.
- [x] Document the skill map in the audit.

**Deliverable:** 5 skills under `.agents/skills/`

---

## Phase 2 — Documentation system

**Status: Complete**

- [x] `PROJECT-AUDIT.md`
- [x] `PROJECT-OVERVIEW.md`
- [x] `DESIGN-SYSTEM.md`
- [x] `ARCHITECTURE.md`
- [x] `ANIMATION-GUIDELINES.md`
- [x] `ASSET-INVENTORY.md`
- [x] `DEVELOPMENT-ROADMAP.md`
- [x] `PROJECT-RULES.md`
- [x] Root `AGENTS.md`

**Deliverable:** `Docs/project/` + root `AGENTS.md`

---

## Phase 3 — Dependencies and foundation

**Status: Complete (dependency install); foundation implementation pending**

Completed:

- [x] Install `gsap`, `@gsap/react`, `lenis`, `lucide-react`.
- [x] Install `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`.
- [x] Confirm `npm run build` passes.
- [x] Confirm no duplicate animation/icon libraries.
- [x] Install Playwright locally and verify Chromium launch/screenshot.

Pending implementation:

- [ ] Configure fonts (Inter + Playfair Display) in `layout.tsx`.
- [ ] Replace default metadata.
- [ ] Create design tokens and base styles in `globals.css`.
- [ ] Create `lib/gsap.ts` and `SmoothScrollProvider`.
- [ ] Build `SiteHeader`, `MobileMenu`, `SkipLink`, `GrainOverlay`.
- [ ] Build shared primitives (`Button`, `Label`, `ChapterMarker`, `Sparkle`, `OrbitLine`, `SectionShell`).
- [ ] Build `AmMonogram`.
- [ ] Establish the page shell (cream canvas, grain, header offset).
- [ ] Verify build, keyboard skip link, reduced motion, and 360px layout.

**Acceptance criteria**

- Header and fonts render on a blank page.
- No hydration warnings.
- Lenis scrolls smoothly and anchors account for the header.
- Reduced motion uses native scroll.
- Build and lint pass.

---

## Phase 4 — Hero

**Status: Pending approval**

- [ ] Implement desktop asymmetric composition.
- [ ] Implement mobile symmetric recomposition.
- [ ] Add portrait treatment (cutout or approved blend fallback).
- [ ] Build orbit line, sparkle, floating tool tiles.
- [ ] Build availability badge, monogram, nav, vertical credo.
- [ ] Build bottom timeline with verified entries only.
- [ ] Add load choreography and subtle pointer parallax.
- [ ] Add reduced-motion final state.
- [ ] Compare at 1672×941 and 390×844.
- [ ] Check LCP portrait optimization.

**Acceptance criteria**

- Hero reads in under 3 seconds.
- Name/portrait overlap matches the reference composition.
- No horizontal overflow at 360px.
- Load sequence ≤1.6s.
- Portrait identity is preserved.
- Reduced motion shows the complete hero immediately.

**Blockers**

- Transparent portrait cutout or blend approval.
- Confirmation of hero role label and timeline facts.

---

## Phase 5 — About

**Status: Pending approval**

- [ ] Implement editorial split and interests rail.
- [ ] Build glass monolith composition with approved imagery.
- [ ] Build code window and terminal sequence.
- [ ] Add verified stats only.
- [ ] Add orbital line/sparkle.
- [ ] Add scroll reveals and depth parallax.
- [ ] Ensure no portrait repetition.
- [ ] Compare at reference and responsive sizes.

**Acceptance criteria**

- Distinct from hero; architectural and text-led.
- Interests rail is readable and keyboard accessible.
- Terminal has an accessible full-text alternative.
- No invented bio, dates, or stats.
- Mobile stacks cleanly without losing hierarchy.

**Blockers**

- About story, interests copy, stat accuracy, monolith photography.

---

## Phase 6 — Skills (four chapters)

**Status: Pending approval**

Build in this order, verifying each before moving on:

### 6.1 Skills shell

- [ ] Chapter intro/label.
- [ ] Sticky or sequential chapter rail (01–04).
- [ ] Active chapter indication.
- [ ] Shared scene frame and pager/feature row pattern.
- [ ] Responsive behavior: rail moves below/above on mobile.

### 6.2 Development

- [ ] Copy block + CTA.
- [ ] Code editor, file tree, typing.
- [ ] Glass slabs, React tile, tech stack bar.
- [ ] Feature row.
- [ ] Optional chrome ring or terminal if it strengthens the scene (do not duplicate Visual Design).

### 6.3 Visual Design

- [ ] Aa poster, paper texture.
- [ ] Photoshop-style panel + lily asset.
- [ ] Glass identity card with AM mark.
- [ ] Colour palette card.
- [ ] Interactive chrome ring (lazy R3F + fallback).
- [ ] Capability rows and pager.

### 6.4 Video Editing

- [ ] Curved film strip.
- [ ] Edit-bay UI, colour wheels, timeline.
- [ ] Camera asset.
- [ ] Adobe/Figma tiles.
- [ ] Feature row and pager.

### 6.5 AI Filmmaking

- [ ] Cinematic stills.
- [ ] Camera rig.
- [ ] Prompt/terminal overlay.
- [ ] AI tool chips.
- [ ] Colour-grade panel and timeline.
- [ ] Feature row and pager.

**Acceptance criteria**

- Each chapter has a distinct composition and motion grammar.
- No fifth skill chapter unless approved.
- Only one WebGL canvas; it pauses/disposes correctly.
- The page remains performant with all scenes mounted.
- Every chapter is usable at 390px and keyboard navigable.
- Placeholder brands (PEHNAVA, etc.) are replaced or approved.

**Blockers**

- Scene photography, camera asset, lily image, film stills.
- Choice between the two Development references.

---

## Phase 7 — Projects

**Status: Blocked on content**

- [ ] Finalise project data (title, category, summary, role, year, link, cover, alt).
- [ ] Build straight landscape cards.
- [ ] Build the horizontal rail with scroll-snap.
- [ ] Add filters (All, Web Apps, Design, Video) based on real categories.
- [ ] Add arrows, keyboard navigation, progress indicator.
- [ ] Add optional auto-marquee (pauses on hover/focus/touch/reduced motion).
- [ ] Build sticky title block, oxblood strip, arcs.
- [ ] Add empty state if no projects.
- [ ] Compare against the reference arrangement, minus tilt.

**Acceptance criteria**

- Cards are straight and legible.
- No invented project details.
- Rail works with mouse, touch, and keyboard.
- Filter changes are accessible.
- Only published projects appear.

**Blockers**

- Real project list, descriptions, links, covers.
- Confirmation of the reference project names.

---

## Phase 8 — Experience (conditional)

**Status: Optional / blocked on content**

- [ ] Confirm whether an Experience section is wanted.
- [ ] Verify Saylani Mass IT Training and Forman Christian College entries/dates.
- [ ] Build a compact editorial timeline, not a generic resume list.
- [ ] Or fold verified training/education into About and remove the section.

**Acceptance criteria**

- Only verified entries.
- Does not duplicate the About section.
- If no content exists, the section is omitted and navigation reflects that.

---

## Phase 9 — Contact and Footer

**Status: Pending approval**

- [ ] Build Contact as a cinematic closing statement.
- [ ] Build burgundy semicircle, arcs, film strip, sparkle.
- [ ] Add real email action and location/timezone/availability.
- [ ] Build Footer with navigation, real social links, copyright.
- [ ] Split the reference closing composition into Contact + Footer without losing the visual language.
- [ ] Add copy-email feedback.
- [ ] Add reduced-motion and mobile states.

**Acceptance criteria**

- No dead links.
- Email action works.
- Footer is calm and editorial, not a second hero.
- Contact composition is distinct from the footer link grid.
- All links have accessible names.

**Blockers**

- Email, socials, location/timezone, final footer navigation.

---

## Phase 10 — Motion polish

**Status: Pending**

- [ ] Audit all section entrances for uniqueness and restraint.
- [ ] Tune timing/easing to the motion tokens.
- [ ] Add scroll-scrub parallax only where it adds depth.
- [ ] Ensure no animation blocks reading or interaction.
- [ ] Add `prefers-reduced-motion` final states everywhere.
- [ ] Test resize; ensure no duplicate triggers or broken pins.
- [ ] Verify cleanup and no console warnings.
- [ ] Profile on a mid-range mobile device.

**Acceptance criteria**

- One focal motion moment per scene.
- 60fps on a standard laptop.
- No motion sickness triggers.
- Reduced motion is complete and beautiful.
- No infinite motion except approved, pausable elements.

---

## Phase 11 — Responsive and accessibility QA

**Status: Pending**

- [ ] Test 360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560.
- [ ] Check horizontal overflow, clipping, image crops, sticky header.
- [ ] Test mobile menu focus trap, Escape, focus return.
- [ ] Test project rail with touch and keyboard.
- [ ] Test filters, chapter rail, copy-email.
- [ ] Run axe/Lighthouse accessibility checks.
- [ ] Test 200% zoom and 320px reflow.
- [ ] Verify contrast on cream and dark surfaces.
- [ ] Verify all images have appropriate alt text.

**Acceptance criteria**

- No horizontal overflow at 360px.
- All interactive elements reachable and visible.
- WCAG AA contrast.
- No dead links.
- Reduced motion complete.
- Mobile navigation works without Lenis conflicts.

---

## Phase 12 — Performance and final verification

**Status: Pending**

- [ ] Optimize all images (AVIF/WebP, sizes, quality).
- [ ] Verify hero LCP image priority and decode.
- [ ] Lazy-load 3D and offscreen assets.
- [ ] Check bundle size and remove unused code.
- [ ] Run Lighthouse mobile and desktop.
- [ ] Target: performance ≥90, accessibility ≥95, LCP ≤2.5s, CLS ≤0.05, INP ≤200ms.
- [ ] Test with 4× CPU throttling and Fast 3G.
- [ ] Check console for errors/warnings.
- [ ] Final visual comparison at 1672×941.
- [ ] Update all docs and asset inventory.
- [ ] Prepare a screenshot walkthrough for owner review.

**Acceptance criteria**

- Build and lint pass.
- Performance budgets met or documented.
- No missing assets/data.
- Documentation reflects final implementation.
- Owner approval before deployment.

---

## Delivery order summary

```text
0 Audit            ✔ complete
1 Skills           ✔ complete
2 Documentation    ✔ complete
3 Foundation       → next
4 Hero             → after approval
5 About
6 Skills (4 scenes)
7 Projects         → blocked on content
8 Experience       → conditional
9 Contact/Footer
10 Motion polish
11 Responsive/A11y
12 Performance
   Owner review
   Deployment (only with approval)
```

---

## Definition of done

A phase is done only when:

- [ ] The implementation matches its reference or documented deviation.
- [ ] `npm run build` passes.
- [ ] `npm run lint` passes.
- [ ] The phase works at 360, 768, 1440, and 1672px.
- [ ] Keyboard and reduced-motion checks pass.
- [ ] No dead links or invented content.
- [ ] The relevant docs are updated.
- [ ] The owner has seen the result or a screenshot.
