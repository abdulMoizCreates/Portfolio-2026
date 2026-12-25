"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

import { buildDesignSpecimen, DesignSpecimen } from "@/components/artifacts/DesignSpecimen";
import { buildDevTerminal, DevTerminal } from "@/components/artifacts/DevTerminal";
import { buildFilmStoryboard, FilmStoryboard } from "@/components/artifacts/FilmStoryboard";
import type { ArtifactScene } from "@/components/artifacts/scene";
import { buildVideoTimeline, VideoTimeline } from "@/components/artifacts/VideoTimeline";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { skillChapters } from "@/data/skills";
import { addHeadingScrub } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Skills.module.css";

const artifacts: Partial<Record<string, ComponentType>> = {
  development: DevTerminal,
  "visual-design": DesignSpecimen,
  "video-editing": VideoTimeline,
  "ai-filmmaking": FilmStoryboard,
};

const builders: Partial<Record<string, (root: HTMLElement) => ArtifactScene | null>> = {
  development: (root) => buildDevTerminal(root),
  "visual-design": (root) => buildDesignSpecimen(root),
  "video-editing": (root) => buildVideoTimeline(root),
  "ai-filmmaking": (root) => buildFilmStoryboard(root),
};

const HEADING = {
  at: 0,
  stagger: 0.016,
  y: 18,
  blur: 8,
  opacityFrom: 0.34,
};

