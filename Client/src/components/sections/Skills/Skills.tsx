"use client";

import Image from "next/image";
import { useRef } from "react";

import { skillChapters } from "@/data/skills";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Skills.module.css";

const plates: Record<string, { src: string; alt: string }> = {
  development: {
    src: "/assets/scenes/ai-still-city.webp",
    alt: "Aerial view of a city skyline beside a lake at dusk",
  },
  "visual-design": {
    src: "/assets/scenes/visual-lily.webp",
    alt: "Hands holding a bouquet of pink roses and yellow flowers against a pink backdrop",
  },
  "video-editing": {
    src: "/assets/scenes/film-still-desert.webp",
    alt: "Layered mountain ridges fading into a peach sunrise haze",
  },
  "ai-filmmaking": {
    src: "/assets/scenes/ai-still-tree.webp",
    alt: "A sunlit path through a dense green forest",
  },
};

export function Skills() {
  const scope = useRef<HTMLElement>(null);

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
            stagger: 0.07,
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
          }
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="skills"
      className={styles.skills}
      data-section="skills"
      aria-label="Skills and disciplines"
    >
      <div className="container">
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
                <h2 id={`${chapter.id}-title`} className={styles.headline}>
                  <span className={styles.mask}>
                    <span className={cn("displaySerif", styles.lineLead)} data-skill-line>
                      {chapter.headlineLead}
                    </span>
                  </span>
                  <span className={cn(styles.mask, styles.maskFocus)}>
                    <span className={cn("displaySans", styles.lineFocus)} data-skill-line>
                      {chapter.headlineFocus}
                    </span>
                  </span>
                </h2>

                <p className={styles.body} data-skill-fade>
                  {chapter.body}
                </p>

                <ul
                  className={styles.capabilities}
                  aria-label={`${chapter.headlineFocus} capabilities`}
                  data-skill-fade
                >
                  {chapter.capabilities.map((capability) => (
                    <li className={styles.capability} key={capability.title}>
                      <span className={styles.capabilityTitle}>{capability.title}</span>
                      <span className={styles.capabilityDetail}>{capability.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <figure className={styles.plate} data-skill-plate>
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  sizes="(max-width: 899px) 92vw, 42vw"
                  className={styles.plateImg}
                  data-skill-image
                />
              </figure>
            </article>
          );
        })}
      </div>
    </section>
  );
}
