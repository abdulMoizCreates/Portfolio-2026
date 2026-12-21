"use client";

import { Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
} from "react";

import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AmMonogram } from "@/components/primitives/AmMonogram";
import { cn } from "@/lib/cn";

import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

type SectionId = (typeof navigation)[number]["id"];

const HIDE_DIRECTION_JITTER = 4;
const TOP_REVEAL_ZONE = 32;
const POINTER_HOLD_EXTRA = 8;

export function SiteHeader() {
  const [active, setActive] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();
  const hidden = scrollHidden && !pointerActive && !focusWithin && !menuOpen;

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
    const hero = document.getElementById("hero");
    const header = headerRef.current;
    if (!hero || !header) return;

    let frame = 0;
    let anchorY = window.scrollY;
    let direction: "up" | "down" | null = null;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);

      const delta = y - anchorY;
      if (delta >= HIDE_DIRECTION_JITTER) {
        direction = "down";
        anchorY = y;
      } else if (delta <= -HIDE_DIRECTION_JITTER) {
        direction = "up";
        anchorY = y;
      }

      const pastHero = hero.getBoundingClientRect().bottom <= header.offsetHeight;
      const nextHidden = pastHero && direction === "down";
      setScrollHidden((previous) => (previous === nextHidden ? previous : nextHidden));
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
    let activePointer = false;
    const header = headerRef.current;

    const updatePointer = (y: number) => {
      const holdUntil = (header?.offsetHeight ?? 0) + POINTER_HOLD_EXTRA;
      const headerHidden = header?.dataset.hidden === "true";
      const nearTop = y <= TOP_REVEAL_ZONE;
      const insideVisibleHeader = !headerHidden && y <= holdUntil;
      const next = y >= 0 && (nearTop || insideVisibleHeader);
      if (next === activePointer) return;
      activePointer = next;
      setPointerActive(next);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      updatePointer(event.clientY);
    };

    const onPointerLeave = () => {
      if (!activePointer) return;
      activePointer = false;
      setPointerActive(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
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

  const closeMenu = useCallback((options?: { restoreFocus?: boolean }) => {
    setMenuOpen(false);
    if (options?.restoreFocus === false) {
      menuButtonRef.current?.blur();
    } else {
      menuButtonRef.current?.focus();
    }
  }, []);

  const handleHeaderBlur = (event: ReactFocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusWithin(false);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={styles.header}
        data-scrolled={scrolled}
        data-hidden={hidden}
        data-menu-open={menuOpen}
        inert={hidden}
        onFocus={() => setFocusWithin(true)}
        onBlur={handleHeaderBlur}
      >
        <div className={cn("container", styles.inner)}>
          <a
            className={styles.brand}
            href="#top"
            aria-label={`${profile.name}, back to top`}
            onClick={(event) => {
              event.preventDefault();
              if (event.detail > 0) event.currentTarget.blur();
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
                  if (event.detail > 0) event.currentTarget.blur();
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
              if (event.detail > 0) event.currentTarget.blur();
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
            onClick={(event) => {
              if (menuOpen) {
                closeMenu({ restoreFocus: event.detail === 0 });
              } else {
                setMenuOpen(true);
              }
            }}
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
