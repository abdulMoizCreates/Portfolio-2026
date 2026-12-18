"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import styles from "./Marquee.module.css";

type MarqueeProps = {
  children: ReactNode;
  label: string;
  description: string;
  variant?: "band" | "film";
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export function Marquee({
  children,
  label,
  description,
  variant = "band",
  duration = 34,
  reverse = false,
  className,
}: MarqueeProps) {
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

  return (
    <div
      ref={rootRef}
      className={cn(styles.marquee, styles[variant], className)}
      role="group"
      aria-label={label}
      data-paused={paused}
      data-reverse={reverse}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <p className="sr-only">{description}</p>

      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.track}>
          <div className={styles.group}>{children}</div>
          <div className={styles.group}>{children}</div>
        </div>
      </div>

      <button
        type="button"
        className={styles.toggle}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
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
