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
- Current direction: **muted modernist editorial** — warm cream paper, oversized Inter with Instrument Serif support, full-colour owner portrait on a single ink horizon, owner-supplied halftone brain, four code-built Skills artifacts (`DevTerminal`, `DesignSpecimen`, `VideoTimeline`, `FilmStoryboard`), actual owner-approved project homepage covers, and no provisional Contact film strip or Skills sample photography. Contact is a dark closing panel with one-shot heading reveals, a continuously rotating badge, confirmed social links and a calm bottom bar. The Skills chapter index uses a monochrome ink rail scrubbed across the desktop chapter ScrollTriggers. See `Docs/project/DESIGN-SYSTEM.md`.
- Skills chapter isolation: on desktop (≥ 900px) each chapter is one-per-screen (`min-height: calc(100svh - var(--header-h) - 7rem)`, vertically centred, `scroll-margin-top: calc(var(--header-h) + 5.65rem)`) under a sticky chapter index whose opaque `cream-200` backdrop is extended across the gutters and above the index with `box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)` so previous chapter tails are hidden; stacked ≤ 899px chapters use `row-gap: clamp(2rem, 5vw, 2.75rem)` with `padding-top: clamp(3.25rem, 10vw, 5rem)` / `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)` (first top / last bottom reset) and `scroll-margin-top: calc(var(--header-h) + 1.25rem)` so anchor clicks land with only the active chapter visible.
- Motion: heading-only blur-focus reveals; no generic fade-up entrances. Skills: `DevTerminal` types on scroll, `DesignSpecimen` runs its cursor/stamp sequence autonomously, and `VideoTimeline` / `FilmStoryboard` are code-built monochrome scroll scenes. The desktop Skills index rail scrubs through chapter stages; smaller layouts use scroll-spy underline state. Contact/footer headings reveal once on approach without a scrub or pin, while its badge rotates independently. Hero marquee and About orbit pause offscreen; reduced motion presents complete static states. Other section craft and global header motion are documented in `Docs/project/ANIMATION-GUIDELINES.md`.
- Verified (22–24 Dec 2026): `npm run lint`, `npm run build`, About orbit QA (14 monochrome logos rendered; 20 viewports × full 360° rotation, offscreen pause at 1440/390, reduced motion: zero overlaps/brain-ink hits/overflow; 0 failed; re-run ALL PASSED after the tone-aware halftone was baked into the brain WebP and the raw CSS dot overlay removed); no-toggle/button QA ALL PASSED (`qa-no-toggle.mjs`: zero pause/play controls in marquees/orbit; `.btn` rest transparent with 10px radius and ink-mix hairline, hover fills solid `oxblood-800` (`rgb(79, 16, 16)`) with `cream-50` (`rgb(248, 243, 236)`) text/border; header menu-button hover fills solid oxblood/cream circle; Contact back-to-top + active social link hover fill solid `cream-100` with ink glyph); atmosphere QA 1010 passed / 0 failed and header auto-hide + glass-surface QA 256 passed / 0 failed (includes top transparency, scrolled white/blur/shadow values, no scrolled border, menu-open transparency and reduced-transparency opaque fallback). Skills Web Development `DevTerminal` QA (23 Dec 2026): 1183 passed / 0 failed across 10 viewports (320–2560) + 26 / 0 dynamic tests (Lenis wheel scroll/reverse, breakpoint resize caret realignment, runtime reduced-motion toggle); reduced motion and no-JS show static complete transcript. Skills Visual Design `DesignSpecimen` monochrome workspace QA (24 Dec 2026; reconstructed monochrome-only with cursor-narrated scroll-parallel build after owner rejected the scattered collage): static suite **1928 passed / 0 failed** across 13 viewports (320–2560) + 6 reduced-motion + 4 no-JS states (monochrome-only colours inside the frame, zero overlaps, graph handle/curve/pen endpoint alignment, tool rail/artboard/inspector containment, exact ARIA description, zero focusable children, no inline animation styles when static); dynamic suite **168 passed / 0 failed** (Lenis wheel down/up scrub and reverse, phase narrative p0→tool swap→`Aa` stamps→selection/handles→layer click/unfold→pen handle/control/curve/end-anchor states, resize 1440→1180→390→1440, runtime reduced-motion toggle/restore with pen inline style clean, zero console errors). Skills chapter isolation QA (24 Dec 2026): **1762 passed / 0 failed** across 6 desktop viewports (1280×1080, 1920×1080, 1440×900, 1024×768, 900×800, 2560×1440) and 7 stacked viewports (899×800 → 320×568 + 844×390) plus reduced motion — every chapter anchor lands at its `scroll-margin-top`, active link/scroll-spy at the 42% line updates with `aria-current="location"`, only the active chapter's copy/figure is visible (desktop min-height/content-fit/sticky index backdrop; stacked previous chapter cleared by ≥ 84px bottom padding), zero overflow/errors. Screenshots reviewed at 320–1440 (including isolation captures at 1024×768, 1440×900, 1280×1080, 1920×1080, 390×844) and reduced-motion states.
- Pending owner confirmations (not blocking animation-phase exploration): exact extra “Others” productivity tool names (currently only Claude + GPT — do not invent; add the label in `src/data/tools.ts` and its mark in `ToolLogos.tsx`); confirmation of the monochrome brand marks (Simple Icons CC0 paths; trademarks of their owners) and approval of the implemented 88s continuous clockwise orbit (vs scroll-scrub; offscreen-paused, no manual pause control); confirmed About story/stats.
- Pending next phase: review the four Skills artifacts and continue launch hardening; Project names, live links, homepage covers and social URLs are owner-confirmed. Keep unavailable email/location/timezone and extra “Others” tool names out of the UI until confirmed. See the latest files in `Docs/context/`.
- Remaining blockers are optional owner details (email, location/timezone and any additional “Others” tools) plus launch hardening (automated Lighthouse/axe, 200% zoom, 320px reflow, favicon/OG and media licence record confirmation). Do not fabricate missing details.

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
- Primary typeface **Inter**; secondary **Instrument Serif** (italic expressive support only). No third display family. System monospace is permitted only inside code/terminal artifacts (currently the Skills Web Development `DevTerminal`; the Visual Design `DesignSpecimen` uses Inter + Instrument Serif only plus decorative inline SVG marks in monochrome ink/cream/grey); no new font dependency.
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
