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

// Broad ink ribbon: enters at the top-right, sweeps down-left behind the
// portrait and joins the ink marquee. Its left edge follows the reference
// curve while its right side stays wide, so the portrait's lower-right fade
// settles into ink rather than paper. Desktop uses a 1440x830 space stretched
// to the strip layer; mobile uses the square portrait figure as its space.
const desktopRibbon =
  "M 1128.16 -182.6 C 1279.84 182.6 905.85 547.8 272.49 913 L 1033.52 913 C 1587.66 547.8 1910.99 182.6 1836.99 -182.6 Z";
const mobileRibbon =
  "M 288.66 0 C 284.63 139.99 182.34 279.97 26.26 419.96 L 257.28 419.96 C 393.81 279.97 482.7 139.99 496.13 0 Z";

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
      <svg
        className={styles.heroStrip}
        viewBox="0 0 1440 830"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={desktopRibbon} fill="currentColor" />
      </svg>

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
            <svg
              className={styles.portraitStrip}
              viewBox="0 0 350 350"
              aria-hidden="true"
              focusable="false"
            >
              <path d={mobileRibbon} fill="currentColor" />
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
