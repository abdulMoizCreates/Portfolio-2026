"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { DesignSpecimen } from "@/components/artifacts/DesignSpecimen";
import { DevTerminal } from "@/components/artifacts/DevTerminal";
import { VideoTimeline } from "@/components/artifacts/VideoTimeline";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { skillChapters } from "@/data/skills";
import type { SkillChapter } from "@/types/content";
import { blurRevealHeading } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Skills.module.css";

const plates: Partial<Record<SkillChapter["id"], { src: string; alt: string }>> = {
  "ai-filmmaking": {
    src: "/assets/scenes/ai-still-tree.webp",
    alt: "A sunlit path through a dense green forest",
  },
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
      const cleanups: Array<() => void> = [];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headings =
          scope.current?.querySelectorAll<HTMLElement>("[data-skill-heading]") ?? [];

        headings.forEach((heading) => {
          cleanups.push(
            blurRevealHeading(heading, {
              scrollTrigger: { trigger: heading, start: "top 85%", once: true },
              duration: 0.78,
              stagger: 0.014,
              y: 20,
              blur: 9,
            }),
          );
        });

        const chapters =
          scope.current?.querySelectorAll<HTMLElement>("[data-skill-scene]") ?? [];

        chapters.forEach((chapter) => {
          const image = chapter.querySelector<HTMLElement>("[data-skill-image]");
          if (!image) return;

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
        });
      });

      return () => {
        mm.revert();
        cleanups.forEach((cleanup) => cleanup());
      };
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

  const handleSpotlight = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section
      ref={scope}
      id="skills"
      className={styles.skills}
      data-section="skills"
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
        </nav>

        {skillChapters.map((chapter) => {
          const plate = plates[chapter.id];

          return (
            <article
              key={chapter.id}
              id={chapter.id}
              className={styles.chapter}
              data-skill-scene
              aria-labelledby={`${chapter.id}-title`}
            >
              <div className={styles.copy}>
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

              {chapter.id === "development" ? (
                <DevTerminal />
              ) : chapter.id === "visual-design" ? (
                <DesignSpecimen />
              ) : chapter.id === "video-editing" ? (
                <VideoTimeline />
              ) : plate ? (
                <figure className={styles.plate} onPointerMove={handleSpotlight}>
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    fill
                    sizes="(max-width: 899px) 92vw, 42vw"
                    className={styles.plateImg}
                    data-skill-image
                  />
                </figure>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
