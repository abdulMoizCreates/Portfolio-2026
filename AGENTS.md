# AGENTS.md — Portfolio 2026

This file is the OpenCode project instruction source. Read it before making changes.

## Project

Personal portfolio for **Abdul Moiz**, Creative Technologist. Frontend only, in `Client/` (Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4). `server/` is reserved and out of scope.

The site is an editorial, cinematic, highly crafted single-page portfolio. Visual fidelity, storytelling, motion quality, accessibility, and performance are the priorities. It must not read as a generic developer template.

## Read first

| Document | Purpose |
| --- | --- |
| `Docs/project/PROJECT-AUDIT.md` | Current state, references, gaps, decisions |
| `Docs/project/PROJECT-OVERVIEW.md` | Goals, concept, experience strategy |
| `Docs/project/DESIGN-SYSTEM.md` | Colour, type, spacing, components, art direction |
| `Docs/project/ARCHITECTURE.md` | Folder structure, rendering, data, styling, 3D |
| `Docs/project/ANIMATION-GUIDELINES.md` | GSAP, ScrollTrigger, Lenis, reduced motion, cleanup |
| `Docs/project/ASSET-INVENTORY.md` | Available/missing assets, paths, optimisation, licensing |
| `Docs/project/DEVELOPMENT-ROADMAP.md` | Phase order, status, acceptance criteria |
| `Docs/project/PROJECT-RULES.md` | Binding coding, design, content, QA rules |
| `Docs/context/` | Session handoff archive — read the latest file before resuming; add/update one per session |

Also read `Client/AGENTS.md` for Next.js 16-specific agent rules. The bundled docs under `Client/node_modules/next/dist/docs/` are the source of truth for framework APIs.

## Current status

