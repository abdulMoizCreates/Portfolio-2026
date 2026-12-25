# Development Roadmap — Portfolio 2026

**Status:** Editorial implementation and creative/motion pass complete across Hero, About, Skills, Projects and Contact; About redesigned to the owner-directed halftone brain + tool orbit (22 December 2026); Skills Web Development placeholder replaced with the code-built scroll-typing `DevTerminal` and Visual Design placeholder replaced with the code-built monochrome, cursor-narrated `DesignSpecimen` motion-design workspace illustration (24 December 2026; reconstructed monochrome-only same day after owner direction), with every Skills chapter given one scroll-driven motion idea and isolated one-per-screen chapter spacing, and all site buttons converted to solid oxblood hover fills; responsive/keyboard/reduced-motion/motion QA verified. Remaining blockers are owner-supplied content (project links, contact email, social URLs, location/timezone, confirmed timeline/stats, project names, extra “Others” tool names, remaining Video Editing + AI Filmmaking Skills graphics/direction) plus launch hardening (Lighthouse/axe, zoom/reflow, favicon/OG).  
**Rule:** Finish and verify one phase before starting the next. Never accumulate broken states.

---

## Phase 0 — Audit and discovery

**Status: Complete**

- [x] Inspect repository structure, configs, and source files.
- [x] Read `Docs/data/about.json` (source removed after profile module took over).
- [x] Open and analyse all 11 UI reference images.
- [x] Identify available vs missing assets.
- [x] Verify Next.js 16, React 19, TypeScript, Tailwind 4 setup.
- [x] Verify build behaviour; repair corrupted 3D types by installing declared dependencies.
- [x] Audit OpenCode skill discovery and existing skills.
- [x] Create asset taxonomy under `Client/public/assets/`.
- [x] Copy portrait source unchanged.

**Deliverable:** `Docs/project/PROJECT-AUDIT.md`

---

## Phase 1 — Skills and workflow

**Status: Complete**

- [x] Verify pre-installed skills are discoverable.
- [x] Create `portfolio-art-direction`, `ui-reference-implementation`, `motion-engineering`, `asset-integration`, `frontend-quality-check`.
- [x] Document the skill map in the audit.

---

## Phase 2 — Documentation system

**Status: Complete** (synced with creative pass 18 December 2026)

