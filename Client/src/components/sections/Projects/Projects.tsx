"use client";

import Image from "next/image";
import { useRef } from "react";

import { projects, projectsIntro } from "@/data/projects";
import type { Project } from "@/types/content";
import { addHeadingScrub } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Projects.module.css";

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const meta = [project.year, project.role].filter(Boolean).join(" · ");

  return (
    <div className={styles.cardSlot} data-card-slot>
      <article className={styles.card}>
        <div className={styles.cardMedia}>
          <Image
            src={project.cover}
            alt={project.alt}
            fill
            sizes={
              wide
                ? "(max-width: 1023px) 92vw, 31vw"
                : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
            }
            className={styles.cardImage}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle} data-project-title>
              {project.href ? (
                <a
                  className={styles.cardLink}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                project.title
              )}
            </h3>
            <span className={styles.cardIndex} aria-hidden="true">
              {project.index}
            </span>
          </div>
          <p className={styles.cardSubtitle}>{project.subtitle}</p>
          <p className={styles.cardSummary}>{project.summary}</p>
          {meta ? <p className={styles.cardMeta}>{meta}</p> : null}
        </div>
      </article>
    </div>
  );
}

export function Projects() {
  const scope = useRef<HTMLElement>(null);
  const visible = projects.filter((project) => project.status === "published");
  const hasPendingLinks = visible.some((project) => !project.href);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        if (!root) return;

        const cleanups: Array<() => void> = [];
        const headerH =
          document.querySelector<HTMLElement>("header")?.offsetHeight ?? 64;

        // Intro pins while its heading pulls into focus.
        const intro = root.querySelector<HTMLElement>("[data-work-intro]");
        const heading = root.querySelector<HTMLElement>("[data-work-heading]");
        if (intro && heading) {
          const introTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: intro,
              start: () => `top ${headerH + 20}px`,
              end: () => `+=${Math.round(window.innerHeight * 0.42)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cleanups.push(
            addHeadingScrub(introTimeline, heading, {
              at: 0,
              duration: 0.92,
              stagger: 0.02,
              y: 20,
              blur: 9,
              opacityFrom: 0.3,
            }),
          );
        }

        // Each project card pins in place while its title pulls into focus.
        const slots = Array.from(
          root.querySelectorAll<HTMLElement>("[data-card-slot]"),
        );
        slots.forEach((slot) => {
          const title = slot.querySelector<HTMLElement>("[data-project-title]");
          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: slot,
              start: () => `top ${Math.max(headerH + 16, 80)}px`,
              end: () => `+=${Math.round(window.innerHeight * 0.58)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          if (title) {
            cleanups.push(
              addHeadingScrub(timeline, title, {
                at: 0.04,
                duration: 0.78,
                stagger: 0.024,
                y: 14,
                blur: 7,
                opacityFrom: 0.32,
              }),
            );
          } else {
            timeline.to({}, { duration: 0.8 }, 0);
          }
        });

        return () => {
          cleanups.forEach((cleanup) => cleanup());
        };
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="work"
      className={styles.work}
      data-section="work"
      data-work-pin
      aria-labelledby="work-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.intro} data-work-intro>
          <h2 id="work-title" className={styles.display} data-work-heading>
            <span className={cn("displaySerif", styles.lineLead)}>
              {projectsIntro.headlineLead}
            </span>{" "}
            <span className={cn("displaySans", styles.lineFocus)}>
              {projectsIntro.headlineFocus}
            </span>
          </h2>

          <p className={styles.body}>{projectsIntro.body}</p>
        </div>

        {visible.length === 0 ? (
          <p className={styles.empty}>No published projects yet.</p>
        ) : (
          <div className={styles.grid}>
            {visible.map((project, index) => (
              <ProjectCard key={project.slug} project={project} wide={index === 2} />
            ))}
          </div>
        )}

        {visible.length > 0 && hasPendingLinks && (
          // Destinations are pending owner approval; surface the status once
          // instead of repeating a dead link on every card.
          <p className={styles.note}>Project links are coming soon.</p>
        )}
      </div>
    </section>
  );
}
