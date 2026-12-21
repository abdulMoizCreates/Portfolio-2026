"use client";

import { useEffect, useRef } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { navigation } from "@/data/navigation";

import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  open: boolean;
  onClose: (options?: { restoreFocus?: boolean }) => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const { stop, start, scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    const menu = menuRef.current;
    const focusables = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !focusables?.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      start();
    };
  }, [onClose, open, start, stop]);

  if (!open) return null;

  const navigate = (href: string, restoreFocus: boolean) => {
    onClose({ restoreFocus });
    window.setTimeout(() => scrollTo(href), 60);
  };

  return (
    <div
      ref={menuRef}
      id="mobile-menu"
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <nav className={styles.nav} aria-label="Mobile primary">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={styles.link}
            onClick={(event) => {
              event.preventDefault();
              navigate(item.href, event.detail === 0);
            }}
          >
            {item.id === "contact" ? (
              <span className={styles.linkSerif}>{item.label}</span>
            ) : (
              item.label
            )}
          </a>
        ))}
      </nav>

      <div className={styles.bottom}>
        <p className={styles.bottomLine}>
          Let&apos;s create something <span>extraordinary.</span>
        </p>
        <a
          className="btn"
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            navigate("#contact", event.detail === 0);
          }}
        >
          Start a conversation
        </a>
      </div>
    </div>
  );
}
