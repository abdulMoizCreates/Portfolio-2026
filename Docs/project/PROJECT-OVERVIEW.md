# Project Overview — Portfolio 2026

**Owner:** Abdul Moiz  
**Role:** Creative Technologist  
**Project:** Personal portfolio website  
**Primary surface:** Single-page cinematic editorial portfolio  
**Status:** Implemented (editorial portfolio + creative/motion pass); current state tracked in `Docs/project/DESIGN-SYSTEM.md` and `Docs/project/DEVELOPMENT-ROADMAP.md`

---

## 1. Why this project exists

The portfolio must do more than list skills. It must make a prospective client, collaborator, or employer feel that Abdul Moiz operates at the intersection of **engineering, visual design, film, and AI** — and that he can carry an idea from logic to a finished, emotionally resonant experience.

The website itself is the proof. Its typography, pacing, imagery, interactions, and performance must demonstrate the same craft it claims.

### Primary goals

1. Present Abdul Moiz as a **Creative Technologist**, not a generic web developer.
2. Show real work and real capabilities without invented claims.
3. Create a memorable, premium first impression within three seconds.
4. Guide visitors through a clear narrative: who he is → what he can do → what he has made → how to reach him.
5. Make the experience usable on a phone, fast on an ordinary laptop, and accessible with a keyboard.
6. Remain maintainable: typed content, modular sections, documented conventions.

### Non-goals

- No backend, database, authentication, CMS, or admin panel.
- No blog/journal implementation in this phase.
- No e-commerce or client portal.
- No deployment or publishing without owner approval.
- No generative portrait or invented project imagery.
- No second design language for sub-pages; this is one composed experience.

---

## 2. Concept

### “A portfolio in chapters”

The site is structured like a short editorial film. Each section is a **scene** with a distinct composition, but all scenes share one typographic system, one palette, and one grid. The visitor scrolls through chapters rather than down a stack of cards.

Working chapter order (current implementation):

1. **Hero — The introduction.** Oversized mixed name, full-colour cutout portrait with a single curved `ink-950` horizon path rising from lower-left to right behind its lower-right covering the entire bottom fade and flowing into the marquee (no container card), rotating badge, positioning, and a full-bleed disciplines marquee.
2. **About — The mind.** Editorial statement, personal story, a monochrome halftone brain orbited by upright monochrome tool-logo medallions in a single hairline ring (88s clockwise orbit, offscreen-paused, static under reduced motion), and verified stats.
3. **Skills — The craft.** Four chapters: Web Development, Visual Design, Video Editing, AI Filmmaking, each isolated one-per-screen with its own composition and one scroll-driven motion idea under a sticky chapter index. Web Development pairs copy with a warm-ink terminal window (`ink-950`) whose verified stack keywords type in on scroll. Visual Design pairs copy with a code-built **monochrome** motion-design workspace (`DesignSpecimen`: quiet dot-grid `cream-300` mat, `cream-50` tool rail with an `ink-950` active-tool circle, dark `ink-950` rounded artboard with subtle sheen and concentric hairline ring holding oversized Inter `A` + Instrument Serif italic `a` inside a cream hairline selection box with four solid cream handles, `cream-50` inspector with an easing graph drawn by a pen nib, three layer rows, four monochrome tone swatches and the `● Inter / Instrument Serif` caption) built by a scroll-parallel cursor narrative: the pointer drags the artboard open, clicks the type tool, stamps `Aa`, locks the selection and clicks the layer row while the pen cursor draws the graph's handles, control points and curve. The remaining two chapters (Video Editing, AI Filmmaking) pair copy with straight graded colour plates carrying parallax and pointer spotlight.
4. **Projects — The proof.** Straight landscape cards in a flat grid of real work; project links pending owner-supplied URLs.
5. **Experience — The path.** Omitted unless confirmed content supports it; verified education/training would fold into About.
6. **Contact / Footer — The invitation.** A dark ink closing statement with real contact actions, film-still marquee and a calm bottom bar.

### Narrative tension

