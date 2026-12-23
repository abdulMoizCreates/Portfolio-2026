# Conversation Context — Skills Web Development Terminal (23 Dec 2026)

> **Follow-up to [`2026-12-22-header-glass.md`](./2026-12-22-header-glass.md).** First Skills placeholder replacement: Web Development only. Visual Design, Video Editing and AI Filmmaking images are intentionally untouched until owner direction.

## 1. Objective

Owner-approved direction carried into this session: polish the Skills section one chapter at a time before resuming the animation phase. First replace the Web Development placeholder image (`/assets/scenes/ai-still-city.webp`) with a terminal graphic whose relevant stack keywords type in as the user scrolls. Keep all content truthful (only confirmed skills/capabilities in `src/data/skills.ts`), keep the muted editorial palette/type, use GSAP + ScrollTrigger already installed, and provide a complete static reduced-motion/no-JS state.

## 2. Request chronology (this session)

1. Read current Skills implementation, data, tokens, design/motion docs and existing context before changes.
2. Built `DevTerminal` artifact (`DevTerminal.tsx` + `DevTerminal.module.css`) with a 3-command / 4-output transcript drawn only from existing capabilities; first pass used single-line output wrapping tentatively; adjusted to 5 lines of output with explicit line semantics (`command` / `line` / `output` pauses) and responsive sizing; added `data-*` hooks for QA (`window`, `path`, `dot`, `body`, `line`, chars, caret).
3. Replaced the development entry in `Skills` with `<DevTerminal />`; skipped plate/parallax/spotlight for that chapter only; generalized the desktop CSS `order: -1` rule from `.plate` to direct `figure` children so the terminal alternates like a plate; left other three chapters unchanged.
4. Fixed lint error (`prefer-const` on timeline → `const timeline`, with `moveCaret(current)` and `onUpdate`/`onRefresh` referencing it), then added `onRefresh` so desktop resize realigns the caret, and changed mobile breakpoint query from `max-width: 899px` to `max-width: 899.98px` to avoid a matchMedia active gap at fractional widths (GSAP only runs a conditions callback when at least one condition matches).
5. Verified with a new Playwright suite on dev, then hit a stale Next build-diagnostics cache error on `npm run build`; stopped the dev server, cleared generated `Client/.next`, rebuilt cleanly and re-ran the full terminal QA + dynamic tests + existing regression suites against the production build (`npm run start`).
6. Reviewed production screenshots at 1440/1024/768/390/320, reduced-motion states; synced project docs, project skills, `AGENTS.md`, and this context file.

## 3. Decisions and rationale

