# Conversation Context — Auto-Hiding Header (Scroll / Near-Top Reveal) (21 Dec 2026)

> Handoff record for this session. Read this first when resuming. Follows [`2026-12-21-viewport-atmosphere.md`](./2026-12-21-viewport-atmosphere.md) (static edge blur + vignette remains current; this session adds header hide/reveal behaviour). Hero curve geometry, motion, typography, content blockers and launch-hardening notes in earlier files still apply.

## 1. Session objective

Owner request (verbatim): “another thing i want, when user scroll down and leaves the hero section the navbar will hide by going above and (disappear) then, if user scrolls up or move cursor verly close to top where the navbar where exist then the navbar will appear automatically as usual”.

Implement a premium scroll-aware fixed header in `Client/src/components/layout/SiteHeader.tsx` (+ CSS and mobile-menu focus nuance): hide above the viewport once the visitor has left the Hero on a downward scroll; reveal automatically on upward scroll or when a non-touch pointer moves near the top edge; keep it accessible, reduced-motion friendly, and unchanged in visual style. Frontend-only; no new dependencies, no `server/` or `next.config.ts` changes.

## 2. Request chronology & decisions

| Step | Decision |
| --- | --- |
| Baseline | Fixed `SiteHeader` at `z-index: 80`: transparent over Hero → cream + hairline when `scrollY > 24` (`data-scrolled`), scroll-spy underline; mobile menu overlay at `z 75`; static viewport atmosphere at `z 70` and `z 82`; no hide-on-scroll. |
| Hide trigger | Hide only when Hero has left the header line (`#hero` bottom `<= header.offsetHeight`) **and** the last scroll direction (delta `>= 4px`, jitter guard) is down. Header then slides fully above the viewport with `translateY(calc(-100% - 2px))`. Stays visible inside the Hero and at the top. |
| Reveal triggers | Upward scroll delta `>= 4px`; non-touch `pointermove` at `clientY <= 32px` (`TOP_REVEAL_ZONE`); while header is already visible, pointer within header height + `8px` holds it open; stays visible while keyboard focus is inside the header or the mobile menu is open. Initial load/deep link starts visible until the next downward scroll (`direction` starts `null`). |
| Hidden semantics | `data-hidden="true"` on the header plus `inert`, `pointer-events: none` and off-screen transform. Hidden header cannot be clicked, tabbed into, or exposed to assistive tech; `hit-test` confirms it never covers content. |
| Pointer / focus handoff | Hidden state is derived as `scrollHidden && !pointerActive && !focusWithin && !menuOpen`. Moving pointer off the revealed header re-hides it if still past Hero with last direction down (unless focus is inside). |
| Menu / nav focus | Clicking nav/brand/Contact with a pointer (`event.detail > 0`) blurs the clicked control so focus doesn't pin an open header while the page scrolls. `MobileMenu` `onClose` now takes `{ restoreFocus?: boolean }`: pointer link clicks pass `false` (no focus return; header can tuck away), Escape/keyboard pass default `true` (focus returns to trigger; header stays present via `focus-within`). Pointer-clicking the menu X button closes with `restoreFocus: event.detail === 0` and blurs the trigger. |
| Motion | Header transition: `background-color 260ms ease, border-color 260ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1)`. Uses transform only (no layout animation). Under global `prefers-reduced-motion: reduce`, transition duration collapses to `0.01ms`, so hide/reveal snaps with all triggers intact. |
| Unchanged | Visual design (same transparent/cream header, monogram, nav underline, Contact pill, circular menu trigger), z-layers, Hero curve, portrait, atmosphere, copy, all content/blockers. |

## 3. Files changed

