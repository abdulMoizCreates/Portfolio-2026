import { cn } from "@/lib/cn";

type SparkleProps = {
  className?: string;
  size?: number;
};

export function Sparkle({ className, size = 28 }: SparkleProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("shrink-0", className)}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
    >
      <path d="M20 0v40M0 20h40" stroke="currentColor" strokeWidth="1" />
      <path
        d="M20 8.5c.8 6.2 4.5 10 10.8 11.5-6.3 1.4-10 5.2-10.8 11.5-.8-6.3-4.5-10.1-10.8-11.5C15.5 18.5 19.2 14.7 20 8.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