- [x] `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, `ANIMATION-GUIDELINES.md`, `ASSET-INVENTORY.md`, `PROJECT-RULES.md`, `DEVELOPMENT-ROADMAP.md`, root `AGENTS.md`.
- [x] Keep `ANIMATION-GUIDELINES.md` as the canonical motion inventory (heading-only blur reveal, per-section sans display scales + Instrument Serif support, scroll progress, sticky Skills index, marquees, badges, counters, spotlight/parallax, reduced motion, cleanup).

---

## Phase 3 — Dependencies and foundation

**Status: Complete**

- [x] Install `gsap`, `@gsap/react`, `lenis`, `lucide-react`; Playwright local; `three`, `@react-three/fiber`, `@react-three/drei` installed but unused.
- [x] No duplicate animation/icon libraries.
- [x] Inter + Instrument Serif loaded in `layout.tsx` via `next/font` (latin, `display: swap`); Instrument Serif italic for expressive support.
- [x] Metadata and viewport theme colour set.
- [x] Tokens and base classes in `globals.css` (`container`, `.btn`, `displaySans`, `displaySerif`, grain overlay, skip link, focus rings, split helpers).
- [x] `lib/gsap.ts` single plugin registration; `SmoothScrollProvider` (one Lenis instance, reduced-motion native fallback, scroll-margin-aware `scrollTo`).
- [x] `SiteHeader`, `MobileMenu`, `SkipLink`, `GrainOverlay`, `ViewportAtmosphere` (static edge blur + vignette), `AmMonogram`.
- [x] Shared primitives: `Marquee`, `RotatingBadge`, `ScrollProgress`; `useMagnetic`; `blurRevealHeading`.
- [x] Page shell: cream canvas, grain, static viewport atmosphere (edge blur + vignette), header offset, scroll progress bar.

---

## Phase 4 — Hero

**Status: Complete**

- [x] Two-column editorial split: serif “I am” + oversized two-line name + intro + CTA/text link left; enlarged full-colour cutout portrait directly on cream at right, with a single `ink-950` curved horizon path (quadratic sweep entering from the lower-left and rising to the right) behind its lower-right whose ink covers the portrait's entire bottom fade and joins the marquee (no card container, no parallax, no orb/keyline/arch).
- [x] Rotating circular badge anchored to portrait bottom-left, overlapping the shoulder/ink sweep; portrait bottom fades into the ink horizon, while the ink field stays full ink, covers the portrait's entire bottom fade and flows into the marquee.
- [x] Typography scale: Instrument Serif italic support; bold Inter sans emphasis enlarged and distinct per section (Hero fixed, About → Skills → Projects → Contact increasing).
- [x] Magnetic “View my work” outlined button; text link to Contact.
- [x] Heading-only blur-focus reveal on load; no fade/clip entrances on copy, buttons or portrait.
- [x] Full-bleed ink disciplines marquee with offscreen-paused loop (no manual control) and alternating sans/serif items.
- [x] Reduced-motion final state: static heading, no magnetic/spotlight, static marquee, badge static.
- [x] Visual review at 1440, 1672, 390, 768.

**Acceptance criteria**

- Hero reads immediately; name settle completes under ~1.6s.
- No horizontal overflow at 360px.
- Portrait identity preserved and unfiltered.
- Reduced motion shows the complete hero immediately.

**Remaining blockers**

- Confirmation of availability/role wording (currently uses verified profile fields; availability line is not displayed).

---

## Phase 5 — About

**Status: Complete** (owner content confirmations pending)

- [x] Split spread: serif lead, two-line mixed headline and body on the left; Tool Orbit visual on the right; 3-stat row left under the copy (unchanged copy, headline and stats).
- [x] Owner-supplied `Docs/UI-images/Brain.png` processed to `public/assets/scenes/about-brain-monochrome.webp` (warm-ink monochrome, transparent pad, straight alpha) with a tone-aware halftone print screen baked into the asset (no CSS overlay) and soft drop shadow.
- [x] Both placeholder architecture plates (`about-monolith-01/02.webp`) removed from About and its GSAP parallax removed; old plates kept in `public/assets/scenes/` as unreferenced.
- [x] Revolving tool orbit: single hairline ring (`38%` radius), 88s clockwise CSS track, upright counter-rotating monochrome logo medallions for the owner-supplied families in `src/data/tools.ts` — Development (JS, React, Node, Next, Docker, MongoDB), Editing (Premiere Pro, After Effects, Blender), Designing (Lightroom, Photoshop, Illustrator), Others (Claude, GPT). Logos are single-colour ink marks from Simple Icons (`ToolLogos.tsx`) in circular cream halos; no visible text labels, no brand colours, no invented names.
- [x] Tokens evenly spaced around the ring (`360 / count`, half-step offset); full 360° rotation overlap-free at every tested viewport (320–2560) — minimum token gap 9.47px and edge clearance 23.99px at 320px.
- [x] Offscreen pause via `IntersectionObserver` (160px margin), reduced-motion static upright state; no manual pause control.
- [x] Heading blur-focus reveal on scroll (headings only).
- [x] Stat count-up on view (`1.25s`) with final value in `aria-label`; `∞` static; reduced motion shows final values immediately.
- [x] No portrait repetition; no glass/code-window artifacts; no WebGL.
- [x] Accessibility: orbit `role="group"` label (“Tool logos orbiting a halftone brain”), descriptive brain alt, sr-only family/tool list carrying every tool name, decorative ring/logos/tokens `aria-hidden`.
- [x] Full-rotation QA: 20 viewports (320/360/390/414/480/600/639/640/768/844×390/899/900/920/1024/1100/1280/1440/1672/1920/2560) passed with zero token overlaps, zero brain-ink collisions, zero doc overflow; all 14 logos render as inline SVG in the single ink colour; interaction + reduced-motion checks passed at 1440 and 390.

**Remaining blockers / confirmations**

- Owner confirmation of About story, stat accuracy (`01+ Years Experience`, `100% Passion`, `∞ Ideas`) and timeline entries.
- Owner to supply any additional confirmed “Others” productivity tool names (currently only Claude + GPT).
- Owner to confirm the monochrome brand marks (Simple Icons CC0 paths; marks remain trademarks of their owners) and approve the 88s continuous clockwise auto-orbit, offscreen-paused with no manual control (implemented).

## Phase 6 — Skills (four chapters)

**Status: Complete (Dev terminal + Design motion-design workspace built; chapter isolation + scroll-driven motion across all four chapters; Video Editing + AI Filmmaking plates remain pending owner graphics/direction)**

- [x] Four alternating chapters (Web Development, Visual Design, Video Editing, AI Filmmaking) built from `src/data/skills.ts`.
- [x] Four-column chapter index: sticky below header at ≥ 900px with cream backdrop across gutters and a `box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)` band covering the header-height strip above the index; static in-flow row on mobile (2 columns ≤ 639px).
- [x] Chapter isolation: desktop ≥ 900px each chapter `min-height: calc(100svh - var(--header-h) - 7rem)` with vertically centred content and `scroll-margin-top: calc(var(--header-h) + 5.65rem)`; stacked ≤ 899px `row-gap: clamp(2rem, 5vw, 2.75rem)`, `padding-top: clamp(3.25rem, 10vw, 5rem)`, `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)` (first top / last bottom reset), `scroll-margin-top: calc(var(--header-h) + 1.25rem)`, so every anchor lands with only the target chapter visible.
- [x] Active chapter scroll-spy (rAF scroll listener, 42% line) + `aria-current="location"` + oxblood underline; anchor scrolling via Lenis honours `scroll-margin-top`.
- [x] Heading-only blur reveal per chapter; body/capability rows render immediately.
- [x] Web Development placeholder plate replaced with code-built `DevTerminal` (owner request): rounded `ink-950` terminal (`figure role="img"` + descriptive `aria-label`), truthful verified stack only (Frontend / Backend / API & Systems), 141 system-monospace chars typed on scroll (`scrub: 0.35`) with an inline caret tracking the active char; complete static transcript without caret under reduced motion and no-JS; no manual controls.
- [x] Visual Design placeholder plate rebuilt (owner reference direction) as a code-built **monochrome** motion-design workspace (`DesignSpecimen`), reconstructed 24 Dec 2026 to remove the rejected scattered/multi-colour collage: rounded `cream-300` frame (`figure role="img"` + descriptive `aria-label`, quiet dot-grid mat + 1px inner inset hairline) holding a `cream-50` vertical tool rail (pointer/pen/`T`/frame; active tool solid `ink-950` circle with `cream-50` glyph), a dark `ink-950` rounded artboard (radial sheen, concentric hairline ring, separate shadow layer) with oversized Inter 800 `A` (`cream-50`) + Instrument Serif italic `a` (`cream-200`) inside a cream hairline selection box with four solid cream square handles, and a `cream-50` inspector panel (same height as the artboard) with a `cream-100` easing-graph card (`M8 53 C24 53 32 11 92 11`; 0.7px/48% ink handle lines, ink anchor squares, cream/ink control circles, four-part cream/ink pen nib parked at `translate(92 11)`), three stacked layer rows (active first row `ink-950` with cream bars; inactive `cream-100`/ink), a pill tone tray of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`), and the bottom-left `● Inter / Instrument Serif` caption. Cream/ink/grey tokens only (no oxblood, sand, sparkle, image placeholder, identity card or landscape); no raster image, canvas, monospace or new font (decorative inline SVG + CSS only). One scrubbed ScrollTrigger timeline (`scrub: 0.4`, total 1.60s) runs a scroll-parallel cursor narrative: pointer drags the artboard clip-path open → clicks the type tool (highlight swaps) → clicks stamp points (`A` then serif `a`, selection box + handles lock on) → clicks the first layer row (layers unfold, tone dots pop, tool returns to pointer, pointer returns to rest); in parallel the pen cursor enters the graph, draws both handle lines, pops the control points, draws the easing curve while riding its tip, and places the end anchor. Reverses on scroll back; statically complete under reduced motion/no-JS with zero inline animation styles; zero focusable children.
- [x] One straight landscape plate per remaining photographic chapter (Video Editing, AI Filmmaking) with scrubbed parallax + pointer spotlight + hover colour warmth; `visual-lily.webp` and `ai-still-city.webp` remain unreferenced in `public/assets/scenes/`.
- [x] Reduced motion: static plates/index, no split chars, terminal fully typed without caret, `DesignSpecimen` timeline skipped so the full final monochrome workspace renders statically with zero inline animation styles (no inline dasharray/dashoffset/transform/opacity; pen keeps only its static `transform="translate(92 11)"`).
- [x] No WebGL canvas, chrome ring, glass slabs, floating tiles or tilted/floating code windows in the current direction (the terminal is straight, rounded and seated in the normal Skills grid; the workspace illustration sits straight in its rounded frame).
- [x] QA (24 Dec 2026): monochrome `DesignSpecimen` static suite **1928 passed / 0 failed** (13 viewports 320–2560 + 6 reduced-motion + 4 no-JS states) and dynamic suite **168 passed / 0 failed** (Lenis wheel down/up scrub, phase narrative for drag/clip, tool swap, `Aa` stamps, selection/handles, layer click/unfold, pen handles/controls/curve/end anchor, resize 1440→1180→390→1440, runtime reduced-motion toggle/restore with clean pen inline style, zero console errors); `qa-skills-isolation` **1762 passed / 0 failed** (desktop 6 viewports + stacked 7 viewports + reduced motion, anchor landings, active nav, only-active-chapter visibility); `DevTerminal` regression 1183 / 0 + dynamic 26 / 0; `qa-no-toggle` ALL PASSED (solid `oxblood-800` button/menu-button hover and solid `cream-100` Contact social/to-top hover); header QA 256 / 0; atmosphere QA 1010 / 0 on the production build.

