# Animation Guidelines — Portfolio 2026

**Status:** Canonical motion specification (updated to current implementation, 24 December 2026).  
**Libraries:** GSAP 3.15.1, ScrollTrigger, SplitText, `@gsap/react`, Lenis 1.3.30. No WebGL canvas is active; Three.js packages remain installed but unused.  
**Related:** `.agents/skills/motion-engineering/SKILL.md`, `.agents/skills/gsap-*`, `.agents/skills/threejs-*`, `Docs/project/DESIGN-SYSTEM.md`.

**Current motion inventory:**

| Moment | Implementation |
| --- | --- |
| Heading reveals | `src/lib/blurReveal.ts` — SplitText words → chars start blurred, slightly low and transparent, then sharpen/settle in place. Headings only (Hero `h1`, section `h2`s, project card `h3`s, Contact subheadings). |
| Scroll & document progress | Fixed 3px oxblood `ScrollProgress` bar (`--progress` scaled with `transform: scaleX`). |
| Hero | Load-triggered heading blur reveal; magnetic “View my work” outlined button (fine pointers only); static enlarged cutout portrait in front of a single static curved `ink-950` horizon path (quadratic sweep from lower-left to right) covering the portrait's whole bottom fade and flowing into the marquee (no card, no parallax, no extra shapes or animation); full-bleed offscreen-paused disciplines marquee (no pause control). |
| About | Heading blur reveal; Tool Orbit — warm-ink halftone brain (tone-aware print screen baked into the WebP), orbited by upright monochrome logo medallions counter-rotating against an 88s clockwise CSS track; offscreen-paused, static upright under reduced motion; stat count-up (`01+`, `100%`, `∞`) with final-value `aria-label`. |
| Skills | Isolated one-per-screen chapters under a sticky four-chapter index on desktop with scroll-spy + active underline and cream backdrop extended above the index, anchor scrolling via Lenis; heading blur reveal per chapter; Web Development `DevTerminal` scroll-scrubbed stack typing (reduced-motion/no-JS static complete); Visual Design monochrome `DesignSpecimen` workspace scroll-parallel cursor-narrative timeline (pointer drags artboard clip open → clicks `T` tool → stamps `Aa` + selection/handles → clicks layer row → layers/tones; pen enters graph, draws handle lines, control circles, easing curve with tip tracking via `getPointAtLength`, end anchor; reduced-motion/no-JS static complete); plate scrub parallax and pointer spotlight hover for the two remaining photographic chapters (Video Editing, AI Filmmaking). |
| Projects | Heading + card-title blur reveals; straight cards with pointer spotlight hover and image zoom. |
| Contact | Heading + subheading blur reveals; rotating dark badge; slow offscreen-paused film-still marquee (3 stills, duplicated for loop; no manual pause control); overview badges. |
| Header & menu | Transparent → translucent-white backdrop-blur bar with soft drop shadow on scroll (`data-scrolled` > 24px: `rgb(255 255 255 / 0.78)` + `backdrop-filter: blur(22px) saturate(1.25)` + `box-shadow: 0 12px 32px rgb(23 20 18 / 0.12)`, no border/outline; opaque `cream-200` without blur under reduced transparency; transparent/no blur/shadow while menu open); auto-hides above the viewport after leaving Hero on downward scroll (`data-hidden`, `380ms cubic-bezier(0.22, 1, 0.36, 1)`), returns on upward scroll or pointer within `32px` of the top edge; hidden header is `inert`/click-through; active nav underline via scroll-spy; mobile overlay fade/slide with focus trap, Escape and focus return. |
| Offscreen pause / static art | Marquees pause automatically offscreen (`IntersectionObserver`, 160px margin) and expose no manual controls; reduced motion shows a static wrapped set. Rotating badges spin continuously and stop under reduced motion. |
| Viewport atmosphere | Static CSS frame (no GSAP, no animation): 8 mask-faded `backdrop-filter` edge spans (`z-index: 70`, under header/menu) + warm radial ink vignette (`z-index: 82`, above header/menu, below progress/grain). Under reduced transparency the edge blur hides, the scrolled header loses its backdrop blur (opaque `cream-200` fallback), and the vignette drops to `opacity: 0.6`. |

**Removed from the earlier direction:** generic fade-up entrances on copy, buttons, stats, cards and list rows; clip-path wipes and scale-settle entrances on image plates; unapproved orbit lines, floating tool tiles, glass slabs, floating/tilted code windows (the straight seated `DevTerminal` is the sole approved code/terminal artifact; the straight, monochrome `DesignSpecimen` motion-design workspace is the approved Visual Design artifact with one scrubbed cursor-narrative timeline), WebGL/chrome artifacts; pins; endless background loops. (The single hairline ring in the About Tool Orbit is the owner-approved exception; `DesignSpecimen` uses only monochrome inline decorative vector/CSS marks — dot-grid mat, rounded tool rail/artboard/inspector, easing graph with pen nib, macOS-style ink/cream pointer cursor — with no oxblood/sand accents, image placeholder, sparkle or identity card.)

---

## 1. Motion thesis

Motion is **editing**, not decoration.

The site should feel like a printed editorial spread brought to life by a title sequence and a well-cut film: headlines focus into place like a camera pulling focus, the camera drifts over photography as you scroll, typographic bands travel calmly, and details respond to the pointer. Nothing moves without a reason, and the visitor never waits for an animation before reading or clicking.

Three rules:

1. **One authored motion idea per section.** Headline focus, parallax depth, marquee rhythm, sticky chapter index, spotlight hover. Not the same entrance repeated on every element.
2. **Motion follows hierarchy.** Headlines animate; supporting copy, buttons and images are present immediately. The eye is led from headline → body → photography → action.
3. **The static page must already be beautiful.** Animation enhances; it never rescues a weak composition, and never hides content that should be readable now.

---

## 2. Stack and setup

### Registration

One client module, `src/lib/gsap.ts`:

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

### Heading reveal helper

`src/lib/blurReveal.ts` is the single implementation of the heading motion:

```ts
blurRevealHeading(element, {
  scrollTrigger: { trigger: element, start: "top 84%", once: true }, // omit for load-triggered
  delay: 0,
  stagger: 0.014,
  duration: 0.8,
  y: 20,
  blur: 9,
});
```

Details:

- Splits with `SplitText.create(element, { type: "words,chars", wordsClass: "split-word", charsClass: "split-char", tag: "span", aria: "auto", autoSplit: false })`.
- Animates with `gsap.fromTo(chars, { opacity: 0, y, filter: "blur(Npx)" }, { opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", clearProps: "filter,transform,opacity" })`.
- Returns a cleanup function that kills the tween and calls `split.revert()`.
- JSX headings keep explicit `{" "}` between line spans so SplitText does not concatenate words across spans. `aria: "auto"` preserves the readable `aria-label` (verified to match rendered text, e.g. `"A curious mind, on a creative journey."`).
- `tag: "span"` keeps spans inline inside the heading so inline-block split chars baseline-align correctly.
- Never call this on body copy, navigation, buttons, capability rows, notes or labels.

