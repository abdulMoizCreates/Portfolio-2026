# Conversation Context — Scrolled Header Glass Surface (22 Dec 2026)

> **Follow-up to [`2026-12-22-about-brain-orbit-build.md`](./2026-12-22-about-brain-orbit-build.md).** Covers the owner's request to stop scrolled nav content visually colliding with page content by giving the header a semi-transparent white backdrop blur, then removing its outline in favour of a drop shadow.

## 1. Objective

Owner feedback: the navbar is good over the Hero, but when scrolling, navbar content overlaps/competes with other page content. Instructions, in order:

1. Make the navbar background semi-transparent white with a background blur effect.
2. Remove the outline of the navbar — the drop shadow is enough to separate it from page content.

No changes were requested to nav layout, labels, typography, header auto-hide logic, buttons, or section content.

## 2. Request chronology

1. Added a scrolled-state glass treatment in `SiteHeader.module.css`: `background: rgb(255 255 255 / 0.78)`, `-webkit-backdrop-filter` / `backdrop-filter: blur(22px) saturate(1.25)`, initially with a bottom hairline border. First evaluated 0.72 opacity / 20px blur; moved to 0.78 / 22px after reviewing it over dark Contact and over the large Hero headline.
2. Added `backdrop-filter: none` (prefixed + unprefixed) to the mobile-menu-open header reset and a `@media (prefers-reduced-transparency: reduce)` fallback: opaque `cream-200`, no blur.
3. Same-session owner follow-up: “Remove the Outline of Navbar, the drop shadow is enough for seperating it from the pade's content. do it quickly.” Removed all header border-bottom declarations and border transitions; added `box-shadow: 0 12px 32px rgb(23 20 18 / 0.12)` in the scrolled state, `box-shadow` in the 260ms transition list, and `box-shadow: none` for the open-menu state. Updated QA assertions and docs.

## 3. Decisions and rationale

- **Final CSS (`Client/src/components/layout/SiteHeader.module.css`)**:
  - `.header`: fixed, `z-index: 80`, `height: var(--header-h)`, transparent at top; transition `background-color 260ms ease, box-shadow 260ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1)`. No border-bottom.
  - `.header[data-scrolled="true"]`: `background: rgb(255 255 255 / 0.78)`, `box-shadow: 0 12px 32px rgb(23 20 18 / 0.12)`, `-webkit-backdrop-filter: blur(22px) saturate(1.25)`, `backdrop-filter: blur(22px) saturate(1.25)`. No outline/hairline.
  - `.header[data-hidden="true"]`: unchanged (`pointer-events: none`, `translateY(calc(-100% - 2px))`).
  - `.header[data-menu-open="true"]`: `background: transparent`, `box-shadow: none`, `-webkit-backdrop-filter: none`, `backdrop-filter: none`, `transform: none` (comes after the scrolled rule, same specificity, so it overrides while the menu is open).
  - `@media (prefers-reduced-transparency: reduce) { .header[data-scrolled="true"] { background: var(--cream-200); -webkit-backdrop-filter: none; backdrop-filter: none; } }` — keeps the scrolled drop shadow and no outline. This rule sits after the menu-open rule; with reduced transparency + scrolled + menu open the header background is `cream-200` (matching the full-screen menu overlay) with no shadow/blur/border, which stays visually seamless.
- **No JS/state changes**: `data-scrolled` still flips at `scrollY > 24` in `SiteHeader.tsx`; auto-hide/reveal, focus/menu handling, scroll-spy and reduced-motion snap are untouched. `MobileMenu` overlay is unchanged.
- **Why 0.78 white / 22px blur / 1.25 saturate**: whiter over dark Contact panel while still visibly translucent over images; 22px dissolves underlying type cleanly; saturate keeps colours behind from going dull. `backdrop-filter` is not transitioned (no animated large blur); only background and shadow fade with `data-scrolled`.
- **Why shadow only**: owner prefers separation via drop shadow; over dark Contact the glass tone itself separates, over cream sections the soft 32px shadow does. No header border or outline remains. Note Tailwind preflight yields computed `border-bottom-style: solid` with `border-bottom-width: 0px` and default color; visually and by width there is no border.
- **Other glass surfaces**: viewport edge blur and vignette are unchanged; `AGENTS`/docs glass rules now explicitly limit glass to the scrolled header + transparent viewport edge strips.
- **Dev/build pipeline**: Lightning CSS stripped the `-webkit-backdrop-filter` prefix in served dev CSS; unprefixed `backdrop-filter` is what Chromium reports. Source keeps both prefixed and unprefixed declarations for Safari compatibility. `next.config.ts` untouched.

