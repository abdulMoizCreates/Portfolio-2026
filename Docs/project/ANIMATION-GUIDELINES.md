# Animation Guidelines — Portfolio 2026

**Status:** Canonical motion specification (updated to current implementation, 17 December 2026).  
**Libraries:** GSAP 3.15.1, ScrollTrigger, SplitText, `@gsap/react`, Lenis 1.3.30. No WebGL scene is active; Three.js packages remain installed but unused.  
**Related:** `.agents/skills/motion-engineering/SKILL.md`, `.agents/skills/gsap-*`, `.agents/skills/threejs-*`.

**Current motion inventory:** Hero entrance (lead fade, masked name lines, portrait clip reveal, image settle, intro/button fade); section scroll reveals (masked headline lines, copy fades, plate clip-path reveal + image parallax scrub); Projects card stagger; mobile-menu entrance; header/nav/link/button hover states. No ticker, no marquee, no pins, no WebGL.

---

## 1. Motion thesis

Motion is **editing**, not decoration.

The site should feel like a title sequence and a well-cut film: elements enter with intention, the camera drifts, type reveals in masks, objects settle with weight, and nothing moves without a reason. The visitor should never wait for an animation to finish before they can read or click.

Three rules:

1. **One orchestrated moment per scene.** A masked headline, a camera move, a film strip, a project rail. Not ten small effects.
2. **Motion follows hierarchy.** The eye is led from chapter marker → display type → body → artifact → action.
3. **The static page must already be beautiful.** Animation enhances; it never rescues a weak composition.

---

## 2. Stack and setup

### Registration

Create one client module, `src/lib/gsap.ts`:

