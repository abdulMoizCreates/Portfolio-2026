import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import styles from "./Marquee.module.css";

type MarqueeProps = {
  children: ReactNode;
  label: string;
  description: string;
  variant?: "band" | "film";
  reverse?: boolean;
  className?: string;
};

/**
 * Presentational marquee track. No autonomous animation: parents scrub
 * `[data-marquee-track]` with a pinned GSAP ScrollTrigger (two identical
 * groups make a -50% travel seamless); reduced motion shows the first group
 * wrapped statically.
 */
export function Marquee({
  children,
  label,
  description,
  variant = "band",
  reverse = false,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn(styles.marquee, styles[variant], className)}
      role="group"
      aria-label={label}
      data-marquee
      data-reverse={reverse}
    >
      <p className="sr-only">{description}</p>

      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.track} data-marquee-track>
          <div className={styles.group}>{children}</div>
          <div className={styles.group}>{children}</div>
        </div>
      </div>
    </div>
  );
}
