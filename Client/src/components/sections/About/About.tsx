"use client";

import Image from "next/image";
import { useRef } from "react";

import { profile, stats } from "@/data/profile";
import { blurRevealHeading } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./About.module.css";

export function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanups: Array<() => void> = [];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = scope.current?.querySelector<HTMLElement>("[data-about-heading]");
        if (heading) {
          cleanups.push(
            blurRevealHeading(heading, {
              scrollTrigger: { trigger: heading, start: "top 84%", once: true },
              duration: 0.82,
              stagger: 0.016,
              y: 22,
              blur: 10,
            }),
          );
        }

        const image = scope.current?.querySelector<HTMLElement>("[data-about-image]");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -4, scale: 1.1 },
            {
              yPercent: 4,
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        const detailImage = scope.current?.querySelector<HTMLElement>(
          "[data-about-detail-image]",
        );
        if (detailImage) {
          gsap.fromTo(
            detailImage,
            { yPercent: 4, scale: 1.14 },
            {
              yPercent: -4,
              scale: 1.14,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        const statsRow = scope.current?.querySelector<HTMLElement>("[data-about-stats]");
        const statValues =
          scope.current?.querySelectorAll<HTMLElement>("[data-stat-value]") ?? [];

        statValues.forEach((element) => {
          const raw = element.dataset.value ?? element.textContent ?? "";
          const match = raw.match(/^(\D*?)(\d+)(\D*)$/);
          if (!match) return;

          const [, prefix, digits, suffix] = match;
          const target = Number.parseInt(digits, 10);
          const pad = digits.length;
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRow ?? scope.current,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              element.textContent = `${prefix}${String(Math.round(counter.value)).padStart(pad, "0")}${suffix}`;
            },
            onComplete: () => {
              element.textContent = raw;
            },
          });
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
    <section
      ref={scope}
      id="about"
      className={styles.about}
      data-section="about"
      aria-labelledby="about-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.copy}>
          <p className={styles.lead}>About me</p>

          <h2 id="about-title" className={styles.title} data-about-heading>
            <span className={cn("displaySans", styles.titleSans)}>
              {profile.aboutHeadline}
            </span>{" "}
            <span className={cn("displaySerif", styles.titleSerif)}>
              {profile.aboutHeadlineEmphasis}
            </span>
          </h2>

          <p className={styles.body}>{profile.aboutBody}</p>
        </div>

        <div className={styles.visual}>
          <figure className={styles.plate}>
            <Image
              src="/assets/scenes/about-monolith-02.webp"
              alt="Glass office towers reflected in one another under a heavy sky"
              fill
              sizes="(max-width: 899px) 92vw, 40vw"
              className={styles.plateImg}
              data-about-image
            />
          </figure>

          <figure className={styles.detailPlate}>
            <Image
              src="/assets/scenes/about-monolith-01.webp"
              alt="Angular white and glass facade of a contemporary building against a pale sky"
              fill
              sizes="(max-width: 899px) 30vw, 15vw"
              className={styles.detailImg}
              data-about-detail-image
            />
          </figure>
        </div>

        <dl className={styles.stats} data-about-stats>
          {stats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd
                className={styles.statValue}
                data-stat-value
                data-value={stat.value}
                aria-label={stat.value}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
