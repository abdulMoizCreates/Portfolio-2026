---
name: Motion Engineering
description: Build and review GSAP, ScrollTrigger, Lenis, and selective React Three Fiber motion for the portfolio. Use when adding scroll effects, reveals, pinned scenes, interactive 3D, reduced-motion behavior, or animation cleanup and performance.
---

# Motion Engineering

## Read first

- `Docs/project/ANIMATION-GUIDELINES.md`
- `Docs/project/ARCHITECTURE.md`
- `.agents/skills/gsap-core`, `gsap-scrolltrigger`, `gsap-react`, `gsap-timeline`, `gsap-performance`

## Motion thesis

Motion is **cinematic editing**, not decoration. It should feel like camera movement, focus pulls, title cards, and physical objects settling — never like a component library's default fade-up.

One orchestrated moment is better than ten scattered hover effects. Each scene gets a motion grammar tied to its composition.

## Stack and registration

- GSAP `3.15.1`
- ScrollTrigger, SplitText (available in the installed GSAP package)
- `@gsap/react` `useGSAP`
- Lenis `1.3.30`
- React Three Fiber only for the single interactive chrome ring in Visual Design

Register once in a client-side module:

```ts
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
```

Do not register plugins inside components or on every render.

## Smooth scroll + ScrollTrigger

Use a single `SmoothScrollProvider` at the app root:

```tsx
"use client";

useEffect(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  const onScroll = () => ScrollTrigger.update();
  lenis.on("scroll", onScroll);

  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    lenis.off("scroll", onScroll);
    lenis.destroy();
    gsap.ticker.remove(raf);
  };
}, []);
```

Rules:

- One Lenis instance only.
- Never create Lenis inside a section.
- Do not use `scroll-behavior: smooth` together with Lenis.
- Anchor links call `lenis.scrollTo(target, { offset: -headerHeight })`.
- Refresh ScrollTrigger after fonts and critical images load.
- Reduced motion: do not initialise Lenis at all; native scrolling and final visual states.

## Section motion grammar

| Scene | Entrance | Scroll behavior | Interaction |
| --- | --- | --- | --- |
| Hero | Heading-only blur-focus name reveal | None (portrait intentionally static; no pointer parallax) | Magnetic CTA pill; pausable disciplines marquee; rotating badge |
| About | Headline line reveal, terminal types on view, monoliths rise | Monolith parallax at different depths; line draw | Terminal line cycling; interest hover |
| Development | Copy reveal, code window rises, stack bar slides | Code window slight parallax | Stack badges focus/hover; code typing only once |
| Visual Design | Poster and panels stagger like prints landing | Chrome ring rotates with scroll; panel depth parallax | Drag-to-rotate chrome ring; palette hover |
| Video Editing | Film strip enters from edge, camera settles | Film strip translates slowly; timeline scrub | Timeline playhead follows pointer; play/pause decorative only |
| AI Filmmaking | Prompt types, stills develop, chips arrive | Stills crossfade on scroll | Prompt chips append frames; grade panel hover |
| Projects | Title block reveal; cards enter from right | Horizontal rail; progress bar tied to scroll position | Arrows, drag, keyboard; auto-marquee optional and pausable |
| Contact | Headline words reveal with mask; arc draws | Film strip slow parallax; grain intensifies slightly | Email copy feedback; link hovers |
| Footer | Rule draw, columns stagger subtly | None | Social hover |

Do not repeat the same entrance in every scene. The grammar above is the minimum differentiation.

## Timing and easing tokens

- Micro interaction: `0.18–0.26s`
- Standard reveal: `0.5–0.7s`
- Scene entrance: `0.8–1.1s`
- Cinematic headline: `1.0–1.4s` total, never blocking content
- Stagger: `0.05–0.08s`
- Easing: `power2.out`, `power3.out`, `power3.inOut`, `expo.out`
- Scroll scrub: `scrub: 1` for atmosphere, `scrub: true` only for precise timelines
- No bounce, elastic, back, or elastic-like overshoot
- Maximum entrance delay: `0.4s` after entering the viewport

## ScrollTrigger rules

