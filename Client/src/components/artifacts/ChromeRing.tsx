"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import styles from "./ChromeRing.module.css";

const ChromeRingCanvas = dynamic(() => import("./ChromeRingCanvas"), {
  ssr: false,
  loading: () => <div className={styles.fallback} />,
});

export function ChromeRing({ className }: { className?: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);

    const node = wrapper.current;
    if (!node) return () => media.removeEventListener("change", onChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "220px" },
    );

    observer.observe(node);

    return () => {
      media.removeEventListener("change", onChange);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className={cn(styles.wrap, className)} aria-hidden="true">
      {visible && !reduced ? (
        <ChromeRingCanvas />
      ) : (
        <div className={styles.fallback} data-chrome-fallback />
      )}
    </div>
  );
}