### Lenis

One `SmoothScrollProvider` at the root owns Lenis, syncs ScrollTrigger, and exposes `scrollTo`, `stop`, and `start`.

```ts
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) return; // native scrolling, instant anchors

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.2,
});
const onScroll = () => ScrollTrigger.update();
lenis.on("scroll", onScroll);

const raf = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(raf);
gsap.ticker.lagSmoothing(0);

document.fonts.ready.then(() => ScrollTrigger.refresh());

return () => {
  lenis.off("scroll", onScroll);
  lenis.destroy();
  gsap.ticker.remove(raf);
};
```

Rules:

- One Lenis instance. Never instantiate inside a section.
- Do not combine Lenis with CSS `scroll-behavior: smooth`.
- Anchor scrolling uses `scrollTo(target, { offset })`. Lenis honours CSS `scroll-margin-top`; the reduced-motion fallback computes the target from `scroll-margin-top` too, so chapter links land below the fixed header and sticky Skills index on desktop, and below the header on stacked mobile layouts.
- `window.scrollY` / `window.scrollTo` drive the scroll-spies and progress bar; Lenis updates native scroll position.
- Stop Lenis while the mobile menu is open; restart on close.
- On reduced motion, do not create Lenis. Native scrolling is used.
- Remove the ticker callback and destroy Lenis on unmount. The font-ready refresh runs once on mount.
- `ScrollTrigger.refresh()` once after fonts are ready; never in a scroll handler or animation loop.

---

## 3. Timing and easing

### Duration tokens

| Token | Value | Use |
| --- | --- | --- |
| `micro` | `0.18–0.26s` | Hover, arrow shift, underline, focus |
| `reveal` | `0.5–0.86s` | Heading blur reveals, subheadings, card titles |
| `scene` | `0.8–0.95s` | Hero name and section display headings |
| `counter` | `1.25s` | Stat count-up |
| `ambient` | `26s` | Rotating badge ring spin |
| `marquee` | `36–46s` | Disciplines band (36s) and Contact film strip (46s) |

### Easing

- Default: `power2.out` / `power3.out`
- Heading reveals: `power3.out`
- Counters: `power2.out`
- Magnetic CTA quickTo: `power3.out` (0.45s settle)
- Marquee: `linear` infinite
- Scroll scrub: `linear` (`scrub: true`)
- CSS hovers: `cubic-bezier(0.22, 1, 0.36, 1)` or `ease`
- **Never:** `back`, `elastic`, `bounce`, or spring overshoot

### Per-heading reveal values

| Heading | Trigger | Duration | Stagger | y | blur |
| --- | --- | --- | --- | --- | --- |
| Hero name | on mount, delay `0.16s` | `0.92s` | `0.026s` | `26` | `12px` |
| About `h2` | heading `top 84%`, once | `0.82s` | `0.016s` | `22` | `10px` |
| Skills chapter `h2` | heading `top 85%`, once | `0.78s` | `0.014s` | `20` | `9px` |
| Projects `h2` | heading `top 84%`, once | `0.86s` | `0.018s` | `24` | `10px` |
| Project card `h3` | title `top 94%`, once | `0.6s` | `0.012s` | `14` | `6px` |
| Contact `h2` | heading `top 82%`, once | `0.9s` | `0.02s` | `24` | `10px` |
| Contact subheadings | each title `top 94%`, once | `0.5s` | `0.02s` | `10` | `5px` |

Total heading sequence stays short; the heading is fully sharp and settled within ~1.2–1.6s of entering. Content is never delayed behind it.

---

## 4. Section choreography

All GSAP setup lives in each section's `useGSAP` scoped to its ref, gated behind `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", ...)`, with `mm.revert()` and helper cleanups returned on unmount.

### Hero — entrance

1. Name `h1` blur-reveals: letters start `opacity: 0`, `y: 26`, `filter: blur(12px)` and settle sharp at their final position (`delay 0.16`, `0.92s`, `stagger 0.026`, `clearProps`). This is the only load animation.
2. Lead “I am”, intro paragraph, buttons, portrait composition and marquee are visible immediately (no fade-up/clip-path entrance).
3. “View my work” outlined button uses `useMagnetic` (strength `0.3`, max `12px`, `quickTo` 0.45s, fine pointer + no-preference only); resets on pointer leave/blur; kills tweens on unmount. Does not move layout.
4. Hero portrait composition: enlarged full-colour cutout portrait standing directly on the cream canvas; a single static inline SVG (`viewBox="0 0 600 600"`, `z-index: 0`) inside the square portrait figure draws one path only: `.graphicField` (solid `ink-950`, `d="M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z"`). The single smooth quadratic horizon enters from the lower-left and rises to a low, trimmed crest on the right (rim `y=529.94` at `x=0`, `y=377.91` at `x=553`, `y=371.46` at `x=600`; crest `y≈354.02` at `x≈875.70`; end `y=550` at `x=1800`), extends past the right viewport edge on desktop and 4K (`x=1800`) and runs down into the ink marquee (`y=2800`). It covers the entire portrait bottom fade (fade spans `y=540–600`). The portrait alone fades into the ink across its bottom 10%; the graphic is decorative (`aria-hidden`, `focusable="false"`), has no pointer events, no text, no extra shapes and no animation. The rotating circular badge is anchored to the portrait's bottom-left (`z-index: 2`) above the portrait (`z-index: 1`), overlapping the shoulder/ink sweep; copy carries `z-index: 2` as an overlap safeguard. No container card and no pointer parallax.
5. Full-bleed disciplines marquee (`band` variant, 36s) sits at the bottom edge: Web Development, Visual Design, Video Editing, AI Filmmaking, Creative Technologist separated by four-point star marks, alternating bold sans and Instrument Serif italic. No manual control; pauses offscreen.

### About

