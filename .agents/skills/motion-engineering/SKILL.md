----
Title: Motion Engineering 
description: Build and review GSAP, ScrollTrigger, SplitText, Lenis, and CSS motion for the portfolio's editorial, heading-only motion system. Use when adding reveals, scroll effects, marquee or badge loops, magnetic interactions, reduced-motion behavior, or animation cleanup and performance.
---

# Motion Engineering

## Read first

- `Docs/project/ANIMATION-GUIDELINES.md` (canonical motion spec)
- `Docs/project/ARCHITECTURE.md`
- `Docs/project/DESIGN-SYSTEM.md`
- `.agents/skills/gsap-core/SKILL.md`, `gsap-scrolltrigger`, `gsap-react`, `gsap-timeline`, `gsap-performance`

`threejs-*` skills are installed but **unused**: no WebGL canvas is active in the current direction. Do not add R3F/Three.js without explicit owner approval.

## Motion thesis

Motion is **editing**, not decoration. Headlines pull focus into place like a camera, photography drifts under scroll, and typographic bands travel calmly. Nothing moves without a reason, and the visitor never waits for an animation before reading or clicking.

Three rules:

1. **One authored motion idea per section** — heading focus, parallax depth, marquee rhythm, sticky chapter index, spotlight hover. Not one entrance repeated everywhere.
2. **Motion follows hierarchy** — headings animate; body copy, buttons, cards, stats and plates are visible immediately.
3. **The static page must already be beautiful** — animation enhances, never rescues weak composition or hides content.

## Current motion system

- **Heading reveals only:** `src/lib/blurReveal.ts` uses SplitText `type: "words,chars"`; chars start blurred, slightly low and transparent, then sharpen into place. Used on Hero `h1`, section `h2`s, project card `h3`s and Contact subheadings. Never on body copy, nav, buttons, capability rows, notes or labels.
- **No generic fade-ups:** copy, buttons, cards, stats, plates and list rows have no entrance tweens.
- **CSS keyframes:** pausable marquees (`Marquee`) and rotating badges (`RotatingBadge`); mobile menu fade/slide.
- **Scroll-driven GSAP:** plate image parallax (`yPercent -4 → 4`, `scale 1.1`/`1.14`, `scrub: true`) and About stat counters.
- **Pointer motion:** Hero magnetic CTA pill; Skills plate and Projects cover pointer spotlight (CSS custom properties, no GSAP).
- **No WebGL / R3F:** Three.js packages remain installed but unimported. Do not mount a canvas without approval.
- **No pinning, no `ScrollTrigger.batch`.**

## Stack and registration

- GSAP `3.15.1`
- ScrollTrigger, SplitText (both in the installed GSAP package)
- `@gsap/react` `useGSAP`
- Lenis `1.3.30`
- CSS modules for marquee/badge/menu keyframes
- No second animation library

Register once in `Client/src/lib/gsap.ts`:

```ts
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

- Import from `@/lib/gsap` everywhere.
- Do not register plugins inside components or on every render.
- Do not import GSAP in server components; `useGSAP` must run in a client component.

## Heading reveal helper

Use only through `blurRevealHeading(element, options)`:

```ts
const cleanup = blurRevealHeading(heading, {
  scrollTrigger: { trigger: heading, start: "top 84%", once: true }, // omit for Hero load reveal
  delay: 0,
  stagger: 0.014,
  duration: 0.8,
  y: 20,
  blur: 9,
});
// cleanup() kills the tween and calls split.revert()
```

Implementation contract (`src/lib/blurReveal.ts`):

```ts
const split = SplitText.create(element, {
  type: "words,chars",
  wordsClass: "split-word",
  charsClass: "split-char",
  tag: "span",
  aria: "auto",
  autoSplit: false,
});

