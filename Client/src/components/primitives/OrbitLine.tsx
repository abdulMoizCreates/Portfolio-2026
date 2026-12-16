import { cn } from "@/lib/cn";

type OrbitLineProps = {
  className?: string;
  variant?: "hero" | "about" | "wide";
};

const paths = {
  about: "M42 470C58 240 286 60 520 92c224 30 272 260 98 348-126 64-304-4-342-104",
  wide: "M18 282C112 82 474 24 690 156c184 112 40 270-154 222",
} as const;

export function OrbitLine({ className, variant = "hero" }: OrbitLineProps) {
  if (variant === "hero") {
    return (
      <svg
        aria-hidden="true"
        className={cn("pointer-events-none", className)}
        viewBox="0 0 800 800"
        fill="none"
        preserveAspectRatio="none"
      >
        <ellipse
          data-orbit-path
          cx="400"
          cy="400"
          rx="399"
          ry="399"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      viewBox="0 0 800 800"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        data-orbit-path
        d={paths[variant]}
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
