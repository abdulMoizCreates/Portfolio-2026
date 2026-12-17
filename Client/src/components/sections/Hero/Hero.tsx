"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { Ticker } from "@/components/primitives/Ticker";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { profile, timeline } from "@/data/profile";
import { skillChapters } from "@/data/skills";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";

import styles from "./Hero.module.css";

const tickerItems = [...skillChapters.map((chapter) => chapter.navLabel), profile.role];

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
        .from("[data-hero-meta]", { y: 10, opacity: 0, duration: 0.5 }, 0.04)
        .from("[data-hero-line]", { yPercent: 114, duration: 1.05, stagger: 0.09 }, 0.1);

      if (portrait) {
        entrance.from(
          portrait,
          { clipPath: "inset(100% 0% 0% 0%)", y: 20, duration: 1.15 },
          0.22,
        );
      }

      if (image) {
        entrance.from(image, { scale: 1.08, duration: 1.3 }, 0.22);
      }

      entrance.from(
        "[data-hero-fade]",
        { y: 16, opacity: 0, duration: 0.6, stagger: 0.07 },
        0.46,
      );

      const stage = scope.current.querySelector<HTMLElement>("[data-portrait-stage]");
      if (!stage || !image || !window.matchMedia("(pointer: fine)").matches) return;

      const xTo = gsap.quickTo(image, "x", { duration: 0.8, ease: "power3.out" });
      const yTo = gsap.quickTo(image, "y", { duration: 0.8, ease: "power3.out" });

      const onPointerMove = (event: PointerEvent) => {
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        xTo(gsap.utils.clamp(-7, 7, x * 16));
        yTo(gsap.utils.clamp(-6, 6, y * 12));
      };

      const onPointerLeave = () => {
        xTo(0);
        yTo(0);
      };

      stage.addEventListener("pointermove", onPointerMove);
      stage.addEventListener("pointerleave", onPointerLeave);

      return () => {
        stage.removeEventListener("pointermove", onPointerMove);
        stage.removeEventListener("pointerleave", onPointerLeave);
      };
    },
    { scope },
  );

  return (
    <section ref={scope} id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={cn("container", styles.inner)}>
        <div className={styles.meta} data-hero-meta>
          <span className={cn("label", styles.metaItem)}>Portfolio / 2026</span>
          <span className={cn("label", styles.metaItem)}>{profile.heroKicker}</span>
        </div>

        <div className={styles.stage}>
          <div className={styles.titleBlock}>
            <p className={styles.hi} data-hero-fade>
              Hi, I’m
            </p>
            <h1 id="hero-title" className={styles.name}>
              <span className={styles.mask}>
                <span className={styles.first} data-hero-line>
                  {profile.firstName}
                </span>
              </span>
              <span className={cn(styles.mask, styles.maskLast)}>
                <span className={styles.last} data-hero-line>
                  {profile.lastName}
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.portraitStage} data-portrait-stage>
            <figure className={styles.portraitWrap}>
              <div className={styles.portraitFrame} data-hero-portrait>
                <Image
                  src="/assets/portrait/abdul-moiz-portrait.webp"
                  alt="Portrait of Abdul Moiz"
                  width={756}
                  height={756}
                  priority
                  sizes="(max-width: 899px) 78vw, 40vw"
                  className={styles.portrait}
                  data-hero-image
                />
              </div>
              <figcaption className={styles.portraitCaption}>
                <span>Fig. 01</span>
                <span>{profile.role}</span>
              </figcaption>
            </figure>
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

        <div className={styles.foot} data-hero-fade>
          <div className={styles.timeline}>
            <span className={cn("label", styles.timelineLabel)}>Now</span>
            <ol className={styles.timelineList} aria-label="Experience timeline">
              {timeline.map((entry) => (
                <li key={`${entry.title}-${entry.detail}`} className={styles.timelineItem}>
                  <span className={styles.timelineTitle}>{entry.title}</span>
                  <span className={styles.timelineDetail}>{entry.detail}</span>
                </li>
              ))}
            </ol>
          </div>

          <span className={styles.pageMark}>
            <strong>01</strong> / 04
          </span>
        </div>
      </div>

      <Ticker items={tickerItems} />
    </section>
  );
}
