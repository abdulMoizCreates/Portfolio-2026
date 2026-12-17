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

Also read `Client/AGENTS.md` for Next.js 16-specific agent rules. The bundled docs under `Client/node_modules/next/dist/docs/` are the source of truth for framework APIs.

## Current status

- Phases 0–2 (audit, skills, documentation) and the editorial implementation of Hero, About, Skills, Projects and Contact are complete in `Client/`.
- `npm run build` and `npm run lint` pass; six-viewport, reduced-motion, keyboard and overflow checks pass.
- The current direction is **muted modernist editorial**: warm paper + oversized mixed type (bold Inter emphasis words, Playfair italic support), full-colour hero portrait kept, colour photography retained, dark ink Contact panel. See `Docs/project/DESIGN-SYSTEM.md`.
- Remaining blockers are owner-supplied content (project links, email, social URLs, confirmed timeline/stats). Keep those pending rather than inventing them.

## Workflow

1. Read the relevant docs and UI reference before touching a section.
2. Work section by section. Never generate the whole site in one operation.
3. Build the static composition first; add motion only after fidelity review.
4. Verify with `npm run build`, `npm run lint`, Playwright screenshots, keyboard, reduced motion, and overflow checks.
5. Update documentation and asset inventory as decisions change.
6. Fix errors before moving to the next phase.

## Hard design rules

- Canvas **cream `#EDE6DE`**; text **ink `#171412`**; accent **oxblood `#4F1010`**.
- Primary typeface **Inter**; secondary **Playfair Display italic** for expressive support only. No third display family.
- Emphasis rule: important words bold/large Inter sans; supporting phrases Playfair italic; body plain readable Inter. No micro-labels or decorative clutter.
- Editorial does not mean monochrome: hero portrait stays full colour and unfiltered; photographs keep colour with only a light unifying grade.
- Every section has its own composition. Do not repeat the same card grid or floating-object arrangement.
- Project cards are **straight landscape cards**. Never tilt, rotate, or overlap them confusingly.
- Glass only on physical artifacts, max two per viewport. No global glassmorphism.
- No blue/purple/teal/neon gradients, gradient blobs, emoji icons, or generic SaaS patterns.
- Keep the portrait's facial identity intact. Background removal is allowed; generative alteration is not.
- Never use a complete UI reference screenshot as a page background or final asset.

## Hard engineering rules

- Do not add a second animation library, icon library, or state manager.
- GSAP + ScrollTrigger + SplitText + `@gsap/react` + Lenis; one registration, one Lenis instance.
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
- `motion-engineering` — GSAP/Lenis/R3F conventions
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
