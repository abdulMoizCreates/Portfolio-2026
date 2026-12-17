"use client";

import { useRef, type ReactElement } from "react";

import {
  GitHubGlyph,
  LinkedInGlyph,
  XGlyph,
  YouTubeGlyph,
} from "@/components/artifacts/SocialGlyphs";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { SocialLink } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Contact.module.css";

const socialGlyphs: Record<
  SocialLink["icon"],
  (props: { size?: number }) => ReactElement
> = {
  github: GitHubGlyph,
  youtube: YouTubeGlyph,
  linkedin: LinkedInGlyph,
  x: XGlyph,
};

export function Contact() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 70%",
          once: true,
        };

        gsap.from("[data-contact-meta]", {
          y: 8,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-line]", {
          yPercent: 112,
          duration: 1.05,
          stagger: 0.1,
          delay: 0.06,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-fade]", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          delay: 0.26,
          ease: "power3.out",
          scrollTrigger: trigger,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <footer
      ref={scope}
      id="contact"
      className={styles.contact}
      data-section="contact"
      aria-labelledby="contact-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.meta} data-contact-meta>
          <span className={styles.metaLabel}>04 / Contact</span>
          <span className={styles.metaRule} aria-hidden="true" />
          <span className={styles.metaStatus}>
            <span className={styles.metaDot} aria-hidden="true" />
            {profile.availability}
          </span>
        </div>

        <h2 id="contact-title" className={styles.headline}>
          <span className={styles.mask}>
            <span className={styles.line} data-contact-line>
              {profile.contactHeadline}
            </span>
          </span>
          <span className={styles.mask}>
            <span className={styles.line} data-contact-line>
              {profile.contactHeadlineLineTwo}
            </span>
          </span>
          <span className={styles.mask}>
            <span className={cn(styles.line, styles.lineSerif)} data-contact-line>
              {profile.contactHeadlineEmphasis}
            </span>
          </span>
        </h2>

        <div className={styles.lower}>
          <p className={styles.body} data-contact-fade>
            {profile.contactBody}
          </p>

          <div className={styles.columns}>
            <nav className={styles.col} aria-label="Explore" data-contact-fade>
              <h2 className={styles.colTitle}>Explore</h2>
              <ul className={styles.colList}>
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollTo(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.col} data-contact-fade>
              <h2 className={styles.colTitle}>Connect</h2>

              <div className={styles.socials}>
                {socials.map((social) => {
                  const Glyph = socialGlyphs[social.icon];

                  if (social.href) {
                    return (
                      <a
                        key={social.label}
                        className={styles.social}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                      >
                        <Glyph size={18} />
                      </a>
                    );
                  }

                  // URLs are pending owner approval; render inert controls so
                  // nothing dead ships.
                  return (
                    <button
                      key={social.label}
                      type="button"
                      className={styles.social}
                      disabled
                      aria-label={`${social.label} — link coming soon`}
                    >
                      <Glyph size={18} />
                    </button>
                  );
                })}
              </div>

              <p className={styles.colNote}>
                Social profiles are being finalized. Links coming soon.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom} data-contact-fade>
          <p className={styles.copyright}>
            <span className={styles.labelSquare} aria-hidden="true" />©{" "}
            {profile.copyrightYear} {profile.name}. All rights reserved.
          </p>

          <p className={styles.note}>{profile.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
