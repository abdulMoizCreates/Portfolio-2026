import { cn } from "@/lib/cn";

export function AmMonogram({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-serif leading-none tracking-[-0.2em]", className)}
      aria-hidden="true"
    >
      AM
    </span>
  );
}
