"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useRef, type ReactElement } from "react";

import {
  GitHubGlyph,
  InstagramGlyph,
  LinkedInGlyph,
  YouTubeGlyph,
} from "@/components/artifacts/SocialGlyphs";
import { Marquee } from "@/components/primitives/Marquee";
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
  const hasPendingSocials = socials.some((social) => !social.href);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        if (!root) return;

        const cleanups: Array<() => void> = [];
        const headerH =
          document.querySelector<HTMLElement>("header")?.offsetHeight ?? 64;

        const stage = root.querySelector<HTMLElement>("[data-contact-stage]");
        const headline = root.querySelector<HTMLElement>("[data-contact-heading]");
        const subheadings = Array.from(
          root.querySelectorAll<HTMLElement>("[data-contact-subheading]"),
        );
        const ring = root.querySelector<HTMLElement>("[data-badge-ring]");

        // Contact copy pins while the headline and column titles focus in and
        // the badge ring turns with the scrub.
        if (stage && headline) {
          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: () => `top ${headerH + 24}px`,
              end: () => `+=${Math.round(window.innerHeight * 0.85)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cleanups.push(
            addHeadingScrub(timeline, headline, {
              at: 0,
              duration: 1,
              stagger: 0.022,
              y: 18,
              blur: 8,
              opacityFrom: 0.32,
            }),
          );

          subheadings.forEach((title, index) => {
            cleanups.push(
              addHeadingScrub(timeline, title, {
                at: 0.62 + index * 0.1,
                duration: 0.42,
                stagger: 0.03,
                y: 10,
                blur: 5,
                opacityFrom: 0.3,
              }),
            );
          });

          const span = Math.max(timeline.duration(), 1);
          if (ring) {
            timeline.fromTo(
              ring,
              { rotation: 0 },
              { rotation: 180, duration: span, ease: "none" },
              0,
            );
          }
        }

        // Film strip pins while its stills glide across the band.
        const filmBand = root.querySelector<HTMLElement>("[data-contact-film]");
        const track = filmBand?.querySelector<HTMLElement>("[data-marquee-track]");
        if (filmBand && track) {
          const filmTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: filmBand,
              start: "top 62%",
              end: () => `+=${Math.round(window.innerHeight * 0.72)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          filmTimeline.fromTo(
            track,
            { xPercent: 0 },
            { xPercent: -50, duration: 1, ease: "none" },
            0,
          );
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
      data-contact-pin
      aria-labelledby="contact-title"
    >
      <div className={cn("container", styles.inner)} data-contact-stage>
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

              {hasPendingSocials && (
                <p className={styles.colNote}>
                  Some social profiles are still being finalized. Links coming soon.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.filmBand} data-contact-film>
        <Marquee variant="film" label="Film stills" description={filmDescription}>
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