```ts
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

- Import from this module everywhere.
- Do not register plugins inside components.
- Do not import GSAP in server components.
- `useGSAP` is a React hook and must run inside a client component.

### Lenis

Create one `SmoothScrollProvider` at the root. It owns Lenis, syncs ScrollTrigger, and exposes `scrollTo`, `stop`, and `start` through context for the header/mobile menu.

```tsx
"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type SmoothScrollContextValue = {
  scrollTo: (target: string | HTMLElement, options?: { offset?: number }) => void;
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    setReady(true);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setReady(false);
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        scrollTo: (target, options) => lenisRef.current?.scrollTo(target, { offset: -96, ...options }),
        stop: () => lenisRef.current?.stop(),
        start: () => lenisRef.current?.start(),
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) throw new Error("useSmoothScroll must be used inside SmoothScrollProvider");
  return ctx;
}
```

Rules:

- One Lenis instance. Never instantiate inside a section.
- Do not combine Lenis with CSS `scroll-behavior: smooth`.
- Anchor navigation uses Lenis `scrollTo` with the header offset.
- Stop Lenis while the mobile menu is open; restart on close.
- On reduced motion, do not create Lenis. Native scrolling is used.
- `ScrollTrigger.update()` must be called on Lenis scroll.
- Remove the ticker callback and destroy Lenis on unmount.

### ScrollTrigger refresh

After fonts and the hero image are ready:

```ts
document.fonts.ready.then(() => ScrollTrigger.refresh());
```

Also refresh after:
- The project rail mounts/unmounts.
- A responsive layout switch.
- A filter changes the number of cards.
- The mobile menu closes (if it changes layout).

Never call `ScrollTrigger.refresh()` in a scroll handler or animation loop.

---

## 3. Timing and easing

### Duration tokens

| Token | Value | Use |
| --- | --- | --- |
| `micro` | `0.18–0.26s` | Hover, arrow shift, focus |
| `reveal` | `0.5–0.7s` | Paragraphs, rows, small artifacts |
| `scene` | `0.8–1.1s` | Headline masks, large artifact entrances |
| `cinematic` | `1.0–1.4s` | Hero title sequence, contact statement |
| `ambient` | `8–20s` | Slow parallax drift, film strip travel |

### Easing

- Default: `power2.out`
- Entrances: `power3.out` or `expo.out`
- Exits/transitions: `power3.inOut`
- Scroll scrub: linear by definition; use `scrub: 1` for a slight lag
- Hover: `power2.out`
- **Never:** `back`, `elastic`, `bounce`, or spring overshoot

### Stagger

- Text lines: `0.06–0.08s`
- Rows/items: `0.05–0.07s`
- Artifacts: `0.08–0.12s`
- Maximum total stagger sequence: `0.4s` before the last item begins

### Delay

- First hero reveal may start `0.1s` after mount.
- Section reveals start when 15–20% of the section is visible.
- Never delay content beyond `0.4s` after it enters the viewport.

---

## 4. Section choreography

### Hero — “title sequence”

1. Page background and grain are already present.
2. `Hi, I’m` label fades up (`0.4s`).
3. `ABDUL` mask-reveals from below (`0.9s`, `expo.out`).
4. `MOIZ` italic mask-reveals with `0.08s` stagger (`1.0s`).
5. Portrait settles from `scale 1.03`, `y 24` to final (`1.1s`).
6. Orbit line draws (`0.8s`, delay `0.5s`).
7. Tool tiles stagger in (`0.08s` each, slight rotation to 0).
8. Nav, availability, timeline, scroll cue fade in (`0.5s`, delay `0.4s`).

Constraints:

- Entire sequence ≤ `1.6s`.
- No element remains hidden if JS fails; use a mounted class and `gsap.from`.
- Pointer parallax: portrait ±6px, tiles ±10px, orbit ±4px. Cap with `quickTo`; never animate on every mousemove with a tween.
- Idle tile float is optional and slow (12–16s), and must pause offscreen.

### About — “the studio desk”

1. Label and headline lines mask-reveal (`0.7s`).
2. Paragraph and CTA fade/slide (`0.5s`, stagger `0.08s`).
3. Monoliths rise from below with different depths (`1.0s`, stagger `0.12s`).
4. Orbital line draws (`0.9s`).
5. Code window scales/settles (`0.7s`).
6. Terminal code begins typing only when the window is 30% visible; types once.
7. Interest rows stagger (`0.06s`).
8. Stats count up only if real numbers are verified; otherwise fade.

Scroll:

- Monolith parallax: foreground `-6%`, mid `-3%`, background `+2%` over the section.
- Do not parallax the code window text.
- Star sparkle rotates very slowly (`60s`) only if offscreen-paused; otherwise static.

### Skills — four acts

The four scenes must not share an entrance.

#### Development

- Copy: label → display (mask) → body → CTA.
- Code window rises and settles (`0.8s`).
- Glass slabs stagger (`0.08s`).
- Stack bar slides in from the right (`0.7s`).
- Feature row rules draw (`0.5s`).
- Optional typing inside the editor, once, short (≤3 lines).

#### Visual Design

- Poster lands like a print (`scale 0.98 → 1`, `y 30 → 0`, `rotate -1.5deg → 0`, `0.8s`).
- Photoshop panel and palette card follow (`0.08s` stagger).
- Chrome ring rotates slowly with scroll (`rotateY` tied to scroll).
- Glass identity card settles last.
- Capability rows fade/stagger.

#### Video Editing

- Film strip enters from the right edge with a curved path (`x 8% → 0`, `1.0s`).
- Edit bay rises (`0.9s`).
- Camera settles (`0.8s`).
- Pr/Ae/Figma tiles stagger.
- Timeline playhead can follow pointer on hover; no fake playback.
- Feature row reveals after the art.

#### AI Filmmaking

- Prompt text types (`1.2s`, once).
- Result stills crossfade/develop (`opacity` + slight `scale`), like a grade coming up.
- Camera rig settles.
- AI tool chips stagger.
- Grade panel fades in last.
- Scroll can crossfade the cinematic stills; do not autoplay video.

### Projects — “the exhibition rail”

- Sticky title block: label → display → body → counter.
- Cards enter from the right (`x 60 → 0`, `opacity 0 → 1`, `0.7s`, stagger `0.08s`).
- Card hover: image scale `1.03`, metadata arrow shifts; no tilt.
- Rail:
  - Native scroll-snap as the base.
  - Optional GSAP horizontal scrub on desktop with a pinned section; only if it feels better than native and does not trap the page.
  - Arrows scroll by one card width.
  - Progress bar tied to rail scroll progress.
  - Auto-marquee: optional, very slow (`40–60s` loop), pauses on hover/focus/touch/reduced motion. Do not auto-marquee if fewer than 4 cards.
- Filter change: cards fade/reflow (`0.3s`), no layout jump.

### Contact — “the invitation”

1. Film strip drifts slowly (`-2%` over the section).
2. Burgundy arc draws (`1.0s`).
3. `Let’s Create` mask-reveals; `Something` follows; `Extraordinary.` in oxblood italic reveals last (`0.08s` stagger).
4. Supporting line and email action fade (`0.5s`).
5. Film strip continues slow parallax; no loop jerk.

Constraints:

- The headline must be fully readable within `1.2s` of entering.
- Email copy feedback is a small inline confirmation, not a toast.

### Footer — “colophon”

- Top rule draws from left (`0.6s`).
- Columns stagger (`0.05s`).
- Social icons fade (`0.4s`).
- No scroll effects; the page ends calmly.

### Header

- Transparent at top; gains cream background + hairline after 40px.
- Hides on scroll down, reveals on scroll up (`0.3s`).
- Always visible when focus is inside.
- Mobile menu: cream full-screen, links stagger `0.04s`, background scales/fades from the button.

---

## 5. ScrollTrigger conventions

### Basic reveal

```tsx
useGSAP(() => {
  gsap.from("[data-reveal]", {
    y: 28,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out",
    stagger: 0.07,
    scrollTrigger: {
      trigger: scope.current,
      start: "top 78%",
      once: true,
    },
  });
}, { scope });
```

### Parallax

```tsx
gsap.to("[data-monolith='front']", {
  yPercent: -6,
  ease: "none",
  scrollTrigger: {
    trigger: scope.current,
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  },
});
```

### Pinning

Only if the narrative requires a held stage:

```tsx
const mm = gsap.matchMedia();
mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stageRef.current,
      start: "top top",
      end: "+=120%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  // build the scene
  return () => tl.scrollTrigger?.kill();
});
```

Rules:

- Pin a dedicated stage, never the entire page.
- Pin only on desktop if mobile composition differs.
- Always define a cleanup.
- Avoid pinning more than one section on the page.
- Test with browser zoom and reduced motion.

### Batching

Use `ScrollTrigger.batch()` for repeated rows/cards:

```tsx
ScrollTrigger.batch("[data-row]", {
  start: "top 85%",
  once: true,
  onEnter: (batch) => gsap.from(batch, { y: 20, opacity: 0, stagger: 0.06, duration: 0.5 }),
});
```

### Refresh

- After `document.fonts.ready`.
- After hero image `decode()`.
- After project filter changes.
- After resize/layout mode switch.

Do not refresh on every image load.

---

## 6. SplitText conventions

Use only for display headlines and one-line statements.

```tsx
const split = new SplitText(headlineRef.current, {
  type: "lines",
  linesClass: "line",
  mask: "lines",
});

