"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AmMonogram } from "@/components/primitives/AmMonogram";
import { cn } from "@/lib/cn";

import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

type SectionId = (typeof navigation)[number]["id"];

export function SiteHeader() {
  const [active, setActive] = useState<SectionId>("work");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.45] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        frame = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const navigate = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollTo(href), 40);
  };

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled}
        data-menu-open={menuOpen}
      >
        <div className={cn("container", styles.inner)}>
          <a
            className={styles.brand}
            href="#top"
            aria-label={`${profile.name}, back to top`}
            onClick={(event) => {
              event.preventDefault();
              scrollTo("#top", { offset: 0 });
            }}
          >
            <AmMonogram className={styles.brandMark} />
          </a>

          <nav className={styles.nav} aria-label="Primary">
            {navigation.map((item) => (
              <a
                key={item.href}
                className={styles.navLink}
                href={item.href}
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(item.id);
                  navigate(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            {profile.availability}
          </span>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