**Remaining work**

- Owner review of the Web Development `DevTerminal` and the monochrome cursor-narrated Visual Design `DesignSpecimen` workspace; do not start Video Editing or AI Filmmaking replacements until the owner directs the next one (owner-supplied graphics/direction).

**Acceptance criteria**

- Each chapter is distinct via alternating composition and copy; anchor navigation lands on an isolated, fully visible chapter below the sticky index (desktop) or below the header with previous chapter content out of view (stacked).
- Page remains performant; all four chapters usable at 320–2560px and keyboard navigable.
- No fifth chapter added.

**Blockers**

- Confirmation of skill copy, tool lists and chapter imagery/graphics licensing before public launch; owner-supplied graphics or direction for the remaining two Skills plates (Video Editing, AI Filmmaking).

---

## Phase 7 — Projects

**Status: Implemented; destinations and final content pending owner**

- [x] Intro stack (“My Projects” + supporting sentence) with heading-only blur reveal.
- [x] Flat straight landscape card grid (3 → 2 → 1 columns); no tilt, rotation, rail or overlap.
- [x] Card index numeral, title, subtitle, summary and `year · role` meta; card titles blur-reveal on approach.
- [x] Cover hover: pointer spotlight overlay, gentle zoom (`scale 1.04`), colour warmth; index tints oxblood.
- [x] Unlinked cards render as plain text with one honest note: “Project links are coming soon.”
- [x] Empty state message if no published projects.
- [x] Responsive and overflow verified at 360–2560px.

