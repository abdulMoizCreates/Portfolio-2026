"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Camera,
  Code2,
  PenTool,
  Play,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";

import { OrbitLine } from "@/components/primitives/OrbitLine";
import { Sparkle } from "@/components/primitives/Sparkle";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { interests, profile, stats } from "@/data/profile";
import type { Interest } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";

import styles from "./About.module.css";

const interestIcons: Record<Interest["icon"], LucideIcon> = {
  code: Code2,
  play: Play,
  pen: PenTool,
  camera: Camera,
};

export function About() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 74%",
          once: true,
        };

        gsap.from("[data-about-header]", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-about-copy]", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.06,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-monolith]", {
          y: 48,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-code-window]", {
          y: 24,
          opacity: 0,
          rotation: -1.6,
          duration: 0.9,
          delay: 0.24,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-code-line]", {
          y: 4,
          opacity: 0,
          duration: 0.28,
          stagger: 0.06,
          delay: 0.38,
          ease: "power2.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-rail-item]", {
          x: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          delay: 0.18,
          ease: "power3.out",
          scrollTrigger: trigger,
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
      <div className={styles.backdropBandA} aria-hidden="true" />
      <div className={styles.backdropBandB} aria-hidden="true" />
      <OrbitLine variant="hero" className={styles.orbit} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.headerRow} data-about-header>
          <p className={styles.kicker}>{profile.aboutLabel}</p>
          <span className={styles.headerLine} aria-hidden="true" />
        </div>

        <div className={styles.layout}>
          <div className={styles.copy}>
            <h2 id="about-title" className={styles.title} data-about-copy>
              <span className={styles.titleLine}>{profile.aboutHeadline}</span>
              <em>{profile.aboutHeadlineEmphasis}</em>
            </h2>

            <p className={styles.body} data-about-copy>
              {profile.aboutBody}
            </p>

            <a
              className={`pill-link ${styles.cta}`}
              href="#skills"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#skills");
              }}
              data-about-copy
            >
              {profile.aboutCta}
              <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <div className={styles.pager} data-about-copy>
              <span className={styles.pagerValue}>
                <strong>01</strong> / 02
              </span>
              <span className={styles.pagerRule} aria-hidden="true" />
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.monoliths} role="group" aria-label="Architectural studies">
              <figure className={styles.monolith} data-monolith>
                <Image
                  src="/assets/scenes/about-monolith-01.webp"
                  alt="Concrete architecture with repeating vertical forms"
                  fill
                  sizes="(max-width: 799px) 30vw, 16vw"
                  className={styles.monolithImage}
                />
              </figure>

              <figure className={styles.monolith} data-monolith>
                <Image
                  src="/assets/scenes/about-monolith-02.webp"
                  alt="Modern building facade reaching into the sky"
                  fill
                  sizes="(max-width: 799px) 38vw, 22vw"
                  className={styles.monolithImage}
                />
              </figure>

              <figure className={styles.monolith} data-monolith>
                <Image
                  src="/assets/scenes/about-monolith-03.webp"
                  alt="Glass and steel high-rise structure"
                  fill
                  sizes="(max-width: 799px) 30vw, 16vw"
                  className={styles.monolithImage}
                />
              </figure>
            </div>

            <Sparkle className={styles.sparkle} size={34} />

            <figure className={styles.treeCard} aria-hidden="true">
              <Image
                src="/assets/scenes/ai-still-tree.webp"
                alt=""
                fill
                sizes="(max-width: 1099px) 0px, 12vw"
                className={styles.treeImage}
              />
            </figure>

            <div className={styles.codeWindow} data-code-window>
              <div className={styles.codeBar}>
                <span className={styles.codeDot} aria-hidden="true" />
                <span className={styles.codeDot} aria-hidden="true" />
                <span className={styles.codeDot} aria-hidden="true" />
                <span className={styles.codeFile}>about.ts</span>
              </div>
              <div className={styles.codeBody} aria-label="A small code poem">
                <div className={styles.codeLine} data-code-line>
                  <span className={styles.codeKeyword}>const</span> dream ={" "}
                  <span className={styles.codeFn}>createImpact</span>();
                </div>
                <div className={styles.codeLine} data-code-line>
                  &nbsp;
                </div>
                <div className={styles.codeLine} data-code-line>
                  <span className={styles.codeKeyword}>while</span> (curiosity) {"{"}
                </div>
                <div className={styles.codeLine} data-code-line data-indent="1">
                  <span className={styles.codeFn}>learn</span>();
                </div>
                <div className={styles.codeLine} data-code-line data-indent="1">
                  <span className={styles.codeFn}>build</span>();
                </div>
                <div className={styles.codeLine} data-code-line>
                  {"}"}
                </div>
              </div>
            </div>
          </div>

          <aside className={styles.rail} aria-label="Interests and experience">
            <h2 className={styles.railTitle}>My Interests</h2>

            <div className={styles.interests}>
              {interests.map((interest) => {
                const Icon = interestIcons[interest.icon];
                return (
                  <div className={styles.interest} key={interest.title} data-rail-item>
                    <span className={styles.interestIcon} aria-hidden="true">
                      <Icon size={15} strokeWidth={1.4} />
                    </span>
                    <div>
                      <h3 className={styles.interestTitle}>{interest.title}</h3>
                      <p className={styles.interestDetail}>{interest.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.stats} data-rail-item>
              {stats.map((stat) => (
                <div className={styles.stat} key={stat.label}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
