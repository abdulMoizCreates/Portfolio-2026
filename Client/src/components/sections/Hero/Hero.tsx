"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { Marquee } from "@/components/primitives/Marquee";
import { RotatingBadge } from "@/components/primitives/RotatingBadge";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { profile } from "@/data/profile";
import { skillChapters } from "@/data/skills";
import { addHeadingScrub } from "@/lib/blurReveal";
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
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        if (!root) return;

        const heading = root.querySelector<HTMLElement>("[data-hero-heading]");
        const ring = root.querySelector<HTMLElement>("[data-badge-ring]");
        const track = root.querySelector<HTMLElement>("[data-marquee-track]");

        // One pinned scrub stage for the Hero: scrolling down plays the
        // heading focus pull, badge turn and marquee glide forward; scrolling
        // up reverses them. Reduced motion / no-JS render the static frame.
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 0.8)}`,
            scrub: true,
            pin: true,
            anticipatePin: 0,
            invalidateOnRefresh: true,
          },
        });

        const headingCleanup = heading
          ? addHeadingScrub(timeline, heading, {
              at: 0,
              duration: 1.05,
              stagger: 0.03,
              y: 14,
              blur: 7,
              opacityFrom: 0.42,
            })
          : undefined;

        const span = Math.max(timeline.duration(), 1);

        if (ring) {
          timeline.fromTo(
            ring,
            { rotation: 0 },
            { rotation: 180, duration: span, ease: "none" },
            0,
          );
        }

        if (track) {
          timeline.fromTo(
            track,
            { xPercent: 0 },
            { xPercent: -50, duration: span, ease: "none" },
            0,
          );
        }

        return () => {
          headingCleanup?.();
        };
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="hero"
      className={styles.hero}
      aria-labelledby="hero-title"
      data-hero-pin
    >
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
            {/* Ink horizon: one smooth curved mass entering from the
                lower-left, rising to the right and carrying the portrait's
                bottom fade into the marquee. */}
            <svg
              className={styles.portraitGraphic}
              viewBox="0 0 600 600"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className={styles.graphicField}
                d="M-1200 1342.4 Q300 -86.1 1800 550 L1800 2800 L-1200 2800 Z"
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
