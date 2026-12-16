"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type { SkillChapter } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Skills.module.css";

type SkillSceneProps = {
  chapter: SkillChapter;
  chapters: SkillChapter[];
  activeIndex: number;
  total: string;
  visual: ReactNode;
};

export function SkillScene({
  chapter,
  chapters,
  activeIndex,
  total,
  visual,
}: SkillSceneProps) {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  const previous: { id: string; label: string } =
    activeIndex === 0
      ? { id: "about", label: "About" }
      : {
          id: chapters[activeIndex - 1].id,
          label: chapters[activeIndex - 1].navLabel,
        };
  const next: { id: string; label: string } =
    activeIndex === chapters.length - 1
      ? { id: "work", label: "Projects" }
      : {
          id: chapters[activeIndex + 1].id,
          label: chapters[activeIndex + 1].navLabel,
        };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 70%",
          once: true,
        };

        gsap.from("[data-scene-header]", {
          y: 10,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-scene-copy]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.07,
          delay: 0.08,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-scene-line]", {
          yPercent: 112,
          duration: 0.95,
          stagger: 0.08,
          delay: 0.12,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-skill-item]", {
          y: 22,
          opacity: 0,
          scale: 0.985,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-feature]", {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          delay: 0.18,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-scene-rail-item]", {
          x: -10,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          delay: 0.12,
          ease: "power2.out",
          scrollTrigger: trigger,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <article
      ref={scope}
      id={chapter.id}
      className={styles.scene}
      data-tone={chapter.id}
      data-skill-scene
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className={styles.toneBandA} aria-hidden="true" />
      <div className={styles.toneBandB} aria-hidden="true" />

      <div className={`container ${styles.sceneInner}`}>
        <header className={styles.sceneHeader} data-scene-header>
          <span className={styles.sceneIndex}>
            {chapter.index} / {total}
          </span>
          <span className={styles.sceneName}>{chapter.navLabel}</span>
          <span className={styles.sceneMeta}>Design · Create · Inspire</span>
        </header>

        <div className={styles.sceneBody}>
          <aside className={styles.rail} aria-label="Skill chapters">
            <span className={styles.railCount}>
              {chapter.index} / {total}
            </span>
            <ol className={styles.railList}>
              {chapters.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(styles.railItem, index === activeIndex && styles.railItemActive)}
                  data-scene-rail-item
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollTo(`#${item.id}`);
                    }}
                  >
                    <span className={styles.railNumber}>{item.index}</span>
                    <span>{item.navLabel}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className={styles.copy}>
            <p className={styles.eyebrow} data-scene-copy>
              <span>{chapter.kicker}</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </p>

            <h2 id={`${chapter.id}-title`} className={styles.headline}>
              <span className={styles.headlineMask}>
                <span className={styles.headlineSans} data-scene-line>
                  {chapter.displaySans}
                </span>
              </span>
              <span className={styles.headlineSerif} data-scene-copy>
                {chapter.displaySerif}
              </span>
            </h2>

            <p className={styles.body} data-scene-copy>
              {chapter.body}
            </p>

            <a
              className={`pill-link ${styles.cta}`}
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#work");
              }}
              data-scene-copy
            >
              {chapter.ctaLabel}
              <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.visual} data-skill-visual>
            {visual}
          </div>
        </div>

        <div className={styles.sceneFooter}>
          <div className={styles.features}>
            {chapter.features.map((feature) => (
              <div className={styles.feature} key={feature.title} data-feature>
                <span className={styles.featureTitle}>{feature.title}</span>
                <span className={styles.featureDetail}>{feature.detail}</span>
              </div>
            ))}
          </div>

          <div className={styles.sceneBottom} data-scene-copy>
            <span className={styles.scrollNote}>Scroll to explore</span>
            <div className={styles.pager}>
              <span className={styles.pagerValue}>
                <strong>{chapter.index}</strong> / {total}
              </span>
              <button
                type="button"
                className={styles.pagerButton}
                aria-label={`Previous chapter: ${previous.label}`}
                onClick={() => scrollTo(`#${previous.id}`)}
              >
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.pagerButton}
                aria-label={`Next chapter: ${next.label}`}
                onClick={() => scrollTo(`#${next.id}`)}
              >
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