- Heading `h2` blur-reveals on scroll (see table).
- Lead, headline text, body paragraph, stat labels, brain and logo medallions are visible immediately; no entrance tweens or fade-ups.
- Tool Orbit (`components/artifacts/ToolOrbit.tsx` + `.module.css`) — the section's single motion idea, pure CSS keyframes (no GSAP timeline, no WebGL):
  - Static layers: owner-supplied brain (`about-brain-monochrome.webp`, `z-index: 0`, `width: 56%`; `53%` ≤ 1279px, `52%` ≤ 639px) with soft `drop-shadow`; the halftone print screen is baked into the WebP pixels (no CSS overlay), a tone-aware 28° AM dot grid (9.5px pitch at the 878×763 intrinsic size) whose dot radius follows local darkness so highlights stay clean and folds deepen; single hairline ring `1px solid rgba(23,20,18,.24)` on a `38%` radius (`--orbit-inset: 12%`, shared with the track).
  - Track `.track`: positioned inset `12%`, rotates `0 → 360deg` clockwise, `88s linear infinite`, `transform-origin: 50% 50%`.
  - Tokens: each `.anchor` sits at its evenly spaced `--angle` (`(index + 0.5) × 360 / count`, so no mark sits dead top/bottom in the initial frame); `.token` is pinned at the top of the ring (`top: 0; left: 50%`) and counter-rotates from `rotate(var(--counter-start))` to `rotate(var(--counter-end))` (`-angle → -angle - 360deg`) over the same `88s linear infinite`, so medallions stay upright and complete exactly one opposite turn per orbit.
  - Medallions: 14 tokens in `src/data/tools.ts` (Development: JS, React, Node, Next, Docker, MongoDB; Editing: Premiere Pro, After Effects, Blender; Designing: Lightroom, Photoshop, Illustrator; Others: Claude, GPT). Each is a borderless circular `var(--cream-200)` medallion (halo masks the ring hairline) holding a single-colour ink (`var(--ink-900)`) logo at `58%` size, rendered inline by `components/artifacts/ToolLogos.tsx` from 24×24 Simple Icons paths (`fill: currentColor`); GPT uses the OpenAI knot mark. No visible text labels and no brand colours; unmapped future tools get a neutral four-point fallback mark.
  - Offscreen pause: `IntersectionObserver` (`rootMargin: 160px 0px`) sets `data-offscreen`; `.orbit[data-offscreen="true"]` pauses both track and token animations (`animation-play-state: paused`). No manual pause control.
  - Responsive: medallions `--token-size: 2.5rem` base, `2.25rem` at 640–899px, `clamp(1.8rem, 1.5rem + 1.5vw, 2.1rem)` at ≤ 639px (28.8px at 320px → 33.6px at 639px); ≤ 639px the stage is full-bleed (`About.module.css` negative gutter margin).
  - Accessibility: orbit `role="group" aria-label="Tool logos orbiting a halftone brain"`; brain `alt="Monochrome ink illustration of a human brain with a retro halftone dot texture"`; sr-only paragraph lists all families/tools; token track, logos and ring `aria-hidden="true"`.
- Stats: numeric stat values count up once when the stat row reaches `top 88%` (`1.25s`, `power2.out`, prefix/suffix/padding preserved). `∞` is left as static text. Each `<dd>` carries `aria-label` with the final value and restores the raw text on completion, so assistive tech never hears intermediate digits. No entrance fade on the stats.

### Skills — four isolated chapters

- Four alternating chapters (`Web Development`, `Visual Design`, `Video Editing`, `AI Filmmaking`), each with serif lead + bold focus word, body and three capability rows. DOM order equals copy → visual; visual order alternates via CSS grid. Web Development renders the code-built `DevTerminal` figure; Visual Design renders the code-built monochrome `DesignSpecimen` motion-design workspace; the remaining two (Video Editing, AI Filmmaking) render one straight landscape colour plate each.
- Chapter isolation / spacing (`Skills.module.css`): desktop `≥ 900px` — each chapter is a viewport-scale row (`min-height: calc(100svh - var(--header-h) - 7rem)`, grid `align-items: center`, `padding-block: clamp(1.5rem, 4vh, 3.25rem)` with first top / last bottom reset) and `scroll-margin-top: calc(var(--header-h) + 5.65rem)`, so anchoring a chapter lands its copy + figure centered below the sticky index with neighbouring chapter content out of view. Stacked `≤ 899px` — single column with `row-gap: clamp(2rem, 5vw, 2.75rem)`, `padding-top: clamp(3.25rem, 10vw, 5rem)`, `padding-bottom: clamp(5.5rem, 12vw, 6.5rem)` (first top / last bottom reset), chapter `scroll-margin-top: calc(var(--header-h) + 1.25rem)`; non-last bottom padding is always ≥ the `84px` anchor offset, so the previous chapter's content ends above the viewport when the next chapter is anchored.
- Chapter index `nav[aria-label="Skill chapters"]`: equal columns of number + label with a 2px oxblood underline that transitions in on the active link.
  - Desktop `≥ 900px`: sticky at `top: var(--header-h)` with a cream background extended across the gutters; `::before` paints an opaque `cream-200` backdrop with `box-shadow: 0 calc(-1 * var(--header-h)) 0 0 var(--cream-200)` so the header-height band above the index is also covered (hides previous chapter tails while the header is auto-hidden). Four columns.
  - Mobile `< 900px`: static grid in flow (2 columns ≤ 639px); no sticky backdrop; anchor landings rely on the ≥ 84px bottom padding above.
  - Active chapter is driven by a passive scroll listener + `requestAnimationFrame` (line = `innerHeight * 0.42`; last chapter whose top has passed the line) with click-time `setActiveChapter` and `aria-current="location"`. Listener and pending frame are cleaned up.
- Each chapter heading `h2` blur-reveals on scroll.
- **Web Development `DevTerminal`** (`components/artifacts/DevTerminal.tsx` + `.module.css`): straight rounded `ink-950` window (12px radius; system monospace only inside this artifact; `ink-900` title bar with three warm dots and `~/web-development`). The transcript uses only the confirmed stack from `src/data/skills.ts` — 3 command lines (`$ stack frontend`, `$ stack backend`, `$ stack systems`) + 4 output lines (`React · Tailwind · GSAP`; `Node.js · Express · MongoDB`; `REST APIs · integrations`; `scalable architecture`) = 141 character spans (`[data-terminal-char]`).
  - One GSAP timeline with ScrollTrigger `scrub: 0.35`, created inside `useGSAP` + `gsap.matchMedia()` conditions (`reduceMotion: "(prefers-reduced-motion: reduce)"`, `desktop: "(min-width: 900px)"`, `mobile: "(max-width: 899.98px)"`). Desktop start `top 85%`, end `top 22%`; mobile start `top 88%`, end `bottom 66%`.
  - Timing: chars start hidden (`autoAlpha: 0`); each `timeline.set(char, { autoAlpha: 1 }, time)` at `0.055s` steps, plus `0.26s` after a command line, `0.08s` after an intermediate output line, `0.36s` after the final output line, and a `0.08s` trailing hold; timeline starts at `0.05s`.
  - Caret: absolute `cream-100` bar (`0.56em` wide) inside the relative body; binary-searches cached char times for the last typed char and positions itself at `charRect.right - bodyRect.left + 1px`, `charRect.top - bodyRect.top - charRect.height * 0.06`, height `charRect.height * 1.12`. Updated in `onUpdate` and `onRefresh` (desktop resize / breakpoint changes realign it); hidden (`opacity: 0`) before the first char, visible from the first char through the completed final frame.
  - Scroll back reverses typing (scrubbed timeline). Cleanup calls `mm.revert()` and removes inline `opacity`/`transform`/`height` from the caret inside both the matchMedia cleanup and the `useGSAP` return.
  - Reduced motion / no-JS: the callback returns before hiding chars and CSS sets `.caret { display: none }`; SSR HTML shows the complete transcript immediately. Accessibility: the wrapper is one `figure role="img"` with an `aria-label` listing the typed stack; the inner window is `aria-hidden="true"` and contains no focusable elements.
  - Sizing: `container-type: inline-size` drives fluid system-mono font size/padding (`clamp` + `cqw`); aspect 5:4 ≥ 900px, 16:10 ≤ 899px, auto height ≤ 639px (transcript laid out from first paint, so typing causes zero layout shift). Chrome styling note: this is a straight seated artifact, not a floating/tilted code window or glass card.
