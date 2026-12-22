> **Implemented 22 Dec 2026** — see [`2026-12-22-about-brain-orbit-build.md`](./2026-12-22-about-brain-orbit-build.md) for the build, owner-supplied `Docs/UI-images/Brain.png` processing, orbit geometry/motion, QA and remaining owner confirmations. This file remains the original brief.

# Conversation Context — About Redesign Idea: Textured Monochrome Brain + Revolving Tool Ring (21 Dec 2026)

> **Handoff record for a planned, not-yet-implemented owner-directed change to the About section.** Follows [`2026-12-21-atmosphere-second-pass.md`](./2026-12-21-atmosphere-second-pass.md) (latest implemented state) and [`2026-12-21-animation-phase-audit.md`](./2026-12-21-animation-phase-audit.md) (animation-phase doc audit). **Read this before touching About or starting the animation phase.** The owner will supply the brain image and final details later; outstanding inputs are listed in §7.

## 1. Objective

Major redesign of the **About section** visual. Owner: the copy/text is excellent, but the placeholder architecture image is where the design language lags. Replace the placeholder photography with graphics related to Abdul Moiz's actual work and skills, and add a rotating ring of stacks/tools around a textured monochrome brain.

### Owner's idea (owner-stated, keep intact)

- Remove the placeholder image.
- Place a **monochrome brain image**.
- Add a **texture** on it — paper texture or retro dotted texture (editorial motion-design inspired, but **minimal and simple**).
- Add a **ring of stacks and tools revolving around the brain** (clockwise or anticlockwise — either is fine).
- Tool groups exactly as supplied by owner:
  - **Development:** JS, React, Node, Next, Docker, MongoDB
  - **Editing:** Premiere Pro, After Effects, Blender
  - **Designing:** Lightroom, Photoshop, Illustrator
  - **Others:** Claude, GPT, other productivity tools
- Owner asked “did you like Idea”. Assistant endorsed it and proposed the execution in §3. Owner then said they will provide the brain image later and asked to **save this context in markdown** so future chats/models do not lose the idea.

## 2. Request chronology (this session)

1. Earlier same day (separate handoffs): expanded viewport atmosphere + badge moved bottom-left; animation-phase doc audit; second atmosphere pass (deeper vignette + stronger blur).
2. Owner’s new request: wants a major About change — copy is excellent, placeholders lag; think about graphics tied to work/skills; then proposed the brain + texture + revolving tool-ring idea and asked for opinion.
3. Assistant replied: endorsed the concept, proposed composition / typography / motion / data plan, flagged inputs needed (brain image source, exact tool list, text tokens vs brand logos, clockwise + continuous orbit vs scroll-scrubbed).
4. Owner: “I will provide it to you later, now save the context knowledge in MD files where relevant, so we will continue this task later…” → this file.

## 3. Agreed direction + assistant proposal (status: proposed, not built)

### Owner-confirmed direction

- Remove both About placeholder images.
- Right-side visual becomes: monochrome brain + paper or retro-dot texture + revolving ring of the four tool families above.
- Keep About copy/headline untouched (“the text is excellent”).
- Brain image to be supplied by owner later.

### Assistant-recommended execution (for owner confirmation)

1. **Remove both placeholder plates**
   - `scenes/about-monolith-02.webp` (main 4:5 plate) and `scenes/about-monolith-01.webp` (overlapping lower-left detail plate) are removed from `About.tsx`.
   - Copy, `h2` heading, body, and the 3-stat row stay as they are (content confirmation still pending owner, but layout/text untouched).
   - Do not delete the old asset files; mark them Available/unused in `Docs/project/ASSET-INVENTORY.md` after the rebuild.
