import Image from "next/image";
import type { CSSProperties } from "react";

import type { ToolFamily } from "@/types/content";

import { ToolLogo } from "./ToolLogos";
import styles from "./ToolOrbit.module.css";

type ToolOrbitProps = {
  families: ToolFamily[];
};

type TokenStyle = CSSProperties & {
  "--angle": string;
  "--counter-start": string;
};

/**
 * Static orbit composition: warm-ink halftone brain inside a hairline ring,
 * 14 upright monochrome tool medallions evenly spaced around it. The About
 * section scrubs the track + token counter-rotation against scroll; reduced
 * motion and no-JS render this complete upright layout with no transforms.
 */
export function ToolOrbit({ families }: ToolOrbitProps) {
  const tokens = families.flatMap((family) => family.tools);

  const description = families
    .map((family) => `${family.label}: ${family.tools.join(", ")}`)
    .join(". ");

  // Even spacing around the ring; the half-step start keeps a mark off the
  // exact top and bottom centre in the first (and reduced-motion) frame.
  const step = 360 / Math.max(tokens.length, 1);
  const start = step / 2;

  const ring = tokens.map((tool, index) => {
    const angle = (start + index * step) % 360;
    const style: TokenStyle = {
      "--angle": `${angle}deg`,
      "--counter-start": `${-angle}deg`,
    };

    return (
      <div className={styles.anchor} key={tool} style={style}>
        <span
          className={styles.token}
          data-orbit-token={angle}
          data-tool={tool}
        >
          <ToolLogo name={tool} className={styles.logo} />
        </span>
      </div>
    );
  });

  return (
    <div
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

      <div className={styles.track} aria-hidden="true" data-orbit-track>
        {ring}
      </div>

      <p className="sr-only">Orbiting the brain — {description}.</p>
    </div>
  );
}
