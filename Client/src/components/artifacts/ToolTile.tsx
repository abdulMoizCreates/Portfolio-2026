import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";

import styles from "./ToolTile.module.css";

type ToolTileProps = {
  label: string;
  children: ReactNode;
  variant?: "dark" | "glass";
  className?: string;
  size?: string;
  tilt?: string;
};

export function ToolTile({
  label,
  children,
  variant = "dark",
  className,
  size,
  tilt = "0deg",
}: ToolTileProps) {
  const style = {
    "--tile-size": size,
    "--tile-tilt": tilt,
  } as CSSProperties;

  return (
    <div
      className={cn(styles.tile, variant === "glass" && styles.glass, className)}
      style={style}
      aria-hidden="true"
      data-tool-tile
    >
      {children}
      <span className={styles.label}>{label}</span>
    </div>
  );
}
