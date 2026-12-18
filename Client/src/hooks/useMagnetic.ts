"use client";

import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";

export function useMagnetic<T extends HTMLElement>(strength = 0.3, max = 12) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    const xTo = gsap.quickTo(element, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const relX = (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
      const relY = (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2);
      xTo(gsap.utils.clamp(-max, max, relX * strength * max));
      yTo(gsap.utils.clamp(-max, max, relY * strength * max));
    };

    const reset = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("blur", reset);

    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("blur", reset);
      gsap.killTweensOf(element);
    };
  }, [max, strength]);

  return ref;
}
