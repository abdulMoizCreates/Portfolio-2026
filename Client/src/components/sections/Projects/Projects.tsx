"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
        <div className={styles.cardTop}>
          <span className={styles.cardIndex}>{project.index}</span>
          <span className={styles.cardCategory}>{project.categoryLabel}</span>
        </div>

        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardSubtitle}>{project.subtitle}</p>
        <p className={styles.cardSummary}>{project.summary}</p>

        <div className={styles.cardFoot}>
          <p className={styles.cardMeta}>
            {project.year} · {project.role}
          </p>

          {project.href ? (
            <a
              className={styles.explore}
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              Explore Project
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : (
            // Destinations are pending owner approval; keep the status
            // visible and honest instead of shipping a dead link.
            <span className={styles.pending}>
              <span className={styles.pendingDot} aria-hidden="true" />
              Project link coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const scope = useRef<HTMLElement>(null);
  const visible = projects.filter((project) => project.status === "published");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerTrigger = {
          trigger: scope.current,
          start: "top 74%",
          once: true,
        };

        gsap.from("[data-work-header]", {
          y: 10,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: headerTrigger,
        });

        gsap.from("[data-work-line]", {
          yPercent: 112,
          duration: 1,
          stagger: 0.09,
          delay: 0.05,
          ease: "expo.out",
          scrollTrigger: headerTrigger,
        });

        gsap.from("[data-work-copy]", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: headerTrigger,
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
        <header className={styles.topRow} data-work-header>
          <p className={styles.chapterIndex}>
            <strong>{projectsIntro.index}</strong>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className="label">{projectsIntro.label}</span>
          </p>

          <p className={styles.count}>
            <strong>{String(visible.length).padStart(2, "0")}</strong>
            <span>Selected works</span>
          </p>
        </header>

        <div className={styles.intro}>
          <div className={styles.titleCol}>
            <p className={styles.kicker} data-work-copy>
              {projectsIntro.kicker}
            </p>

            <h2 id="work-title" className={styles.display}>
              <span className={styles.mask}>
                <span className={cn("displaySans", styles.line)} data-work-line>
                  {projectsIntro.displaySans}
                </span>
              </span>
              <span className={cn(styles.mask, styles.maskSerif)}>
                <span className={cn("displaySerif", styles.line)} data-work-line>
                  {projectsIntro.displaySerif}
                </span>
              </span>
            </h2>
          </div>

          <div className={styles.asideCol}>
            <p className={styles.bodyRule} data-work-copy>
              {projectsIntro.body}
            </p>
            <p className={styles.noteRow} data-work-copy>
              <span className={styles.noteDot} aria-hidden="true" />
              {projectsIntro.note}
            </p>
          </div>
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
      </div>
    </section>
  );
}
