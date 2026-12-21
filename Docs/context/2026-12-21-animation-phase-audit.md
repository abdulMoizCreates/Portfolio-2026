# Conversation Context — Animation Phase Audit (21 Dec 2026)

> Handoff record for this investigation. Follows [`2026-12-21-atmosphere-expand-badge.md`](./2026-12-21-atmosphere-expand-badge.md) (current design/header/atmosphere state). Owner says the design phase is complete and the animation phase now starts, with major About/Skills/Projects changes: real Projects content and relevant Skills graphics replacing placeholder scene images, with those graphics driving scroll-driven animation. This session only audited the docs and reported; no production code changed.
>
> **Update later same day:** owner supplied a concrete first redesign idea for About — replace placeholder architecture plates with a textured monochrome brain orbited by a revolving ring of tool tokens (Development / Editing / Designing / Others) — and asked for it to be saved for future sessions. See [`2026-12-21-about-brain-orbit-idea.md`](./2026-12-21-about-brain-orbit-idea.md). The animation-phase audit findings still stand for Skills/Projects and the forward plan.

## 1. Objective

Check all project documents/markdown to determine whether an animation plan or instructions exist for the new animation phase.

## 2. Findings

### Existing motion documentation (complete for the current direction)

- `Docs/project/ANIMATION-GUIDELINES.md` — canonical motion spec: thesis, GSAP registration (`src/lib/gsap.ts`: `useGSAP`, `ScrollTrigger`, `SplitText`), `blurRevealHeading` contract, Lenis provider, duration/easing tokens, per-section choreography (Hero, About, Skills, Projects, Contact, Header, global primitives), ScrollTrigger conventions (heading reveal, parallax, counters), split-text rules, reduced motion, cleanup, performance budgets, anti-patterns, verification.
- `.agents/skills/motion-engineering/SKILL.md` — condensed operational version of the same system.
- `Docs/project/DESIGN-SYSTEM.md` §6 Motion + component motion notes.
- `Docs/project/ARCHITECTURE.md` §7 (animation architecture), §3 client islands, §6 component contracts.
- `Docs/project/PROJECT-RULES.md` §8 Motion rules, §3 content integrity, §7 asset rules, §14 approval gates.
- `AGENTS.md` hard design/engineering rules.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — Phase 10 motion polish marked complete for current direction; Phase 11/12 in progress; no animation-phase entry beyond that.
- `Docs/context/` handoffs including `2026-12-19-motion-skill-fix.md`.

### Current motion system (implemented)

- Stack: GSAP 3.15.1 + ScrollTrigger + SplitText + `@gsap/react` + Lenis 1.3.30; one registration; one Lenis instance; no second animation library; Three.js/R3F installed but unused, no WebGL allowed without approval.
- Motion thesis: “editing, not decoration”; one authored motion idea per section; headings-only blur-focus reveals; static page must already be beautiful.
- Implemented: heading-only reveals (`src/lib/blurReveal.ts`), scroll progress bar, Hero magnetic CTA + static portrait/ink curve + disciplines marquee + bottom-left rotating badge, About plate scrub parallax + stat counters, Skills sticky chapter index/scroll-spy + plate parallax + spotlight hover, Projects heading/card-title reveals + cover spotlight/zoom, Contact film marquee + rotating dark badge + heading reveals, global header auto-hide/near-top reveal, static viewport atmosphere.
- Key restrictions: no generic fade-up entrances; no pins and no `ScrollTrigger.batch` in the current direction (guideline allows a single desktop-only pinned stage only “if a future approved scene genuinely needs pinning”); animate `transform`/`opacity` (short-lived heading-char blur only); no bounce/elastic; `once: true` reveals; full reduced-motion final state; thorough cleanup; ScrollTrigger refresh once after fonts.

### Gap: no forward plan for the new animation phase

- No document defines scroll-driven animation sequences, pinned stages, or custom graphic choreography for the upcoming About/Skills/Projects rebuild. Current docs describe and lock the existing finished motion pass instead.
- The current placeholder content is explicit in docs/data:
  - About plates: `scenes/about-monolith-02.webp` (main), `about-monolith-01.webp` (detail) — architecture reference photography; `about-monolith-03.webp` and `dev-facade.webp` unused.
  - Skills plates (generic scene photos, not craft-specific graphics): Web Development `ai-still-city.webp`, Visual Design `visual-lily.webp`, Video Editing `film-still-desert.webp`, AI Filmmaking `ai-still-tree.webp`.
  - Projects: `munshi-ai-cover.webp`, `rms-cover.webp`, `hcm-lite-cover.webp` with `Munshi AI`, `RMS`, `HCM-Lite` — reference names marked unconfirmed; `href: null`; section shows “Project links are coming soon.” note.
- Available assets inventory and licence log require updates for all new graphics; asset rules: local `Client/public/assets/`, AVIF/WebP ≤300KB, SVG for marks/linework, no unlicensed/AI/stock imagery, record source/licence, `next/image` for raster, only hero portrait `priority`.
- GSAP package 3.15.1 includes extra plugins (`DrawSVGPlugin`, `MorphSVGPlugin`, `Flip`, `Observer`, `CustomEase`, `ScrollSmoother`) though only ScrollTrigger + SplitText are registered today; any added plugin/registration should be noted in docs.

## 3. Decisions

- Report the audit only; do not draft or start animation implementation until owner supplies content/direction and approves an animation-phase plan.
- Proposed but unapproved outline: (1) content/graphic intake + asset rules, (2) animation plan & doc updates incl. reduced-motion storyboards, (3) About rebuild, (4) Skills rebuild with four scroll-driven graphic chapters, (5) Projects rebuild with real data/covers, (6) QA/performance/documentation pass.

## 4. Files changed

- `Docs/context/2026-12-21-animation-phase-audit.md` (this file)
- `Docs/context/README.md` — added index row.

No production code or existing project docs changed this session.

## 5. Next steps

- Get owner answers: real project list/descriptions/links/covers; confirmed About story/stats; Skills graphics definitions/sources; motion permissions (pinning? extra GSAP plugins? WebGL stays off?); whether heading-only reveal rule stays; who supplies graphics and licences.
- Then write the Animation Phase plan into `Docs/project/` (new plan doc and/or updated `ANIMATION-GUIDELINES.md` + roadmap) before coding.
