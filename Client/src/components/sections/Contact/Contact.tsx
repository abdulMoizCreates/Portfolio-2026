"use client";

import Image from "next/image";
import { useRef, type ReactElement } from "react";

import {
  GitHubGlyph,
  LinkedInGlyph,
  XGlyph,
  YouTubeGlyph,
} from "@/components/artifacts/SocialGlyphs";
import { Sparkle } from "@/components/primitives/Sparkle";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { SocialLink } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Contact.module.css";

const filmFrames = [
  { src: "/assets/scenes/contact-film-01.webp", alt: "" },
  { src: "/assets/scenes/contact-film-02.webp", alt: "" },
  { src: "/assets/scenes/contact-film-03.webp", alt: "" },
];

const socialGlyphs: Record<
  SocialLink["icon"],
  (props: { size?: number }) => ReactElement
> = {
  github: GitHubGlyph,
  youtube: YouTubeGlyph,
  linkedin: LinkedInGlyph,
  x: XGlyph,
};

const moreLinks = [
  "Blog",
  "Resources",
  "FAQs",
  "Privacy Policy",
  "Terms of Service",
];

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

        gsap.from("[data-contact-label]", {
          y: 10,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-line]", {
          yPercent: 112,
          duration: 0.95,
          stagger: 0.08,
          delay: 0.1,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-fade]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.24,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-col]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.18,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-contact-film]", {
          x: "4%",
          opacity: 0,
          duration: 1.1,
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
      <span className={styles.topRule} aria-hidden="true" />
      <span className={styles.midRule} aria-hidden="true" />
      <span className={styles.leftRule} aria-hidden="true" />
      <span className={styles.rightRule} aria-hidden="true" />

      <div className={styles.band} aria-hidden="true">
        <span className={styles.disc} />
        <span className={styles.arc} />
        <span className={styles.bar} />
      </div>

      <div className={styles.film} data-contact-film>
        {filmFrames.map((frame) => (
          <figure className={styles.filmFrame} key={frame.src}>
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="(max-width: 900px) 40vw, 32vw"
              className={styles.filmImage}
            />
          </figure>
        ))}
      </div>

      <Sparkle className={styles.sparkleMid} size={54} />
      <Sparkle className={styles.sparkleBottom} size={46} />

      <div className={cn("container", styles.inner)}>
        <div className={styles.copy}>
          <p className={styles.label} data-contact-label>
            <span className={styles.labelSquare} aria-hidden="true" />
            {profile.contactLabel}
          </p>

          <h2 id="contact-title" className={styles.headline}>
            <span className={styles.mask}>
              <span className={styles.line} data-contact-line>
                {profile.contactHeadline}
              </span>
            </span>
            <span className={styles.mask}>
              <span className={styles.line} data-contact-line>
                {profile.contactHeadlineLineTwo}{" "}
                <em>{profile.contactHeadlineEmphasis}</em>
              </span>
            </span>
          </h2>

          <p className={styles.body} data-contact-fade>
            {profile.contactBody}
          </p>
        </div>

        <div className={styles.cluster}>
          <nav className={styles.col} aria-label="Explore" data-contact-col>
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

          <div className={styles.col} data-contact-col>
            <h2 className={styles.colTitle}>More</h2>
            <ul className={styles.colList}>
              {moreLinks.map((label) => (
                // These pages do not exist yet, so they render as plain text
                // instead of dead links until the owner approves the routes.
                <li key={label}>
                  <span className={styles.colPending}>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col} data-contact-col>
            <h2 className={styles.colTitle}>Stay Connected</h2>
            <p className={styles.colNote}>
              Follow for updates and creative insights.
            </p>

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
                      <Glyph size={20} />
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
                    <Glyph size={20} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright} data-contact-fade>
          <span className={styles.labelSquare} aria-hidden="true" />
          © {profile.copyrightYear} {profile.name}. All rights reserved.
        </p>

        <p className={styles.note} data-contact-fade>
          {profile.footerNote}
          <span className={styles.noteDash} aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