- **Content is strictly truthful.** Terminal transcript mirrors only `skillChapters[0].capabilities`: commands are neutral shell-like prompts `$ stack frontend` / `$ stack backend` / `$ stack systems`; outputs are the exact keywords from the capability details: `React · Tailwind · GSAP`, `Node.js · Express · MongoDB`, `REST APIs · integrations`, `scalable architecture` (wrapped as 5 output lines; 141 characters total including `$`, spaces and separators). No invented packages, commands, metrics, versions, files or card copy.
- **Editorial translation, not reference copying.** Owner reference screenshots show tilted floating neon/glass code windows; current art direction forbids that. The terminal is straight, seated in the normal Skills grid, body/terminal switch sides via existing alternating `.chapter` order, rounded 12px (`--radius-media`), warm `ink-950` window (`#121010`) with `ink-900` title bar (`#171412`), `cream-100` output, 58% cream command lines, oxblood/sand/grey title dots, 58% cream `~/web-development` path, oxblood-tinted `$` prompt, no neon/rainbow/glass/gradients. System monospace only inside this artifact (no new font dependency; `layout.tsx` still loads only Inter + Instrument Serif).
- **Geometry/typography.** Figure is `aspect-ratio: 5 / 4` on desktop (matches former plate height), `16 / 10` at ≤ 899px, `aspect-ratio: auto` at ≤ 639px (content-height card; all 141 chars pre-rendered so height never jumps while typing). `container-type: inline-size`; window font-size `clamp(0.76rem, 0.66rem + 0.72cqw, 1.02rem)`, padding `--terminal-pad: clamp(1rem, 4.6cqw, 2.4rem)`, body block padding `clamp(1.15rem, 4.5cqw, 2.6rem)` (mobile `≤639px`: `clamp(1.2rem, 5.5vw, 1.9rem)`), transcript gap `clamp(1.35rem, 5.2cqw, 2.9rem)` (`1.35rem` mobile), output `1.3em / 500`, command `0.82em`, title dots `clamp(0.48rem, 1.05cqw, 0.64rem)`, shadow `0 24px 60px rgba(23, 20, 18, 0.12)`. Verified dimensions: 588×471 @1440 (14.80px root font), 646×517 @1920/2560 (15.21px), 418×335 @1024 (13.57px), 368×294 @900 (13.21px), 707×442 @768 (15.65px), 350×277 @390 (13.08px), 280×267 @320 (12.58px), 777×485 @844×390 landscape (16.15px).
- **Motion design.** One scrubbed GSAP timeline (the "typing" motion idea for this chapter, alongside heading blur reveals; no generic fade-ups). Desktop trigger `start: "top 85%"`, `end: "top 22%"`; mobile `start: "top 88%"`, `end: "bottom 66%"`; `scrub: 0.35`, `defaults.ease: "none"`. Chars start `autoAlpha: 0`; each revealed at `timeline.set(char, { autoAlpha: 1 }, time)` with `0.055s` steps, starting at `t=0.05`, plus pauses: `0.26s` after a command line, `0.08s` after an intermediate output line, `0.36s` after the last output line, `0.08s` trailing hold. Reverses naturally on scroll up (no `once`; content is a visual transcript, not a reveal, so scrubbing is appropriate for the requested "type as scroll"). At 1440 progress samples: 0 → 39 → 73 → 106 → 141 visible chars.
- **Caret.** Absolute `cream-100` span (`0.56em` wide, 1px radius) inside the relative `.body`; binary-searches cached char times for last active char; positioned at `translate3d(charRect.right - bodyRect.left + 1px, charRect.top - bodyRect.top - charRect.height * 0.06px, 0)`, height `charRect.height * 1.12`. Updated on `onUpdate` and `onRefresh`; hidden (`opacity: 0`) before first char; stays at end of last typed char in completed animated state. `aria-hidden` (window is hidden from AT and figure is a single image with label).
- **Reduced motion / no-JS.** `gsap.matchMedia()` with conditions `reduceMotion: "(prefers-reduced-motion: reduce)"`, `desktop: "(min-width: 900px)"`, `mobile: "(max-width: 899.98px)"`; reduced-motion branch returns before hiding any chars, so all 141 are statically visible; CSS `@media (prefers-reduced-motion: reduce) { .caret { display: none } }`. SSR/no-JS shows complete transcript (Spans have no inline hiding; caret default CSS `opacity: 0`). Runtime toggling reduced motion mid-progress reverts timeline (all chars visible, caret hidden, all inline char/caret styles cleared) and re-enables correctly.
- **Accessibility.** `<figure role="img" aria-label="Terminal window showing the web development stack: frontend — React, Tailwind, GSAP; backend — Node.js, Express, MongoDB; systems — REST APIs, integrations, scalable architecture.">`; inner window `aria-hidden="true"`; no focusable elements; decorative dots/path are inside hidden window; command lines/rows remain readable visually and via label; no dynamic live region (typing is decorative; label carries complete content from first paint).
- **Other chapters untouched.** `plates` map now only has `visual-design`, `video-editing`, `ai-filmmaking` (same src/alt); their `[data-skill-image]` parallax, plate spotlight hover, `.plateImg` grade/warmth unchanged. `plates` typed `Partial<Record<SkillChapter["id"], …>>`. `Skills.module.css` changes only the even-chapter order selector (`.plate` → direct `figure`) and the ≤899px override so both plate figures and the terminal alternate/stack consistently.
- **Cleanup.** `useGSAP` scoped to figure ref; matchMedia cleanup calls `mm.revert()` and removes inline caret `opacity`/`transform`/`height` inside both the matchMedia callback cleanup and outer `useGSAP` return. No extra listeners, observers, tickers or dependencies.

