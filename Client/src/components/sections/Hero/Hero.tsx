"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { AeGlyph, CodeGlyph, FigmaColorGlyph } from "@/components/artifacts/ToolGlyphs";
import { ToolTile } from "@/components/artifacts/ToolTile";
import { OrbitLine } from "@/components/primitives/OrbitLine";
import { Sparkle } from "@/components/primitives/Sparkle";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { profile, timeline } from "@/data/profile";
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
      const path = scope.current.querySelector<SVGPathElement>("[data-orbit-path]");

      const entrance = gsap.timeline({
        defaults: { ease: "expo.out" },
      });

      entrance
        .from("[data-hero-kicker]", { y: 12, opacity: 0, duration: 0.5 }, 0.08)
        .from(
          "[data-hero-line]",
          { yPercent: 118, duration: 1, stagger: 0.08 },
          0.12,
        )
        .from(portrait, { y: 24, scale: 1.03, duration: 1.1 }, 0.28)
        .from(
          "[data-tool-tile]",
          { y: 18, opacity: 0, scale: 0.94, rotate: -5, duration: 0.62, stagger: 0.08 },
          0.52,
        )
        .from(
          "[data-hero-fade]",
          { y: 16, opacity: 0, duration: 0.55, stagger: 0.08 },
          0.46,
        );

      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        entrance.to(path, { strokeDashoffset: 0, duration: 0.95, ease: "power2.inOut" }, 0.38);
      }

      const stage = scope.current.querySelector<HTMLElement>("[data-portrait-stage]");
      if (!stage || !portrait || !window.matchMedia("(pointer: fine)").matches) return;

      const xTo = gsap.quickTo(portrait, "x", { duration: 0.75, ease: "power3.out" });
      const yTo = gsap.quickTo(portrait, "y", { duration: 0.75, ease: "power3.out" });

      const onPointerMove = (event: PointerEvent) => {
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        xTo(gsap.utils.clamp(-6, 6, x * 14));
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
    <section
      ref={scope}
      id="hero"
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.columnA} />
        <span className={styles.columnB} />
        <span className={styles.cornerBlur} />
        <span className={styles.gridWash} />
      </div>

      <div className={cn("container", styles.inner)}>
        <div className={styles.copyTop}>
          <p className={styles.kicker} data-hero-kicker>
            {profile.heroKicker}
          </p>

          <h1 id="hero-title" className={styles.name}>
            <span className={styles.mask}>
              <span className={styles.hi} data-hero-line>
                Hi, I’m
              </span>
            </span>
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

        <div className={styles.copyBottom}>
          <p className={styles.intro} data-hero-fade>
            {profile.heroIntro}
          </p>

          <a
            className={cn("pill-link", styles.cta)}
            href="#work"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("#work");
            }}
            data-hero-fade
          >
            View My Work
            <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <div className={styles.timeline} data-hero-fade>
            <ol className={styles.timelineGrid} aria-label="Experience timeline">
              {timeline.map((entry) => (
                <li key={`${entry.title}-${entry.detail}`} className={styles.timelineItem}>
                  <span className={styles.timelineMarker}>{entry.marker}</span>
                  <span className={styles.timelineTitle}>{entry.title}</span>
                  <span className={styles.timelineDetail}>{entry.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.portraitStage} data-portrait-stage>
          <div className={styles.orbit} aria-hidden="true">
            <OrbitLine variant="hero" />
          </div>

          <div className={styles.portraitWrap} data-hero-portrait>
            <Image
              src="/assets/portrait/abdul-moiz-portrait.webp"
              alt="Portrait of Abdul Moiz"
              width={756}
              height={756}
              priority
              sizes="(max-width: 899px) 92vw, (max-width: 1279px) 50vw, 60vw"
              className={styles.portrait}
            />
          </div>

          <div className={styles.sparkle}>
            <Sparkle size={64} />
          </div>

          <span className={styles.credoRule} aria-hidden="true" />

          <div className={styles.credo}>
            <p className={styles.credoText}>
              Design.
              <br />
              Develop.
              <br />
              Create.
            </p>
          </div>

          <ToolTile
            label="Code"
            className={styles.tileCode}
            tilt="8deg"
          >
            <CodeGlyph />
          </ToolTile>
          <ToolTile
            label="Figma"
            className={styles.tileFigma}
            tilt="-7deg"
          >
            <FigmaColorGlyph />
          </ToolTile>
          <ToolTile
            label="After Effects"
            className={styles.tileAe}
            tilt="9deg"
          >
            <AeGlyph />
          </ToolTile>

          <span className={styles.scrollCue} aria-hidden="true">
            <span>Scroll</span>
            <span className={styles.scrollLine} />
          </span>
        </div>
      </div>
    </section>
  );
}