gsap.fromTo(
  split.chars,
  { opacity: 0, y, filter: `blur(${blur}px)` },
  {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration,
    ease: "power3.out",
    stagger,
    delay,
    clearProps: "filter,transform,opacity",
    scrollTrigger: /* optional, once: true default */,
  },
);
```

Per-heading values:

| Heading | Trigger | Duration | Stagger | y | blur |
| --- | --- | --- | --- | --- | --- |
| Hero name | on mount, delay `0.16s` | `0.92s` | `0.026s` | `26` | `12px` |
| About `h2` | `top 84%`, once | `0.82s` | `0.016s` | `22` | `10px` |
| Skills chapter `h2` | `top 85%`, once | `0.78s` | `0.014s` | `20` | `9px` |
| Projects `h2` | `top 84%`, once | `0.86s` | `0.018s` | `24` | `10px` |
| Project card `h3` | `top 94%`, once | `0.6s` | `0.012s` | `14` | `6px` |
| Contact `h2` | `top 82%`, once | `0.9s` | `0.02s` | `24` | `10px` |
| Contact subheadings | each `top 94%`, once | `0.5s` | `0.02s` | `10` | `5px` |

Rules:

- Split into `words,chars` so lines wrap at word boundaries while chars animate. Words/chars are `inline-block` via `.split-word` / `.split-char` in `globals.css`.
- `aria: "auto"` labels the heading and hides decorative split spans; verify `aria-label` equals the readable text (JSX headings use explicit `{" "}` between line spans).
- `tag: "span"` keeps inline flow inside headings.
- Revert on cleanup and before re-splitting; keep values in JSX with explicit spacing.
- Never split body copy, navigation, buttons, labels, capability rows or notes.
- Never hide content in CSS awaiting JS; `fromTo` runs after mount inside a scoped effect, and reduced motion skips it entirely.

## Smooth scroll + ScrollTrigger

One `SmoothScrollProvider` at the app root owns Lenis, syncs ScrollTrigger, and exposes `scrollTo`, `stop`, `start` via `useSmoothScroll()`:

```tsx
useEffect(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return; // native scrolling, instant anchors

  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.2,});
  lenisRef.current = lenis;

  const onScroll = () => ScrollTrigger.update();
  lenis.on("scroll", onScroll);

  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);

  return () => {
    lenis.off("scroll", onScroll);
    lenis.destroy();
    lenisRef.current = null;
    gsap.ticker.remove(raf);
  };
}, []);
```

Rules:

- One Lenis instance only; never instantiate Lenis inside a section.
- Do not combine Lenis with CSS `scroll-behavior: smooth`.
- Anchor links call `scrollTo(href)` from `useSmoothScroll()`; Lenis and the reduced-motion fallback both honour CSS `scroll-margin-top` (Skills chapter margins clear the fixed header and desktop sticky index).
- `stop()` locks Lenis while the mobile menu is open; `start()` resumes on close.
- Refresh ScrollTrigger once after `document.fonts.ready`; never in a scroll handler or animation loop, and not per image load.
- Reduced motion: do not create Lenis; native scrolling and final visual states.
- `window.scrollY` / `window.scrollTo` drive the scroll-spies and progress bar; Lenis updates native scroll position.

## Section motion grammar

| Scene | Motion and interaction |
| --- | --- |
| Hero | Load-triggered heading blur reveal (only load animation); magnetic “View my work” pill (`useMagnetic`, strength `0.3`, max `12px`, `quickTo` `0.45s`, fine pointer + no-preference only); static portrait in front of a static single curved ink horizon path covering its bottom fade (no card, no parallax, no animation, no extra shapes); pausable disciplines marquee (`band`, 36s); rotating badge spin. |
| About | Heading blur reveal; tall main plate and overlapping detail plate scrub-parallax (`yPercent -4 → 4` at `scale 1.1` / `yPercent 4 → -4` at `scale 1.14`, `scrub: true`); stat counters count up once at `top 88%` (`1.25s`, `power2.out`), numeric values only, `∞` static, `aria-label` keeps final value and raw text restores on complete. |
| Skills | Sticky four-chapter index on desktop (`≥ 900px`) with rAF-throttled scroll-spy (line `innerHeight * 0.42`), active underline + `aria-current="location"`, click anchors via Lenis; heading blur reveal per chapter; plate scrub-parallax; pointer spotlight via `--spot-x` / `--spot-y` and CSS opacity/mix-blend transition (non-touch pointers). |
| Projects | Heading and card-title blur reveals only; straight landscape cards in flat grid (no entrance, tilt, rotation, overlap or rail); non-touch pointer spotlight on cover (`--spot-x` / `--spot-y`) and gentle `scale 1.04` zoom. |
| Contact | Heading and subheading blur reveals; rotating dark badge (hidden `< 900px`); pausable film-still marquee (`film`, 46s, three stills duplicated, `loading="eager"`); no other entrances. |
| Header & menu | rAF-throttled scroll listener sets `data-scrolled` past 24px and auto-hides the header (`data-hidden` → `translateY(calc(-100% - 2px))`, `380ms cubic-bezier(0.22, 1, 0.36, 1)`, `inert`, `pointer-events: none`) once `#hero` leaves the header line on downward scroll (`>= 4px` delta); reveals on upward scroll (`>= 4px` delta) or non-touch pointer within top `32px` (held over visible header, stays while focus inside/menu open); rAF scroll-spy on `[data-section]` (line 42% viewport, page bottom forces Contact, none active over Hero); mobile menu `320ms` fade/slide-in `cubic-bezier(0.22, 1, 0.36, 1)`, focus trap, Escape, focus return, body scroll lock, Lenis stop/start. |
| Global primitives | `ScrollProgress`: fixed 3px oxblood bar, `--progress` scaled with `transform: scaleX`, rAF on scroll/resize. `Marquee`: duplicated groups translate `0 → -50%` `linear infinite` over `--marquee-duration`, pause toggle with `aria-pressed` + label swap, `IntersectionObserver` (`rootMargin: 160px 0px`) pauses offscreen. `RotatingBadge`: SVG text ring spins `26s linear infinite`. `ViewportAtmosphere`: static CSS-only edge-blur spans + radial ink vignette (no GSAP, no animation). |