## 4. Exact files changed

- `Client/src/components/layout/SiteHeader.module.css` — scrolled glass background/blur/drop-shadow, menu-open reset (+ shadow none, prefixed filter none), reduced-transparency opaque fallback, removed header borders/border transitions (final state committed in `03d9ae8 Navbar fixed` together with the earlier `.menuButton` hover change: rest `color: var(--ink-900)` + color transition; hover oxblood border/text + 7% oxblood tint, no solid ink fill).
- `Docs/context/2026-12-22-header-glass.md` — this handoff.
- `Docs/context/2026-12-22-about-brain-orbit-build.md` — pointer to this follow-up and updated uncommitted-file note.
- `Docs/context/README.md` — added row for this file.
- `.agents/skills/motion-engineering/SKILL.md` — synced current motion facts: offscreen-paused CSS marquees/orbit with no manual controls, About Tool Orbit replaces old plate parallax, scrolled header glass/shadow, reduced-motion and checklist updates.
- `.agents/skills/frontend-quality-check/SKILL.md` — infinite-motion checklist line updated (approved marquees, badges and Tool Orbit pause offscreen, no manual controls, stop under reduced motion).
- `AGENTS.md` — current direction, motion global chrome, verified header QA count/glass checks, glass hard rule.
- `Docs/project/DESIGN-SYSTEM.md` — glass rule, navigation header description, global motion bullet, accessibility reduced-transparency wording, checklist bullets.
- `Docs/project/ANIMATION-GUIDELINES.md` — Header & menu table row, Viewport atmosphere row, Header choreography details, performance note, verification checklist count.
- `Docs/project/ARCHITECTURE.md` — `SiteHeader` contract glass/shadow/fallback values.
- `Docs/project/PROJECT-RULES.md` — composition glass exception, header scroll/glass rule, reduced-transparency accessibility rule, performance `backdrop-filter` rule.
- `Docs/project/DEVELOPMENT-ROADMAP.md` — header auto-hide + glass/shadow QA line.
- `Docs/project/PROJECT-OVERVIEW.md` — ornamental/glass wording updated for the scrolled header exception.

Temporary QA tooling (not project files; never commit):

- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs` — extended: `readHeader` reads `backgroundColor`, `backdropFilter`, `boxShadow`, `borderBottomWidth`; top-state transparent/no blur/no shadow/0px border assertions at all 8 viewports; scrolled-state white/blur/shadow/0px border at all 8 viewports; scroll-revealed glass+shadow; menu pre-open glass; menu-open transparent/no blur/no shadow/0px border; new test 16 for reduced transparency via CDP `Emulation.setEmulatedMedia` expecting `rgb(237, 230, 222)`, `backdrop-filter: none`, shadow `rgba(23, 20, 18, 0.12) 0px 12px 32px 0px`, border width `0px`. Settle time raised to 1000ms for viewports ≥ 1920; added 340ms wait before reading menu-open styles (background transitions 260ms).
- `C:/Users/dsolutionp/AppData/Local/Temp/opencode/glass-header-shots.mjs` — screenshot harness writing to `.../opencode/header-glass/` for 1440/390 Hero, About, Skills, Projects, Contact and menu/reduced-transparency states.
- `.../opencode/qa-no-toggle.mjs`, `.../opencode/qa-hero-atmosphere.mjs` — existing suites re-run unchanged.

## 5. Verification

Environment: Windows, workdir `Client/`, dev server at `http://localhost:3000` (HTTP 200, HMR picked up CSS). Screenshots reviewed in `C:/Users/dsolutionp/AppData/Local/Temp/opencode/header-glass/`.

