"use client";

import Image from "next/image";
import { useRef } from "react";

import { profile, stats } from "@/data/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./About.module.css";

export function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 72%",
          once: true,
        };

        gsap.from("[data-about-lead]", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-about-line]", {
          yPercent: 112,
          duration: 1,
          stagger: 0.09,
          delay: 0.05,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-about-copy]", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        const plate = scope.current?.querySelector<HTMLElement>("[data-about-plate]");
        if (plate) {
          gsap.from(plate, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.05,
            delay: 0.12,
            ease: "expo.out",
            scrollTrigger: trigger,
          });
        }

        const image = scope.current?.querySelector<HTMLElement>("[data-about-image]");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -4, scale: 1.1 },
            {
              yPercent: 4,
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        gsap.from("[data-about-stat]", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-stats]",
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="about"
      className={styles.about}
      data-section="about"
      aria-labelledby="about-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.copy}>
          <p className={styles.lead} data-about-lead>
            About me
          </p>

          <h2 id="about-title" className={styles.title}>
            <span className={styles.mask}>
              <span className={cn("displaySans", styles.titleSans)} data-about-line>
                {profile.aboutHeadline}
              </span>
            </span>
            <span className={cn(styles.mask, styles.maskSerif)}>
              <span className={cn("displaySerif", styles.titleSerif)} data-about-line>
                {profile.aboutHeadlineEmphasis}
              </span>
            </span>
          </h2>

          <p className={styles.body} data-about-copy>
            {profile.aboutBody}
          </p>
        </div>

        <figure className={styles.plate} data-about-plate>
          <Image
            src="/assets/scenes/about-monolith-02.webp"
            alt="Glass office towers reflected in one another under a heavy sky"
            fill
            sizes="(max-width: 899px) 92vw, 40vw"
            className={styles.plateImg}
            data-about-image
          />
        </figure>

        <dl className={styles.stats} data-about-stats>
          {stats.map((stat) => (
            <div className={styles.stat} key={stat.label} data-about-stat>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