The visual story moves from **cream paper to warm photography to dark ink**:

- Hero: cream paper, oversized ink type, a single curved `ink-950` horizon sweep rising from lower-left to right behind the full-colour cutout portrait's lower-right, covering its whole bottom fade on ink and flowing into the marquee.
- Across every chapter, a static viewport atmosphere — soft peripheral edge blur under fixed chrome plus a warm ink radial vignette — acts like a lens frame, giving depth at the screen perimeter while keeping type crisp in the reading area.
- About: essayistic type paired with a warm-ink halftone brain and a slow orbit of monochrome tool-logo medallions; Skills: essayistic type paired with a warm-ink terminal artifact (`DevTerminal`) for Web Development, a restrained monochrome motion-design workspace illustration (`DesignSpecimen`, built from CSS + decorative inline SVG, cream/ink/grey only) for Visual Design, and graded colour photography (that warms on interaction) for Video Editing and AI Filmmaking.
- Projects: the work itself in a calm, straight editorial grid.
- Contact: full dark ink panel, cream type, oxblood/cream badge and a moving film strip.

This progression prevents the page from feeling like unrelated templates stitched together.

---

## 3. Target experience

### First impression

> “This is a designer who can build. This is a filmmaker who understands typography. This is not a template.”

### Emotional sequence

| Stage | Feeling | Design mechanism |
| --- | --- | --- |
| 0–3s | Intrigue, confidence | Oversized name, portrait, restrained motion, perfect spacing |
| 3–15s | Understanding | Clear positioning, editorial About, real story |
| 15–45s | Respect | Each skill act demonstrates craft through a different artifact |
| 45–75s | Trust | Real projects, clear categories, credible details |
| Closing | Invitation | Monumental contact statement, simple real links, strong footer |

### Audience

- Design studios and creative agencies looking for a hybrid creative engineer.
- Startups/founders needing product-minded web experiences.
- Film/video/AI creative teams needing visual storytelling and technical execution.
- Potential employers and collaborators.
- Peers who value craft and taste.

### Tone

Confident, warm, precise, a little cinematic. Never salesy, never desperate, never overloaded with buzzwords. Copy should be short, human, and specific.

---

## 4. The distinctive idea

Most developer portfolios use the same recipe: dark hero, gradient blob, project cards, skill bars. This portfolio deliberately uses a different recipe:

- **Printed-matter palette** — cream, ink, oxblood, sand, no digital gradients.
- **Typographic scale contrast** — massive grotesque words against intimate italic serif phrases.
- **Colour photography and restrained ornament** — full-colour portrait on oxblood, warm-ink halftone About brain, graded scene plates, a single hairline tool orbit ring, rotating typographic badges, disciplined marquees. No decorative glass panels (the scrolled header's frosted-white bar is the sole owner-approved glass surface), extra orbiting lines or chrome artifacts.
- **Section-specific staging** — each scene has a different spatial logic, while type, colour and motion language stay coherent.
- **Motion as editing** — heading-only blur-focus reveals, a slow offscreen-paused tool orbit, parallax plates, a sticky chapter index, offscreen-paused marquees and pointer spotlight craft; no generic fade-up soup.
- **No WebGL in the current direction** — everything is built with DOM/CSS/SVG through one GSAP + Lenis stack for performance and accessibility.

The result should feel like a portfolio that could belong to a small, taste-driven studio — except it belongs to one person.

---

## 5. Content strategy

### Principles

- Use only verified facts from the owner-supplied personal data (now mirrored in `src/data/profile.ts`; original `about.json` removed) and owner-provided material.
- Prefer specificity over adjectives. “Built a restaurant management system used by X” is stronger than “passionate about technology.”
- Keep body copy short. The visuals carry the emotion; the words carry the proof.
- Mark every unverified item. Never fill a gap with plausible fiction.
- Use sentence case for body; uppercase only for structural labels.
- The owner's typo (`creaive`) must not be copied into the site.

### Required copy blocks

- Hero: name, role label, one-sentence promise, CTA label, availability status.
- About: 2–3 paragraph story, interests, verified stats.
- Skills: four chapter titles, one-sentence descriptions, 3–4 capability rows per chapter, 3–4 proof points.
- Projects: title, category, one-line description, role, year, link, cover.
- Contact: invitation line, email, location/timezone, social links.
- Footer: navigation, social links, copyright.

### Voice

First person, direct, calm. Avoid “I am passionate about…” openers. Use concrete verbs: build, design, edit, direct, solve, ship.

---

## 6. Experience principles

1. **Clarity before spectacle.** Every animation must preserve reading order and never block content.
2. **One focal point per viewport.** Type, portrait, code stage, film strip, or project rail — not all at once.
3. **Physicality.** Objects have weight, shadows, and plausible light. Nothing floats for no reason.
4. **Responsive recomposition.** Mobile is a different composition, not a squeezed desktop.
5. **Accessible by default.** Keyboard, focus, contrast, reduced motion, semantic structure.
6. **Performance is design.** A janky premium site is not premium.
7. **Restraint.** When in doubt, remove an effect rather than add one.

---

## 7. Development strategy

### Phase order

1. **Foundation** — tokens, fonts, metadata, providers, header/footer shell.
2. **Hero** — highest visual risk; lock the art direction early.
3. **About** — establishes editorial density and the owner-directed brain + tool-orbit artifact.
4. **Skills** — four scenes, built and verified one at a time.
5. **Projects** — depends on real content and covers.
6. **Experience / Contact / Footer** — close the narrative.
7. **Motion polish** — after static fidelity.
8. **Responsive + accessibility + performance QA** — continuous, then final.
9. **Owner review** — screenshot walkthrough and change list.

### Engineering strategy

- Server components for static structure and content.
- Client components only where motion, pointer, scroll, or WebGL requires it.
- Typed content modules under `src/data`; no hardcoded personal facts inside JSX.
- CSS Modules for complex art-directed scenes; Tailwind utilities for layout/type; tokens in `globals.css`.
- One Lenis instance, one GSAP registration, one WebGL canvas.
- All assets local and inventoried.
- Build after every section; no accumulation of broken states.

### Review strategy

- Compare each section at 1672×941 against its reference.
- Capture 390px and 1440px screenshots for every scene.
- Run reduced-motion and keyboard checks before considering a scene complete.
- Record intentional deviations in `Docs/project/DEVELOPMENT-ROADMAP.md`.

---

## 8. Success criteria

### Visual

- The hero is striking without being chaotic.
- Each section is recognisably part of the same system but has its own composition.
- Typography and spacing feel deliberate at every breakpoint.
- No generic AI-portfolio tells (gradient blobs, repeated cards, tilted project stacks).
- The portrait is treated respectfully and remains recognisable.

### Functional

- All navigation works; no dead links.
- Project rail is usable with mouse, touch, and keyboard.
- Contact actions work (`mailto:`, social URLs).
- Mobile menu and filters are accessible.
- No horizontal overflow at 360px.

### Technical

- `npm run build` and `npm run lint` pass.
- Lighthouse mobile performance ≥90, accessibility ≥95 (target).
- LCP ≤2.5s, CLS ≤0.05, INP ≤200ms on a mid-range profile.
- Reduced motion produces a complete, beautiful page.
- No console errors or hydration warnings.

### Content

- Every personal claim is verified.
- Every project is real and owner-approved.
- No placeholder brand (`PEHNAVA`) or reference project is presented as fact.
- Copy is typo-free and consistent in voice.

---

## 9. Open decisions

These must be answered before the affected section is built:

1. Real projects and covers.
2. Contact email, social URLs, location/timezone.
3. About story and stat accuracy.
4. Experience/education content.
5. Navigation: Contact vs Journal.
6. Hero role label.
7. Portrait cutout or blend approval.
8. Licensed scene photography approval.
9. One Development chapter or a fifth Web Development chapter.
10. Contact/Footer split composition.

The audit (`Docs/project/PROJECT-AUDIT.md`) contains the full list and impact.
