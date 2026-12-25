import Image from "next/image";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import { captureSceneStyles, type ArtifactScene } from "./scene";
import styles from "./FilmStoryboard.module.css";

const shots = [
  {
    id: "plan",
    index: "01",
    label: "Plan",
    src: "/assets/scenes/ai-still-tree.webp",
    position: "50% 52%",
  },
  {
    id: "visualize",
    index: "02",
    label: "Visualize",
    src: "/assets/scenes/film-still-mountain.webp",
    position: "50% 56%",
  },
  {
    id: "realize",
    index: "03",
    label: "Realize",
    src: "/assets/scenes/ai-still-city.webp",
    position: "50% 54%",
  },
] as const;

const tools = ["Runway", "Pika", "Kling", "Sora"] as const;

const TIMELINE_TOTAL = 2.5;
const PHASE_START = [0.18, 1.0, 1.82] as const;
const SWEEP_OFFSET = 0.04;
const SWEEP_DURATION = 0.46;
const SWEEP_EASE = "power2.inOut";

const IDLE_SHADE = 0.3;
const IDLE_INDEX = "rgba(237, 230, 222, 0.32)";
const ACTIVE_INDEX = "rgba(237, 230, 222, 0.82)";
const IDLE_TITLE = "rgba(237, 230, 222, 0.52)";
const ACTIVE_TITLE = "rgb(248, 243, 236)";
const IDLE_DOT_ALPHA = 0.24;
const ACTIVE_DOT_SCALE = 1.25;

const ariaLabel =
  "AI filmmaking storyboard illustration: a dark cinema monitor holds a 2.39:1 viewfinder with corner brackets, a faint rule-of-thirds grid, a centre reticle and a 2.39 : 1 ratio mark. A render scan sweeps three storyboard shots in sequence — 01 Plan, 02 Visualize, 03 Realize — turning each dim monochrome sketch in the three 16:9 storyboard cards into a full-colour frame while its progress segment fills, each card lights up as the active shot and the viewfinder previews it. The HUD stage label advances from 01 Plan to 02 Visualize to 03 Realize; a caption at the foot reads Storyboard / 03 shots beside four outlined tool chips: Runway, Pika, Kling and Sora.";