- **Visual Design `DesignSpecimen`** (`components/artifacts/DesignSpecimen.tsx` + `.module.css`): straight rounded `cream-300` frame (`--radius-media` 12px, soft shadow, `overflow: hidden`, `container-type: inline-size`, `isolation: isolate`) framing a **monochrome** motion-design workspace illustration built from HTML/CSS and decorative inline SVG (no raster image, canvas, monospace or new font; no oxblood/sand accents inside the specimen). Copy/capabilities remain the truthful `src/data/skills.ts` content above.
  - Scene parts: quiet dot-grid mat (`stage::before`, 9% ink dots at `clamp(11px, 2.5cqw, 24px)` pitch, radially masked) + 1px inner inset hairline (`stage::after`); `cream-50` vertical tool rail (top 8.4cqw / left 5cqw; pointer, pen, `T`, frame; active tool solid `ink-950` circle + `cream-50` glyph, idle `ink-500`); dark `ink-950` rounded artboard (top 8.4cqw, left 12.2cqw, width 47cqw, height `--design-panel-h: 47.94cqw`, `--design-radius: clamp(10px, 1.5cqw, 18px)`) with radial sheen (`ink-800 → ink-950 58%`), 1px 7% cream inset hairline and top-right concentric hairline ring (36cqw, inner ring inset 11%); separate `.artboardShadow` layer behind the clipped `.artboardClip`; oversized `Aa` (`29.5cqw`, line-height 0.74): Inter 800 `A` `cream-50` + Instrument Serif italic `a` `cream-200` (`margin-left: -0.075em`); cream hairline selection box (72% `cream-50`, 0.45cqw radius, inset -2.6/-2.1/-2.2/-2.2cqw) with four solid `cream-50` square handles (`clamp(6px, 1.25cqw, 11px)`, 0.22cqw radius); `cream-50` inspector panel (top 8.4cqw, left 62.6cqw, width 32.2cqw, height `--design-panel-h`) holding a `cream-100` easing-graph card (SVG `viewBox="0 0 100 64"`, `overflow: visible`; hairline grid; handle lines `M8 53 L24 53` / `M92 11 L32 11` at 0.7px 48% ink; cubic curve `M8 53 C24 53 32 11 92 11` at 1.3px `ink-950` round caps; ink anchor rects `3.2×3.2` at `6.4,51.4` / `90.4,9.4`; `cream-50`/ink control circles r 1.8 at `24,53` / `32,11`; four-part pen nib `band/body/dot/slit` parked at `transform="translate(92 11)"`), hairline rule, three layer rows (active first row `ink-950` with cream thumb/track/bar/dot; inactive `cream-100` with ink bars at 54% / 68% / 42%), hairline rule, pill tone tray (`cream-100`) of four monochrome swatches (`#121010`, `#3A3632`, `#8A827A`, `#E4DAD0`); lower-left `● Inter / Instrument Serif` caption (bottom 4.4cqw, left 5.2cqw, Inter 500 `ink-500`, `ink-900` dot); one macOS-style `ink-950` pointer arrow with `cream-50` outline (`viewBox="0 0 17 24"`, rest top 46.8cqw, left 54.8cqw, width `clamp(1.35rem, 5.4cqw, 3.1rem)`, `transform-origin: 24% 18%`, tip hotspot `(4, 4.2)`) inside a full-stage `cursorTrack` layer, positioned in stage percentages measured once from the resting layout's hotspot.
  - One scrubbed GSAP timeline inside `useGSAP` + `gsap.matchMedia()` conditions (`reduceMotion: "(prefers-reduced-motion: reduce)"`, `desktop: "(min-width: 900px)"`, `tablet: "(min-width: 640px) and (max-width: 899.98px)"`, `mobile: "(max-width: 639.98px)"`); reduced-motion context returns before measuring or creating tweens. Trigger is the root figure; `start: "top 88%"` desktop / `"top 92%"` tablet+mobile, `end: "top 40%"` desktop / `"top 56%"` tablet+mobile, `scrub: 0.4`, timeline defaults `ease: "none"`, total length 1.60s.
  - Narrative phases (timeline seconds): **0.00–0.43** pointer enters at artboard top-left (`autoAlpha 0→1`, 0.16s `power2.out`), presses at 0.14 (scale 0.84, 0.045s `power1.in`), drags to bottom-right (0.17–0.42 `power1.inOut`) while the artboard clip-path opens `inset(0% 100% 100% 0%) → inset(0%)` (0.17–0.42 `power1.inOut`), shadow fades in 0.38–0.48, release 0.43 (scale → 1, 0.085s `power2.out`); **0.48–0.76** pointer moves to the `T` tool (0.48–0.61), click at 0.61, tool highlight swaps 0.62–0.76 (pointer → idle, type → `ink-950`/`cream-50`); **0.67–0.98** pointer moves to the sans stamp point (0.67–0.79), click at 0.78, Inter `A` stamps in 0.78–0.98 (`yPercent 12→0`, `scale 0.9→1`, `power3.out`); **0.84–1.265** pointer moves to the serif stamp point (0.84–0.94), click at 0.94, serif `a` slides in 0.94–1.16 (`xPercent 34→0`, `power2.out`), selection box fades/scales 0.96–1.14 (`scale 0.95→1`), four handles pop 1.00 (stagger 0.035, `back.out(1.9)`); **1.02–1.515** pointer moves to the first layer row (1.02–1.15), click at 1.15, tool highlight returns to pointer 1.16–1.30, layer rows unfold 1.17–1.47 (`xPercent 16→0`, stagger 0.05, `power2.out`), tone dots pop 1.25 (stagger 0.035, `back.out(1.6)`), pointer returns to rest 1.26–1.42 (`power2.inOut`). **Parallel pen narrative 0.78–1.52**: pen cursor enters graph 0.78–0.94 (`x 102/y 56/autoAlpha 0` → `x 8/y 53/autoAlpha 1`), start anchor pops 0.92–1.08, handle lines draw (`strokeDashoffset: length → 0`, 0.14s `power2.out`) at 0.94 and 0.98, control circles pop at 1.04 (stagger 0.04, `back.out(1.8)`), easing curve draws 1.04–1.38 (0.34s `power1.inOut`) with `onUpdate: syncPen` placing the pen at `graphCurve.getPointAtLength((1 - dashoffset/length) * length)`, end anchor pops 1.36–1.52 (`back.out(1.8)`), 0.08s hold to 1.60. Reverse scroll reverses every phase.
  - Path measurement/pen: handle-line and curve lengths are measured once per matchMedia context with `getTotalLength()` and written inline as `strokeDasharray: "${length}px"`; `strokeDashoffset` tweens from length to 0 in path user units (`pathLength` and `vector-effect: non-scaling-stroke` are deliberately not used on `.graphHandle`/`.graphCurve`, so the scaled SVG renders the dash range correctly — 0.7px/48% ink handles, 1.3px ink curve). The pen position is written directly as `penCursor.style.transform = translate(xpx, ypx)` (not a GSAP tween) so cleanup clears it cleanly. ScrollTrigger `onRefresh` derives the pen from trigger progress (`raw = (progress * duration - 1.04) / 0.34`, `power1.inOut` easing) because scrubbed callbacks are suppressed when the timeline mounts already scrolled past; guarded by an `active` flag set false in cleanup.
  - Cleanup: inside the matchMedia callback, remove inline `stroke-dasharray`/`stroke-dashoffset` from all handle lines + curve, `penCursor.removeAttribute("style")` and reset `transform="translate(92 11)"`, return `() => mm.revert()` from `useGSAP`.
  - Reduced motion / no-JS: the timeline is never created; every scene part renders statically complete in its final layout (pointer active, artboard unclipped with shadow, `Aa` + selection + handles on, full graph with pen at `translate(92 11)`, layers + tones visible) with zero inline animation styles.
  - Sizing/responsive: `container-type: inline-size`; aspect 5:4 ≥ 900px, 4:3 at 640–899px, 1:1 at ≤ 639px; internal positioning/type/padding use `cqw` with `clamp()` floors. Desktop Visual Design is copy left / artifact right (chapter 3, odd child); ≤ 899px stacks copy then illustration. ≤ 639px sets `--design-panel-h: 58cqw`, rail/artboard/inspector top `14.5cqw` (left 4.5 / 13 / 64.3cqw, inspector width 31.5cqw), caption `bottom: 4.8cqw`, cursor rest `top: 57.6cqw / left: 55.5cqw`; verified 320–2560.
  - Accessibility: root `<figure role="img" aria-label="Monochrome motion-design workspace illustration: a pointer cursor drags out a dark artboard holding an oversized Aa type specimen in Inter and Instrument Serif, selected inside a bounding box with four corner handles; a vertical tool rail sits beside it; an inspector panel holds an easing graph whose bezier handles, anchor points and curve are drawn by a pen cursor, three stacked layer rows and four tonal swatches; a caption reads Inter / Instrument Serif.">`; inner stage `aria-hidden="true"`; zero focusable children; no manual motion controls.
