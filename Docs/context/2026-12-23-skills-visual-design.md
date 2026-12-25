# Conversation Context — Skills Visual Design Specimen (23 Dec 2026)

> **Superseded 24 Dec 2026 by [`2026-12-24-skills-motion-design-isolation.md`](./2026-12-24-skills-motion-design-isolation.md).** The flat specimen board + single-glyph kerning scrub documented below was replaced the next day by the code-built motion-design workspace illustration (one scrubbed scene timeline) and one-per-screen chapter isolation. Keep this file as historical record only.

> **Follow-up to [`2026-12-23-skills-dev-terminal.md`](./2026-12-23-skills-dev-terminal.md).** Second Skills placeholder replacement: Visual Design only, per owner request “now move on to the design subsection”. Video Editing and AI Filmmaking plates remain untouched pending owner direction.

## 1. Objective

Replace the Skills Visual Design placeholder image (`/assets/scenes/visual-lily.webp`) with a code-built artifact matching the muted modernist editorial direction, using only truthful content from `src/data/skills.ts` and existing design tokens/profile fields. Adapt the reference (`Docs/UI-images/Visual-design-subsection.png`) without its Playfair, PEHNAVA, glass cards, chrome ring or tilted/floating clusters: straight seated composition, Inter + Instrument Serif only, cream/ink/oxblood palette, rounded corners, one purposeful scroll-scrubbed motion idea, complete static state under reduced motion and no-JS, clean GSAP cleanup, zero console errors, responsive 320–2560.

## 2. Request chronology (this session)

