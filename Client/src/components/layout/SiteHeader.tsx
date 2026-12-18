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
  const [active, setActive] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

      if (atBottom) {
        setActive(sections[sections.length - 1].id as SectionId);
        return;
      }

      const line = window.innerHeight * 0.42;
      let current: SectionId | null = null;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section.id as SectionId;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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

          <a
            className={cn("btn", styles.contactBtn)}
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setActive("contact");
              navigate("#contact");
            }}
          >
            Contact
          </a>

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
