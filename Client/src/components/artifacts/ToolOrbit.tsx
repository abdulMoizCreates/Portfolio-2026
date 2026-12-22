"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import type { ToolFamily } from "@/types/content";

import styles from "./ToolOrbit.module.css";

type ToolOrbitProps = {
  families: ToolFamily[];
};

type TokenStyle = CSSProperties & {
  "--angle": string;
  "--counter-start": string;
  "--counter-end": string;
};

// Inter 600 advance widths in em, used to solve the angular spacing of the ring.
const CHAR_EM: Record<string, number> = {
  " ": 0.25, ".": 0.32, "+": 0.67, "#": 0.64, "/": 0.38, "&": 0.66, "-": 0.47,
  A: 0.73, B: 0.66, C: 0.74, D: 0.72, E: 0.61, F: 0.59, G: 0.75, H: 0.75,
  I: 0.28, J: 0.58, K: 0.7, L: 0.57, M: 0.92, N: 0.76, O: 0.77, P: 0.65,
  Q: 0.77, R: 0.65, S: 0.65, T: 0.66, U: 0.74, V: 0.73, W: 1.02, X: 0.72,
  Y: 0.71, Z: 0.65,
  a: 0.57, b: 0.62, c: 0.58, d: 0.62, e: 0.59, f: 0.39, g: 0.63, h: 0.61,
  i: 0.26, j: 0.26, k: 0.57, l: 0.26, m: 0.9, n: 0.61, o: 0.61, p: 0.62,
  q: 0.62, r: 0.4, s: 0.55, t: 0.35, u: 0.61, v: 0.59, w: 0.84, x: 0.57,
  y: 0.59, z: 0.57,
  0: 0.66, 1: 0.42, 2: 0.62, 3: 0.64, 4: 0.67, 5: 0.61, 6: 0.64, 7: 0.58,
  8: 0.64, 9: 0.64,
};

// Horizontal chrome on each token in em, matching ToolOrbit.module.css:
// side padding × 2 + dot gap + dot, then the label line-height + block padding.
const HALO_EM = 0.2 * 2 + 0.22 + 0.26;
const HEIGHT_EM = 1.15 + 0.12 * 2;
const GAP_EM = 0.14;
// Label font size ÷ orbit radius at the tightest layout (320px viewport:
// 10.4px labels on a 38% radius ring). Solving the spacing here keeps every
// pair clear at every rotation, with extra slack on wider screens.
const TIGHTEST_RATIO = 10.4 / (0.38 * 320);

function tokenEm(label: string) {
  let em = label.length * 0.005;
  for (const char of label) em += CHAR_EM[char] ?? 0.62;
  return em;
}

export function ToolOrbit({ families }: ToolOrbitProps) {
  const [paused, setPaused] = useState(false);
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

  const tokens = families.flatMap((family) =>
    family.tools.map((tool) => ({ tool, em: tokenEm(tool) })),
  );

  const description = families
    .map((family) => `${family.label}: ${family.tools.join(", ")}`)
    .join(". ");

  // Neighbouring labels need enough angular separation that their upright
  // boxes still clear each other as the pair crosses the top or bottom of the
  // ring: the diagonal of their combined half-width and one box height sets
  // the chord, which is converted to an angle on the orbit circle.
  const gaps = tokens.map((token, index) => {
    const next = tokens[(index + 1) % tokens.length];
    const reach = (token.em + next.em) / 2 + HALO_EM + GAP_EM;
    const chord = Math.hypot(reach, HEIGHT_EM) * TIGHTEST_RATIO;
    return 2 * Math.asin(Math.min(1, chord / 2));
  });
  const gapTotal = gaps.reduce((sum, gap) => sum + gap, 0);
  const scale = 360 / gapTotal;
  const steps = gaps.map((gap) => gap * scale);
  // Start with the last gap straddling twelve o'clock so no label sits exactly
  // on the vertical axis in the initial (and reduced-motion) frame.
  const start = (steps[steps.length - 1] ?? 0) / 2;

  const ring = tokens.map((token, index) => {
    const before = steps.slice(0, index).reduce((sum, step) => sum + step, 0);
    const angle = (((before + start) % 360) + 360) % 360;
    const style: TokenStyle = {
      "--angle": `${angle}deg`,
      "--counter-start": `${-angle}deg`,
      "--counter-end": `${-angle - 360}deg`,
    };

    return (
      <div className={styles.anchor} key={token.tool} style={style}>
        <span className={styles.token} data-orbit-token data-tool={token.tool}>
          <span className={styles.dot} />
          {token.tool}
        </span>
      </div>
    );
  });

  return (
    <div
      ref={rootRef}
      className={styles.orbit}
      role="group"
      aria-label="Tools orbiting a halftone brain"
      data-tool-orbit
      data-paused={paused}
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
        <span className={styles.screen} aria-hidden="true" />
      </figure>

      <span className={styles.ring} aria-hidden="true" />

      <div className={styles.track} aria-hidden="true">
        {ring}
      </div>

      <p className="sr-only">Orbiting the brain — {description}.</p>

      <button
        type="button"
        className={styles.toggle}
        aria-label={paused ? "Play tool orbit" : "Pause tool orbit"}
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? (
          <Play size={15} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
        ) : (
          <Pause size={15} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
