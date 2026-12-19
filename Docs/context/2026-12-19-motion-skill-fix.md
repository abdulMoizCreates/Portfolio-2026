# Conversation Context — Motion Engineering Skill Correction (19 Dec 2026)

> Handoff record for this working session. Read this first when resuming. Continues the 19 Dec Hero lens work in [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md). **Later same day:** the Hero lens disc, then an ink plinth/monogram, were rejected; the current Hero graphic is the curved ink horizon + oxblood orb + inner cream arc — see [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md); the motion-skill content here is unaffected.

## 1. Session objective

The owner reported an error in the project-local `motion-engineering` skill (`.agents/skills/motion-engineering/SKILL.md`). The skill was still describing the removed earlier direction (R3F chrome ring, old Development / Visual Design / Video Editing / AI Filmmaking scenes, horizontal Projects rail, etc.) and contradicted the current implementation and hard rules. Task: audit the skill against the actual codebase and canonical `Docs/project/ANIMATION-GUIDELINES.md`, then rewrite it so it is accurate.

## 2. What was wrong

- Frontmatter description and Stack section advertised "selective React Three Fiber motion" and "React Three Fiber only for the single interactive chrome ring in Visual Design" — no WebGL canvas exists; Three.js packages are installed but unused and must not be added without owner approval.
- Section motion grammar table listed removed scenes (`Development`, `Visual Design` chrome ring, `Video Editing`, `AI Filmmaking`, horizontal Projects rail, masked Contact reveal/arc, separate Footer).
- SplitText rules said "Split into lines and words, never characters" — actual `blurRevealHeading` splits `words,chars` and animates chars; `aria: "auto"` is used instead of manual clone `aria-hidden`.
- Reduced motion said the marquee becomes "a native horizontally scrollable rail" — actual reduced-motion state is a single wrapped static group, second copy hidden, toggle `display: none`, viewport `overflow: visible`.
- Performance rules said "No infinite motion except the project marquee and a subtle availability dot" — actual infinite motion is the Hero disciplines marquee (36s), Contact film marquee (46s) and rotating badges (26s, Hero + Contact); all stop under reduced motion, marquees pause by control/offscreen. There is no project marquee or availability dot.
- Three.js / R3F boundary section told agents to add a chrome-ring canvas — contradicts the current no-WebGL rule.
- Skill omitted the current pieces: heading-only blur helper contract, Magnetic CTA, About plate parallax + counters, Skills sticky index/scroll-spy + spotlight, Projects spotlight, Contact film marquee, ScrollProgress, Marquee pause/offscreen behavior, Header/menu motion.
- `AGENTS.md` skill summary also still said "GSAP/Lenis/R3F conventions".

## 3. Final implementation

### Files changed this session

- `.agents/skills/motion-engineering/SKILL.md` — full rewrite.
- `AGENTS.md` — Skills bullet for `motion-engineering` now reads "GSAP/Lenis/CSS motion conventions, heading-only reveals, reduced motion, cleanup (no WebGL)".
- `Docs/context/README.md` — index row added for this file.
- `Docs/context/2026-12-19-motion-skill-fix.md` — this file.

### Rewritten skill contents

- **Frontmatter:** new description covering GSAP, ScrollTrigger, SplitText, Lenis and CSS motion for the editorial heading-only system; no R3F mention.
- **Read first / thesis:** links canonical docs and official GSAP skills; states `threejs-*` skills are unused and no WebGL/R3F may be added without owner approval; three motion rules (one idea per section, hierarchy, static page first).
- **Current motion system:** heading reveals only via `blurRevealHeading`; no generic fade-ups; CSS keyframes for marquees/badges/menu; GSAP for plate parallax and About counters; pointer motion for magnetic CTA and spotlights; no pinning/batch/WebGL.
- **Stack & registration:** GSAP 3.15.1, ScrollTrigger, SplitText, `@gsap/react`, Lenis 1.3.30, CSS modules; exact `Client/src/lib/gsap.ts` registration block.
- **Heading reveal helper:** options, SplitText config (`type: "words,chars"`, `tag: "span"`, `aria: "auto"`, `autoSplit: false`), `fromTo` blur/y/opacity values, `clearProps`, per-heading values table (Hero/About/Skills/Projects card/Contact/subheadings), rules.
- **Smooth scroll:** full `SmoothScrollProvider` pattern (options incl. `wheelMultiplier: 0.9`, `touchMultiplier: 1.2`; `gsap.ticker`, `lagSmoothing(0)`, refresh on `document.fonts.ready`, cleanup); anchor scrolling via `useSmoothScroll().scrollTo` honouring `scroll-margin-top`; stop/start for mobile menu; no Lenis under reduced motion.
- **Section motion grammar table:** current Hero (static lens disc, magnetic CTA, 36s marquee, badge), About (parallax values, 1.25s counters, aria-label), Skills (sticky index ≥900px, rAF spy line 0.42, spotlight, parallax), Projects (heading/card titles only, flat cards, spotlight + scale 1.04), Contact (headings, dark badge hidden <900px, 46s film marquee), Header & menu (24px scrolled state, scroll-spy 42%, mobile menu 320ms cubic-bezier, focus trap/Escape/focus return/scroll lock/Lenis stop-start), Global primitives (ScrollProgress `--progress` scaleX; Marquee duplicated groups pause + IntersectionObserver 160px; RotatingBadge 26s).
- **Timing table:** micro 0.18–0.26s, reveal 0.5–0.86s, scene 0.8–0.95s, counter 1.25s, ambient 26s, marquee 36–46s, magnetic 0.45s; easings; no bounce/elastic/overshoot; max delay 0.4s.
- **ScrollTrigger rules:** scoped `useGSAP`, `matchMedia("(prefers-reduced-motion: no-preference)")`, `mm.revert()` + helper cleanups, `once: true`, exact parallax `fromTo` pattern, no pins/batch, refresh once after fonts ready, avoid layout props and large blur surfaces.
- **Reduced motion:** exact implemented behavior (no Lenis, no split chars, no ScrollTrigger tweens/counters, no magnetic/spotlight dependence, marquee static wrapped single group/toggle hidden/overflow visible, static badges, globals CSS 0.01ms rules, CSS state feedback retained) + Playwright `reducedMotion: "reduce"` test pattern and assertions.
- **Cleanup checklist, Performance guardrails, Anti-patterns, Review checklist:** updated to current code (no WebGL; `will-change` only on marquee track + progress bar; infinite motion = 2 marquees + 2 badges; no Three.js chunk; Playwright viewports list; lint/build gate).

## 4. Verification

- Skill rescanned by the harness after rewrite; updated skill description registered as `motion-engineering` with no load error.
- `grep` check confirms no stale task/R3F claims remain except explicit "no WebGL/R3F without approval" guardrails.
- No `Client/` source code changed, so lint/build/runtime behavior is unchanged from the Hero lens verification earlier this day (`npm run lint` pass, `npm run build` pass, Playwright QA 730 passed / 0 failed).

## 5. Blockers / next steps

- Owner-supplied content and launch-hardening items remain unchanged (see `2026-12-19-hero-lens-aperture.md` §6).
- If the owner noticed a different specific error in the skill beyond the stale content, ask for the exact line/message; skill is now aligned with `Docs/project/ANIMATION-GUIDELINES.md` and the current `Client/src` implementation.
- All changes remain uncommitted. Keep future context in a new dated file or update this one for the same topic.
