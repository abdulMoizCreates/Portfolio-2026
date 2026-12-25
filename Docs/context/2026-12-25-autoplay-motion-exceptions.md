# Conversation Context — Autoplay Motion Exceptions (25 Dec 2026)

## Objective

Owner requested that the Visual Design `Aa` stamp, the Hero, and marquees not be controlled by scroll. They should play naturally without requiring the visitor to scroll.

## Request chronology and interpretation

1. Owner reported that a recent scroll-driven animation pass had spread across animated areas and asked to exempt Stamp, Hero, and marquee.
2. No standalone `Stamp` component exists in `Client/src`; interpreted “Stamp” as the `Aa` type stamping inside `DesignSpecimen`.
3. Kept other Skills, Projects, and Contact copy scroll scenes unchanged. Both marquee instances (Hero disciplines and Contact film stills) are treated as marquees and now autoplay.

## Implementation

- `Client/src/components/sections/Hero/Hero.tsx`: removed Hero pin/ScrollTrigger. Heading focus timeline now starts on mount. Hero badge ring rotates continuously over 36 seconds. Removed the obsolete `data-hero-pin` marker.
- `Client/src/components/primitives/Marquee.tsx`: marquee now observes visibility with `IntersectionObserver` (160px root margin), setting `data-offscreen` for pause state; includes `data-variant` for timing.
- `Client/src/components/primitives/Marquee.module.css`: duplicated track loops from `translateX(0)` to `translateX(-50%)`; default duration 34s, film duration 42s; `reverse` flips direction; offscreen pauses the loop; reduced-motion/no-script styles preserve one static wrapped group.
- `Client/src/components/sections/Contact/Contact.tsx`: removed the film-band pinned scrub timeline. Contact headline/subheading and badge scene remain unchanged.
- `Client/src/components/sections/Skills/Skills.tsx`: Visual Design scene timeline runs with `play(0)` rather than joining a scrubbed figure timeline. Its heading remains in the existing scroll reveal; desktop chapter shell remains as before. Other artifact scene timelines remain scrubbed.
- `Docs/project/ANIMATION-GUIDELINES.md`, `Docs/project/PROJECT-RULES.md`, and `Docs/project/ASSET-INVENTORY.md`: updated the motion contract to describe these exceptions.

## Verification

- Reviewed source diff and searched for `Stamp`, `ScrollTrigger` and marquee ownership before editing.
- `git diff --check` completed without whitespace errors (Git reported only the workspace's LF-to-CRLF normalization notices).
- Did not run build, lint or Playwright because the owner did not request verification in this turn.

## Blockers and next steps

- Owner can review the three autoplay exceptions in the browser. Run existing build/lint and motion QA if requested.
- If “Stamp” referred to a different UI element than the Visual Design `Aa` stamp, update this interpretation with the owner’s pointer.

## Environment / workflow notes

- Workspace: `Portfolio-2026-main`; frontend changes only under `Client/`.
- No assets, dependencies, or backend code changed.