## 4. Exact files changed (uncommitted; no commit made)

Code (working tree):

- `Client/src/components/artifacts/DevTerminal.tsx` — **new**. Client component; transcript data; `renderLine` char spans with `data-pause`; `useGSAP` + `gsap.matchMedia()` typing timeline + caret tracking; semantic figure/aria-label; data attributes (`data-dev-terminal`, `data-terminal-window`, `data-terminal-path`, `data-terminal-dot`, `data-terminal-body`, `data-terminal-line`, `data-terminal-char`, `data-terminal-caret`).
- `Client/src/components/artifacts/DevTerminal.module.css` — **new**. Terminal/window/title bar/transcript/caret styles, container-query sizing, 5:4 → 16:10 → auto breakpoints, reduced-motion caret hide.
- `Client/src/components/sections/Skills/Skills.tsx` — import `DevTerminal`; remove `development` from `plates`; render `<DevTerminal />` for `chapter.id === "development"`, else existing plate figure only if `plate` exists.
- `Client/src/components/sections/Skills/Skills.module.css` — `.chapter:nth-child(even) .plate` → `.chapter:nth-child(even) > figure`; ≤899px override `.chapter:nth-child(even) .plate` → `.chapter:nth-child(even) > figure` (both order: 0).

Docs & project skills (working tree; some files also carry uncommitted header-glass session edits from 22–23 Dec):

- `Docs/context/2026-12-23-skills-dev-terminal.md` — **new** (this file).
- `Docs/context/README.md` — added index row for this file.
- `AGENTS.md` — current direction (photography wording + DevTerminal), motion line, verification line (DevTerminal QA + regressions + build note), pending next phase, monospace-only-in-terminal rule.
- `Docs/project/DESIGN-SYSTEM.md` — type rule monospace in `DevTerminal`; Skills composition row; tablet stack wording; motion bullet; reduced motion wording; accessibility bullet; design QA checklist bullet.
- `Docs/project/ANIMATION-GUIDELINES.md` — motion inventory Skills row; removed-direction clarification (sole seated terminal artifact allowed); Skills chapter details (DevTerminal structure/timing/caret/reduced-motion/accessibility/responsive + remaining plate bullets); reduced-motion bullet; cleanup/checklist bullets; performance bullet; anti-pattern exception for terminal typing; verification QA bullet.
- `Docs/project/ARCHITECTURE.md` — artifacts tree; client component list; principle 5 wording; new "Skills Dev Terminal" styling subsection with contract/attributes; section components contract; scene animation note.
- `Docs/project/ASSET-INVENTORY.md` — removed `scenes/ai-still-city.webp` from in-use table; added row under "Available, not currently referenced"; added DevTerminal row under code-built assets; hover-grade note scoped to remaining three Skills plates; removed unused asset from file-naming example.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — status line; Phase 6 status/checklist/remaining work/blockers; Phase 10 bullet; delivery summary row 6.
- `Docs/project/PROJECT-OVERVIEW.md` — Skills chapter description and tension bullet updated for DevTerminal + remaining three plates.
- `Docs/project/PROJECT-RULES.md` — motion rule for DevTerminal typing/no controls/reduced motion/content truthfulness.
- `.agents/skills/motion-engineering/SKILL.md` — scroll-driven GSAP & pointer bullets; Skills section grammar row; DevTerminal ScrollTrigger conventions (queries, start/end, timings, caret math, a11y); reduced-motion bullet + test assertion; cleanup checklist.
- `.agents/skills/frontend-quality-check/SKILL.md` — motion checklist terminal typing line; content integrity line (truthful stack + untouched placeholders).