- Remaining two plates (Video Editing, AI Filmmaking): each image scrubbed parallax `yPercent -4 → 4` at `scale 1.1` across its chapter, inside a rounded overflow-hidden figure.
- Remaining plate hover (non-touch): pointer move writes `--spot-x` / `--spot-y`; a soft radial `::after` spotlight fades in (`opacity` transition 420ms, `mix-blend-mode: soft-light`) and the photo warms toward full colour on hover. No tilt, no layout shift. `DevTerminal` and `DesignSpecimen` have no spotlight/parallax.

### Projects

- Intro `h2` (“My Projects”) blur-reveals on scroll; the intro paragraph renders immediately.
- Straight 16:10 landscape cards in a flat three-column grid (two columns tablet, one column mobile). No tilt, rotation or overlap.
- Each card `h3` title blur-reveals when its title approaches the viewport (`top 94%`, once); card body/subtitle/summary/meta and covers render immediately — no card fade-up, stagger or scale-in.
- Card hover (non-touch pointer): pointer spotlight on the cover media (`--spot-x` / `--spot-y`, soft-light radial overlay fading in) and cover image zooms gently to `scale 1.04` while lifting toward full colour. Index numerals tint oxblood.
- While project links are pending, a single honest note “Project links are coming soon.” closes the section; titles render as plain text, not dead links.

### Contact — the invitation