**Acceptance criteria**

- Cards are straight, legible and keyboard-safe (links only when real destinations exist).
- No invented project details, links or fake case-study routes.

**Blockers**

- Owner-confirmed project list, descriptions, links and covers (`Munshi AI`, `RMS`, `HCM-Lite` are reference-sourced and treated as unconfirmed until approved).
- Project filters/horizontal rail were reconsidered and are not used in the current editorial direction.

---

## Phase 8 — Experience (conditional)

**Status: Optional / blocked on content; omitted from current page**

- [ ] Confirm whether an Experience section is wanted.
- [ ] Verify Saylani Mass IT Training and Govt. College for Men Nazimabad entries/dates (`timeline` data currently unrendered and unconfirmed).
- [ ] If approved, build a compact editorial timeline, not a generic resume list.
- [ ] Otherwise keep omitted and ensure navigation reflects that.

---

## Phase 9 — Contact and footer

**Status: Implemented; email and social destinations pending owner**

- [x] Full-bleed dark ink closing panel (`footer#contact`) with rotating dark badge, display headline blur reveal, subheading blur reveals.
- [x] Supporting sentence + Explore navigation column + Connect social column.
- [x] Pending socials rendered as disabled circular buttons with accessible “link coming soon” names; honest note; no dead links.
- [x] Full-width offscreen-paused film-still marquee (three graded city stills, 46s loop, no manual pause control, static single wrapped row under reduced motion).
- [x] Hairline bottom bar with copyright, footer line and circular 44px back-to-top button.
- [x] Reduced-motion and mobile states verified.