2. **Right column = one composed editorial visual on cream canvas** (no card/box/frame):
   - **Brain:** large monochrome brain cutout/plate, warm ink-on-cream (not cold grey), approx. 45% of the orbit diameter. Treatment: fine **retro halftone/dot screen** strongest in shadows dissolving into highlights, plus subtle **paper texture/grain**; flat print feel, soft offset shadow only. **No** glow, neon, circuitry, blue/purple, sci-fi cliché.
   - **Orbit:** thin `1px` ink hairline circle (may be dotted to echo the halftone), with one or two small **oxblood** micro-accents.
   - **Tool tokens:** borderless typographic labels (Inter, small caps/semibold tracking, ink) with tiny oxblood dot separators — **not** heavy pills, **not** brand logos by default. Reason: keeps the two-typeface editorial system, avoids a second icon library and unlicensed trademark/logos. If owner wants logos, they must supply licensed SVGs.
   - Tokens stay **upright** while the ring turns (outer ring rotates; each token counter-rotates around its own centre).
   - Four tool families grouped around the ring (Development, Editing, Designing, Others). Exact labels/spellings and “other productivity tools” names are pending owner — **do not invent them**.
3. **Motion (one authored motion idea for About):**
   - Recommended: **slow continuous clockwise revolution** (~80–90s per turn) so labels remain readable; pauses when offscreen, on hover/focus, plus an explicit circular pause control matching the existing marquee pattern; `prefers-reduced-motion` = complete, upright, static ring (no rotation).
   - Alternative offered to owner: **scroll-scrubbed rotation** instead of auto-orbit (one-line driver switch). Owner has not chosen direction/driver yet.
   - Replaces the current About plate parallax scrub (`[data-about-image]`, `[data-about-detail-image]`). Keep heading blur reveal and stat counters.
4. **Responsive:** desktop full ring in the visual column; test at 390 / 360 / 320 so tokens never collide or overflow. Fallback if 14–17 labels are too dense on mobile: two thin counter-rotating rings or a tightened grouping — recompose, never shrink text to unreadable sizes.
5. **Data:** put tool groups in a typed data module under `Client/src/data/` (e.g. `tools.ts` or extend `skills.ts` + types in `Client/src/types/content.ts`) — no hardcoded tool names in JSX (`PROJECT-RULES.md` §12/§13).
6. **Docs/assets to update when built:** `ASSET-INVENTORY.md` (new brain asset source/licence + mark monolith images unused), `DESIGN-SYSTEM.md` §About composition/asset notes, `ARCHITECTURE.md` if new component/data module, `ANIMATION-GUIDELINES.md` (About motion: orbit replaces plate parallax; reduced motion/pause/cleanup), `DEVELOPMENT-ROADMAP.md` Phase 5, new context handoff.

## 4. Current About implementation (state before change)

- **Component:** `Client/src/components/sections/About/About.tsx` (`"use client"`).
  - `useGSAP` + `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`: heading blur reveal (`blurRevealHeading`, trigger `[data-about-heading]`, `top 84%`, once), plate parallax scrub on `[data-about-image]` (`yPercent -4 → 4`, `scale 1.1`) and `[data-about-detail-image]` (`yPercent 4 → -4`, `scale 1.14`), stat count-up on `[data-about-stats]` / `[data-stat-value]` (`1.25s`, `power2.out`, final value restored in `textContent`, `aria-label` holds final value).
  - Markup: section `#about` `data-section="about"` → `.inner` grid with `.copy` (lead “About me”, `h2#about-title`, body), `.visual` (`.plate` 4:5 `next/image` `about-monolith-02.webp` + `.detailPlate` overlapping lower-left `about-monolith-01.webp`), `dl.stats` (3 stats).