- Closing dark `ink-900` panel (`footer#contact`). Badge and headline render in cream; body `cream-300`; notes/bottom bar `grey-300`.
- Rotating dark-tone badge (text “Let's create something extraordinary ·”) spins via CSS `26s linear infinite`; hidden on `< 900px`; stops under reduced motion.
- Headline `h2` blur-reveals on scroll (serif “Let's Create Something” + bold sans “Extraordinary.”).
- Body sentence, Explore links and Connect socials render immediately.
- Subheadings `Explore` and `Connect` blur-reveal on approach (`top 94%`, once).
- Connect icons are circular 44px controls; pending socials render as disabled buttons with accessible “link coming soon” names and a single note.
- Film band: full-width `film` marquee (46s loop) showing three colour-graded city stills (`contact-film-01/02/03.webp`) in 3:2 rounded frames, duplicated for a seamless loop. No manual control; pauses offscreen; images are `alt=""` because the group is labelled and has an sr-only description.
- Bottom bar: copyright + “Designed & Developed with Passion.” + circular back-to-top button (`aria-label="Back to top"`) that calls `scrollTo("#top", { offset: 0 })`.
- Contact doubles as the closing footer; no separate footer animation.

### Header

- Transparent at top; scroll listener (`requestAnimationFrame`-throttled, passive) sets `data-scrolled` once `scrollY > 24` to show the translucent-white backdrop blur (`background: rgb(255 255 255 / 0.78)`, `backdrop-filter: blur(22px) saturate(1.25)`, `-webkit-` prefixed) and soft drop shadow (`box-shadow: 0 12px 32px rgb(23 20 18 / 0.12)`). There is no border/outline; drop shadow alone separates the bar from page content. While the mobile menu is open (`data-menu-open="true"`), background, box-shadow and backdrop-filter return to transparent/none. Under `prefers-reduced-transparency: reduce`, `[data-scrolled="true"]` falls back to opaque `cream-200` with no blur and keeps the drop shadow. The `background-color`/`box-shadow` transition is `260ms ease`; blur switches with the scrolled state rather than animating.
- Auto-hide: once the Hero has left the header line (`#hero` bottom `<= header.offsetHeight`), a downward scroll delta of `>= 4px` sets `data-hidden="true"` and slides the header above the viewport with `translateY(calc(-100% - 2px))` in `380ms cubic-bezier(0.22, 1, 0.36, 1)`. A hidden header is `inert`, `pointer-events: none` and offscreen, so nothing inside is clickable, tabbable or in the accessibility tree.
- Reveal: an upward scroll delta of `>= 4px`, or a non-touch pointer at `clientY <= 32px` (`TOP_REVEAL_ZONE`), clears `data-hidden` for the slide-in. Once visible, a pointer within the header height + `8px` keeps it shown; moving away re-hides it when still past the Hero with the last direction down. It also stays visible while keyboard focus is inside the header or the mobile menu is open, and is always visible within the Hero / at the top. Deep links or reloads mid-page start visible until the next downward scroll.
- Focus/pointer details: pointer clicks on nav/brand/Contact blur the clicked link (`event.detail > 0`), and a pointer-triggered menu close/navigation does not restore focus to the trigger, so the header can tuck away after navigating; Escape and keyboard link activation still return focus to the trigger (keeping the header present via focus-within). Touch pointer moves are ignored for reveal; scrolling up is the touch reveal path.
- Reduced motion: the global reduced-motion rule collapses transitions to `0.01ms`, so hide/reveal snaps instantly with no slide; all reveal/hide triggers still work.
- Active section underline follows a scroll-spy over `[data-section]` (About, Skills, Projects, Contact): line at 42% of viewport height picks the last section whose top has passed; at page bottom the last section (Contact) is forced active so tall viewports (e.g. 2560×1440) still highlight Contact. No nav link is active over the Hero. Sets `data-active` and `aria-current="location"`.
- Mobile menu (`≤ 900px`): cream full-screen overlay with a `320ms` fade/slide-in, oversized links, Contact in Instrument Serif italic, bottom line + outlined action. Locks body scroll, stops Lenis, focuses first link, traps Tab/Shift+Tab, closes on Escape, restores focus to trigger and restarts Lenis. Closes automatically on crossing to desktop breakpoint.

### Global primitives

- **ScrollProgress** (`layout.tsx`): fixed 3px oxblood bar at the very top (`z-index: 86`, `pointer-events: none`, `aria-hidden`), spans `scaleX(progress)` via `--progress` updated on rAF-throttled scroll/resize. No transition lag; reads exact document progress.
- **Marquee** (`role="group"` with `aria-label` + sr-only description):
  - Duplicated track groups (`aria-hidden="true"`) translate `0 → -50%` with `linear infinite` over `--marquee-duration`; `will-change: transform`.
  - Automatic pause: `IntersectionObserver` (`rootMargin: 160px 0px`) sets `data-offscreen`; offscreen sets `animation-play-state: paused` on the track. No manual pause control.
  - Reduced motion: single group only (`+ .group { display: none }`), groups wrap naturally, animation removed — a complete static row.
- **RotatingBadge**: circular SVG badge with text on a circular `<textPath>` and a four-point star center; `aria-hidden`. Ring rotates `26s linear infinite`; static under reduced motion. Used on Hero portrait (light) and Contact (dark).
- **ViewportAtmosphere** (`components/artifacts/ViewportAtmosphere.tsx`, rendered in `layout.tsx` after page children and before `GrainOverlay`): static server component, **no GSAP, listeners, observers, animation or transitions**. `.edgeBlur` (`position: fixed; z-index: 70; pointer-events: none; aria-hidden`) holds 8 spans — `top/bottom/left/right × wide/core` — each transparent with a mask gradient fading toward the centre and `backdrop-filter` (`wide: 3px`; `core: 7.5px` top, `6.25px` bottom, `7px` sides). Responsive bands: top wide `clamp(2.5rem, 6.5vh, 5rem)` / core `clamp(1rem, 2.25vh, 1.7rem)`; bottom wide `clamp(1.9rem, 5.25vh, 4rem)` / core `clamp(0.75rem, 1.65vh, 1.3rem)`; sides wide `clamp(1.65rem, 4vw, 5rem)` / core `clamp(0.6rem, 1.4vw, 1.45rem)`; wide masks fall from `0.76` opacity at 34% through `0.28` at 70% to transparent, core masks from `0.84`/`0.82` at 42–44% to transparent. It sits above page content, below header (`80`) and mobile menu (`75`), keeping fixed chrome crisp. `.vignette` (`position: fixed; z-index: 82; pointer-events: none; aria-hidden`) paints `radial-gradient(ellipse farthest-corner at 50% 46%, transparent 33%, rgb(23 20 18 / 0.05) 56%, rgb(23 20 18 / 0.12) 78%, rgb(18 16 16 / 0.235) 100%)` above header/menu but below `ScrollProgress` (`86`), grain (`90`) and skip link (`200`). Both layers are static under reduced motion; `@media (prefers-reduced-transparency: reduce)` hides `.edgeBlur` and sets vignette `opacity: 0.6`.

---

## 5. ScrollTrigger conventions

### Heading blur reveal (current standard)

```tsx
const heading = scope.current?.querySelector<HTMLElement>("[data-about-heading]");
if (heading) {
  cleanups.push(
    blurRevealHeading(heading, {
      scrollTrigger: { trigger: heading, start: "top 84%", once: true },
      duration: 0.82,
      stagger: 0.016,
      y: 22,
      blur: 10,
    }),
  );
}
```

Every animating section wraps per-section setup in `gsap.matchMedia()` gated on `(prefers-reduced-motion: no-preference)`, reverts it and runs helpers' cleanups on unmount.

### Parallax

```tsx
gsap.fromTo(
  image,
  { yPercent: -4, scale: 1.1 },
  {
    yPercent: 4,
    scale: 1.1,
    ease: "none",
    scrollTrigger: {
      trigger: chapter,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  },
);
```

### Counters

```tsx
gsap.to(counter, {
  value: target,
  duration: 1.25,
  ease: "power2.out",
  scrollTrigger: { trigger: statsRow, start: "top 88%", once: true },
  onUpdate: () => {
    element.textContent = `${prefix}${String(Math.round(counter.value)).padStart(pad, "0")}${suffix}`;
  },
  onComplete: () => {
    element.textContent = raw;
  },
});
```

The element keeps `aria-label={raw}` throughout so assistive tech reads the final value.

### Pinning / batching

- No pinned sections and no `ScrollTrigger.batch` in the current direction.
- If a future approved scene genuinely needs pinning, pin a dedicated stage on desktop only (`gsap.matchMedia`), always kill the trigger in cleanup, never pin the whole page, and never run more than one pinned section.

### Refresh

- Once after `document.fonts.ready` (provider).
- After layout-changing breakpoint changes (matchMedia handles re-init).
- Never on every image load or in a scroll handler.

---

## 6. SplitText conventions

Use only through `blurRevealHeading` for display headlines and card titles (`.tsx` headings already carry the data attributes).

```tsx
const split = SplitText.create(element, {
  type: "words,chars",
  wordsClass: "split-word",
  charsClass: "split-char",
  tag: "span",
  aria: "auto",
  autoSplit: false,
});
```

Rules:

- **Headings only.** Never split body copy, navigation, buttons, labels, capability rows or notes.
- Split into `words,chars` so lines can wrap naturally at word boundaries while chars animate individually; `.split-word` / `.split-char` are `display: inline-block` in `globals.css` (needed for transforms/filters). Headings use `padding-bottom` / negative margin where descenders need clearance from clipping companions.
- `aria: "auto"` labels the container and hides the decorative split spans; verify `aria-label` equals the heading's readable text (explicit `{" "}` between JSX spans prevents concatenated labels).
- `tag: "span"` keeps inline flow inside headings.
- Animate `opacity`, `y` and `filter: blur()` on chars; `clearProps: "filter,transform,opacity"` after completion so nothing stays promoted/transformed.
- Revert on cleanup and before re-splitting.
- Content is never hidden by CSS awaiting JS; the tween uses `fromTo` after mount within a scoped effect and reverts completely under reduced motion.
- Check line breaks at 360px and 1672px+; headings wrap at word level because words are the wrapping units.

---

## 7. Reduced motion

The reduced-motion experience is a **designed state**, not a broken page.

When `prefers-reduced-motion: reduce`:

- No Lenis (native scroll; anchor jumps are instant and honour `scroll-margin-top`).
- No heading splitting; zero `.split-char` nodes; headings are plain visible text.
- No ScrollTrigger tweens: no parallax, no counters (final stat values render immediately), no reveal animation.
- No terminal typing or DesignSpecimen scene timeline: `DevTerminal` renders the complete 141-character transcript statically; the caret is `display: none` and no chars are hidden or measured (no-JS SSR likewise shows the full transcript with the caret at CSS `opacity: 0`). `DesignSpecimen` skips the matchMedia callback before measuring path lengths or creating tweens, so the complete final monochrome workspace renders statically (pointer on the type tool's pointer slot, artboard unclipped, `Aa` + selection + handles, full easing graph with pen at `translate(92 11)`, layers + tones) with no inline dasharray/dashoffset/transform/opacity; no-JS shows the same complete scene.
- No magnetic movement (`matchMedia` skips setup); no spotlight dependency for understanding content.
- No marquee animation: single wrapped group, static.
- No Tool Orbit animation: `.track` and `.token` have `animation: none`, tokens rest upright at their solved angles; the baked halftone texture and ring stay static.
- No rotating badge spin: static ring.
- No pinning, idle float, auto-rotation, or WebGL canvas.
- Static viewport atmosphere (edge blur + vignette) stays visible and unchanged with no animation; under `prefers-reduced-transparency: reduce` the edge blur hides and the vignette softens to `opacity: 0.6`.
- Header/nav/underline/menu CSS transitions remain short user-initiated state feedback; mobile menu still opens/closes with focus management.
- Hover states still work (user-initiated).
- The page remains visually complete at every breakpoint.

Implementation patterns:

```tsx
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  // tweens, ScrollTriggers, pointer listeners
});
return () => mm.revert();
```

```ts
// pointer effects
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(pointer: fine)").matches;
if (reduce || !fine) return;
```

```css
@media (prefers-reduced-motion: reduce) {
  .ring { animation: none; }
  .track { animation: none; width: auto; flex-wrap: wrap; }
}
```

Always test with Playwright:

```js
const context = await browser.newContext({ reducedMotion: "reduce" });
```

---

## 8. Cleanup

Every client-side effect must clean up:

- `useGSAP` scope/context handles GSAP tweens and ScrollTriggers created inside it; also call `mm.revert()` and every `blurRevealHeading` cleanup (`tween.kill()` + `split.revert()`).
- Pointer listeners (spotlight, magnetic) removed on unmount.
- Kills tweens on the magnetic element on unmount.
- Remove scroll/resize, pointermove/pointerleave and blur listeners and cancel pending frames (Skills chapter spy, SiteHeader active/scrolled/hide/reveal, ScrollProgress).
- Disconnect `IntersectionObserver`s (Marquee offscreen pause, menu components).
- Destroy Lenis and remove the ticker callback (provider).
- Restore body overflow and Lenis start on mobile-menu close/unmount.
- `DevTerminal`: `mm.revert()` kills the scrubbed timeline/ScrollTrigger; remove inline `opacity`, `transform` and `height` from `[data-terminal-caret]` in both the matchMedia cleanup and the `useGSAP` return.
- `DesignSpecimen`: inside `gsap.matchMedia()`, the desktop/tablet/mobile branches share one scrubbed timeline; the callback sets an `active` flag false and returns a cleanup that removes inline `stroke-dasharray` and `stroke-dashoffset` from `[data-design-graph-handle]` and `[data-design-graph-curve]`, clears the pen's inline style (`penCursor.removeAttribute("style")`) and resets `transform="translate(92 11)"`; outer `useGSAP` returns `() => mm.revert()` killing the timeline/ScrollTrigger and reverting all tweened styles (transform/opacity/visibility/colors); no other listeners or observers. The pen's `onRefresh` placement is skipped once `active` is false so a refreshed (reverting) ScrollTrigger cannot re-apply `transform` to the pen after cleanup.
- No WebGL resources to dispose while canvas stays unmounted.

Checklist:

- [ ] No duplicate ScrollTriggers after resize or strict-mode double effects.
- [ ] No leftover inline `filter`/`transform`/`opacity` on split chars after reveal.
- [ ] No leftover inline `opacity`/`transform`/`height` on the DevTerminal caret; no duplicated typing ScrollTriggers after resize or strict-mode double effects.
- [ ] No leftover inline `transform`/`opacity`/`visibility` on DesignSpecimen scene parts (including the pen's inline `style` — must be cleared, leaving only its static `transform="translate(92 11)"`) and no leftover inline `stroke-dasharray`/`stroke-dashoffset` on `[data-design-graph-handle]` / `[data-design-graph-curve]`; no duplicated DesignSpecimen ScrollTriggers after resize, runtime reduced-motion toggle or strict-mode double effects.
- [ ] No orphaned pins, timers, observers or listeners.
- [ ] No console warnings on load (LCP warning only appears in dev under synthetic scripted scrolling; not in production).
- [ ] Reduced-motion mode renders complete final state with zero split chars/animations.

---

## 9. Performance

### Animation

- Headline blur runs only on small heading chars and clears after completion; never animate `filter: blur()` on large surfaces or body copy.
- Animate `transform`, `opacity`, and short-lived char `filter`; never layout properties.
- `DevTerminal` types by toggling `autoAlpha` on pre-rendered char spans in one scrubbed timeline (no reflow per char; layout is final from first paint); caret work is a binary search over cached times plus two `getBoundingClientRect` reads only on scroll updates/refresh.
- `DesignSpecimen` uses one scrubbed timeline animating transforms, opacity, tool highlight colours and SVG stroke-dashoffset in user units across its scene parts (pointer cursor track/press, artboard clip-path + shadow, tool rail highlight, `Aa` glyphs, selection + handles, layer rows, tone dots, pen cursor, graph start/end/control nodes, handle lines, easing curve); path lengths are measured once per breakpoint context via `getTotalLength()` and the pen position is computed in `onUpdate` via `getPointAtLength`, never per-frame layout reads; no layout properties are animated and the frame is fixed aspect so there is zero layout shift.
- `will-change: transform` only on marquee tracks and progress bar (continuous compositor effects); avoid persistent `will-change` on sections.
- Marquees and the About Tool Orbit pause automatically when offscreen (IntersectionObserver, 160px margin; orbit offscreen pauses both track and counter-rotating tokens via `data-offscreen`); when the document is hidden the browser automatically deprioritizes CSS animations.
- Text stays readable while headings focus in; no animation blocks interaction.
- No ticker beyond Lenis/GSAP's single ticker; pointer handlers are passive quickTo calls.
- Header hide/reveal only toggles `transform`/`pointer-events` with a passive `pointermove` check and one rAF-throttled scroll/resize listener; it adds no animation loop.
- Viewport atmosphere is static: 8 small fixed edge strips plus the fixed scrolled header glass bar (owner-requested, `rgb(255 255 255 / 0.78)` + `22px` blur) are the only `backdrop-filter` surfaces. Edge strips carry no fill or animation; the header is not a large-area animated blur (background transition only, blur not animated). All of them disable under reduced transparency (header falls back to opaque cream-200).

### WebGL

- None active in the current direction. Do not reintroduce a canvas without owner approval; if approved, follow the earlier rules: one canvas, DPR cap `[1, 1.5]`, no postprocessing, dynamic import, static fallback, dispose when far offscreen.

### Budgets

- Motion JS ≤ ~150KB gzipped (GSAP + Lenis + React glue).
- No Three.js chunk is loaded (packages unused).
- No long task > 200ms during load.
- 60fps on a standard laptop; stable on a mid-range phone.
- Lighthouse mobile performance ≥ 90 target (not yet measured — track in Phase 12).

---

## 10. Anti-patterns

Reject:

- A generic fade-up/slide-up entrance on every section as the motion idea; no entrance animation on body copy, buttons, stat rows, notes or cards (headings only).
- Clip-path wipes, scale-settle entrances or rotation entrances on media plates/cards.
- Letter-by-letter animation on body copy, navigation, labels or buttons; heading chars animate only through the blur-sharpen focus reveal (approved artifact exceptions: the Skills Web Development `DevTerminal` types its verified stack keywords inside that terminal, and the Visual Design `DesignSpecimen` scrubs its single monochrome workspace narrative timeline — pointer drags artboard, clicks type tool, stamps `Aa`, locks selection, clicks layer row while the pen cursor draws handles/controls/curve/end anchor — inside the fixed frame).
- Scroll-hijacking the entire page; pinned sections.
- Multiple stacked reveals with long delays; content hidden before JS runs.
- Infinite floating objects, decorative loops, orbit lines outside the approved About Tool Orbit, or unapproved marquee content.
- Marquees without an offscreen pause or reduced-motion static state.
- Parallax on body text; hover effects that move layout; cards that tilt or overlap.
- Autoplaying video with sound.
- Animations that replay every time the user scrolls up (`once: true` for reveals/counters).
- Motion that makes the reference composition unrecognisable.
- A 3D scene used to show off instead of serving the narrative.

---

## 11. Verification

Before marking motion complete:

- [x] Headings split into chars, start soft/low/transparent and settle sharp/in place/opaque; `aria-label` matches text; end state has no leftover inline styles.
- [x] Only headings animate as reveals; copy, buttons, cards, stats and plates have no entrance tweens.
- [x] Each scene has a distinct motion grammar (hero magnetic CTA + marquee, about tool orbit + counter, skills isolated chapters + sticky index + Development terminal typing + Visual Design monochrome workspace cursor-narrated build/draw + parallax + spotlight, projects spotlight, contact film strip).
- [x] Skills Web Development `DevTerminal` QA (23 Dec 2026): 141 truthful chars; 0 → 39 → 73 → 106 → 141 across scroll progress at 1440 (within ±1 at other viewports), monotonic and reversible via wheel/scroll; caret tracks active char on desktop/mobile/breakpoint resize and runtime reduced-motion toggle; full text static under reduced motion and no-JS; **1183 passed / 0 failed** (10 viewports 320–2560) + **26 / 0** dynamic resize/wheel/reduced-motion tests; `qa-no-toggle` ALL PASSED, header QA 256 / 0, atmosphere QA 1010 / 0 re-run on the production build.
- [x] Skills Visual Design `DesignSpecimen` QA (23 Dec 2026; rebuilt as monochrome cursor-narrated motion-design workspace 24 Dec 2026): straight `cream-300` workspace (no raster/canvas/monospace; decorative inline SVG only), monochrome-only colours inside the frame (cream/ink/grey tokens, no oxblood/sand accents), truthful ARIA description, tool rail/artboard/inspector containment, zero overlaps at 320px, graph endpoints/handles/pen parked at `(92,11)`, complete static scene under reduced motion/no-JS with zero inline animation styles, one scrubbed 1.60s timeline scrubbing forward/back across wheel + narrative phase samples, zero layout shift; **1928 passed / 0 failed** static suite (13 viewports 320–2560 + 6 reduced-motion + 4 no-JS) and **168 / 0** dynamic suite (Lenis wheel down/up, phase narrative checks for drag/clip, tool swap, `Aa` stamps, selection/handles, layer click/unfold, pen handle/control/curve/end-anchor states, desktop resize, 1440→1180→390→1440 breakpoint, runtime reduced-motion toggle/restore, cleanup, zero console errors); production regressions re-run (`qa-skills-isolation` 1762 / 0, `qa-dev-terminal` 1183 / 0, terminal dynamic 26 / 0, `qa-no-toggle` ALL PASSED, header QA 256 / 0, atmosphere QA 1010 / 0).
- [x] Skills chapter isolation QA (24 Dec 2026): clicking every chapter index link across 6 desktop viewports (1280×1080, 1920×1080, 1440×900, 1024×768, 900×800, 2560×1440) and 7 stacked viewports (899×800 → 320×568 + 844×390) lands the active chapter at its `scroll-margin-top`, updates `data-active`/`aria-current="location"` on only that link, keeps active copy/figure inside the viewport, hides every other chapter's content (desktop behind the sticky index + extended cream backdrop; stacked via bottom padding), verifies desktop min-height equals `100svh - header-h - 7rem`/sticky index pinning, scroll-spy activation at the 42% line and reduced-motion anchor navigation; **1762 passed / 0 failed**.
- [x] No animation blocks interaction; copy is readable immediately.
- [x] Marquees and Tool Orbit pause offscreen (no manual controls); badges/marquees/orbit static and complete under reduced motion; orbit QA passed 20 viewports × full 360° rotation + offscreen/reduced-motion checks (22 Dec 2026).
- [x] Reduced motion shows a complete page with zero split chars, static stats, no overflow.
- [x] Header auto-hides after Hero on downward scroll, reveals on upward scroll or near-top pointer, stays while focused/menu open, hidden state is inert/click-through, snaps under reduced motion, and shows the translucent-white backdrop-blur bar with drop shadow and no outline when scrolled (opaque cream fallback under reduced transparency; header QA 256 passed, 0 failed, 22 Dec 2026).
- [x] Resize does not duplicate splits or triggers; scroll-spy updates correctly including bottom of page on 2560×1440.
- [x] No horizontal overflow at 360, 390, 768, 1024, 1280, 1440, 1672, 1920, 2560.
- [x] All cleanup runs without console errors.
- [x] No WebGL canvas / Three.js chunk loaded; `pin-spacer` count is zero.
- [ ] 60fps profiling on a standard device and Lighthouse run with CLS/INP checks (Phase 12 pending).
- [x] The site is still beautiful with animation disabled.