1. Read the recent context, Skills implementation, data, docs and reference image; confirmed `visual-design` is chapter index 1 (`article` #3, odd `.container` child), so its copy sits left and artifact right on desktop like the reference.
2. Designed and built the code-built `DesignSpecimen` artifact (`DesignSpecimen.tsx` + `DesignSpecimen.module.css`): rounded `cream-300` specimen frame with four straight pieces — oversized `Aa` type poster (`cream-50` card over offset `oxblood-800` back card, corner crop marks, Inter 800 `A` + Instrument Serif italic `a`, caption “Inter / Instrument Serif”), `ink-950` identity card (`AmMonogram`, `profile.name`, `profile.role`), `cream-50` palette card of five real site tokens (`ink #171412`, `grey #8A827A`, `sand #C0AC95`, `cream #E4DAD0`, `oxblood #4F1010`), and `cream-50` desktop + phone UI wireframe strip with a decorative serif `a` in each media frame. All internal content is HTML/CSS spans — no images, SVG, canvas, monospace or new fonts.
3. Motion: one scrubbed GSAP ScrollTrigger timeline in `DesignSpecimen` kerning the serif `a` from `xPercent: 45` to `0` into its final overlap against the Inter `A`; every other piece static. Reduced motion/no-JS render the pair statically kerned.
4. Integrated into `Skills.tsx`: imported `DesignSpecimen`, removed `visual-design` from the `plates` map (now only `video-editing`/`ai-filmmaking`, typed `Partial<Record<SkillChapter["id"], { src; alt }>>`), rendered `<DesignSpecimen />` for `chapter.id === "visual-design"`. No `Skills.module.css` change was needed — the existing direct-child `figure` alternation, spotlight/parallax logic (queries `[data-skill-image]`) and responsive stacking already handle the new artifact and the remaining two plates.
5. Built and ran Playwright QA on the dev server, iterated on responsive details (mobile layout, hex labels hidden ≤ 639px, card/text/wireframe containment, overflow, reduced-motion sampling), then re-ran on a clean production build.
6. Updated the existing `qa-dev-terminal.mjs` suite to expect `DesignSpecimen` in `#visual-design` (0 images there), only two remaining `[data-skill-image]` plates (`film-still-desert`, `ai-still-tree`), no `visual-lily`/`ai-still-city`, and parallax checked on `#video-editing`. Hit a transient headless browser crash (`browserContext.newPage: Target crashed` after the 10 viewport sections); restarted the production server and re-ran the full regression set cleanly.
7. Reviewed production screenshots (desktop 1440/1024/768, mobile 390/320, reduced-motion, no-JS) and synced `AGENTS.md`, project docs, project skills and this context file.

## 3. Decisions and rationale

- **Editorial translation, not reference copying.** The reference’s layered poster, identity card, palette strip, UI panel and chrome ring become one straight rounded specimen board with soft shadows on the cream canvas. No glass identity card, no chrome ring, no Playfair/PEHNAVA, no floating/tilted clusters, no WebGL, no new dependency.
- **Truthful content only.** Visible copy comes only from existing sources: `skillChapters` heading/body/capabilities remain untouched in `Skills.tsx`; the poster caption is “Inter / Instrument Serif”; the identity card reads `Abdul Moiz` / `Creative Technologist` from `src/data/profile.ts`; palette hexes are real site tokens (`#171412`, `#8A827A`, `#C0AC95`, `#E4DAD0`, `#4F1010`); all other marks are decorative wireframe shapes and a serif `a`.
- **One motion idea.** Instead of animating multiple elements, only the type-lockup pairing moves: the Instrument Serif italic `a` starts open (`xPercent: 45`) and kerns into its final tight overlap against the bold Inter `A`, scrubbed by scroll. Everything else stays static, keeping the artifact calm and distinct from the DevTerminal typing.
- **Layout.** `visual-design` is the third `.container` child (odd), so the default `.chapter` order keeps copy left / artifact right on desktop (matching the reference); `development` and `video-editing` (even children) put their `figure` left via `order: -1`; `ai-filmmaking` stays copy left / plate right. ≤ 899px every chapter stacks copy then artifact/plate.
- **Geometry/responsive.** Root `figure` is `container-type: inline-size`, `aspect-ratio: 5 / 4` > 899px, `4 / 3` at 640–899px, `auto` at ≤ 639px; padding/gaps/type use `cqw` with `clamp()` floors. Mobile ≤ 639px switches `.leftColumn`/`.rightColumn` to `display: contents` so the board grid places the poster full-width (16:10), identity + palette side by side (palette swatches in one 5-column row, hex labels `display: none`), then the wireframe strip full-width (fixed `7.4rem` height). Root uses `--radius-media` 12px; inner cards use `--design-card-radius: 10px`; soft shadows via `color-mix` / rgba ink.
- **Accessibility.** Root `<figure role="img" aria-label="Visual design specimen board: an oversized Aa type specimen in Inter and Instrument Serif, the AM monogram with Abdul Moiz, Creative Technologist on an ink card, a palette of ink #171412, grey #8A827A, sand #C0AC95, cream #E4DAD0 and oxblood #4F1010 swatches, and a responsive desktop and mobile interface wireframe.">`; inner board `aria-hidden="true"`; zero focusable controls; no manual motion controls.
- **Reduced motion / no-JS.** `useGSAP` opens a `gsap.matchMedia()` and only adds the tween under `(prefers-reduced-motion: no-preference)`. Under reduced motion or no-JS the serif glyph has no inline transform and sits at its natural final position (statically kerned); board is complete from first paint.
- **Cleanup.** `useGSAP` scoped to the figure ref; returns `() => mm.revert()`, which kills the scrubbed ScrollTrigger and clears the inline `transform` from `[data-design-glyph="serif"]`. No listeners, observers or tickers added.

## 4. Exact files changed (uncommitted; no commit made)

Code (working tree):

- `Client/src/components/artifacts/DesignSpecimen.tsx` — **new**. Client component; palette token data; `swatches` map; `ariaLabel` string; `useRef` root; `useGSAP` + `gsap.matchMedia()` kerning `fromTo` on `[data-design-glyph="serif"]`; data attributes (`data-design-specimen`, `data-design-poster`, `data-design-poster-back`, `data-design-glyph="sans"|"serif"`, `data-design-identity`, `data-design-palette`, `data-design-swatch`, `data-design-wireframe`); uses `AmMonogram` and `profile`.
- `Client/src/components/artifacts/DesignSpecimen.module.css` — **new**. Container-query layout/styling for frame, poster/poster back/crop marks/type pair/caption, identity card/monogram/name/role, palette label/swatches/hex colours, desktop + phone wireframe; responsive `@media (max-width: 899px)` and `@media (max-width: 639px)` rules.
- `Client/src/components/sections/Skills/Skills.tsx` — import `DesignSpecimen`; remove `visual-design` from `plates`; narrow `plates` type to `Partial<Record<SkillChapter["id"], { src: string; alt: string }>>`; render `<DesignSpecimen />` when `chapter.id === "visual-design"` (alongside the existing `development` branch) before the plate fallback.

Docs & project skills (working tree; stacked on uncommitted DevTerminal/header-glass doc edits):

- `AGENTS.md` — current direction (two code-built Skills artifacts + two remaining plates), motion line (specimen kerning), verification line (Visual Design QA + regressions), pending next phase (Visual Design review; Video Editing/AI Filmmaking remain), monospace rule clarification for `DesignSpecimen`.
- `Docs/project/DESIGN-SYSTEM.md` — status date; type rule note; Skills composition row; tablet stack wording; Media plates scoped to two remaining Skills plates; new “Skills Design specimen” component section (structure, tokens, motion, responsive, accessibility); Shape rule radius note; Motion/Accessibility/Design QA checklist updates.
- `Docs/project/ANIMATION-GUIDELINES.md` — motion inventory Skills row; removed-direction exception; Skills chapter structure; new Visual Design `DesignSpecimen` motion spec and remaining-two plate bullets; reduced motion; cleanup; performance; anti-pattern exception; verification QA results.
- `Docs/project/ARCHITECTURE.md` — status date; principle 5; artifacts folder tree; client components list; renamed “Skills code-built artifacts” styling section with `DevTerminal` + new `DesignSpecimen` contract/attributes; section components and scene animation notes.
- `Docs/project/ASSET-INVENTORY.md` — date; removed `visual-design` row from in-use table; hover-grade note scoped to two remaining plate chapters + code-built artifacts note; moved `scenes/visual-lily.webp` to “Available, not currently referenced”; added `DesignSpecimen` code-built row; added pending owner-graphics row for Video Editing/AI Filmmaking; file-naming example updated.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — status line; Phase 6 status/checklist/QA/remaining work/blockers; Phase 10 specimen kerning note; Phase 11 visual review note; delivery summary row 6.
- `Docs/project/PROJECT-OVERVIEW.md` — Skills chapter description and narrative tension updated for `DesignSpecimen` + two remaining plates.
- `Docs/project/PROJECT-RULES.md` — motion rule for `DesignSpecimen` kerning/stillness/truthful content.
- `.agents/skills/motion-engineering/SKILL.md` — scroll-driven/pointer bullets; Skills grammar row; new `DesignSpecimen` ScrollTrigger conventions; reduced-motion rule; test assertions; cleanup checklist; anti-pattern exception; review checklist.
- `.agents/skills/frontend-quality-check/SKILL.md` — motion checklist specimen line; accessibility bullet for artifact figures; content integrity update (two remaining placeholder plates).
- `.agents/skills/portfolio-art-direction/SKILL.md` — refreshed north star, typography, colour/glass, surface/light, section identity matrix (all current sections), grid width 1600px, straight project grid, responsive art direction.
- `.agents/skills/ui-reference-implementation/SKILL.md` — approved deviations (straight cards flat grid, outlined buttons, no glass artifacts); reference map updated with implemented adaptations for built sections; fidelity checklist buttons/glass wording.
- `.agents/skills/asset-integration/SKILL.md` — naming example; replaced obsolete floating-tiles/glass/chrome guidance with current artifact treatments + film-strip note.
- `Docs/context/2026-12-23-skills-visual-design.md` — **new** (this file).
- `Docs/context/README.md` — added index row for this file.

Temporary QA tooling (not project files; never commit):

- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen.mjs` — main QA suite across 12 viewports (1440×900, 1920×1080, 2560×1440, 1024×768, 900×800, 899×800, 768×1024, 640×900, 639×900, 390×844, 320×568, 844×390) + reduced-motion (1440/390/320) + no-JS (1440/390): role/aria/focusables, truthful copy/hexes/colors/fonts, no gradients/glass/borders/rounded corners, aspect ratios/breakpoints, containment/overflow, chapter ordering for all four chapters, two remaining plates intact, `DevTerminal` untouched, scrub sampling (`0.45 → 0.3375 → 0.225 → 0.1125 → 0`, `±2.8px`), glyph containment, reverse scrub, static non-glyph parts, no layout shift, reduced-motion static, no-JS complete.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen-dynamic.mjs` — Lenis wheel scroll down/up kerning + reverse, 1440→1180 mid-progress resize, 1180→390→1440 breakpoint resize, runtime reduced-motion toggle and restore, zero console errors.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal.mjs` — updated for `#visual-design` `DesignSpecimen` (0 images in development/visual-design, 2 remaining `[data-skill-image]` plates, no `visual-lily`/`ai-still-city`, parallax on `#video-editing`); re-run 1183 passed / 0 failed.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/design-specimen-qa/` — production screenshots per viewport, `progress-*`, `reduced-*`, `nojs-*`, chapter captures (reviewed; no dev badge in production captures).

## 5. Verification

Environment: Windows, workdir repo root; commands run from `Client/`. Final code state verified against a fresh **production build** (`npm run build` then `npm run start` on `http://localhost:3000`).

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` (in `Client/`) | **Pass** — 0 errors/warnings |
| Build | `npm run build` | **Pass** — Next 16.5.1 compiled in 7.9s, TypeScript OK, static `/` generated |
| Specimen QA (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen.mjs` | **1553 passed, 0 failed — ALL PASSED** |
| Specimen dynamic QA (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-design-specimen-dynamic.mjs` | **38 passed, 0 failed — ALL PASSED** |
| DevTerminal regression (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal.mjs` | **1183 passed, 0 failed — ALL PASSED** |
| Terminal dynamic regression (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal-dynamic.mjs` | **26 passed, 0 failed — ALL PASSED** |
| No-toggle / buttons QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-no-toggle.mjs` | **ALL PASSED** (30 PASS lines, 0 failed) |
| Header auto-hide + glass QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs` | **256 passed, 0 failed** |
| Atmosphere QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs` | **1010 passed, 0 failed** |

Observed implementation facts verified in production QA:

- Structure: one `<figure role="img">` with the specimen description; inner board `aria-hidden="true"`; zero focusable descendants; zero `<img>`/`<svg>`/`<canvas>`/system-monospace text inside `#visual-design`; chapter order `#development` (`DevTerminal`) → `#visual-design` (`DesignSpecimen`) → `#video-editing` / `#ai-filmmaking` (plates).
- Geometry/tokens: root radius 12px, card radius 10px; specimen root bg `rgb(228, 218, 208)` (`#E4DAD0` cream-300); poster/palette `rgb(248, 243, 236)` (`#F8F3EC` cream-50); oxblood back card `rgb(79, 16, 16)` (`#4F1010`); identity `rgb(18, 16, 16)` (`#121010` ink-950); aspect `5 / 4` at > 899px, `4 / 3` at 640–899px, `auto` at ≤ 639px.
- Motion: timeline `xPercent: 45 → 0`, ScrollTrigger `trigger` root, `start: "top 84%"`, `end: "top 36%"`, `scrub: 0.35`, `ease: "none"`; sampled glyph offsets at 0.45 → 0.3375 → 0.225 → 0.1125 → 0 scroll offsets matched within ±2.8px; reversing scroll reverses the kerning; non-glyph pieces (poster, back card, identity, palette, wireframe) never transform; glyph stays contained within the poster throughout.
- Responsive/overflow: zero text/card/wireframe clipping or overflow at all 12 viewports; document `scrollWidth ≤ innerWidth`; layout shift absent when scrolling through the chapter; ≤ 639px mobile board auto height with hex labels hidden and 5-swatch row.
- Reduced motion (1440/390/320): glyph has no inline transform and is statically kerned at its final position; complete board visible; zero console errors. No-JS (1440/390): same static kerned pair and complete board.
- Content integrity: copy/body/capabilities unchanged from `src/data/skills.ts`; identity card uses `profile.name` (`Abdul Moiz`) and `profile.role` (`Creative Technologist`); palette values match site tokens; remaining two plates (`film-still-desert`, `ai-still-tree`) still render with parallax/spotlight; `DevTerminal` untouched and still passes its suite.

Visual review notes: desktop production captures at 1440 show copy left / specimen right with the `Aa` poster reading as the focal point, the offset oxblood back card peeking top-left, dark AM identity card + cream palette card on the right, and wireframe strip spanning the lower left; 1024/768 show the stacked copy → specimen flow cleanly; 390/320 show the auto-height board with the poster full-width, identity + palette side by side, wireframe row below, and no overflow. Reduced-motion and no-JS captures show the serif `a` fully kerned into the `A` with all cards present. No console errors in production.

## 6. Blockers / pending owner inputs

- **Owner review needed** on the Visual Design `DesignSpecimen` design/content/kerning motion before starting the next Skills chapter. Do not replace the Video Editing or AI Filmmaking placeholder plates until the owner directs the next one.
- Carry-over owner inputs unchanged: real Projects content/links/covers (reference names unconfirmed), contact email/social URLs/location/timezone/availability, confirmed About story/stats/timeline, extra “Others” tool names, monochrome logo mark confirmation, 88s orbit approval, photography licensing records.

## 7. Environment / workflow notes

- Git: working tree uncommitted; new untracked files `DesignSpecimen.tsx/.module.css` plus earlier untracked `DevTerminal.tsx/.module.css` and context docs; modified `Skills.tsx` (and earlier `Skills.module.css`). Commit only when owner asks.
- Production QA server (`npm run start`) was stopped after final QA; port 3000 is clear at handoff. To review: `cd Client && npm run start` for the existing production build, or `npm run dev` for hot-reload work.
- Transient Playwright crash during the first `qa-dev-terminal.mjs` run (`browserContext.newPage: Target crashed` after the 10 viewport motion logs) resolved by restarting the production server and re-running the unchanged suite; final run passed 1183/0. If it recurs, check port 3000 state and stray headless Chromium processes before re-running.
- Build-cache caution from earlier sessions: stop the dev server and remove generated `Client/.next` before `npm run build` if dev/build overlap corrupts `.next/diagnostics/build-diagnostics.json`.
- Temp QA scripts import Playwright via absolute `file:///.../Client/node_modules/playwright/index.mjs`; run from `Client/`. `qa-design-specimen.mjs` covers 12 viewports and takes ~2–3 min; dynamic ~40s. Temp scripts/screenshots are not committed.
- No changes to `next.config.ts`, dependencies, `server/`, backend/CMS/auth, or `Docs/UI-images/`; no WebGL; screenshots/temp scripts stay outside the repo.

## 8. Next steps

1. Owner reviews the Visual Design `DesignSpecimen` screenshots (or live production/dev server) and confirms design, content, typography and kerning motion; tune only if requested.
2. Await owner direction for the next Skills chapter (Video Editing or AI Filmmaking) — one at a time, static composition first, then motion and QA; keep unmentioned placeholder plates untouched.
3. When owner supplies remaining content/assets, update `src/data/skills.ts`, assets/docs and re-run the QA suites (update `qa-design-specimen.mjs`/`qa-dev-terminal.mjs` if copy/plate expectations change).
4. Commit when owner asks; exclude temp scripts/screenshots.