- `Client/src/components/layout/SiteHeader.tsx` — added hide/reveal state (`scrollHidden`, `pointerActive`, `focusWithin`), hero-aware rAF scroll/resize effect (also handles `data-scrolled`), passive pointer effect, `data-hidden` + `inert`, focus handlers, pointer-blur on nav/brand/Contact, optional `restoreFocus` handling in `closeMenu` and menu trigger.
- `Client/src/components/layout/SiteHeader.module.css` — transform transition timing `380ms cubic-bezier(0.22, 1, 0.36, 1)`; `.header[data-hidden="true"] { pointer-events: none; transform: translateY(calc(-100% - 2px)); }`.
- `Client/src/components/layout/MobileMenu.tsx` — `onClose` option `{ restoreFocus?: boolean }`; pointer link clicks (`event.detail > 0`) close without restoring focus, keyboard clicks/Escape restore focus as before.
- Docs: `Docs/project/ANIMATION-GUIDELINES.md` (inventory, header behaviour, cleanup, verification, perf), `Docs/project/DESIGN-SYSTEM.md` (navigation, global motion, accessibility, QA checklist, status date), `Docs/project/PROJECT-RULES.md` (responsive, accessibility, reduced-motion), `Docs/project/ARCHITECTURE.md` (client components, `SiteHeader` contract, state, `MobileMenu` close contract), `AGENTS.md` (motion + verified line), `Docs/project/DEVELOPMENT-ROADMAP.md` (Phase 11 QA bullet), `.agents/skills/motion-engineering/SKILL.md` (header row, reduced motion, cleanup, review checklist), `Docs/context/2026-12-21-viewport-atmosphere.md` (later same-day note), `Docs/context/README.md` (index row), `Docs/context/2026-12-21-header-autohide.md` (this file).

All changes remain uncommitted; no commits made.

## 4. Final implementation details

### Constants (`SiteHeader.tsx`)

- `HIDE_DIRECTION_JITTER = 4` px — direction switches only after a scroll delta of at least 4px from the last anchor (`anchorY` updated whenever direction switches).
- `TOP_REVEAL_ZONE = 32` px — non-touch pointer at `clientY <= 32` reveals a hidden header.
- `POINTER_HOLD_EXTRA = 8` px — while header is visible, pointer stays "active" up to `header.offsetHeight + 8`.

### State & derivation

```ts
const [scrollHidden, setScrollHidden] = useState(false);
const [pointerActive, setPointerActive] = useState(false);
const [focusWithin, setFocusWithin] = useState(false);
const hidden = scrollHidden && !pointerActive && !focusWithin && !menuOpen;
```

- Scroll effect (passive scroll + resize, one rAF): updates `data-scrolled` (`scrollY > 24`); tracks scroll direction with `anchorY`; computes `pastHero = hero.getBoundingClientRect().bottom <= header.offsetHeight`; sets `scrollHidden = pastHero && direction === "down"`. Starts with `direction = null` so deep links/reloads mid-page and initial load show the header until the user scrolls down.
- Pointer effect (passive `pointermove` on window, `pointerleave` on documentElement, `blur` on window): ignores `pointerType === "touch"`. Reads `header.dataset.hidden` to compute `insideVisibleHeader = !hidden && y <= headerHeight + 8`; `nearTop = y <= 32`; `next = y >= 0 && (nearTop || insideVisibleHeader)`. When hidden, only `y <= 32` can start reveal; once revealed, pointer can move down onto the header and stay active. Leaving window/blurring clears pointer state.
- Focus handlers on `<header>`: `onFocus` sets `focusWithin = true`; `onBlur` clears only when `relatedTarget` is outside the header.
- Render: `data-hidden={hidden}`, `inert={hidden}`, `data-menu-open={menuOpen}`; `hidden` is always false while menu is open.

### Reveal / hide behaviours

