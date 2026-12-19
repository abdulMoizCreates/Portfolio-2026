"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { Marquee } from "@/components/primitives/Marquee";
import { RotatingBadge } from "@/components/primitives/RotatingBadge";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { profile } from "@/data/profile";
import { skillChapters } from "@/data/skills";
import { useMagnetic } from "@/hooks/useMagnetic";
import { blurRevealHeading } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Hero.module.css";

const marqueeItems = [...skillChapters.map((chapter) => chapter.label), profile.role];

function StarMark() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 0c.62 6.72 4.66 10.76 12 12-7.34 1.24-11.38 5.28-12 12-.62-6.72-4.66-10.76-12-12C7.34 10.76 11.38 6.72 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const ctaRef = useMagnetic<HTMLAnchorElement>();
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const cleanups: Array<() => void> = [];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = scope.current?.querySelector<HTMLElement>("[data-hero-heading]");
        if (heading) {
          cleanups.push(
            blurRevealHeading(heading, {
              delay: 0.16,
              duration: 0.92,
              stagger: 0.026,
              y: 26,
              blur: 12,
            }),
          );
        }
      });

      return () => {
        mm.revert();
        cleanups.forEach((cleanup) => cleanup());
      };
    },
    { scope },
  );

  return (
    <section ref={scope} id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={cn("container", styles.inner)}>
        <div className={styles.copy}>
          <p className={styles.lead}>I am</p>

          <h1 id="hero-title" className={styles.name} data-hero-heading>
            <span className={styles.nameLine}>{profile.firstName}</span>{" "}
            <span className={styles.nameLine}>
              {profile.lastName}
              <span className={styles.dot} aria-hidden="true">
                .
              </span>
            </span>
          </h1>

          <p className={styles.intro}>{profile.heroIntro}</p>

          <div className={styles.actions}>
            <a
              ref={ctaRef}
              className="btn"
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#work");
              }}
            >
              View my work
              <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              className={styles.textLink}
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#contact");
              }}
            >
              Get in touch
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.portraitStage}>
          <figure className={styles.portraitFigure}>
            {/* Ink horizon: a curved field rising out of the marquee that
                spans the portrait's whole bottom fade and sweeps up behind
                its right side, traced by a fine interior arc. */}
            <svg
              className={styles.portraitGraphic}
              viewBox="0 0 600 600"
              aria-hidden="true"
              focusable="false"
            >
              <circle className={styles.graphicOrb} cx="540" cy="238" r="58" />
              <path
                className={styles.graphicField}
                d="M-48 1600 V560 A40 40 0 0 1 -8 520 H40 C220 520 270 250 620 235 C960 220 1250 255 1600 320 C1800 353 2050 385 2600 430 V1600 Z"
              />
              <path
                className={styles.graphicArc}
                d="M80 540 C200 540 235 278 600 262 C930 248 1240 282 1600 348 C1850 382 2150 414 2600 458"
              />
            </svg>

            <Image
              src="/assets/portrait/abdul-moiz-portrait.webp"
              alt="Portrait of Abdul Moiz"
              fill
              priority
              sizes="(max-width: 899px) 92vw, 44vw"
              className={styles.portrait}
            />

            <div className={styles.badgeWrap}>
              <RotatingBadge text={`${profile.role} · Portfolio 2026 · `} />
            </div>
          </figure>
        </div>
      </div>

      <Marquee
        className={styles.marquee}
        label="Skills and disciplines"
        description={marqueeItems.join(", ")}
        duration={36}
      >
        {marqueeItems.map((item, index) => (
          <span className={styles.marqueeItem} key={item}>
            <span className={index % 2 === 1 ? styles.marqueeSerif : styles.marqueeSans}>
              {item}
            </span>
            <StarMark />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