export function Skills() {
  const scope = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState<string>(skillChapters[0].id);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>("[data-skill-scene]"),
    );
    if (!chapters.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.42;
      let current = chapters[0].id;

      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top <= line) {
          current = chapter.id;
        }
      }

      setActiveChapter(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: each chapter is one pinned stage under the sticky chapter
      // index. One scrubbed timeline per chapter drives the heading focus
      // pull and the artifact scene together, so every frame is tied to the
      // scroll position (forward down, reverse up).
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
        () => {
          const root = scope.current;
          if (!root) return;

          const headerH =
            document.querySelector<HTMLElement>("header")?.offsetHeight ?? 64;
          const nav = root.querySelector<HTMLElement>("nav");
          const chapterIndicator = nav?.querySelector<HTMLElement>(
            "[data-chapter-indicator]",
          );
          const cleanups: Array<() => void> = [];
          const chapters = Array.from(
            root.querySelectorAll<HTMLElement>("[data-skill-scene]"),
          );

          chapters.forEach((chapter, index) => {
            const figure = chapter.querySelector<HTMLElement>("figure");
            const heading = chapter.querySelector<HTMLElement>("[data-skill-heading]");
            const builder = builders[chapter.id];
            const scene = figure && builder ? builder(figure) : null;
            if (scene?.cleanup) cleanups.push(scene.cleanup);

            const timeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: chapter,
                start: () => `top ${headerH + 4 + (nav?.offsetHeight ?? 0)}px`,
                end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onRefresh: (self) => {
                  if (!scene?.sync) return;
                  const duration = self.animation?.duration() ?? timeline.duration();
                  scene.sync(self.progress * duration);
                },
                onUpdate: () => {
                  scene?.sync?.(timeline.time());
                },
              },
            });

            if (scene) {
              if (chapter.id === "visual-design") {
                // The type-tool clicks and Aa stamp play as a self-running
                // design sequence; the chapter heading keeps its scroll reveal.
                scene.timeline.play(0);
              } else {
                timeline.add(scene.timeline, 0);
              }
            }

            if (heading) {
              cleanups.push(
                addHeadingScrub(timeline, heading, {
                  ...HEADING,
                  duration: 0.9,
                }),
              );
            }

            if (chapterIndicator) {
              const duration = Math.max(timeline.duration(), 1);
              if (index === 0) {
                timeline.set(chapterIndicator, { xPercent: 0 }, 0);
              } else {
                timeline.fromTo(
                  chapterIndicator,
                  { xPercent: (index - 1) * 100 },
                  {
                    xPercent: index * 100,
                    duration,
                    ease: "none",
                    immediateRender: false,
                  },
                  0,
                );
              }
            }
          });

          return () => {
            cleanups.forEach((cleanup) => cleanup());
          };
        },
      );

      // Stacked layouts: the copy block pins while its heading sharpens, then
      // the artifact figure pins on its own while the full scene scrubs.
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 899.98px)",
        () => {
          const root = scope.current;
          if (!root) return;

          const cleanups: Array<() => void> = [];
          const chapters = Array.from(
            root.querySelectorAll<HTMLElement>("[data-skill-scene]"),
          );

          chapters.forEach((chapter) => {
            const copy = chapter.querySelector<HTMLElement>("[data-skill-copy]");
            const heading = chapter.querySelector<HTMLElement>("[data-skill-heading]");
            const figure = chapter.querySelector<HTMLElement>("figure");
            const builder = builders[chapter.id];

            if (copy && heading) {
              const copyTimeline = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: copy,
                  start: "top 96px",
                  end: () => `+=${Math.round(window.innerHeight * 0.42)}`,
                  scrub: true,
                  pin: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              });

              cleanups.push(
                addHeadingScrub(copyTimeline, heading, {
                  ...HEADING,
                  duration: 0.85,
                }),
              );
            }

            const scene = figure && builder ? builder(figure) : null;
            if (!figure || !scene) return;
            if (scene.cleanup) cleanups.push(scene.cleanup);

            if (chapter.id === "visual-design") {
              scene.timeline.play(0);
              return;
            }

            const figureTimeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: figure,
                start: "top 24%",
                end: () => `+=${Math.round(window.innerHeight * 0.75)}`,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onRefresh: (self) => {
                  if (!scene.sync) return;
                  const duration =
                    self.animation?.duration() ?? figureTimeline.duration();
                  scene.sync(self.progress * duration);
                },
                onUpdate: () => {
                  scene.sync?.(figureTimeline.time());
                },
              },
            });

            figureTimeline.add(scene.timeline, 0);
          });

          return () => {
            cleanups.forEach((cleanup) => cleanup());
          };
        },
      );

      return () => mm.revert();
    },
    { scope },
  );

  const goToChapter = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    setActiveChapter(id);

    const target = document.getElementById(id);
    if (!target) return;

    // Chapter scroll margins clear the fixed header and (on desktop) the
    // sticky chapter index; Lenis and the reduced-motion fallback both honour
    // CSS scroll-margin-top.
    scrollTo(target);
  };

  return (
    <section
      ref={scope}
      id="skills"
      className={styles.skills}
      data-section="skills"
      data-skills-pin
      aria-label="Skills and disciplines"
    >
      <div className="container">
        <nav className={styles.chapterNav} aria-label="Skill chapters">
          {skillChapters.map((chapter, index) => (
            <a
              key={chapter.id}
              className={styles.chapterLink}
              href={`#${chapter.id}`}
              data-active={activeChapter === chapter.id}
              aria-current={activeChapter === chapter.id ? "location" : undefined}
              onClick={(event) => goToChapter(event, chapter.id)}
            >
              <span className={styles.chapterNum} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.chapterLabel}>{chapter.label}</span>
            </a>
          ))}
          <span
            className={styles.chapterIndicator}
            aria-hidden="true"
            data-chapter-indicator
          />
        </nav>

        {skillChapters.map((chapter, index) => {
          const Artifact = artifacts[chapter.id];

          return (
            <article
              key={chapter.id}
              id={chapter.id}
              className={styles.chapter}
              data-skill-scene
              data-chapter-first={index === 0 ? "" : undefined}
              data-chapter-last={index === skillChapters.length - 1 ? "" : undefined}
              data-artifact-first={index % 2 === 1 ? "" : undefined}
              aria-labelledby={`${chapter.id}-title`}
            >
              <div className={styles.copy} data-skill-copy>
                <h2
                  id={`${chapter.id}-title`}
                  className={styles.headline}
                  data-skill-heading
                >
                  <span className={cn("displaySerif", styles.lineLead)}>
                    {chapter.headlineLead}
                  </span>{" "}
                  <span className={cn("displaySans", styles.lineFocus)}>
                    {chapter.headlineFocus}
                  </span>
                </h2>

                <p className={styles.body}>{chapter.body}</p>

                <ul
                  className={styles.capabilities}
                  aria-label={`${chapter.headlineFocus} capabilities`}
                >
                  {chapter.capabilities.map((capability) => (
                    <li className={styles.capability} key={capability.title}>
                      <span className={styles.capabilityTitle}>{capability.title}</span>
                      <span className={styles.capabilityDetail}>{capability.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {Artifact ? <Artifact /> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