Temporary QA tooling (not project files; never commit):

- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal.mjs` — main QA across 10 viewports (1440×900, 1920×1080, 2560×1440, 1024×768, 900×800, 899×800, 768×1024, 390×844, 320×568, 844×390) + reduced-motion (1440/390/320) + no-JS. Asserts structure/aria/tokens/monospace, 141 chars/exact 7 lines, revealed counts monotonic across 0/25/50/75/100%, caret alignment to last active char (x/y/height/inside) at partial and complete states, reversibility, zero line/char clipping, body/window fit, no horizontal overflow, other three images intact, parallax on visual plate still active, scroll-spy moves active link, no console errors.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal-dynamic.mjs` — Lenis wheel scroll typing + reverse, desktop resize 1440→1180 mid-progress caret realignment, breakpoint resize 1180→390→1440, runtime `emulateMedia({ reducedMotion })` toggle and motion restore.
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/shot-dev-terminal.mjs` — first-pass screenshot/progression helper (superseded by main QA screenshots).
- Output dir: `C:/Users/dsolutionp/AppData/Local/Temp/opencode/dev-terminal-qa/` — production screenshots `{1440,1024,768,390,320}-term-{50,100}.png`, `*-full-{50,100}.png`, `reduced-{390,1440,320}-{term,view}.png`; reviewed at 1440/1024/768/390/320 + reduced-motion states (no Next dev badge in production captures).

## 5. Verification

Environment: Windows, workdir repo root; commands run from `Client/`. Final code state verified against a fresh **production build** (`npm run build` then `npm run start` on `http://localhost:3000`).

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` (in `Client/`) | **Pass** — 0 errors/warnings |
| Build | `npm run build` | **Pass** — compiled in 19.9s, TypeScript OK, static `/` + `/_not-found` generated |
| Terminal QA (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal.mjs` (in `Client/`) | **1183 passed, 0 failed — ALL PASSED** |
| Terminal dynamic QA (production) | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-dev-terminal-dynamic.mjs` | **26 passed, 0 failed — ALL PASSED** |
| No-toggle / buttons / marquee / orbit QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-no-toggle.mjs` | **ALL PASSED** |
| Header auto-hide + glass QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs` | **256 passed, 0 failed** |
| Atmosphere QA | `node C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs` | **1010 passed, 0 failed** (last check shows 3840×2160) |

Terminal QA key observed values:

- Reveal counts by progress at 1440: `0 → 39 → 73 → 106 → 141`; at 1920/2560/1024/900/899/768/390/844×390 identical; at 320: `0 → 39 → 73 → 107 → 141` (rounding).
- Caret checks at every partial/complete state: opacity `> 0.9`, x = active char right + 1px (±2.5), y = active top − 0.06×height (±2.5), height = 1.12×char height (±2), wholly inside terminal; opacity `0` at start and after reversing.
- Layout: zero chars or lines outside terminal at all 10 viewports; body `scrollHeight ≤ clientHeight + 1`, `scrollWidth ≤ clientWidth + 1`; window no overflow; document `scrollWidth ≤ innerWidth`; desktop terminal 588×471 @1440 / 368×294 @900; stacked copy→terminal at ≤899 (899×800 terminal 827×517, below copy).
- Content: lines exact = `["$ stack frontend","React · Tailwind · GSAP","$ stack backend","Node.js · Express · MongoDB","$ stack systems","REST APIs · integrations","scalable architecture"]`; 141 chars.
- Other chapters: 3 `[data-skill-image]` plates remain with `visual-lily`, `film-still-desert`, `ai-still-tree`; zero `<img>` in `#development`; visual-design plate parallax transform still active; scroll-spy active moves to visual-design.
- Reduced motion (1440/390/320): all 141 chars visible at page top before scrolling; caret `display: none`; zero inline char styles; caret opacity/transform inline empty; after scrolling still 141; no overflow; console clean.
- No-JS (1440): 141 chars rendered, 0 hidden, caret computed opacity `0`.
- Dynamic: wheel scroll via Lenis reached 141 with monotonic visible counts and intermediate states; scrolling up reversed to partial; resize 1440→1180 mid kept partial and caret realigned; 1180→390 mid partial with caret inside, end=141, start=0; back to 1440 end=141; runtime reduce snapped to 141 static / caret none / inline cleared; restore returned start=0 → end=141; zero console errors.
- Regressions re-run on production: no-toggle/buttons ALL PASSED; header QA 256/0; atmosphere QA 1010/0.