One motion idea per section; do not add a second competing effect.

## Timing and easing tokens

| Token | Value | Use |
| --- | --- | --- |
| `micro` | `0.18–0.26s` | Hover, arrow shift, underline, focus |
| `reveal` | `0.5–0.86s` | Heading blur reveals, subheadings, card titles |
| `scene` | `0.8–0.95s` | Hero name and section display headings |
| `counter` | `1.25s` | About stat count-up |
| `ambient` | `26s` | Rotating badge ring spin |
| `marquee` | `36–46s` | Hero disciplines band (36s), Contact film strip (46s) |
| `magnetic` | `0.45s` settle | Hero CTA `quickTo` |

- Default easing: `power2.out` / `power3.out`; heading reveals `power3.out`; counters `power2.out`; marquees `linear`; scroll scrub `linear` (`scrub: true`); CSS hovers `cubic-bezier(0.22, 1, 0.36, 1)` or `ease`; mobile menu `320ms cubic-bezier(0.22, 1, 0.36, 1)`.
- No bounce or overshoot: never `back`, `elastic`, `bounce` or spring eases.
- Max entrance delay `0.4s` (Hero delay `0.16s`); content is never hidden behind a long sequence.

## ScrollTrigger rules

- Setup lives in each section's `useGSAP` scoped to its ref and gated behind `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", ...)`.
- Always return cleanup: `mm.revert()` plus `cleanups.forEach((cleanup) => cleanup())` for every `blurRevealHeading`.
- Reveals and counters use `once: true`; never replay on scroll up.
- Parallax pattern:

```tsx
gsap.fromTo(
  image,
  { yPercent: -4, scale: 1.1 },
  {
    yPercent: 4,
    scale: 1.1,
    ease: "none",
    scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
  },
);
```

- Parallax images live inside `overflow: hidden` rounded figures, scaled up to avoid exposed edges.
- No pinned sections and no `ScrollTrigger.batch` in the current direction. If a future approved scene genuinely needs pinning, pin a dedicated desktop-only stage via `matchMedia`, kill it in cleanup, and never pin the whole page.
- Do not animate `top`, `left`, `width`, `height`, `margin`, `box-shadow`, or `filter: blur()` on large surfaces.
- `ScrollTrigger.refresh()` runs once after fonts are ready; matchMedia handles breakpoint re-inits.

## Reduced motion

The reduced-motion experience is a designed static state, not a broken page. When `prefers-reduced-motion: reduce`:

- No Lenis; native scrolling and instant anchors honouring `scroll-margin-top`.
- No heading splitting (zero `.split-char` nodes); headings are plain visible text.
- No ScrollTrigger tweens: no parallax, no counters (final stat values render immediately), no reveal animation.
- No magnetic pill; no pointer spotlight dependence.
- No marquee animation: single wrapped static group, second copy `display: none`, toggle `display: none`, viewport `overflow: visible`.
- No rotating badge spin: rings are static.
- No pinning or WebGL canvas.
- Static viewport atmosphere (edge blur + vignette) remains visible with no animation; under `prefers-reduced-transparency: reduce` the edge blur hides and the vignette softens to `opacity: 0.6`. Never give atmosphere layers motion/transitions.
- Short CSS state feedback still works (header, nav underline, menu open/close, hovers; skip link focus). Header hide/reveal snaps instantly (no slide) while all scroll/pointer/focus triggers still work. `globals.css` forces `animation-duration: 0.01ms`, `animation-iteration-count: 1`, `transition-duration: 0.01ms`, `scroll-behavior: auto`.
- Page remains visually complete at every breakpoint.

