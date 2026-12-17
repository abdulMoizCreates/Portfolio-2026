"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { interests, profile, stats } from "@/data/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./About.module.css";

export function About() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 72%",
          once: true,
        };

        gsap.from("[data-about-line]", {
          yPercent: 112,
          duration: 1,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-about-copy]", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-plate]", {
          clipPath: "inset(100% 0% 0% 0%)",
          y: 26,
          duration: 1.05,
          stagger: 0.12,
          delay: 0.12,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-plate] img", {
          scale: 1.1,
          duration: 1.35,
          stagger: 0.12,
          delay: 0.12,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-about-foot]", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-foot]",
            start: "top 84%",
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
        <div className={styles.head} data-about-copy>
          <span className="label">01 / {profile.aboutLabel}</span>
          <span className={styles.headRule} aria-hidden="true" />
        </div>

        <div className={styles.top}>
          <div className={styles.copy}>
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

            <a
              className={cn("text-link", styles.cta)}
              href="#skills"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#skills");
              }}
              data-about-copy
            >
              {profile.aboutCta}
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.plates} role="group" aria-label="Architectural studies">
            <figure className={styles.plate} data-plate>
              <div className={styles.plateMedia}>
                <Image
                  src="/assets/scenes/about-monolith-01.webp"
                  alt="Concrete architecture with repeating vertical forms"
                  fill
                  sizes="(max-width: 1023px) 42vw, 24vw"
                  className={styles.plateImg}
                />
              </div>
              <figcaption className={styles.plateCap}>
                <span>Fig. 01</span>
                <span>Structure</span>
              </figcaption>
            </figure>

            <figure className={cn(styles.plate, styles.plateOffset)} data-plate>
              <div className={styles.plateMedia}>
                <Image
                  src="/assets/scenes/about-monolith-02.webp"
                  alt="Modern building facade reaching into the sky"
                  fill
                  sizes="(max-width: 1023px) 36vw, 21vw"
                  className={styles.plateImg}
                />
              </div>
              <figcaption className={styles.plateCap}>
                <span>Fig. 02</span>
                <span>Perspective</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className={styles.foot} data-about-foot>
          <div className={styles.interests}>
            <h3 className="label">Interests</h3>
            <ol className={styles.interestList}>
              {interests.map((interest, index) => (
                <li className={styles.interest} key={interest.title}>
                  <span className={styles.interestNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.interestTitle}>{interest.title}</span>
                  <span className={styles.interestDetail}>{interest.detail}</span>
                </li>
              ))}
            </ol>
          </div>

          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
