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

        const stage = scope.current?.querySelector<HTMLElement>("[data-hero-stage]");
        const image = scope.current?.querySelector<HTMLElement>("[data-hero-image]");
        const badge = scope.current?.querySelector<HTMLElement>("[data-hero-badge]");
        if (!stage || !image || !window.matchMedia("(pointer: fine)").matches) return;

        const xTo = gsap.quickTo(image, "x", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(image, "y", { duration: 0.8, ease: "power3.out" });
        const badgeXTo = badge
          ? gsap.quickTo(badge, "x", { duration: 0.9, ease: "power3.out" })
          : null;
        const badgeYTo = badge
          ? gsap.quickTo(badge, "y", { duration: 0.9, ease: "power3.out" })
          : null;

        const onPointerMove = (event: PointerEvent) => {
          const bounds = stage.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;

          xTo(gsap.utils.clamp(-8, 8, x * 18));
          yTo(gsap.utils.clamp(-7, 7, y * 14));
          badgeXTo?.(gsap.utils.clamp(-5, 5, -x * 12));
          badgeYTo?.(gsap.utils.clamp(-4, 4, -y * 10));
        };

        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
          badgeXTo?.(0);
          badgeYTo?.(0);
        };

        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerleave", onPointerLeave);

        return () => {
          stage.removeEventListener("pointermove", onPointerMove);
          stage.removeEventListener("pointerleave", onPointerLeave);
        };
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

        <div className={styles.portraitStage} data-hero-stage>
          <figure className={styles.portraitCard}>
            <Image
              src="/assets/portrait/abdul-moiz-portrait.webp"
              alt="Portrait of Abdul Moiz"
              fill
              priority
              sizes="(max-width: 899px) 88vw, 34vw"
              className={styles.portrait}
              data-hero-image
            />
            <div className={styles.badgeWrap} data-hero-badge>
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
