"use client";

import { GitHubGlyph, LinkedInGlyph, XGlyph, YouTubeGlyph } from "@/components/artifacts/SocialGlyphs";
import { AmMonogram } from "@/components/primitives/AmMonogram";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { SocialLink } from "@/types/content";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";
import type { ReactElement } from "react";

import styles from "./Footer.module.css";

const socialGlyphs: Record<
  SocialLink["icon"],
  (props: { size?: number }) => ReactElement
> = {
  github: GitHubGlyph,
  youtube: YouTubeGlyph,
  linkedin: LinkedInGlyph,
  x: XGlyph,
};

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className={styles.footer}>
      <div className={cn("container", styles.inner)}>
        <div className={styles.grid}>
          <div className={styles.identity}>
            <AmMonogram className={styles.monogram} />
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.role}>{profile.role}</p>
          </div>

          <nav className={styles.col} aria-label="Footer">
            <h2 className={styles.colTitle}>Explore</h2>
            <ul className={styles.list}>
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
            <h2 className={styles.colTitle}>Stay connected</h2>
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
                      <Glyph size={17} />
                    </a>
                  );
                }

                // URLs are pending owner approval; render inert controls so
                // nothing dead ships.
                return (
                  <button
                    key={social.label}
                    type="button"
                    className={cn(styles.social, styles.socialPending)}
                    disabled
                    aria-label={`${social.label} — link coming soon`}
                  >
                    <Glyph size={17} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            <span className={styles.square} aria-hidden="true" />
            © {profile.copyrightYear} {profile.name}. All rights reserved.
          </p>
          <p className={styles.note}>
            {profile.footerNote}
            <span className={styles.dash} aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