- **Styles:** `Client/src/components/sections/About/About.module.css`.
  - Grid areas desktop: `"copy visual" / "stats visual"`, columns `minmax(0, 1.02fr) minmax(0, 0.98fr)`, gap `clamp(2rem, 6vw, 6rem)` / row gap `clamp(2rem, 4vw, 3.5rem)`; `.visual` 100% width, `justify-self: end`, `align-self: center`, `padding-bottom: clamp(1rem, 1.8vw, 1.6rem)`.
  - Below 900px: single column `"copy" / "visual" / "stats"`, `.visual` max-width 32rem, plate becomes 4:3; below 640px padding bottom tightened.
  - Existing tokens/classes: `.plate`, `.plateImg`, `.detailPlate`, `.detailImg`, `.stats`, `.statValue`, `.statLabel`.
- **Data:** `Client/src/data/profile.ts` — `profile.aboutLabel`, `aboutHeadline`, `aboutHeadlineEmphasis`, `aboutBody`, `stats` (`01+ Years Experience`, `100% Passion`, `∞ Ideas`). Tool list does **not** exist in data yet.
- **Other data:** `skills.ts` lists chapter capabilities (mentions React/Tailwind/GSAP, Node.js/Express/MongoDB, Premiere Pro/DaVinci Resolve, Runway/Pika/Kling/Sora, etc.) but there is no consolidated tools-by-family list.
- **Assets:** `Client/public/assets/scenes/about-monolith-01.webp`, `about-monolith-02.webp` (in use by About today), `about-monolith-03.webp`, `dev-facade.webp` (unused). **No brain, halftone, texture or tool-logo assets exist in the repo.** `Docs/Inspirations/` has only editorial .jfif references; no brain asset.
- **Tests:** temp QA script `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs` checks all images load, image plate styling, reduced-motion cleanup etc. (1012 checks); will need updating/extending when About is rebuilt (old image assertions will fail/need replacement). `qa-header-autohide.mjs` covers header only.

## 5. Constraints to respect when implementing

- **Binding rules:** `AGENTS.md`, `Docs/project/PROJECT-RULES.md`, `DESIGN-SYSTEM.md`, `ANIMATION-GUIDELINES.md`, `ARCHITECTURE.md`.
- **Imagery/licence (critical):** `PROJECT-RULES.md` line ~184: “No unlicensed stock or AI-generated imagery.” Record every third-party asset in `Docs/project/ASSET-INVENTORY.md` (licence log). The brain asset must be **owner-supplied/owned**, or a **public-domain/CC0** source processed locally, or an original in-house graphic. **Do not use AI-generated imagery** unless the owner explicitly approves an exception to the rule. Owner said they will provide the brain image later.
- **Palette/type:** cream `#EDE6DE`, ink `#171412`, oxblood `#4F1010`; Inter primary + Instrument Serif italic support only; no third display family; no blue/purple/teal/neon/gradient blobs.
- **Containers:** no square-shaped containers with sharp borders; rounded media frames or no visible border; no glass panels/glassmorphism.
- **Libraries:** no second animation library, icon library, or state manager; GSAP 3.15.1 + ScrollTrigger + SplitText + `@gsap/react` + Lenis already registered once; `lucide-react` only icon library; no WebGL/Three.js canvas without owner approval.
- **Motion:** one authored motion idea per section; headings-only blur-focus reveals (`blurRevealHeading`) — no generic fade-up entrances on copy/tokens; transform/opacity compositor properties; `once: true` reveals; full static page under `prefers-reduced-motion`; cleanup via `gsap.context`/`matchMedia.revert`; offscreen-paused loops; no hover-pause hijack; explicit accessible pause control if a loop moves.
- **Assets:** local under `Client/public/assets/` (proposed `brain/` folder), AVIF/WebP ≤ ~300KB or SVG for marks/linework; `next/image` for raster (only hero portrait `priority`); no `next.config.ts`/pipeline changes; `server/` out of scope.
- **Content integrity:** never invent tool names in the “Others” group or alter personal stats/copy without owner confirmation. `Munshi AI`, `RMS`, `HCM-Lite`, availability, timeline remain unconfirmed.

## 6. Decisions and rationale

