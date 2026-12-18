"use client";

import Image from "next/image";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";

import { projects, projectsIntro } from "@/data/projects";
import type { Project } from "@/types/content";
import { blurRevealHeading } from "@/lib/blurReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Projects.module.css";

function ProjectCard({ project }: { project: Project }) {
  const handleSpotlight = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <article className={styles.card}>
      <div className={styles.cardMedia} onPointerMove={handleSpotlight}>
        <Image
          src={project.cover}
          alt={project.alt}
          fill
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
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
        <p className={styles.cardMeta}>
          {project.year} · {project.role}
        </p>
      </div>
    </article>
  );
}

export function Projects() {
  const scope = useRef<HTMLElement>(null);
  const visible = projects.filter((project) => project.status === "published");
  const hasPendingLinks = visible.some((project) => !project.href);

  useGSAP(
    () => {
      const cleanups: Array<() => void> = [];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = scope.current?.querySelector<HTMLElement>("[data-work-heading]");
        if (heading) {
          cleanups.push(
            blurRevealHeading(heading, {
              scrollTrigger: { trigger: heading, start: "top 84%", once: true },
              duration: 0.86,
              stagger: 0.018,
              y: 24,
              blur: 10,
            }),
          );
        }

        const cardTitles =
          scope.current?.querySelectorAll<HTMLElement>("[data-project-title]") ?? [];

        cardTitles.forEach((title) => {
          cleanups.push(
            blurRevealHeading(title, {
              scrollTrigger: { trigger: title, start: "top 94%", once: true },
              duration: 0.6,
              stagger: 0.012,
              y: 14,
              blur: 6,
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
    <section
      ref={scope}
      id="work"
      className={styles.work}
      data-section="work"
      aria-labelledby="work-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.intro}>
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
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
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