export function buildFilmStoryboard(root: HTMLElement): ArtifactScene | null {
  const restoreStyles = captureSceneStyles(root);
  const q = gsap.utils.selector(root);

          const brackets = q<HTMLElement>("[data-film-brackets]")[0];
          const ratio = q<HTMLElement>("[data-film-ratio]")[0];
          const vfScan = q<HTMLElement>("[data-film-vf-scan]")[0];
          const vfShots = q<HTMLElement>("[data-film-shot]");
          const shotImgs = q<HTMLElement>("[data-film-shot] img");
          const hudLabels = q<HTMLElement>("[data-film-hud]");
          const cardRings = q<HTMLElement>("[data-film-card-ring]");
          const cardShades = q<HTMLElement>("[data-film-card-shade]");
          const cardIndexes = q<HTMLElement>("[data-film-card-index]");
          const cardTitles = q<HTMLElement>("[data-film-card-title]");
          const cardDots = q<HTMLElement>("[data-film-card-dot]");
          const cardRenders = q<HTMLElement>("[data-film-card-render]");
          const cardScans = q<HTMLElement>("[data-film-card-scan]");
          const progressFills = q<HTMLElement>("[data-film-progress-fill]");

          const count = shots.length;
          if (
            !brackets ||
            !ratio ||
            !vfScan ||
            vfShots.length !== count ||
            shotImgs.length !== count ||
            hudLabels.length !== count ||
            cardRings.length !== count ||
            cardShades.length !== count ||
            cardIndexes.length !== count ||
            cardTitles.length !== count ||
            cardDots.length !== count ||
            cardRenders.length !== count ||
            cardScans.length !== count ||
            progressFills.length !== count
          ) {
            restoreStyles();
            return null;
          }

          const timeline = gsap.timeline({ defaults: { ease: "none" } });

          /* 0.00 — viewfinder brackets settle and the first stage label enters */
          timeline
            .fromTo(
              brackets,
              { scale: 1.045, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1, duration: 0.22, ease: "power2.out" },
              0.02,
            )
            .fromTo(
              ratio,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.18, ease: "power1.out" },
              0.12,
            )
            .fromTo(
              hudLabels[0],
              { autoAlpha: 0, yPercent: 16 },
              { autoAlpha: 1, yPercent: 0, duration: 0.18, ease: "power2.out" },
              0.06,
            );

          PHASE_START.forEach((start, index) => {
            const sweepStart = start + SWEEP_OFFSET;
            const sweepEnd = sweepStart + SWEEP_DURATION;
            const nextStart = PHASE_START[index + 1];

            /* Phase start — card wakes up, sketch resolves to colour, the
               viewfinder previews the shot and its progress segment fills. */
            timeline
              .fromTo(
                cardRings[index],
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.16, ease: "power2.out" },
                start,
              )
              .fromTo(
                cardShades[index],
                { opacity: IDLE_SHADE },
                { opacity: 0, duration: 0.2, ease: "power1.out" },
                start,
              )
              .fromTo(
                cardIndexes[index],
                { color: IDLE_INDEX },
                { color: ACTIVE_INDEX, duration: 0.2, ease: "power1.out" },
                start,
              )
              .fromTo(
                cardTitles[index],
                { color: IDLE_TITLE },
                { color: ACTIVE_TITLE, duration: 0.2, ease: "power1.out" },
                start,
              )
              .fromTo(
                cardDots[index],
                { opacity: IDLE_DOT_ALPHA, scale: 1 },
                {
                  opacity: 1,
                  scale: ACTIVE_DOT_SCALE,
                  duration: 0.18,
                  ease: "back.out(2)",
                },
                start,
              )
              .fromTo(
                cardRenders[index],
                { clipPath: "inset(0% 100% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                },
                sweepStart,
              )
              .fromTo(
                cardScans[index],
                { left: "0%", autoAlpha: 0 },
                {
                  left: "100%",
                  autoAlpha: 1,
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                  immediateRender: false,
                },
                sweepStart,
              )
              .to(
                cardScans[index],
                { autoAlpha: 0, duration: 0.08, ease: "power1.in" },
                sweepEnd - 0.02,
              )
              .fromTo(
                progressFills[index],
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                  transformOrigin: "0% 50%",
                },
                sweepStart,
              )
              .fromTo(
                vfShots[index],
                { clipPath: "inset(0% 100% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                },
                sweepStart,
              )
              .fromTo(
                shotImgs[index],
                { scale: 1.06 },
                {
                  scale: 1,
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                  transformOrigin: "50% 50%",
                },
                sweepStart,
              )
              .fromTo(
                vfScan,
                { left: "0%", autoAlpha: 0 },
                {
                  left: "100%",
                  autoAlpha: 1,
                  duration: SWEEP_DURATION,
                  ease: SWEEP_EASE,
                  immediateRender: false,
                },
                sweepStart,
              )
              .to(
                vfScan,
                { autoAlpha: 0, duration: 0.08, ease: "power1.in" },
                sweepEnd - 0.02,
              );

            /* HUD stage label hands over to the new shot */
            if (index > 0) {
              timeline
                .to(
                  hudLabels[index - 1],
                  {
                    autoAlpha: 0,
                    yPercent: -16,
                    duration: 0.12,
                    ease: "power1.in",
                  },
                  start + 0.01,
                )
                .fromTo(
                  hudLabels[index],
                  { autoAlpha: 0, yPercent: 16 },
                  {
                    autoAlpha: 1,
                    yPercent: 0,
                    duration: 0.16,
                    ease: "power2.out",
                  },
                  start + 0.07,
                );
            }

            /* As the next shot begins, the previous card settles back to idle */
            if (nextStart !== undefined) {
              timeline
                .to(
                  cardRings[index],
                  { autoAlpha: 0, duration: 0.14, ease: "power1.in" },
                  nextStart,
                )
                .to(
                  cardShades[index],
                  { opacity: IDLE_SHADE, duration: 0.18, ease: "power1.inOut" },
                  nextStart,
                )
                .to(
                  cardIndexes[index],
                  { color: IDLE_INDEX, duration: 0.18, ease: "power1.inOut" },
                  nextStart,
                )
                .to(
                  cardTitles[index],
                  { color: IDLE_TITLE, duration: 0.18, ease: "power1.inOut" },
                  nextStart,
                )
                .to(
                  cardDots[index],
                  {
                    opacity: IDLE_DOT_ALPHA,
                    scale: 1,
                    duration: 0.16,
                    ease: "power1.inOut",
                  },
                  nextStart,
                );
            }
          });

          /* Hold on the finished storyboard for a beat */
          timeline.to({}, { duration: 0.18 }, TIMELINE_TOTAL - 0.18);

  return {
    timeline,
    cleanup: restoreStyles,
  };
}