**Acceptance criteria**

- No dead links; pending destinations are visibly disabled and labelled.
- Contact remains calm, editorial and distinct from earlier sections.
- Footer/Contact doubles as closing surface; accessible names on all controls.

**Blockers**

- Contact email, real social profile URLs, location/timezone, availability status and confirmation of the “Social profiles are being finalized” note wording.

---

## Phase 10 — Motion polish

**Status: Complete for the current direction (18 December 2026)**

- [x] Replace repetitive per-element entrances with heading-only SplitText blur-focus reveal (`blurRevealHeading`).
- [x] Remove copy/button/card/stat/plate entrance tweens and clip-path wipes; keep content readable immediately.
- [x] Add global scroll progress bar, Hero marquee/magnetic CTA, About parallax/counters, Skills sticky index/spotlight, Projects spotlight, Contact film marquee/badges; remove awkward Hero pointer parallax. (Skills Web Development `DevTerminal` scrubbed typing and Visual Design monochrome cursor-narrated `DesignSpecimen` workspace timeline added 23–24 Dec 2026; all four Skills chapters carry one scroll-driven motion idea, with isolated one-per-screen chapter spacing added 24 Dec 2026.)
- [x] Typography refinement: replace Playfair with Instrument Serif italic; enlarge Inter emphasis words per section so sans > serif; larger card titles/stat values.
- [x] `prefers-reduced-motion` final states everywhere; marquee offscreen pause; badge static.
- [x] Cleanup verified: splits reverted, triggers scoped, listeners/observers disposed, no leftover inline filter/transform/opacity on heading chars.
- [x] No console errors/warnings on load; no horizontal overflow caused by transforms; resize stable (no duplicate splits).
- [ ] Device performance profiling / 60fps trace on a mid-range phone (pending Phase 12).

**Acceptance criteria met**

- One distinct motion idea per scene; no motion sickness triggers; reduced motion shows a complete, beautiful static page.

---

## Phase 11 — Responsive and accessibility QA

**Status: In progress — automated Playwright checks pass; launch hardening pending**

Verified 18 December 2026:

- [x] Breakpoint matrix: 360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560 — zero horizontal overflow top and after full scroll.
- [x] All in-view images load on scroll (hero portrait only `priority`).
- [x] Header scroll state and active nav scroll-spy correct across sections, including Contact at page bottom on 2560×1440.
- [x] Skip link is first in tab order, visible on focus, navigates to `#main-content`.
- [x] Keyboard focus ring visible (2px oxblood/cream, 3px offset).
- [x] Mobile menu: opens focusing first link, locks body scroll, traps Tab/Shift+Tab, closes on Escape and restores focus to trigger, link click closes menu and scrolls to section below header.
- [x] Header auto-hide (21 Dec 2026): tucks above the viewport after Hero on downward scroll; reveals on upward scroll or pointer within top 32px; stays visible while focus is inside or menu is open; hidden state is `inert`/click-through; snaps under reduced motion; scrolled state shows the translucent-white backdrop-blur bar with soft drop shadow and no outline (`rgb(255 255 255 / 0.78)`, `blur(22px) saturate(1.25)`, `0 12px 32px rgb(23 20 18 / 0.12)`), transparent at top/with menu open, opaque `cream-200` fallback under reduced transparency — header QA 256 passed, 0 failed (22 Dec 2026).
- [x] Split headings: `aria-label` matches rendered text; zero split chars under reduced motion.
- [x] Stat counters: final value in `aria-label`; final values immediate under reduced motion.
- [x] Marquees: offscreen pause works; reduced motion static with no manual controls.
- [x] No dead links; disabled controls skipped in tab order; all buttons named; all images have alt attributes.
- [x] Interactive circular controls are 44×44px (menu trigger, socials, back-to-top).
- [x] Tested at 390, 768, 1440, 1672 with visual review of screenshots; Skills monochrome `DesignSpecimen` workspace visual review across 320–2560 + scroll-phase narrative captures (artboard drag, tool click, `Aa` stamps, selection, layers, pen curve) + final/reduced-motion/no-JS captures, solid `.btn`/header menu-button/Contact social/to-top hover states, and Skills chapter isolation screenshots (24 Dec 2026).

Remaining launch-hardening checks:

- [ ] Automated axe/Lighthouse accessibility audit.
- [ ] 200% browser zoom and 320px reflow check.
- [ ] Screen-reader manual spot check.
- [ ] Confirm contrast of disabled/note text on dark Contact panel with an automated contrast tool.
- [ ] Final content-alt audit after owner supplies projects/photography.

---

## Phase 12 — Performance and final verification

**Status: In progress — pending owner content and Lighthouse**

- [x] `npm run build` passes (verify after latest motion/CSS changes).
- [x] `npm run lint` passes with zero errors (after cleaning temporary QA files).
- [x] Hero LCP image prioritized; other raster images lazy-load via `next/image` with `sizes`.
- [x] No WebGL canvas or Three.js chunk loaded; GSAP plugins registered once; single Lenis instance.
- [x] Motion uses compositor properties; marquees pause offscreen; heading blur limited to chars and cleared after animation.
- [x] Visual comparison at 1440/1672/768/390.
- [ ] Bundle size check and Lighthouse mobile/desktop runs (targets: performance ≥90, accessibility ≥95, LCP ≤2.5s, CLS ≤0.05, INP ≤200ms).
- [ ] Test with 4× CPU throttling and Fast 3G.
- [ ] Favicon, apple touch icon and OG image generated before launch.
- [ ] Photography licence records completed in `ASSET-INVENTORY.md`.
- [ ] Owner supplies real project links, email, social URLs, location/timezone and confirms stats/timeline/project names.
- [ ] Prepare final screenshot walkthrough for owner review.

---

## Delivery order summary

```text
0 Audit                 ✔ complete
1 Skills & workflow     ✔ complete
2 Documentation         ✔ complete (synced 18 Dec 2026)
3 Foundation            ✔ complete
4 Hero                  ✔ complete
5 About                 ✔ complete (content confirmation pending)
6 Skills (4 chapters)   ✔ complete for current direction (Dev terminal + monochrome Design workspace + isolated chapters built; Video Editing/AI Filmmaking plates await owner direction)
7 Projects              ✔ implemented — links/final content pending owner
8 Experience            ○ optional / blocked on content (omitted)
9 Contact / Footer      ✔ implemented — email/socials pending owner
10 Motion polish        ✔ complete for current direction
11 Responsive / A11y    ◐ Playwright pass done; axe/Lighthouse & zoom pending
12 Performance / Final  ◐ build/lint done; Lighthouse, OG/favicon & owner content pending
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