- Inside Hero (`hero.bottom > headerHeight`): always visible while scrolling down (still gains cream state past 24px).
- At `hero.bottom <= headerHeight` + scrolling down: hides (380ms slide up). Header rect ends at `bottom ≈ -2px`; computed transform `matrix(1, 0, 0, 1, 0, -(height+2))`.
- Scroll up (`>= 4px` from anchor): shows immediately (380ms slide in), even with pointer parked in content.
- Pointer at top (`clientY <= 32`): shows hidden header without scrolling. Pointer moving within header keeps it visible; moving away (`> headerHeight + 8`) hides it again if `scrollHidden` is still true.
- Pointer parked in top zone while scrolling down holds header visible; leaving top zone hides it.
- Keyboard focus inside header keeps it visible and non-inert; blurring out lets it hide if `scrollHidden`.
- Deep link `/#about` (or reload mid-page): header visible initially; hides on next downward scroll.
- Hidden header rejects `focus()` on its links (inert), has `hasAttribute("inert")`, `pointerEvents: none`, `hit` at viewport top not inside header.

### Mobile menu changes

- `MobileMenuProps.onClose: (options?: { restoreFocus?: boolean }) => void`.
- `MobileMenu.navigate(href, restoreFocus)`: calls `onClose({ restoreFocus })` then `setTimeout(scrollTo(href), 60)` as before.
- Link and bottom CTA `onClick(event)` pass `event.detail === 0` (true for keyboard activation, false for pointer/touch).
- `SiteHeader.closeMenu({ restoreFocus })`: `false` → `menuButtonRef.current?.blur()`; otherwise focus trigger.
- Menu trigger `onClick(event)`: when open, `closeMenu({ restoreFocus: event.detail === 0 })`; when closed, `setMenuOpen(true)`.
- Escape key inside MobileMenu calls `onClose()` → focus returns to trigger and header stays visible via `focusWithin`.
- Pointer menu X close blurs trigger; pointer link navigation leaves focus outside header; both allow hide after pointer leaves top while downward.

### CSS (`SiteHeader.module.css`)

```css
.header {
  transition:
    background-color 260ms ease,
    border-color 260ms ease,
    transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}
.header[data-hidden="true"] {
  pointer-events: none;
  transform: translateY(calc(-100% - 2px));
}
```

- Existing `[data-scrolled="true"]` cream/hairline and `[data-menu-open="true"]` transparent/transform:none rules unchanged. Hidden rule placed before menu-open rule; menu-open forces hidden false anyway.
- Global reduced-motion override in `globals.css` (`transition-duration: 0.01ms !important`) makes hide/reveal instant. Verified computed `transitionDuration: 1e-05s`; transition still applies after a frame (~100–200ms in headless, hence QA waits 380ms).

### Stacking (unchanged)

Edge blur `70` < mobile menu `75` < header `80` < vignette `82` < progress `86` < grain `90` < skip link `200`. When header hides, vignette/edge blur at top become fully visible.

## 5. Verification (21 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run lint` (`Client/`) | Passed, 0 errors/warnings |
| `npm run build` (`Client/`) | Passed (Next.js 16.5.1 Turbopack; TypeScript passed; static `/` + `/_not-found`) |
| Header auto-hide QA (`C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs`) | **228 passed, 0 failed** (log `qa-header-autohide.log`) |
| Regression QA (`qa-hero-atmosphere.mjs`) | **1012 passed, 0 failed** (log `qa-hero-atmosphere.log`) — all prior Hero curve/portrait/atmosphere/mobile-menu checks still pass |
| Viewports (header suite) | 320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×900, 1920×1080, 2560×1440 |
| Per-viewport checks | visible at top (transparent, top 0), transition config (`transform 380ms cubic-bezier(0.22, 1, 0.36, 1)`), stays visible inside Hero + gets `data-scrolled`, still visible just before Hero bottom reaches header line, hides when past Hero on downscroll (`data-hidden=true`, `inert`, `pointer-events:none`, rect bottom ≤ 0, transform up, hit-test not header, focus blocked on links), reveals on scroll-up, re-hides on next downscroll, ignores pointer y=60 while hidden, reveals on pointer y≤32, stays when pointer moves onto header, hides when pointer moves away, stays while pointer parked at top during downscroll then hides on leave, reveals on scroll-up with pointer in content, returns at top with no overflow/errors. |
| Interaction checks | Deep link `/#about` starts visible; desktop nav click smooth-scrolls to About and header stays while pointer is over it then hides after pointer leaves; keyboard focus inside keeps header visible/non-inert then blur hides; mobile menu opens over visible header, Escape returns focus and keeps header visible, pointer X close + downscroll + pointer leave hides; mobile pointer link navigation scrolls down and hides; reduced-motion hide/reveal + pointer reveal snap with no console errors. |
| Visual screenshots (temp only) | `autohide-hidden-1440.png`, `autohide-reveal-top-1440.png`, `autohide-reveal-scroll-1440.png`, `autohide-hidden-390.png`, `autohide-reveal-top-390.png` — inspected; hidden state fully absent, revealed header crisp cream/hairline over About with active underline at correct section. |
| Dev server | Port 3000 listener stopped before build; `npm run dev` restarted in background and `http://localhost:3000` returned **HTTP 200** (listener PID 14128 at time of writing). |

