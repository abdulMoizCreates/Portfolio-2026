"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { profile } from "@/data/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";

import styles from "./Hero.module.css";

export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;

      const portrait = scope.current.querySelector<HTMLElement>("[data-hero-portrait]");
      const image = scope.current.querySelector<HTMLElement>("[data-hero-image]");

      const entrance = gsap.timeline({
        defaults: { ease: "expo.out" },
      });

      entrance
        .from("[data-hero-lead]", { y: 18, opacity: 0, duration: 0.6 }, 0.08)
        .from("[data-hero-line]", { yPercent: 114, duration: 1.05, stagger: 0.1 }, 0.14);

      if (portrait) {
        entrance.from(
          portrait,
          { clipPath: "inset(100% 0% 0% 0%)", duration: 1.15 },
          0.26,
        );
      }

      if (image) {
        entrance.from(image, { scale: 1.06, duration: 1.35 }, 0.26);
      }

      entrance.from(
        "[data-hero-fade]",
        { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 },
        0.5,
      );
    },
    { scope },
  );

  return (
    <section ref={scope} id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={cn("container", styles.inner)}>
        <p className={styles.lead} data-hero-lead>
          I am
        </p>

        <h1 id="hero-title" className={styles.name}>
          <span className={styles.mask}>
            <span className={styles.nameLine} data-hero-line>
              {profile.firstName}
            </span>
          </span>
          <span className={styles.mask}>
            <span className={styles.nameLine} data-hero-line>
              {profile.lastName}
              <span className={styles.dot} aria-hidden="true">
                .
              </span>
            </span>
          </span>
        </h1>

        <div className={styles.portraitStage}>
          <div className={styles.portraitFrame} data-hero-portrait>
            <Image
              src="/assets/portrait/abdul-moiz-portrait.webp"
              alt="Portrait of Abdul Moiz"
              width={756}
              height={756}
              priority
              sizes="(max-width: 899px) 84vw, 42vw"
              className={styles.portrait}
              data-hero-image
            />
          </div>
        </div>

        <div className={styles.introBlock}>
          <p className={styles.intro} data-hero-fade>
            {profile.heroIntro}
          </p>
          <div className={styles.actions} data-hero-fade>
            <a
              className="btn"
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#work");
              }}
            >
              View My Work
              <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
