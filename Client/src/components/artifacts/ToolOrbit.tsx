"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";

import type { ToolFamily } from "@/types/content";

import { ToolLogo } from "./ToolLogos";
import styles from "./ToolOrbit.module.css";

type ToolOrbitProps = {
  families: ToolFamily[];
};

type TokenStyle = CSSProperties & {
  "--angle": string;
  "--counter-start": string;
  "--counter-end": string;
};

export function ToolOrbit({ families }: ToolOrbitProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        root.dataset.offscreen = String(!entry.isIntersecting);
      },
      { rootMargin: "160px 0px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const tokens = families.flatMap((family) => family.tools);

  const description = families
    .map((family) => `${family.label}: ${family.tools.join(", ")}`)
    .join(". ");

  // Even spacing around the ring; the half-step start keeps a mark off the
  // exact top and bottom centre in the initial (and reduced-motion) frame.
  const step = 360 / Math.max(tokens.length, 1);
  const start = step / 2;

  const ring = tokens.map((tool, index) => {
    const angle = (start + index * step) % 360;
    const style: TokenStyle = {
      "--angle": `${angle}deg`,
      "--counter-start": `${-angle}deg`,
      "--counter-end": `${-angle - 360}deg`,
    };

    return (
      <div className={styles.anchor} key={tool} style={style}>
        <span className={styles.token} data-orbit-token data-tool={tool}>
          <ToolLogo name={tool} className={styles.logo} />
        </span>
      </div>
    );
  });

  return (
    <div
      ref={rootRef}
      className={styles.orbit}
      role="group"
      aria-label="Tool logos orbiting a halftone brain"
      data-tool-orbit
    >
      <figure className={styles.brain}>
        <Image
          src="/assets/scenes/about-brain-monochrome.webp"
          alt="Monochrome ink illustration of a human brain with a retro halftone dot texture"
          width={878}
          height={763}
          sizes="(max-width: 639px) 52vw, (max-width: 899px) 38vw, (max-width: 1279px) 24vw, 30vw"
          className={styles.brainImg}
          data-about-brain
        />
      </figure>

      <span className={styles.ring} aria-hidden="true" />

      <div className={styles.track} aria-hidden="true">
        {ring}
      </div>

      <p className="sr-only">Orbiting the brain — {description}.</p>
    </div>
  );
}