Visual review notes: production screenshots confirmed warm-ink terminal contrasting cream paper, title bar path/dots legible, desktop terminal left/copy right for Development, copy left/plate right for visual design peek below, tablet 16:10 wide terminal centered, mobile 350×277 and 280×267 auto-height cards with comfortable padding, caret after "scalable architecture" at completion, reduced-motion static complete without caret. No console errors. Next.js dev-tools badge appears only in dev screenshots (not in production captures).

## 6. Blockers / pending owner inputs

- **Owner review needed** on the Web Development `DevTerminal` design/typing before starting the next Skills chapter. Do not replace the Visual Design, Video Editing or AI Filmmaking placeholder images until the owner directs the next one.
- Carry-over owner inputs remain unchanged (real Projects content/covers/links, contact email/social URLs/location/timezone/availability, confirmed About story/stats/timeline, extra “Others” tool names, monochrome logo mark confirmation, 88s orbit approval, photography licensing records).

## 7. Environment / workflow notes

- Git: working tree uncommitted; code changes are the two new DevTerminal files + `Skills.tsx` + `Skills.module.css`; docs/skills changes stack on the uncommitted header-glass doc sync from the previous session (`Docs/context/2026-12-22-header-glass.md` untracked too). Commit only when owner asks.
- Build cache incident: `npm run build` initially failed at `updateBuildDiagnostics` (`SyntaxError: Unexpected token`, JSON parse) because `Client/.next/diagnostics/build-diagnostics.json` contained null bytes from the earlier dev/build overlap. Fix: stopped the dev server (`next dev` PIDs), removed generated `Client/.next`, then `npm run build` passed cleanly. If it recurs, stop dev before building or delete the diagnostics JSON and rebuild.
- Server state at handoff: no server left running (the production `next start` server on port 3000 was stopped after final QA). To review: `cd Client && npm run start` for the existing production build, or `cd Client && npm run dev` for hot-reload work.
- Playwright import in temp scripts uses absolute `file:///.../Client/node_modules/playwright/index.mjs`; run scripts from `Client/` so any module resolution works. `qa-dev-terminal.mjs` took ~2 min; dynamic ~35s; header ~60s; atmosphere ~30s.
- No changes to `next.config.ts`, dependencies, `server/`, backend/CMS/auth, or `Docs/UI-images/`; no WebGL; no screenshots/temp scripts added to repo.

## 8. Next steps

1. Owner reviews the Web Development terminal screenshots (or live production/dev server) and confirms design, copy, timing and caret behavior; tune only if requested.
2. Await owner direction for the next Skills chapter (Visual Design, Video Editing, AI Filmmaking) — one at a time, starting with static composition, then motion and QA; keep unmentioned placeholder images untouched.
3. When owner supplies remaining content/assets, update `src/data/skills.ts`, assets/docs and re-run this QA suite (update `qa-dev-terminal.mjs` if transcript copy changes — counts/line list are asserted explicitly).
4. Commit when owner asks; exclude temp scripts/screenshots.
