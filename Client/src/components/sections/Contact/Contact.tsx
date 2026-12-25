"use client";

import { ArrowUp } from "lucide-react";
import { useRef, type ReactElement } from "react";

import {
  GitHubGlyph,
  InstagramGlyph,
  LinkedInGlyph,
  YouTubeGlyph,
} from "@/components/artifacts/SocialGlyphs";
import { RotatingBadge } from "@/components/primitives/RotatingBadge";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { SocialLink } from "@/types/content";
import { addHeadingScrub } from "@/lib/blurReveal";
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
  instagram: InstagramGlyph,
};

export function Contact() {
  const scope = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        if (!root) return;

        const cleanups: Array<() => void> = [];
        const headline = root.querySelector<HTMLElement>("[data-contact-heading]");
        const subheadings = Array.from(
          root.querySelectorAll<HTMLElement>("[data-contact-subheading]"),
        );
        const ring = root.querySelector<HTMLElement>("[data-badge-ring]");

        [headline, ...subheadings]
          .filter((element): element is HTMLElement => Boolean(element))
          .forEach((element, index) => {
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            });

            cleanups.push(
              addHeadingScrub(timeline, element, {
                duration: index === 0 ? 0.92 : 0.52,
                stagger: index === 0 ? 0.02 : 0.026,
                y: index === 0 ? 18 : 10,
                blur: index === 0 ? 8 : 5,
                opacityFrom: 0.32,
              }),
            );
          });

        if (ring) {
          gsap.to(ring, {
            rotation: 360,
            duration: 46,
            ease: "none",
            repeat: -1,
          });
        }

        return () => {
          cleanups.forEach((cleanup) => cleanup());
        };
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
                })}
              </div>
            </div>
          </div>
        </div>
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