| Check | Command | Result |
| --- | --- | --- |
| Header QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs"` (in `Client/`) | **RESULT: 256 passed, 0 failed** (final shadow/no-outline build) |
| Lint | `npm run lint` (in `Client/`) | Pass — 0 errors/warnings (final build) |
| Build | `npm run build` (in `Client/`) | Pass — compiled, TypeScript OK, static `/` + `/_not-found` generated |
| Orbit / marquee / button QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-no-toggle.mjs"` | **ALL PASSED** (re-run 22 Dec 2026 after final header CSS: orbit full rotation/offscreen/reduced motion, marquees, `.btn` desktop + mobile menu, header button hover unaffected) |
| Atmosphere QA | `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs"` | **1010 passed, 0 failed** (re-run 22 Dec 2026 after final header CSS) |

Header QA exact computed values asserted:

- Top: background `rgba(0, 0, 0, 0)`, `backdrop-filter: none`, `box-shadow: none`, border-bottom width `0px`.
- Scrolled inside Hero and after scroll-reveal: background `rgba(255, 255, 255, 0.78)`, `backdrop-filter: blur(22px) saturate(1.25)`, `box-shadow: rgba(23, 20, 18, 0.12) 0px 12px 32px 0px`, border-bottom width `0px`.
- Mobile menu open (`data-menu-open="true"`): background `rgba(0, 0, 0, 0)`, `backdrop-filter: none`, `box-shadow: none`, border-bottom width `0px`.
- Reduced transparency: background `rgb(237, 230, 222)`, `backdrop-filter: none`, same drop shadow, border-bottom width `0px`.
- Existing auto-hide/reveal, pointer-zone, focus/inert, deep-link, mobile menu, scroll-spy and reduced-motion checks remain green.

Visual review: `header-glass/{1440,390}-hero-260.png`, `1440-skills.png`, `1440-projects.png`, `1440-contact.png`, `390-about.png`, `390-menu-open.png`, `1440-reduced-transparency.png` — frosted white bar over content, soft shadow underneath, no hairline/outline, transparent top and menu-open states, clean opaque cream fallback.

Iteration notes: one earlier header QA run hit a timing flake on 1920×1080 hide settle (since raised to 1000ms) and one hit a mid-transition background read in the reduced-transparency test (wait increased); final run 256/0. During the interim hairline build QA also passed 255/0 at 1440/390 ad-hoc checks.

## 6. Blockers / pending owner inputs

- No new blockers. Prior pending owner confirmations remain (extra “Others” tools, monochrome logo marks, 88s orbit motion, About copy/stats, real Skills graphics and Projects content/covers).
- Owner may want to confirm final glass tuning values (`0.78` white, `blur(22px) saturate(1.25)`, shadow `0 12px 32px rgb(23 20 18 / 0.12)`); implemented as requested and reviewable in `header-glass/` screenshots.

## 7. Environment / workflow notes

- Dev server ran on port 3000 throughout QA; when the harness restarted after the final build (23 Dec 2026) the background `npm run dev` command was cancelled. All verification above had already completed; restart `npm run dev` from `Client/` (or use `next start` from the fresh build) before further browser review. No backend/WebGL/dependency/config changes.
- Git: owner committed the header glass/shadow CSS plus first-round doc sync as `03d9ae8 Navbar fixed` (22 Dec 2026 20:25 +0500; `SiteHeader.module.css` now identical to HEAD). Remaining uncommitted work is documentation only — the 23 Dec wording sync across `AGENTS.md`, `Docs/project/*`, the prior handoff, both skill files and `Docs/context/README.md`, plus this untracked context file. No code changes are outstanding. Commit only when the owner asks; never commit temp scripts/screenshots.
- QA scripts run from `Client/` so `playwright`/`sharp` resolve from `Client/node_modules` (the header script uses an absolute `file:///` import).
- Temp helper scripts share `C:/Users/dsolutionp/AppData/Local/Temp/opencode/` with earlier About-session scripts; `glass-header-shots.mjs` writes into `header-glass/`.

## 8. Next steps

1. Owner review/commit when asked (remaining uncommitted changes are the doc/skill sync + this context file; `SiteHeader.module.css` is already committed in `03d9ae8`; leave temp files out).
2. Resume the paused animation-phase work (Skills graphics, real Projects content) once owner supplies assets/content.
3. If the header treatment is tuned again, update the computed-value assertions in `qa-header-autohide.mjs` and re-run it plus lint/build.