- Phases 0–2 (audit, skills, documentation) and the implemented editorial portfolio — Hero, About, Skills, Projects, Contact — are complete in `Client/`, including the creative/motion pass.
- Current direction: **muted modernist editorial** — warm cream paper, oversized mixed type (large bold Inter emphasis words per section, elegant Instrument Serif italic support), full-colour cutout portrait backed by a single low `ink-950` curved horizon sweep rising from the lower-left behind its lower-right (one trimmed quadratic path that covers the portrait's entire bottom fade and flows into the marquee; no orb, keyline or card), colour photography for the remaining two Skills plates (Video Editing, AI Filmmaking) and Projects/Contact, two code-built Skills artifacts — a rounded warm-ink terminal (`DevTerminal`) for Web Development and a cream specimen board (`DesignSpecimen`: oversized `Aa` type poster, `ink-950` AM identity card, palette of real site tokens, desktop/phone wireframe) for Visual Design — and the About **Tool Orbit**: an owner-supplied warm-ink monochrome halftone brain (tone-aware halftone print screen baked into the WebP — no CSS overlay — plus soft shadow) inside one hairline circle, orbited by 14 upright monochrome tool-logo medallions (single-colour ink SVG marks in circular cream halos; Development, Editing, Designing, Others families in `src/data/tools.ts`, paths in `components/artifacts/ToolLogos.tsx`); no placeholder architecture plates, no glass cards; the scrolled fixed header becomes a translucent-white frosted bar (`rgb(255 255 255 / 0.78)` + `backdrop-filter: blur(22px) saturate(1.25)`, soft drop shadow `0 12px 32px rgb(23 20 18 / 0.12)` and no border/outline; opaque cream fallback under reduced transparency) so scrolling content separates cleanly from nav text; buttons are outlined, softly rounded controls (10px radius, transparent fill, ink hairline border, oxblood-tint hover) instead of solid ink pills. Dark ink Contact panel with a film-still marquee, framed by a static viewport atmosphere (soft peripheral edge blur below fixed chrome + warm radial ink vignette above sections/header/menu). See `Docs/project/DESIGN-SYSTEM.md`.
- Motion: heading-only blur-focus reveals (`src/lib/blurReveal.ts`); no generic fade-up entrances on copy/buttons/cards/stats. Section-specific craft: scroll progress bar, Hero magnetic CTA + disciplines marquee, About 88s clockwise CSS tool orbit (counter-rotated upright monochrome logo medallions, evenly spaced; offscreen-paused, static upright under reduced motion; no manual pause control) + stat counters, Skills sticky chapter index + Web Development terminal typing (`DevTerminal`: 141 truthful stack chars revealed by a scrubbed ScrollTrigger timeline with inline caret; static complete without caret under reduced motion/no-JS) + Visual Design specimen kerning (`DesignSpecimen`: one scrubbed ScrollTrigger timeline kerns the Instrument Serif italic `a` into its Inter `A`; statically kerned under reduced motion/no-JS) + spotlight/parallax on the remaining two colour plates (Video Editing, AI Filmmaking), Projects spotlight covers, Contact film marquee + rotating badges. Global chrome: header is transparent over Hero, turns into a translucent-white backdrop-blur bar once scrolled (>24px; opaque cream fallback under reduced transparency), auto-hides above the viewport after leaving Hero on downward scroll, returns on upward scroll or pointer near the top edge (32px), stays visible while focused or menu open (hidden state inert/click-through; 380ms slide, snaps under reduced motion). Reduced motion shows the complete static page. No WebGL canvas.
- Verified (22–23 Dec 2026): `npm run lint`, `npm run build`, About orbit QA (14 monochrome logos rendered; 20 viewports × full 360° rotation, offscreen pause at 1440/390, reduced motion: zero overlaps/brain-ink hits/overflow; 0 failed; re-run ALL PASSED after the tone-aware halftone was baked into the brain WebP and the raw CSS dot overlay removed); no-toggle/button QA ALL PASSED (`qa-no-toggle.mjs`: zero pause/play controls in marquees/orbit; `.btn` transparent with 10px radius, ink-mix hairline and oxblood-tint hover; header menu-button hover tinted); atmosphere QA 1010 passed / 0 failed and header auto-hide + glass-surface QA 256 passed / 0 failed (re-run after toggle removal and after the scrolled header glass bar gained its drop shadow/outline removal; includes top transparency, scrolled white/blur/shadow values, no scrolled border, menu-open transparency and reduced-transparency opaque fallback). Screenshots reviewed at 320–1440 and reduced-motion states. Skills Web Development `DevTerminal` QA (23 Dec 2026): 1183 passed / 0 failed across 10 viewports (320–2560) + 26 / 0 dynamic tests (Lenis wheel scroll/reverse, breakpoint resize caret realignment, runtime reduced-motion toggle); reduced motion and no-JS show static complete transcript. Skills Visual Design `DesignSpecimen` QA (23 Dec 2026): 1553 passed / 0 failed across 12 viewports (320–2560) + 38 / 0 dynamic tests (Lenis wheel scroll/reverse, mid-progress and breakpoint resize, runtime reduced-motion toggle); reduced motion and no-JS show the statically kerned pair; production regressions re-run (`qa-dev-terminal` 1183 / 0 updated for two remaining plates, terminal dynamic 26 / 0, `qa-no-toggle` ALL PASSED, header QA 256 / 0, atmosphere QA 1010 / 0); production build clean (stale `.next` diagnostics cleared after stopping dev server).
- Pending owner confirmations (not blocking animation-phase exploration): exact extra “Others” productivity tool names (currently only Claude + GPT — do not invent; add the label in `src/data/tools.ts` and its mark in `ToolLogos.tsx`); confirmation of the monochrome brand marks (Simple Icons CC0 paths; trademarks of their owners) and approval of the implemented 88s continuous clockwise orbit (vs scroll-scrub; offscreen-paused, no manual pause control); confirmed About story/stats.
- Pending next phase: Web Development terminal and Visual Design specimen await owner review; Video Editing and AI Filmmaking Skills placeholders await owner-supplied graphics/direction one chapter at a time; real Projects content/covers remain pending (see `Docs/context/2026-12-23-skills-visual-design.md`, `Docs/context/2026-12-23-skills-dev-terminal.md`, `Docs/context/2026-12-22-about-brain-orbit-build.md` and `Docs/context/2026-12-21-animation-phase-audit.md`).
- Remaining blockers are owner-supplied content (project links, email, social URLs, location/timezone, confirmed timeline/stats and project names). Keep those pending rather than inventing them. Automated Lighthouse/axe, 200% zoom and 320px reflow checks remain for launch hardening.

## Workflow

1. Read the relevant docs and UI reference before touching a section.
2. Work section by section. Never generate the whole site in one operation.
3. Build the static composition first; add motion only after fidelity review.
4. Verify with `npm run build`, `npm run lint`, Playwright screenshots, keyboard, reduced motion, and overflow checks.
5. Update documentation and asset inventory as decisions change.
6. Fix errors before moving to the next phase.
7. Persist the session context in `Docs/context/` (see below) before finishing or when context is nearly full.

## Conversation context (mandatory)

- Every conversation that touches the project must leave a dated handoff file in `Docs/context/YYYY-MM-DD-<short-topic>.md`, listed in `Docs/context/README.md`.
- Read the most recent context file at the start of a session; continue from it rather than re-deriving decisions.
- Write it **before** the session ends or the context limit approaches, and keep it updated when decisions, files, or verification results change.
- Required contents: objective, request chronology, decisions and rationale, exact files changed, final implementation details (paths, selectors, tokens, breakpoints, geometry values), verification commands/results, blockers, environment/workflow notes, next steps.
- Update the latest file if the same day/topic continues; create a new dated file for a new topic or session. Never store secrets or private tokens.

## Hard design rules

- Canvas **cream `#EDE6DE`**; text **ink `#171412`**; accent **oxblood `#4F1010`**.
- Primary typeface **Inter**; secondary **Instrument Serif** (italic expressive support only). No third display family. System monospace is permitted only inside code/terminal artifacts (currently the Skills Web Development `DevTerminal`; the Visual Design `DesignSpecimen` uses Inter + Instrument Serif only); no new font dependency.
- Emphasis rule: important words bold/large Inter sans, sized above the serif support with a distinct display scale per section (Hero fixed, then About → Skills → Projects → Contact); supporting phrases Instrument Serif italic; body plain readable Inter. No micro-labels or decorative clutter.
- Hero portrait stays full colour and unfiltered, backed by a single low `ink-950` curved horizon sweep that enters from the lower-left, rises to a trimmed crest on the right, covers the portrait's entire bottom fade and marries into the ink marquee (no orb, keyline, arch, card or pointer parallax), the rotating badge kept; photographs keep colour with only a light unifying grade.
- Every section has its own composition. Do not repeat the same card grid or floating-object arrangement.
- Project cards are **straight landscape cards**. Never tilt, rotate, or overlap them confusingly.
- Motion reveals **headings only** (blurred/low → sharp in place); never put generic fade-up/slide-up entrances on body copy, buttons, cards, stats or plates. Section identity comes from distinct composition + one motion idea per section.
- Glass is limited to the owner-approved scrolled header: a translucent-white bar (`rgb(255 255 255 / 0.78)`) with `backdrop-filter: blur(22px) saturate(1.25)` and a soft drop shadow (`0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline), falling back to opaque `cream-200` with no blur under `prefers-reduced-transparency: reduce`; transparent at top and while the mobile menu is open. No other glass panels, cards or tiles; no global glassmorphism. The static viewport edge-blur strips are transparent optical `backdrop-filter` layers only (no fill, border, tint or card, hidden under reduced transparency) and must not be reused for glass UI.
- **No square-shaped containers with sharp borders.** Buttons, media plates, image frames, cards and icon controls use rounded corners (softly rounded outlined buttons, rounded media frames, circular icon buttons) or no visible border. Never ship sharp-cornered bordered boxes.
- No blue/purple/teal/neon gradients, gradient blobs, emoji icons, or generic SaaS patterns.
- Keep the portrait's facial identity intact. Background removal is allowed; generative alteration is not.
- Never use a complete UI reference screenshot as a page background or final asset.

## Hard engineering rules

- Do not add a second animation library, icon library, or state manager.
- GSAP + ScrollTrigger + SplitText + `@gsap/react` + Lenis; one registration, one Lenis instance.
- Marquee/badge loops are CSS keyframes, offscreen-paused with no manual pause controls; no second animation library. Heading chars use SplitText through `blurRevealHeading`; cleanup kills tweens and reverts splits.
- No WebGL canvas is active in the current direction; do not add one without owner approval.
- Server components by default; `"use client"` only for interaction/motion.
- No backend, database, auth, CMS, deployment, or analytics without approval.
- Do not modify `next.config.ts` or the Turbopack/Tailwind pipeline blindly.
- Use `next/image`, local optimized assets, and the documented asset taxonomy.
- Respect `prefers-reduced-motion`; clean up all animations, triggers, observers, and GPU resources.

## Content integrity

- Never invent personal details, projects, clients, metrics, testimonials, dates, or links.
- Treat reference names such as `Munshi AI`, `RMS`, `HCM-Lite`, and `PEHNAVA` as **unconfirmed** until the owner approves them.
- Do not ship dead links.
- Do not copy the typo `creaive` from `Docs/data/about.json`.
- Missing content must be marked as pending, not fabricated.

## Commands

```bash
cd Client
npm run dev
npm run lint
npm run build
```

Use `npx playwright` for visual QA. Do not commit screenshots unless requested.

## Skills

Project-local skills live in `.agents/skills/` and are discovered by OpenCode. Use the relevant skill before major work:

- `portfolio-art-direction` — visual decisions and section identity
- `ui-reference-implementation` — screenshot reconstruction and fidelity
- `motion-engineering` — GSAP/Lenis/CSS motion conventions, heading-only reveals, reduced motion, cleanup (no WebGL)
- `asset-integration` — asset formats, transparency, layering, licensing
- `frontend-quality-check` — build, responsive, accessibility, performance gates

Third-party skills: `frontend-design`, `gsap-*`, `threejs-*`, `vercel-react-best-practices`, `web-design-guidelines`, `webapp-testing`.

## Blocking owner inputs

Do not build the affected area without these:

1. Transparent portrait cutout (or approval of a blend fallback).
2. Real project list, descriptions, links, and covers.
3. Contact email, social URLs, location/timezone, availability status.
4. Confirmed About story and stat accuracy.
5. Confirmed experience/education entries (or approval to omit Experience).
6. Navigation decision: `Contact` instead of `Journal`.
7. Licensed scene photography/camera/film-still assets, or approval to source them.

## Approval gates

Ask before changing typography, palette, art direction, section order, dependencies with overlap, the portrait beyond background removal, or anything involving deployment/publishing.
