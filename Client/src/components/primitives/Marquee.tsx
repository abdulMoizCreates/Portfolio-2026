"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import styles from "./Marquee.module.css";

type MarqueeProps = {
  children: ReactNode;
  label: string;
  description: string;
  variant?: "band";
  className?: string;
};

/**
 * Seamless autonomous marquee. Two identical groups make a -50% CSS loop;
 * the track pauses offscreen and becomes a single static wrapped group when
 * reduced motion is requested.
 */
export function Marquee({
  children,
  label,
  description,
  variant = "band",
  className,
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => element.dataset.offscreen = String(!entry.isIntersecting),
      { rootMargin: "160px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className={cn(styles.marquee, styles[variant], className)}
      role="group"
      aria-label={label}
      data-marquee
      data-offscreen="true"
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
