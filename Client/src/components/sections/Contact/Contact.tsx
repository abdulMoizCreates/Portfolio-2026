"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useRef, type ReactElement } from "react";

import {
  GitHubGlyph,
  LinkedInGlyph,
  XGlyph,
  YouTubeGlyph,
} from "@/components/artifacts/SocialGlyphs";
import { Marquee } from "@/components/primitives/Marquee";
import { RotatingBadge } from "@/components/primitives/RotatingBadge";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { SocialLink } from "@/types/content";
import { blurRevealHeading } from "@/lib/blurReveal";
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

const filmStills = [
  "/assets/scenes/contact-film-01.webp",
  "/assets/scenes/contact-film-02.webp",
  "/assets/scenes/contact-film-03.webp",
];

const filmDescription =
  "City film stills: a skyline at golden hour, a busy avenue, and a neon-lit street at dusk.";

export function Contact() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const cleanups: Array<() => void> = [];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headline = scope.current?.querySelector<HTMLElement>(
          "[data-contact-heading]",
        );
        if (headline) {
          cleanups.push(
            blurRevealHeading(headline, {
              scrollTrigger: { trigger: headline, start: "top 82%", once: true },
              duration: 0.9,
              stagger: 0.02,
              y: 24,
              blur: 10,
            }),
          );
        }

        const subheadings =
          scope.current?.querySelectorAll<HTMLElement>("[data-contact-subheading]") ?? [];

        subheadings.forEach((title) => {
          cleanups.push(
            blurRevealHeading(title, {
              scrollTrigger: { trigger: title, start: "top 94%", once: true },
              duration: 0.5,
              stagger: 0.02,
              y: 10,
              blur: 5,
            }),
          );
        });
      });

      return () => {
        mm.revert();
        cleanups.forEach((cleanup) => cleanup());
      };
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
        <div className={styles.badgeWrap}>
          <RotatingBadge tone="dark" text="Let's create something extraordinary · " />
        </div>

        <h2 id="contact-title" className={styles.headline} data-contact-heading>
          <span className={cn("displaySerif", styles.lineLead)}>
            {profile.contactHeadline} {profile.contactHeadlineLineTwo}
          </span>{" "}
          <span className={cn("displaySans", styles.lineFocus)}>
            {profile.contactHeadlineEmphasis}
          </span>
        </h2>

        <div className={styles.lower}>
          <p className={styles.body}>{profile.contactBody}</p>

          <div className={styles.columns}>
            <nav className={styles.col} aria-label="Explore">
              <h2 className={styles.colTitle} data-contact-subheading>
                Explore
              </h2>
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

            <div className={styles.col}>
              <h2 className={styles.colTitle} data-contact-subheading>
                Connect
              </h2>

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
      </div>

      <div className={styles.filmBand}>
        <Marquee
          variant="film"
          label="Film stills"
          description={filmDescription}
          duration={46}
        >
          {filmStills.map((src) => (
            <figure className={styles.filmStill} key={src}>
              {/* The marquee renders two copies; both must be decoded before the loop slides in. */}
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 639px) 58vw, 24vw"
                loading="eager"
                className={styles.filmImage}
              />
            </figure>
          ))}
        </Marquee>
      </div>

      <div className="container">
        <div className={styles.bottom}>
          <p>
            © {profile.copyrightYear} {profile.name}. All rights reserved.
          </p>
          <div className={styles.bottomRight}>
            <p>{profile.footerNote}</p>
            <button
              type="button"
              className={styles.toTop}
              aria-label="Back to top"
              onClick={() => scrollTo("#top", { offset: 0 })}
            >
              <ArrowUp size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
