# Conversation Context Archive

This folder stores a handoff record for every working session on Portfolio 2026 so context survives model switches, new sessions, and context-limit resets.

## Rules

- Create or update a dated file for every conversation that changes the project: `Docs/context/YYYY-MM-DD-<short-topic>.md`.
- Write it **before** the session ends or the context window is close to full, and keep it current as decisions are made.
- Capture: objective, request chronology, decisions and rationale, exact files changed, final implementation details (selectors, tokens, paths, breakpoints), verification results, blockers, environment/workflow notes, and next steps.
- Never put secrets, tokens, or personal data in context files.
- Keep this file as the index: add a row for every new context file.

## Index

| Date | Topic | File |
| --- | --- | --- |
| 18 Dec 2026 | Typography rollout, Hero redesign, ink ribbon iterations, context-storage rule (ribbon superseded 19 Dec) | [`2026-12-18-typography-hero-ribbon.md`](./2026-12-18-typography-hero-ribbon.md) |
| 19 Dec 2026 | Hero strip reset; ink camera-lens aperture disc behind portrait lower-right (superseded same day) | [`2026-12-19-hero-lens-aperture.md`](./2026-12-19-hero-lens-aperture.md) |
| 19 Dec 2026 | Motion Engineering skill corrected to current heading-only motion system | [`2026-12-19-motion-skill-fix.md`](./2026-12-19-motion-skill-fix.md) |
| 19 Dec 2026 | Hero camera-lens disc rejected; replaced by ink plinth + `AM` monogram for full bottom-fade coverage (superseded same day) | [`2026-12-19-hero-plinth-monogram.md`](./2026-12-19-hero-plinth-monogram.md) |
| 19 Dec 2026 | Hero plinth/monogram rejected; replaced by giant curved ink horizon disc, oxblood sun disc bisected on its rim and concentric cream contour hairline covering the full bottom fade (superseded same day) | [`2026-12-19-hero-ink-horizon.md`](./2026-12-19-hero-ink-horizon.md) |
| 19 Dec 2026 | Hero disc/sun/hairline rejected; reset to a single smooth curved `ink-950` horizon path rising from lower-left to right covering the full bottom fade (curve geometry superseded 21 Dec) | [`2026-12-19-hero-curve-horizon.md`](./2026-12-19-hero-curve-horizon.md) |
| 21 Dec 2026 | Hero curve trimmed: lower crest/rim on the upper-right to reduce dominance while still covering the full portrait bottom fade | [`2026-12-21-hero-curve-trim.md`](./2026-12-21-hero-curve-trim.md) |
| 21 Dec 2026 | Static viewport atmosphere added: masked edge blur (under fixed chrome) + warm radial ink vignette; reduced-motion/transparency support | [`2026-12-21-viewport-atmosphere.md`](./2026-12-21-viewport-atmosphere.md) |
| 21 Dec 2026 | Header auto-hides above viewport after Hero on downward scroll; reveals on upward scroll or pointer within 32px of top; inert hidden state, focus/menu handling, reduced-motion snap | [`2026-12-21-header-autohide.md`](./2026-12-21-header-autohide.md) |
| 21 Dec 2026 | Atmosphere expanded (wider/stronger edge blur, deeper vignette) + Hero rotating badge moved to portrait bottom-left shoulder/ink anchor | [`2026-12-21-atmosphere-expand-badge.md`](./2026-12-21-atmosphere-expand-badge.md) |
| 21 Dec 2026 | Animation-phase doc audit: existing motion spec covers implemented system; no forward scroll-driven animation plan yet; upcoming About/Skills/Projects content + graphic gaps recorded | [`2026-12-21-animation-phase-audit.md`](./2026-12-21-animation-phase-audit.md) |
| 21 Dec 2026 | Atmosphere second pass: warm vignette deepened + edge blur/bands strengthened and widened one more step; docs synced | [`2026-12-21-atmosphere-second-pass.md`](./2026-12-21-atmosphere-second-pass.md) |
| 21 Dec 2026 | **Planned About redesign (not built):** remove placeholder architecture plates → textured monochrome brain + revolving ring of tool tokens (Development / Editing / Designing / Others); awaiting owner brain image, exact tool list, text-vs-logo & orbit-motion choices | [`2026-12-21-about-brain-orbit-idea.md`](./2026-12-21-about-brain-orbit-idea.md) |
| 22 Dec 2026 | **About redesign built + follow-ups:** owner brain processed to warm-ink WebP with baked tone-aware halftone print screen (CSS dot overlay removed after owner called it too raw); Tool Orbit with counter-rotated upright monochrome logo medallions (14 Simple Icons marks, 4 owner families; owner follow-up replaced visible tool names with logos); third follow-up removed all marquee/orbit pause toggles and restyled `.btn` to transparent outlined 10px-radius with oxblood-tint hover; QA full 360° rotation (20 viewports), offscreen/reduced-motion, marquee + button checks, atmosphere 1010/0, header 228/0 all passed; docs synced | [`2026-12-22-about-brain-orbit-build.md`](./2026-12-22-about-brain-orbit-build.md) |
