"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { skillChapters, skillPager } from "@/data/skills";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import { AiFilmmakingArt } from "./AiFilmmakingArt";
import { DevelopmentArt } from "./DevelopmentArt";
import { VideoEditingArt } from "./VideoEditingArt";
import { VisualDesignArt } from "./VisualDesignArt";

import styles from "./Skills.module.css";

const plateCaptions: Record<string, string> = {
  development: "Systems",
  "visual-design": "Form",
  "video-editing": "Sequence",
  "ai-filmmaking": "Atmosphere",
};

function ChapterArt({ id }: { id: string }) {
  if (id === "development") return <DevelopmentArt />;
  if (id === "visual-design") return <VisualDesignArt />;
  if (id === "video-editing") return <VideoEditingArt />;
  return <AiFilmmakingArt />;
}

export function Skills() {
  const scope = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(skillChapters[0].id);
  const { scrollTo } = useSmoothScroll();

  const activeIndex = Math.max(
    0,
    skillChapters.findIndex((chapter) => chapter.id === active),
  );

  useEffect(() => {
    const chapters = Array.from(
      scope.current?.querySelectorAll<HTMLElement>("[data-skill-scene]") ?? [],
    );
    if (!chapters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chapters = gsap.utils.toArray<HTMLElement>("[data-skill-scene]");

        chapters.forEach((chapter) => {
          const trigger = { trigger: chapter, start: "top 74%", once: true };

          gsap.from(chapter.querySelectorAll("[data-skill-line]"), {
            yPercent: 112,
            duration: 0.95,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: trigger,
          });

          gsap.from(chapter.querySelectorAll("[data-skill-fade]"), {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
            scrollTrigger: trigger,
          });

          const plate = chapter.querySelector<HTMLElement>("[data-skill-plate]");
          if (plate) {
            gsap.from(plate, {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 1.05,
              delay: 0.1,
              ease: "expo.out",
              scrollTrigger: trigger,
            });
          }

          const image = chapter.querySelector<HTMLElement>("[data-skill-image]");
          if (image) {
            gsap.fromTo(
              image,
              { yPercent: -5, scale: 1.12 },
              {
                yPercent: 5,
                scale: 1.12,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  const goToChapter = (id: string) => {
    const header = document.querySelector<HTMLElement>("header");
    const offset = -((header?.offsetHeight ?? 72) + 16);
    setActive(id);
    scrollTo(`#${id}`, { offset });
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
        <header className={styles.head}>
          <span className="label">02 / Skills &amp; Disciplines</span>
          <span className={styles.headRule} aria-hidden="true" />
          <span className="label">Four chapters</span>
        </header>

        <div className={styles.layout}>
          <nav className={styles.index} aria-label="Skill chapters">
            <div className={styles.indexInner}>
              <span className={styles.indexLabel}>Index</span>
              <ol className={styles.indexList}>
                {skillChapters.map((chapter) => {
                  const isActive = active === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <a
                        href={`#${chapter.id}`}
                        className={cn(styles.indexLink, isActive && styles.indexLinkActive)}
                        aria-current={isActive ? "true" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          goToChapter(chapter.id);
                        }}
                      >
                        <span className={styles.indexNum}>{chapter.index}</span>
                        <span>{chapter.navLabel}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <span className={styles.indexCount}>
                <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> / {skillPager.total}
              </span>
            </div>
          </nav>

          <div className={styles.chapters}>
            {skillChapters.map((chapter) => (
              <article
                key={chapter.id}
                id={chapter.id}
                className={styles.chapter}
                data-skill-scene
                aria-labelledby={`${chapter.id}-title`}
              >
                <div className={styles.chapterMeta} data-skill-fade>
                  <span className={styles.chapterIndex}>{chapter.index}</span>
                  <span className={styles.chapterRule} aria-hidden="true" />
                  <span className="label">{chapter.kicker}</span>
                </div>

                <h2 id={`${chapter.id}-title`} className={styles.headline}>
                  <span className={styles.mask}>
                    <span className={cn("displaySans", styles.line)} data-skill-line>
                      {chapter.displaySans}
                    </span>
                  </span>
                  <span className={cn(styles.mask, styles.maskSerif)}>
                    <span className={cn("displaySerif", styles.line)} data-skill-line>
                      {chapter.displaySerif}
                    </span>
                  </span>
                </h2>

                <div className={styles.chapterGrid}>
                  <div className={styles.copy}>
                    <p className={styles.body} data-skill-fade>
                      {chapter.body}
                    </p>

                    <ul
                      className={styles.capabilities}
                      aria-label={`${chapter.navLabel} capabilities`}
                      data-skill-fade
                    >
                      {chapter.capabilities.map((capability, index) => (
                        <li className={styles.capability} key={capability.title}>
                          <span className={styles.capabilityNum}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className={styles.capabilityTitle}>{capability.title}</span>
                          <span className={styles.capabilityDetail}>{capability.detail}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      className={cn("text-link", styles.cta)}
                      href="#work"
                      onClick={(event) => {
                        event.preventDefault();
                        scrollTo("#work");
                      }}
                      data-skill-fade
                    >
                      {chapter.ctaLabel}
                      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>

                  <figure className={styles.plate}>
                    <div className={styles.plateMedia} data-skill-plate>
                      <ChapterArt id={chapter.id} />
                    </div>
                    <figcaption className={styles.plateCap} data-skill-fade>
                      <span>Fig. {chapter.index}</span>
                      <span>{plateCaptions[chapter.id]}</span>
                    </figcaption>
                  </figure>
                </div>

                <div className={styles.features} data-skill-fade>
                  {chapter.features.map((feature) => (
                    <div className={styles.feature} key={feature.title}>
                      <span className={styles.featureTitle}>{feature.title}</span>
                      <span className={styles.featureDetail}>{feature.detail}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
