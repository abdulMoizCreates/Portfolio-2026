import { useId } from "react";

import { cn } from "@/lib/cn";

import styles from "./RotatingBadge.module.css";

type RotatingBadgeProps = {
  text: string;
  className?: string;
  tone?: "light" | "dark";
};

export function RotatingBadge({ text, className, tone = "light" }: RotatingBadgeProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const pathId = `badge-circle-${id}`;

  return (
    <div
      className={cn(styles.badge, tone === "dark" && styles.dark, className)}
      aria-hidden="true"
    >
      <svg
        className={styles.ring}
        viewBox="0 0 120 120"
        focusable="false"
        data-badge-ring
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
            fill="none"
          />
        </defs>
        <text>
          <textPath href={`#${pathId}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>

      <span className={styles.center}>
        <svg viewBox="0 0 24 24" fill="none" focusable="false">
          <path
            d="M12 0c.62 6.72 4.66 10.76 12 12-7.34 1.24-11.38 5.28-12 12-.62-6.72-4.66-10.76-12-12C7.34 10.76 11.38 6.72 12 0Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </div>
  );
}
