"use client";

import Image from "next/image";
import { useRef } from "react";

import { projects, projectsIntro } from "@/data/projects";
import type { Project } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./Projects.module.css";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} data-project-card>
      <div className={styles.cardMedia}>
        <Image
          src={project.cover}
          alt={project.alt}
          fill
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
          className={styles.cardImage}
          data-project-image
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>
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
        <p className={styles.cardSubtitle}>{project.subtitle}</p>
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
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 74%",
          once: true,
        };

        gsap.from("[data-work-line]", {
          yPercent: 112,
          duration: 1,
          stagger: 0.09,
          delay: 0.05,
          ease: "expo.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-work-copy]", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        const grid = scope.current?.querySelector<HTMLElement>("[data-work-grid]");
        if (!grid) return;

        const gridTrigger = { trigger: grid, start: "top 80%", once: true };

        gsap.from("[data-project-card]", {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: gridTrigger,
        });

        gsap.from("[data-project-image]", {
          scale: 1.14,
          duration: 1.25,
          stagger: 0.11,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: gridTrigger,
        });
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
      aria-labelledby="work-title"
    >
      <div className={cn("container", styles.inner)}>
        <div className={styles.intro}>
          <h2 id="work-title" className={styles.display}>
            <span className={styles.mask}>
              <span className={cn("displaySerif", styles.lineLead)} data-work-line>
                {projectsIntro.headlineLead}
              </span>
            </span>
            <span className={cn(styles.mask, styles.maskFocus)}>
              <span className={cn("displaySans", styles.lineFocus)} data-work-line>
                {projectsIntro.headlineFocus}
              </span>
            </span>
          </h2>

          <p className={styles.body} data-work-copy>
            {projectsIntro.body}
          </p>
        </div>

        {visible.length === 0 ? (
          <p className={styles.empty}>No published projects yet.</p>
        ) : (
          <div className={styles.grid} data-work-grid>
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
