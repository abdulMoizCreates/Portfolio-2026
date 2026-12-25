# Conversation Context — Footer Motion and Placeholder Cleanup (25 Dec 2026)

## Objective

Owner asked to remove scroll-driven footer motion while keeping normal heading/text reveals, and to remove sample/placeholder images and visible placeholder content across the site for finalization.

## Decisions

- Contact footer keeps one-shot heading focus reveals when each heading approaches the viewport (`top 86%`), with no scrub or pin. Its dark rotating badge runs continuously on its own timeline.
- Removed the generic city film-strip marquee from Contact.
- Removed provisional Skills and old unused scene images. `VideoTimeline` and `FilmStoryboard` now use CSS-generated monochrome frame studies instead of sample footage.
- Kept the owner portrait, owner-supplied About brain and the three owner-approved project homepage covers.
- Removed the unconfirmed Munshi AI cover and obsolete unused RMS/HCM project covers from `public/assets/projects`.
- Project/social models now require confirmed live URLs; removed pending/dead-link UI and “coming soon” notes. Removed unused null email/location fields from the profile object; no email or location is displayed.

## Files changed

- `Client/src/components/sections/Contact/Contact.tsx`, `Contact.module.css`: removed pinned scrub scene and Contact film band; headings reveal once on approach; dark badge rotates independently; confirmed socials render as links.
- `Client/src/components/artifacts/VideoTimeline.tsx`, `.module.css`: replaced external photo thumbnails with CSS frame marks.
- `Client/src/components/artifacts/FilmStoryboard.tsx`, `.module.css`: removed sample stills and their scale animation; storyboard uses monochrome CSS frame studies.
- `Client/src/components/sections/Projects/Projects.tsx`, `Projects.module.css`: removed pending-link and empty-state placeholder branches; confirmed project titles always link to their live destinations.
- `Client/src/components/primitives/Marquee.tsx`, `.module.css`: removed the unused film variant/reverse props; Hero disciplines marquee remains.
- `Client/src/data/projects.ts`, `socials.ts`, `profile.ts`, `Client/src/types/content.ts`: removed obsolete pending statuses, nullable URLs and unused null profile fields.
- Deleted provisional scene images and unreferenced old project covers from `Client/public/assets/`; scene directory now contains only `about-brain-monochrome.webp`, and project directory contains only the three active covers.
- Updated `AGENTS.md`, `Docs/project/ANIMATION-GUIDELINES.md`, `ARCHITECTURE.md`, `ASSET-INVENTORY.md`, `DESIGN-SYSTEM.md`, `DEVELOPMENT-ROADMAP.md`, `PROJECT-OVERVIEW.md`, `PROJECT-RULES.md`, and `Docs/context/README.md`.

## Verification

- `npm run lint` — passed.
- `npx tsc --noEmit` — passed.
- `npm run build` — Next compilation passed; the Next.js TypeScript worker exits with `spawn EPERM`. Direct TypeScript check passes.
- `git diff --check` — passed (Git only reports LF-to-CRLF normalization notices).
- No Playwright visual/interaction run was performed.
- Source asset reference search confirms pages only load the owner portrait, owner brain, and the three live project covers.

## Remaining owner inputs / blockers

- Email, location/timezone and any additional “Others” productivity tools are unavailable; no placeholder text or fake destinations are rendered for them.
- Public media licence records and launch hardening (Lighthouse/axe, 200% zoom, 320px reflow, favicon/OG) remain open.

## Workflow notes

- Frontend-only changes. Removed files were unreferenced provisional or obsolete assets explicitly covered by the owner’s cleanup request.