- **Endorsed the idea:** a textured monochrome brain orbited by tool families literalises the About headline (“A curious mind, on a creative journey”), gives About its own signature editorial artifact distinct from Skills’ chapter plates and Projects’ straight covers, and turns “what I work with” into visual proof.
- **Typography-first ring (recommended):** borderless Inter labels + oxblood dots fit the editorial system and avoid unlicensed brand marks/second icon library; brand logos only if owner supplies licensed SVGs.
- **Warm ink monochrome + halftone/paper texture (recommended):** keeps editorial print/motion-design feel and avoids cold sci-fi/AI cliché.
- **Slow continuous orbit (recommended) vs scroll-scrub:** recommendation pending owner; either is a small driver choice. About’s old plate parallax will be removed in either case so the orbit is the section’s single motion idea.
- **No code changes yet:** owner will provide brain image and details later. This session only records the idea in markdown files.

## 7. Open inputs needed from owner (blocking the About build)

1. **Brain image** — owner will provide later; confirm file, source/licence and whether it is monochrome or needs processing. Alternative: approve sourcing a public-domain/CC0 anatomical brain image and recording licence; or explicitly approve in-house/original treatment. AI-generated imagery is currently barred by project rules.
2. **Exact tool list & spellings** — confirm whether labels are written as `JS`, `React`, `Node`, `Next`, `Docker`, `MongoDB`, `Premiere Pro`, `After Effects`, `Blender`, `Lightroom`, `Photoshop`, `Illustrator`, `Claude`, `GPT`, and what “other productivity tools” includes (names not yet supplied — do not invent).
3. **Text tokens or brand logos** — recommendation: typographic labels; if logos, owner must supply licensed SVG icons.
4. **Motion choice** — clockwise vs anticlockwise; slow continuous auto-orbit with pause control (recommended, ~80–90s/rev) vs scroll-scrubbed rotation. Confirm keeping copy and stats row exactly as-is while replacing both placeholder plates.
5. **Inspirations** — owner said they may paste references/inspirations later.

## 8. Files changed this session

- `Docs/context/2026-12-21-about-brain-orbit-idea.md` (this file — new).
- `Docs/context/README.md` — added index row for this file.
- `Docs/context/2026-12-21-animation-phase-audit.md` — added cross-reference note to this idea file.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — added pending About redesign note under Phase 5.
- `AGENTS.md` — added pending-direction bullet under Current status so new chats/models discover this brief.

No production code, no assets, no tests changed. (Atmosphere second-pass changes from earlier in the day remain as last implemented state; check `git status` before editing.)

## 9. Verification

- None run this session — documentation/context save only.
- Prior implemented state verification (same day, earlier handoffs): atmosphere QA 1012 passed / 0 failed; header auto-hide 228 passed / 0 failed (clean run); `npm run lint` + `npm run build` passed; dev server on port 3000.

## 10. Next steps when resuming

1. Read this file first; check the owner has supplied items from §7.
2. Intake brain asset → process locally (monochrome warm ink, halftone/dot screen, paper texture) into `Client/public/assets/brain/...`; record source/licence and dimensions in `Docs/project/ASSET-INVENTORY.md`; mark `about-monolith-01/02` unused.
3. Add typed `tools` data + groups (owner-confirmed names only).
4. Rebuild About visual: remove both placeholder `<Image>`s and their GSAP parallax; build brain + texture + orbit ring + upright counter-rotating tool tokens on cream canvas; keep copy/stats/heading reveal/counters; add pause control and reduced-motion static state; responsive 320→2560 with zero overflow.
5. Update `ANIMATION-GUIDELINES.md`, `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, `DEVELOPMENT-ROADMAP.md` (Phase 5), `ASSET-INVENTORY.md`; write Playwright checks and inspect screenshots; `npm run lint && npm run build`.
6. Only after About is verified, move to the rest of the animation phase: Skills subsection graphics (owner-supplied) driving scroll-driven animation and Projects real content/covers (still pending owner).