gsap.from(split.lines, {
  yPercent: 110,
  duration: 0.9,
  ease: "expo.out",
  stagger: 0.07,
});

return () => split.revert();
```

Rules:

- Split into lines, not characters. Word-level only for short statements.
- Preserve accessible text. Recommended: keep the original element with `aria-label`, mark the split clone `aria-hidden="true"`, or avoid splitting content that screen readers need to read linearly.
- Revert on cleanup and before re-splitting.
- Do not split body copy, navigation, buttons, labels, or form fields.
- Ensure the final text is visible without JS. Use `gsap.from` after mount, not CSS `visibility: hidden` in the initial HTML.
- Check line breaks at 390px and 1672px; re-split on breakpoint change via `matchMedia`.

---

## 7. Reduced motion

The reduced-motion experience is a **designed state**, not a broken page.

When `prefers-reduced-motion: reduce`:

- No Lenis.
- No pinning, scrub, parallax, auto-marquee, or auto-rotation.
- No SplitText animation; text is fully visible.
- No idle float.
- No WebGL scene is mounted.
- Opacity transitions may remain under `150ms`, or be removed entirely.
- Video does not autoplay.
- Hover states still work (they are user-initiated).
- The page remains visually complete.

Implementation patterns:

```tsx
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) return; // skip GSAP setup
```

or:

```tsx
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  // animations
});
```

Always test with Playwright:

```js
const context = await browser.newContext({ reducedMotion: "reduce" });
```

---

## 8. Cleanup

Every client animation must clean up:

- `useGSAP` scope/context handles GSAP tweens and ScrollTriggers created inside it.
- Manually kill any trigger created outside the context.
- Revert SplitText.
- Destroy Lenis and remove the ticker callback.
- Remove `IntersectionObserver`s.
- Cancel `requestAnimationFrame` loops.
- Remove pointer/resize listeners.
- If WebGL is ever reintroduced, dispose renderer, geometries, materials, and textures.
- Clear timeouts used for typing or copy feedback.

Checklist:

- [ ] No duplicate ScrollTriggers after resize or strict-mode double effects.
- [ ] No orphaned pins.
- [ ] No memory growth after repeated mount/unmount.
- [ ] No console warnings.
- [ ] Reduced-motion mode does not leave transforms applied.

---

## 9. Performance

### Animation

- Animate `transform` and `opacity` only.
- Avoid animating `filter: blur()` on large surfaces.
- Avoid animating `box-shadow`; animate a pseudo-element's opacity instead.
- Use `will-change: transform` only during an entrance; remove afterward.
- Use `force3D: true` sparingly; modern browsers handle it.
- Pause loops when the tab is hidden (`document.visibilityState`).
- Pause offscreen art (IntersectionObserver).
- Avoid animating dozens of DOM nodes simultaneously; batch or simplify.

### WebGL

- None active in the current direction. Do not reintroduce a canvas without owner approval; if approved, follow the earlier rules: one canvas, DPR cap `[1, 1.5]`, no postprocessing, dynamic import, static fallback, dispose when far offscreen.

### Budgets

- Motion JS ≤ ~150KB gzipped (GSAP + Lenis + React glue).
- No Three.js chunk is loaded (packages unused).
- No long task > 200ms during load.
- 60fps on a standard laptop; stable on a mid-range phone.
- Lighthouse mobile performance ≥ 90 target.

---

## 10. Anti-patterns

Reject:

- Fade-up on every section as the only motion idea.
- Text that animates letter-by-letter like a 2012 agency site.
- Scroll-hijacking the entire page.
- Multiple pinned sections in a row.
- Infinite floating objects everywhere.
- Parallax on body text.
- Hover effects that move layout.
- Autoplaying video with sound.
- Animations that replay every time the user scrolls up.
- Motion that makes the reference composition unrecognisable.
- A 3D scene used to show off instead of serving the narrative.

---

## 11. Verification

Before marking motion complete:

- [ ] Hero sequence ≤ 1.6s and content readable immediately after.
- [ ] Each scene has a distinct motion grammar.
- [ ] No animation blocks interaction.
- [ ] 60fps during scroll on a standard device.
- [ ] Reduced motion shows a complete page.
- [ ] Resize does not duplicate triggers or break pins.
- [ ] No horizontal overflow caused by transforms.
- [ ] All cleanup runs without errors.
- [ ] 3D pauses offscreen and disposes.
- [ ] No console warnings.
- [ ] The site is still beautiful with animation disabled.