export function FilmStoryboard() {
  return (
    <figure
      className={styles.board}
      role="img"
      aria-label={ariaLabel}
      data-film-storyboard
    >
      <div className={styles.stage} aria-hidden="true" data-film-stage>
        {/* Viewfinder ---------------------------------------------------- */}
        <div className={styles.viewfinder} data-film-viewfinder>
          <div className={styles.screen} data-film-screen>
            <div className={styles.empty} />

            {shots.map((shot) => (
              <div
                key={shot.id}
                className={styles.shot}
                data-film-shot={shot.id}
              >
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  sizes="(max-width: 899px) 92vw, 46vw"
                  className={styles.shotImg}
                  style={{ objectPosition: shot.position }}
                />
              </div>
            ))}

            <span className={styles.vfScan} data-film-vf-scan />

            <div className={styles.rules}>
              <span
                className={styles.ruleV}
                style={{ left: "33.333%" }}
              />
              <span
                className={styles.ruleV}
                style={{ left: "66.667%" }}
              />
              <span
                className={styles.ruleH}
                style={{ top: "33.333%" }}
              />
              <span
                className={styles.ruleH}
                style={{ top: "66.667%" }}
              />
            </div>

            <span className={styles.reticle}>
              <svg viewBox="0 0 44 44" focusable="false">
                <circle cx="22" cy="22" r="10.5" />
                <path d="M22 1.5V9.5M22 34.5V42.5M1.5 22H9.5M34.5 22H42.5" />
                <circle className={styles.reticleDot} cx="22" cy="22" r="1.3" />
              </svg>
            </span>

            <div className={styles.brackets} data-film-brackets>
              <span
                className={cn(styles.bracket, styles.bracketTL)}
              />
              <span
                className={cn(styles.bracket, styles.bracketTR)}
              />
              <span
                className={cn(styles.bracket, styles.bracketBL)}
              />
              <span
                className={cn(styles.bracket, styles.bracketBR)}
              />
            </div>

            <div className={styles.hud}>
              <span className={styles.vfLabel}>
                <span className={styles.vfDot} />
                <span className={styles.hudLabels}>
                  {shots.map((shot) => (
                    <span
                      key={shot.id}
                      className={styles.hudStage}
                      data-film-hud={shot.id}
                    >
                      <span className={styles.hudNum}>{shot.index}</span>
                      <span className={styles.hudWord}>{shot.label}</span>
                    </span>
                  ))}
                </span>
              </span>
              <span className={styles.vfRatio} data-film-ratio>
                2.39 : 1
              </span>
            </div>
          </div>
        </div>

        {/* Render progress ------------------------------------------------ */}
        <div className={styles.progress}>
          {shots.map((shot) => (
            <span key={shot.id} className={styles.progressSeg}>
              <span
                className={styles.progressFill}
                data-film-progress-fill={shot.id}
              />
            </span>
          ))}
        </div>

        {/* Storyboard frames ---------------------------------------------- */}
        <div className={styles.cards}>
          {shots.map((shot, index) => (
            <div
              key={shot.id}
              className={styles.card}
              data-film-card={shot.id}
              data-state={index === shots.length - 1 ? "active" : "idle"}
            >
              <div className={styles.cardFrame}>
                <div className={styles.cardSketch}>
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(max-width: 899px) 30vw, 16vw"
                    className={styles.cardSketchImg}
                    style={{ objectPosition: shot.position }}
                  />
                </div>
                <div
                  className={styles.cardRender}
                  data-film-card-render={shot.id}
                >
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(max-width: 899px) 30vw, 16vw"
                    className={styles.cardRenderImg}
                    style={{ objectPosition: shot.position }}
                  />
                </div>
                <span
                  className={styles.cardScan}
                  data-film-card-scan={shot.id}
                />
                <span
                  className={styles.cardShade}
                  data-film-card-shade={shot.id}
                />
                <span
                  className={styles.cardRing}
                  data-film-card-ring={shot.id}
                />
              </div>

              <div className={styles.cardMeta}>
                <span
                  className={styles.cardIndex}
                  data-film-card-index={shot.id}
                >
                  {shot.index}
                </span>
                <span
                  className={styles.cardTitle}
                  data-film-card-title={shot.id}
                >
                  {shot.label}
                </span>
                <span
                  className={styles.cardDot}
                  data-film-card-dot={shot.id}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Caption and AI tool rail --------------------------------------- */}
        <div className={styles.footer}>
          <span className={styles.caption} data-film-caption>
            <span className={styles.captionDot} />
            Storyboard / 03 shots
          </span>
          <span className={styles.tools}>
            {tools.map((tool) => (
              <span key={tool} className={styles.toolChip} data-film-tool={tool}>
                {tool}
              </span>
            ))}
          </span>
        </div>
      </div>
    </figure>
  );
}