## 6. Notes / observations

- Header movement is `transform` only; scroll listener is rAF-throttled/passive and pointer listener is passive (simple comparisons, no layout writes). No animation loop/library added.
- In headless Chromium at 2560×1440 the first slide-up transition took longer than 620ms to settle (software rendering), so the QA suite uses a 1200ms settle wait at ≥ 2000px; real GPU-composited browsers run the 380ms transform transition normally.
- `inert` is supported in React 19 types/runtime as boolean; hidden state omits it (`inert={false}` removes attribute) and adds `data-hidden="true"`.
- Touch devices reveal via scroll-up (no hover pointer); `pointermove` events of type `touch` are intentionally ignored.
- Opening the mobile menu always keeps header visible (`!menuOpen` in hidden derivation); closing via Escape/keyboard returns focus to trigger (keeps visible); pointer-close/link-nav clears focus so auto-hide can resume.
- Screenshot artifacts and QA scripts remain under `C:/Users/dsolutionp/AppData/Local/Temp/opencode` and are not committed. All repo changes uncommitted.

## 7. Blockers / pending (unchanged)

Owner-supplied content still pending: confirmed project names/list/descriptions/links/covers, contact email/social URLs, location/timezone, availability status, confirmed About story/stats, confirmed experience/education timeline, navigation decision (`Contact` vs `Journal`), licensed scene/film-still assets. Launch hardening remains: Lighthouse/axe, 200% zoom / 320px reflow, favicon/OG, final content pass.

## 8. Environment / workflow notes

- Repo root: `G:/01_SAYLANI/Abdul-Moiz-WMA-2025-26/My-Projects/Portfolio-2026-main`; app in `Client/`; `server/` out of scope.
- Rerun header QA (dev server on port 3000): `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-header-autohide.mjs"` from `Client/`.
- Rerun regression/atmosphere QA: `node "C:/Users/dsolutionp/AppData/Local/Temp/opencode/qa-hero-atmosphere.mjs"` from `Client/`.
- Before build: stop port 3000 listener (`netstat -ano | grep ":3000 " | grep LISTENING` → `taskkill //PID <pid> //F`), run `npm run lint && npm run build`, restart `npm run dev`, confirm HTTP 200.
- `motion-engineering` skill ID is unavailable in the skill tool; its project file is `.agents/skills/motion-engineering/SKILL.md`.
- No new packages, no WebGL, no new animation library; changes remain uncommitted.

## 9. Next steps

1. If tuning is requested: adjust `TOP_REVEAL_ZONE` (currently 32px), `HIDE_DIRECTION_JITTER` (4px), `POINTER_HOLD_EXTRA` (8px), or the 380ms transform transition in `SiteHeader.tsx` / `.module.css`; if blur/transition CSS changes, keep hidden rect fully above viewport and rerun both QA suites.
2. Continue launch hardening and owner-content follow-ups; persist future sessions in `Docs/context/`.
