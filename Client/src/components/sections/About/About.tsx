"use client";

import { useRef } from "react";

import { ToolOrbit } from "@/components/artifacts/ToolOrbit";
import { profile, stats } from "@/data/profile";
import { toolFamilies } from "@/data/tools";
import { addHeadingScrub } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./About.module.css";

const ORBIT_TURN = 360;

export function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      const headerH =
        document.querySelector<HTMLElement>("header")?.offsetHeight ?? 64;

      const heading = root.querySelector<HTMLElement>("[data-about-heading]");
      const track = root.querySelector<HTMLElement>("[data-orbit-track]");
      const tokens = Array.from(
        root.querySelectorAll<HTMLElement>("[data-orbit-token]"),
      );
      const statValues = Array.from(
        root.querySelectorAll<HTMLElement>("[data-stat-value]"),
      );

      // Orbit helper: the ring turns a full revolution while every medallion
      // counter-rotates by the same amount so the logos stay upright.
      const addOrbit = (
        timeline: gsap.core.Timeline,
        at: number,
        duration: number,
      ) => {
        if (track) {
          timeline.fromTo(
            track,
            { rotation: 0 },
            { rotation: ORBIT_TURN, duration, ease: "none" },
            at,
          );
        }
        tokens.forEach((token) => {
          const angle = Number(token.dataset.orbitToken ?? 0);
          const counterStart = -angle;
          timeline.fromTo(
            token,
            { rotation: counterStart },
            {
              rotation: counterStart - ORBIT_TURN,
              duration,
              ease: "none",
            },
            at,
          );
        });
      };

      // Counter helper: stats count up with the scrub (down on scroll up).
      const addCounters = (
        timeline: gsap.core.Timeline,
        at: number,
        duration: number,
        stagger: number,
      ) => {
        const cleanups: Array<() => void> = [];
        statValues.forEach((element, index) => {
          const raw = element.dataset.value ?? element.textContent ?? "";
          const match = raw.match(/^(\D*?)(\d+)(\D*)$/);
          if (!match) return;

          const [, prefix, digits, suffix] = match;
          const target = Number.parseInt(digits, 10);
          const pad = digits.length;
          const counter = { value: 0 };

          cleanups.push(() => {
            element.textContent = raw;
          });

          timeline.fromTo(
            counter,
            { value: 0 },
            {
              value: target,
              duration,
              ease: "power2.out",
              onUpdate: () => {
                element.textContent = `${prefix}${String(
                  Math.round(counter.value),
                ).padStart(pad, "0")}${suffix}`;
              },
            },
            at + index * stagger,
          );
        });
        return cleanups;
      };

      // Desktop: the whole About stage pins while heading, orbit and counters
      // scrub together in one timeline.
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
        () => {
          const stage = root.querySelector<HTMLElement>("[data-about-stage]");
          if (!stage) return;

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: () => `top ${headerH + 16}px`,
              end: () => `+=${Math.round(window.innerHeight * 0.9)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          const cleanups: Array<() => void> = [];

          if (heading) {
            cleanups.push(
              addHeadingScrub(timeline, heading, {
                at: 0,
                duration: 0.95,
                stagger: 0.018,
                y: 18,
                blur: 8,
                opacityFrom: 0.34,
              }),
            );
          }

          addOrbit(timeline, 0.08, 1.85);
          cleanups.push(...addCounters(timeline, 0.3, 1.25, 0.06));

          return () => {
            cleanups.forEach((cleanup) => cleanup());
          };
        },
      );

      // Stacked layouts: copy pins while the heading sharpens, the orbit pins
      // for its full revolution, then the stats row pins while it counts.
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 899.98px)",
        () => {
          const copy = root.querySelector<HTMLElement>("[data-about-copy]");
          const orbit = root.querySelector<HTMLElement>("[data-tool-orbit]");
          const statsRow = root.querySelector<HTMLElement>("[data-about-stats]");
          const cleanups: Array<() => void> = [];

          if (copy && heading) {
            const copyTimeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: copy,
                start: "top 96px",
                end: () => `+=${Math.round(window.innerHeight * 0.4)}`,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            cleanups.push(
              addHeadingScrub(copyTimeline, heading, {
                at: 0,
                duration: 0.85,
                stagger: 0.018,
                y: 16,
                blur: 7,
                opacityFrom: 0.32,
              }),
            );
          }

          if (orbit) {
            const orbitTimeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: orbit,
                start: "top 15%",
                end: () => `+=${Math.round(window.innerHeight * 0.7)}`,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            addOrbit(orbitTimeline, 0, 1.3);
          }

          if (statsRow) {
            const statsTimeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: statsRow,
                start: "top 34%",
                end: () => `+=${Math.round(window.innerHeight * 0.3)}`,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            cleanups.push(...addCounters(statsTimeline, 0, 0.9, 0.05));
          }

          return () => {
            cleanups.forEach((cleanup) => cleanup());
          };
        },
      );

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="about"
      className={styles.about}
      data-section="about"
      data-about-pin
      aria-labelledby="about-title"
    >
      <div className={cn("container", styles.inner)} data-about-stage>
        <div className={styles.copy} data-about-copy>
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
          <ToolOrbit families={toolFamilies} />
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