Test with Playwright:

```js
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
```

Assert static `animationName === "none"` on marquee track and badge ring, zero `.split-char` nodes, final heading visible, hidden marquee toggle, visible static layout, no horizontal overflow and zero console errors.

## Cleanup checklist

- [ ] `useGSAP` scoped to a ref; `mm.revert()` and heading helper cleanups run on unmount.
- [ ] ScrollTrigger instances created inside `useGSAP`/matchMedia context are killed.
- [ ] Lenis destroyed and ticker callback removed; `lenisRef` cleared.
- [ ] SplitText reverted; no leftover inline `filter`/`transform`/`opacity` on split chars.
- [ ] rAF loops/listeners for header scroll/hide/reveal, header spy, Skills chapter spy and ScrollProgress removed and pending frames cancelled; header `pointermove`/`pointerleave`/`blur` listeners removed.
- [ ] Marquee `IntersectionObserver` disconnected.
- [ ] Mobile menu restores body overflow, restarts Lenis and returns focus to trigger; Escape and Tab trap intact.
- [ ] Magnetic listeners (`pointermove`, `pointerleave`, `blur`) removed and tweens killed.
- [ ] No WebGL resources exist in the current direction; if ever approved, dispose renderer/geometries/materials/textures.
- [ ] No console errors or warnings after route changes or resizes.

## Performance guardrails

- Animate `transform`, `opacity`, and short-lived char `filter: blur()` only; blur runs on small heading chars and clears via `clearProps` after completion.
- `will-change: transform` only on marquee tracks and the scroll progress bar; avoid persistent `will-change` on sections/plates.
- Marquees pause offscreen via `IntersectionObserver` and with their explicit control; badges and marquees have no JS ticker beyond GSAP/Lenis single ticker.
- Pointer handlers are passive `quickTo` calls or simple CSS custom property writes; no layout reads in loops.
- Keep motion JS under ~150KB gzipped (GSAP + Lenis + React glue). No Three.js/Drei chunk is loaded.
- Test with 4× CPU throttling in Chrome DevTools and a mid-range mobile profile; target 60fps on a standard laptop.
- No infinite motion except the two marquees and two rotating badges; all stop under reduced motion and marquees pause offscreen/by control.

## Anti-patterns

Reject:

- Generic fade-up/slide-up entrances on every section; any entrance on body copy, buttons, stat rows, notes, cards or plates (headings only).
- Clip-path wipes, scale-settle or rotation entrances on media plates/cards.
- Letter-by-letter animation on body copy, navigation, labels or buttons; heading chars animate only via the blur-sharpen focus reveal.
- Scroll-hijacking the whole page; pinned sections; `ScrollTrigger.batch`.
- `back`/`elastic`/`bounce` eases or spring overshoot.
- Infinite floating objects, decorative loops, orbit lines or unapproved marquee content.
- Marquees without a pause control, offscreen pause or reduced-motion static state.
- Parallax on body text; hover effects that move layout; tilted or overlapping project cards.
- Animations that replay on scroll up; hidden content awaiting JS.
- Adding a second animation library, or adding Three.js/R3F/WebGL without owner approval.

## Review checklist

- [ ] Motion supports reading order and hierarchy; one focal moment per scene.
- [ ] Headings only split/animate; copy, buttons, cards, stats and plates are present immediately.
- [ ] Split headings start soft/low/transparent and settle sharp/in place/opaque; `aria-label` matches text; no leftover inline styles.
- [ ] Reveals/counters use `once: true`; no duplicate triggers after resize or strict-mode double effects.
- [ ] Marquees pause via control and offscreen; badges/marquees static under reduced motion.
- [ ] Reduced motion renders complete page with zero split chars, static counters/stats, no overflow and no console errors.
- [ ] Focus, Escape, focus trap/return and scroll lock unaffected by motion.
- [ ] Header auto-hides only after Hero on downward scroll and returns on scroll up or near-top pointer; hidden state is inert/click-through; stays visible while focused/menu open; snaps under reduced motion.
- [ ] No horizontal overflow at 320, 360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560 (plus 844×390 and tall desktops).
- [ ] No WebGL canvas / Three.js chunk loaded; `pin-spacer` count is zero.
- [ ] The site still feels premium with animations disabled.
- [ ] `npm run lint` and `npm run build` pass after motion changes.
