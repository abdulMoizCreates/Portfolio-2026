"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Sparkle } from "@/components/primitives/Sparkle";
import { projectFilters, projects, projectsIntro } from "@/data/projects";
import type { Project } from "@/types/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

import styles from "./Projects.module.css";

type FilterId = (typeof projectFilters)[number]["id"];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} data-project-card>
      <Image
        src={project.cover}
        alt={project.alt}
        fill
        sizes="(max-width: 700px) 88vw, 30rem"
        className={styles.cardImage}
      />
      <span className={styles.cardShade} aria-hidden="true" />

      <div className={styles.cardBody}>
        <span className={styles.cardIndex}>{project.index}</span>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardSubtitle}>{project.subtitle}</p>
        <p className={styles.cardMeta}>
          {project.year} · {project.role}
        </p>

        <div className={styles.cardFooter}>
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
            // Links are pending owner approval; keep the affordance visible
            // but inert so nothing dead ships.
            <span className={cn(styles.explore, styles.explorePending)}>
              Explore Project
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Case study coming soon</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const scope = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const filterRan = useRef(false);
  const [filter, setFilter] = useState<FilterId>("all");

  const visible = projects.filter(
    (project) =>
      project.status === "published" &&
      (filter === "all" || project.category === filter),
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: scope.current,
          start: "top 72%",
          once: true,
        };

        gsap.from("[data-work-header]", {
          y: 10,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-work-copy]", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.06,
          ease: "power3.out",
          scrollTrigger: trigger,
        });

        gsap.from("[data-project-card]", {
          x: 56,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: trigger,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  // Filter changes reflow the cards with a short fade instead of a layout jump.
  useGSAP(
    () => {
      if (!filterRan.current) {
        filterRan.current = true;
        return;
      }
      if (prefersReducedMotion()) return;

      gsap.from("[data-project-card]", {
        opacity: 0,
        y: 14,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
      });
    },
    { scope, dependencies: [filter] },
  );

  const updateProgress = useCallback(() => {
    const rail = railRef.current;
    const fill = progressRef.current;
    if (!rail || !fill) return;

    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 1;
    fill.style.transform = `scaleX(${Math.min(1, Math.max(0.08, ratio))})`;
  }, []);

  useEffect(() => {
    updateProgress();
    const onResize = () => updateProgress();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [filter, updateProgress]);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;

    const card = rail.querySelector<HTMLElement>("[data-project-card]");
    const step = card ? card.offsetWidth + 24 : rail.clientWidth * 0.8;
    rail.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={scope}
      id="work"
      className={styles.work}
      data-section="work"
      aria-labelledby="work-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.strip} />
        <figure className={cn(styles.collage, styles.collageA)}>
          <Image
            src="/assets/scenes/about-monolith-01.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 34vw, 30vw"
            className={styles.collageImage}
          />
        </figure>
        <figure className={cn(styles.collage, styles.collageB)}>
          <Image
            src="/assets/scenes/dev-facade.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 30vw, 26vw"
            className={styles.collageImage}
          />
        </figure>
        <span className={styles.arc} />
        <Sparkle className={styles.sparkle} size={30} />
      </div>

      <div className={cn("container", styles.inner)}>
        <header className={styles.topRow} data-work-header>
          <p className={styles.chapterIndex}>
            <strong>{projectsIntro.index}</strong>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterName}>{projectsIntro.label}</span>
          </p>

          <div className={styles.filters} role="group" aria-label="Filter projects">
            {projectFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.filter}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <div className={styles.layout}>
          <div className={styles.titleCol}>
            <p className={styles.kicker} data-work-copy>
              {projectsIntro.kicker}
            </p>

            <h2 id="work-title" className={styles.display}>
              <span className={styles.displaySans} data-work-copy>
                {projectsIntro.displaySans}
              </span>
              <span className={styles.displaySerif} data-work-copy>
                {projectsIntro.displaySerif}
              </span>
            </h2>

            <p className={styles.bodyRule} data-work-copy>
              {projectsIntro.body}
            </p>

            <div className={styles.counterRow} data-work-copy>
              <span className={styles.counterValue}>
                {String(visible.length).padStart(2, "0")}
              </span>
              <span className={styles.counterLabel}>Projects</span>
              <span className={styles.counterRule} aria-hidden="true" />
            </div>

            <p className={styles.noteRow} data-work-copy>
              <span className={styles.noteDot} aria-hidden="true" />
              {projectsIntro.note}
            </p>
          </div>

          <div className={styles.railWrap}>
            {visible.length === 0 ? (
              <p className={styles.empty}>
                No published projects in this category yet.
              </p>
            ) : (
              <div
                ref={railRef}
                className={styles.rail}
                role="region"
                aria-label="Project cards"
                tabIndex={0}
                onScroll={updateProgress}
              >
                {visible.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            )}

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.arrow}
                aria-label="Previous project"
                onClick={() => scrollRail(-1)}
              >
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.arrow}
                aria-label="Next project"
                onClick={() => scrollRail(1)}
              >
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <span className={styles.progress} aria-hidden="true">
                <span ref={progressRef} className={styles.progressFill} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