- Prefer entrance triggers over pinning. Pin only when the narrative needs a held stage (e.g. the skills visual if approved).
- If pinned, pin a dedicated stage, not the whole page; define `start`, `end`, `pinSpacing`, and `anticipatePin`.
- Use `gsap.matchMedia()` for desktop-only pinning and reduced-motion overrides.
- Add `invalidateOnRefresh: true` where measurements matter.
- Use `ScrollTrigger.batch()` for repeated cards/rows instead of one trigger per item.
- Call `ScrollTrigger.refresh()` after `document.fonts.ready` and after hero image decode.
- Scope every `useGSAP` to a ref and use the returned cleanup:

```tsx
const scope = useRef<HTMLElement>(null);
useGSAP(() => {
  // animations
}, { scope });
```

- Never leave DOM animation running after unmount. `useGSAP` handles context; still revert SplitText instances.
- Avoid animating `top`, `left`, `width`, `height`, `margin`, `box-shadow`, or `filter: blur()` on large surfaces.

## SplitText rules

- Use SplitText only for display headlines and short statements.
- Split into lines and words, never characters, for editorial calm.
- Keep an accessible text node: set `aria-label` on the container and `aria-hidden` on the split clone, or avoid splitting when the text is read as a whole.
- Revert SplitText on cleanup and before re-splitting on resize.
- Ensure the final state is visible if JS fails. Set initial CSS visibility only after the component has mounted, or use `gsap.from()` with `immediateRender` carefully.
- Do not split body copy, buttons, navigation, or form labels.

## Reduced motion

Create one helper and use it everywhere:

```ts
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
```

When reduced motion is on:

- No Lenis, no pinning, no scrub, no auto-marquee.
- All content is immediately in its final state.
- Keep only opacity transitions under 150ms if needed, or none.
- 3D ring renders a static poster or a single frame; no auto-rotation.
- Marquee becomes a native horizontally scrollable rail.

Test with Playwright's `reducedMotion: "reduce"` context and by toggling the OS setting.

## Three.js / R3F boundary

- One WebGL canvas maximum, only the Visual Design chrome ring.
- Lazy-load with `dynamic(() => import("./ChromeRing"), { ssr: false })`.
- Mount only when the scene is near the viewport; unmount or pause when far away.
- Cap DPR at `[1, 1.5]`.
- No postprocessing, no remote HDRs. Build the environment with Drei `Environment` + `Lightformer` shapes.
- Provide a CSS/SVG chrome fallback for reduced motion, no-WebGL, and low-power devices.
- Do not use Three.js for layouts, text, icons, or simple decoration.

## Performance guardrails

- Animate transforms and opacity only. Use `will-change` sparingly and remove it after entrance.
- Avoid `backdrop-filter` on large areas; it is expensive during scroll.
- Pause marquees, video, and WebGL when offscreen or when the tab is hidden.
- Test with 4× CPU throttling in Chrome DevTools and on a mid-range mobile profile.
- Keep total JS for motion under approximately 150KB gzipped, excluding the lazy 3D chunk.
- Do not add a second animation library.
- No infinite motion except the project marquee and a subtle availability dot; both must pause.

## Cleanup checklist

- [ ] GSAP context scoped and reverted.
- [ ] ScrollTrigger instances killed.
- [ ] Lenis destroyed and ticker callback removed.
- [ ] SplitText reverted.
- [ ] requestAnimationFrame loops cancelled.
- [ ] IntersectionObservers disconnected.
- [ ] WebGL renderer disposed; textures/materials/geometries freed.
- [ ] Event listeners removed.
- [ ] No console errors or warnings after route changes/resizes.

## Review checklist

- [ ] Motion supports reading order and hierarchy.
- [ ] One focal moment per scene, not a carnival.
- [ ] Entrance does not delay access to content.
- [ ] Scroll effects do not cause horizontal overflow.
- [ ] Reduced motion produces a complete, composed page.
- [ ] No layout shift from split text or late assets.
- [ ] 60fps on a standard laptop; no jank on mobile.
- [ ] The site still feels premium with animations disabled.
