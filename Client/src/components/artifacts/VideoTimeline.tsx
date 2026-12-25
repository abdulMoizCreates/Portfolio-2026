"use client";

import Image from "next/image";
import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./VideoTimeline.module.css";

const SCENES = {
  street: "/assets/scenes/contact-film-02.webp",
  skyline: "/assets/scenes/contact-film-01.webp",
  dusk: "/assets/scenes/contact-film-03.webp",
  mountain: "/assets/scenes/film-still-mountain.webp",
  ridges: "/assets/scenes/film-still-desert.webp",
} as const;

const v1Clips = [
  { id: "v1c1", left: "0%", width: "33%", thumbs: [SCENES.street, SCENES.skyline] },
  { id: "v1c2", left: "36%", width: "27%", thumbs: [SCENES.mountain, SCENES.ridges] },
  { id: "v1c3", left: "66%", width: "30%", thumbs: [SCENES.dusk, SCENES.skyline] },
] as const;

const v2Clips = [
  { id: "v2b1", left: "36%", width: "19%", thumb: SCENES.ridges },
  { id: "v2b2", left: "59%", width: "20%", thumb: SCENES.mountain },
] as const;

const v3Clips = [
  { id: "v3g1", left: "5%", width: "15%", tone: "graphicDeep", motif: "title" },
  { id: "v3g2", left: "38%", width: "18%", tone: "graphicLight", motif: "lower" },
  { id: "v3g3", left: "69%", width: "13%", tone: "graphicMid", motif: "plain" },
] as const;

const rulerLabels = [
  { text: "00:00", left: "0%" },
  { text: "00:06", left: "25%" },
  { text: "00:12", left: "50%" },
  { text: "00:18", left: "75%" },
  { text: "00:24", left: "100%" },
] as const;

const rulerTicks = Array.from({ length: 13 }, (_, index) => ({
  left: `${(index / 12) * 100}%`,
  major: index % 3 === 0,
}));

const markers = [
  { id: "edit", left: "36%" },
  { id: "split", left: "55%" },
  { id: "next", left: "66%" },
] as const;

const TIME_TOTAL = 24;
const TIME_FRAME_RATE = 24;
const PLAY_START = 0.08;
const PLAY_DURATION = 2.24;
const TIMELINE_TOTAL = 2.5;

function waveformGeometry(count: number, seed: number) {
  const step = 6;
  const width = count * step + 2;
  const height = 48;
  const cy = height / 2;
  const parts: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const x = 4 + index * step;
    const progress = index / (count - 1);
    const swell = 0.55 + 0.45 * Math.sin(progress * Math.PI);
    const grain = Math.abs(
      Math.sin(index * 1.63 + seed) * 0.58 +
        Math.sin(index * 0.47 + seed * 1.9) * 0.42,
    );
    const gate = Math.sin(index * 0.31 + seed * 0.7) > -0.72 ? 1 : 0.38;
    const amplitude = Math.max(1.8, (2.6 + 18 * grain) * swell * gate);

    parts.push(
      `M${x.toFixed(1)} ${(cy - amplitude).toFixed(1)}V${(cy + amplitude).toFixed(1)}`,
    );
  }

  return { width, height, d: parts.join("") };
}

const waveA = waveformGeometry(52, 1.2);
const waveB = waveformGeometry(25, 3.7);

const audioClips = [
  { id: "a1a", left: "0%", width: "63%", wave: waveA },
  { id: "a1b", left: "66%", width: "30%", wave: waveB },
] as const;

const ariaLabel =
  "Monochrome video-editing timeline illustration: a cream editing sheet holds a 24-second time ruler, three video tracks and an audio track. V1 carries three dark footage clips with small muted cinematic thumbnails; V2 holds two B-roll clips that touch, then split as the first trims to a dashed alignment guide; V3 holds slim title and motion-graphics bars; A1 holds two audio clips whose waveforms draw in from the left. A vertical playhead with a rounded tab sweeps across the sequence while the timecode advances, beside monochrome transport controls and a caption reading Timeline / 24 fps.";

export function VideoTimeline() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 900px)",
          tablet: "(min-width: 640px) and (max-width: 899.98px)",
          mobile: "(max-width: 639.98px)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const isDesktop = Boolean(context.conditions?.desktop);
          const q = gsap.utils.selector(root);

          const timecode = q<HTMLElement>("[data-timeline-timecode]")[0];
          const playhead = q<HTMLElement>("[data-timeline-playhead]")[0];
          const ticks = q<HTMLElement>("[data-timeline-tick]");
          const labels = q<HTMLElement>("[data-timeline-label]");
          const v1Clips = q<HTMLElement>('[data-timeline-track="v1"]');
          const v3Clips = q<HTMLElement>('[data-timeline-track="v3"]');
          const audioClips = q<HTMLElement>("[data-timeline-audio]");
          const waves = q<HTMLElement>("[data-timeline-wave-reveal]");
          const thumbs = q<HTMLElement>("[data-timeline-thumb]");
          const v1Thumbs = q<HTMLElement>(
            '[data-timeline-track="v1"] [data-timeline-thumb]',
          );
          const v2Thumbs = q<HTMLElement>(
            '[data-timeline-track="v2"] [data-timeline-thumb]',
          );
          const markers = q<HTMLElement>("[data-timeline-marker]");
          const trimHandles = q<HTMLElement>("[data-timeline-trim-handle]");
          const guide = q<HTMLElement>("[data-timeline-guide]")[0];
          const b1 = q<HTMLElement>('[data-timeline-clip="v2b1"]')[0];
          const b2 = q<HTMLElement>('[data-timeline-clip="v2b2"]')[0];
          const markerSplit = q<HTMLElement>(
            '[data-timeline-marker="split"]',
          )[0];

          if (
            !timecode ||
            !playhead ||
            !guide ||
            !b1 ||
            !b2 ||
            !markerSplit ||
            !v1Thumbs.length ||
            !v2Thumbs.length ||
            !thumbs.length
          ) {
            return;
          }

          const baseTimecode = timecode.textContent ?? "00:00:24:00";
          const syncTimecode = (time: number) => {
            const progress = gsap.utils.clamp(
              0,
              1,
              (time - PLAY_START) / PLAY_DURATION,
            );
            const totalFrames = Math.round(
              progress * TIME_TOTAL * TIME_FRAME_RATE,
            );
            const seconds = Math.floor(totalFrames / TIME_FRAME_RATE);
            const frames = totalFrames % TIME_FRAME_RATE;
            timecode.textContent = `00:00:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
          };

          let active = true;

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: isDesktop ? "top 88%" : "top 92%",
              end: isDesktop ? "top 40%" : "top 56%",
              scrub: 0.4,
              onRefresh: (self) => {
                /* Keep the timecode honest when the timeline mounts already
                   scrolled past (scrubbed callbacks are suppressed then). */
                if (!active) return;
                const duration = self.animation?.duration() ?? TIMELINE_TOTAL;
                syncTimecode(self.progress * duration);
              },
            },
            onUpdate: () => syncTimecode(timeline.time()),
          });

          /* 0.00 — ruler draws in and the playhead begins its sweep */
          timeline
            .fromTo(
              ticks,
              { scaleY: 0, transformOrigin: "50% 100%" },
              {
                scaleY: 1,
                duration: 0.16,
                stagger: 0.012,
                ease: "power1.out",
              },
              0.02,
            )
            .fromTo(
              labels,
              { autoAlpha: 0 },
              {
                autoAlpha: 1,
                duration: 0.14,
                stagger: 0.035,
                ease: "power1.out",
              },
              0.06,
            )
            .fromTo(
              playhead,
              { xPercent: -100 },
              { xPercent: 0, duration: PLAY_DURATION, ease: "none" },
              PLAY_START,
            );

          /* 0.14 — V1 footage clips slide in, thumbnails appear in sequence */
          v1Clips.forEach((clip, index) => {
            timeline.fromTo(
              clip,
              { autoAlpha: 0, xPercent: -9 },
              {
                autoAlpha: 1,
                xPercent: 0,
                duration: 0.22,
                ease: "power2.out",
              },
              0.14 + index * 0.07,
            );
          });
          timeline.fromTo(
            v1Thumbs,
            { autoAlpha: 0, scale: 1.12 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.16,
              stagger: 0.045,
              ease: "power2.out",
            },
            0.22,
          );

          /* Ruler markers land on the V1 cut points */
          const markerEdit = markers.find(
            (marker) => marker.dataset.timelineMarker === "edit",
          );
          const markerNext = markers.find(
            (marker) => marker.dataset.timelineMarker === "next",
          );
          if (markerEdit) {
            timeline.fromTo(
              markerEdit,
              { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                ease: "back.out(2)",
              },
              0.38,
            );
          }
          if (markerNext) {
            timeline.fromTo(
              markerNext,
              { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                ease: "back.out(2)",
              },
              0.54,
            );
          }

          /* 0.64 — V2 B-roll clips enter touching, then separate later */
          timeline
            .fromTo(
              b1,
              { autoAlpha: 0, xPercent: -7, width: "24%" },
              {
                autoAlpha: 1,
                xPercent: 0,
                duration: 0.22,
                ease: "power2.out",
              },
              0.64,
            )
            .fromTo(
              b2,
              { autoAlpha: 0, xPercent: 7, left: "60%" },
              {
                autoAlpha: 1,
                xPercent: 0,
                duration: 0.22,
                ease: "power2.out",
              },
              0.72,
            )
            .fromTo(
              v2Thumbs,
              { autoAlpha: 0, scale: 1.12 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.16,
                stagger: 0.06,
                ease: "power2.out",
              },
              0.84,
            );

          /* 0.94 — V3 title and motion-graphics bars */
          v3Clips.forEach((bar, index) => {
            timeline.fromTo(
              bar,
              { autoAlpha: 0, xPercent: -14 },
              {
                autoAlpha: 1,
                xPercent: 0,
                duration: 0.2,
                ease: "power2.out",
              },
              0.94 + index * 0.07,
            );
          });

          /* 1.06 — A1 audio clips slide in, waveforms draw left to right */
          timeline
            .fromTo(
              audioClips,
              { autoAlpha: 0, xPercent: -6 },
              {
                autoAlpha: 1,
                xPercent: 0,
                duration: 0.2,
                stagger: 0.06,
                ease: "power2.out",
              },
              1.06,
            )
            .fromTo(
              waves,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.3,
                stagger: 0.12,
                ease: "power1.inOut",
              },
              1.16,
            );

          /* 1.62 — guide appears, B1 trims with handles, B2 aligns, marker */
          timeline
            .fromTo(
              guide,
              { autoAlpha: 0, scaleY: 0.4, transformOrigin: "50% 0%" },
              {
                autoAlpha: 0.9,
                scaleY: 1,
                duration: 0.1,
                ease: "power2.out",
              },
              1.62,
            )
            .fromTo(
              trimHandles,
              { autoAlpha: 0, scaleY: 0.5 },
              {
                autoAlpha: 1,
                scaleY: 1,
                duration: 0.12,
                stagger: 0.02,
                ease: "back.out(1.8)",
              },
              1.64,
            )
            .to(
              b1,
              { width: "19%", duration: 0.24, ease: "power3.inOut" },
              1.66,
            )
            .to(
              trimHandles,
              { autoAlpha: 0, duration: 0.1, ease: "power1.in" },
              1.88,
            )
            .to(
              b2,
              { left: "59%", duration: 0.16, ease: "power3.out" },
              1.86,
            )
            .fromTo(
              markerSplit,
              { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                ease: "back.out(2)",
              },
              1.9,
            )
            .to(
              guide,
              { autoAlpha: 0, duration: 0.14, ease: "power1.in" },
              1.98,
            )
            .to({}, { duration: 0.24 }, 2.26);

          return () => {
            active = false;
            timecode.textContent = baseTimecode;
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <figure
      ref={rootRef}
      className={styles.timeline}
      role="img"
      aria-label={ariaLabel}
      data-timeline
    >
      <div className={styles.stage} aria-hidden="true" data-timeline-stage>
        <span className={styles.caption} data-timeline-caption>
          <span className={styles.captionDot} />
          Timeline / 24 fps
        </span>

        <div className={styles.sheet} data-timeline-sheet>
          <div className={styles.sheetHeader}>
            <span className={styles.sheetTitle}>
              <span className={styles.sheetTitleSerif}>Sequence</span>
              <span className={styles.sheetTitleNum}>01</span>
            </span>
            <span className={styles.timecode} data-timeline-timecode>
              00:00:24:00
            </span>
          </div>

          <div className={styles.timelineArea} data-timeline-area>
            <div className={styles.rulerRow}>
              <span className={styles.rulerCorner} />
              <div className={styles.rulerLane}>
                {rulerTicks.map((tick, index) => (
                  <span
                    key={index}
                    className={cn(
                      styles.tick,
                      tick.major && styles.tickMajor,
                    )}
                    style={{ left: tick.left }}
                    data-timeline-tick
                  />
                ))}
                {rulerLabels.map((label, index) => (
                  <span
                    key={label.text}
                    className={styles.rulerLabel}
                    style={{ left: label.left }}
                    data-timeline-align={
                      index === 0 ? "start" : index === 4 ? "end" : "mid"
                    }
                    data-timeline-label
                  >
                    {label.text}
                  </span>
                ))}
                {markers.map((marker) => (
                  <span
                    key={marker.id}
                    className={styles.marker}
                    style={{ left: marker.left }}
                    data-timeline-marker={marker.id}
                  >
                    <span className={styles.markerShape} />
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.tracks}>
              {/* V1 — main footage */}
              <div className={cn(styles.trackRow, styles.trackV1)}>
                <span className={styles.trackLabel}>
                  <svg
                    className={styles.trackIcon}
                    viewBox="0 0 12 12"
                    focusable="false"
                  >
                    <rect
                      x="1.5"
                      y="2.5"
                      width="9"
                      height="7"
                      rx="1.9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path d="M5 4.35 8.2 6 5 7.65Z" fill="currentColor" />
                  </svg>
                  V1
                </span>
                <div className={styles.lane}>
                  {v1Clips.map((clip) => (
                    <div
                      key={clip.id}
                      className={cn(
                        styles.clipSurface,
                        styles.clipAbs,
                        styles.clipDark,
                      )}
                      style={{ left: clip.left, width: clip.width }}
                      data-timeline-clip={clip.id}
                      data-timeline-track="v1"
                    >
                      <div className={styles.thumbs}>
                        {clip.thumbs.map((src, index) => (
                          <span
                            key={`${clip.id}-${index}`}
                            className={styles.thumb}
                            data-timeline-thumb
                          >
                            <Image
                              src={src}
                              alt=""
                              fill
                              sizes="(max-width: 899px) 14vw, 8vw"
                              className={styles.thumbImg}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* V2 — B-roll overlay */}
              <div className={cn(styles.trackRow, styles.trackV2)}>
                <span className={styles.trackLabel}>
                  <svg
                    className={styles.trackIcon}
                    viewBox="0 0 12 12"
                    focusable="false"
                  >
                    <rect
                      x="1.5"
                      y="2.5"
                      width="9"
                      height="7"
                      rx="1.9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path d="M5 4.35 8.2 6 5 7.65Z" fill="currentColor" />
                  </svg>
                  V2
                </span>
                <div className={styles.lane}>
                  <div
                    className={styles.clipShell}
                    style={{ left: v2Clips[0].left, width: v2Clips[0].width }}
                    data-timeline-clip={v2Clips[0].id}
                    data-timeline-track="v2"
                  >
                    <div
                      className={cn(
                        styles.clipSurface,
                        styles.clipFill,
                        styles.clipMid,
                      )}
                    >
                      <div className={styles.thumbs}>
                        <span className={styles.thumb} data-timeline-thumb>
                          <Image
                            src={v2Clips[0].thumb}
                            alt=""
                            fill
                            sizes="(max-width: 899px) 12vw, 7vw"
                            className={styles.thumbImg}
                          />
                        </span>
                      </div>
                    </div>
                    <span
                      className={cn(styles.trimHandle, styles.trimLeft)}
                      data-timeline-trim-handle
                    />
                    <span
                      className={cn(styles.trimHandle, styles.trimRight)}
                      data-timeline-trim-handle
                    />
                  </div>
                  <div
                    className={cn(
                      styles.clipSurface,
                      styles.clipAbs,
                      styles.clipMid,
                    )}
                    style={{ left: v2Clips[1].left, width: v2Clips[1].width }}
                    data-timeline-clip={v2Clips[1].id}
                    data-timeline-track="v2"
                  >
                    <div className={styles.thumbs}>
                      <span className={styles.thumb} data-timeline-thumb>
                        <Image
                          src={v2Clips[1].thumb}
                          alt=""
                          fill
                          sizes="(max-width: 899px) 12vw, 7vw"
                          className={styles.thumbImg}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* V3 — titles and motion graphics */}
              <div className={cn(styles.trackRow, styles.trackV3)}>
                <span className={styles.trackLabel}>
                  <svg
                    className={styles.trackIcon}
                    viewBox="0 0 12 12"
                    focusable="false"
                  >
                    <rect
                      x="1.5"
                      y="2.5"
                      width="9"
                      height="7"
                      rx="1.9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path d="M5 4.35 8.2 6 5 7.65Z" fill="currentColor" />
                  </svg>
                  V3
                </span>
                <div className={styles.lane}>
                  {v3Clips.map((bar) => (
                    <div
                      key={bar.id}
                      className={cn(
                        styles.clipSurface,
                        styles.clipAbs,
                        styles.graphicBar,
                        styles[bar.tone],
                      )}
                      style={{ left: bar.left, width: bar.width }}
                      data-timeline-clip={bar.id}
                      data-timeline-track="v3"
                    >
                      {bar.motif === "title" && (
                        <span className={styles.graphicTitle}>
                          <span className={styles.graphicLetter}>T</span>
                          <span className={styles.graphicRule} />
                        </span>
                      )}
                      {bar.motif === "lower" && (
                        <span className={styles.graphicLower}>
                          <span className={styles.graphicDot} />
                          <span className={styles.graphicStack}>
                            <span className={styles.graphicRuleShort} />
                            <span className={styles.graphicRuleTiny} />
                          </span>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* A1 — audio waveform */}
              <div className={cn(styles.trackRow, styles.trackAudio)}>
                <span className={styles.trackLabel}>
                  <svg
                    className={styles.trackIcon}
                    viewBox="0 0 12 12"
                    focusable="false"
                  >
                    <path
                      d="M1.8 5.1v1.8M3.9 3.4v5.2M6 2v8M8.1 3.8v4.4M10.2 5v2"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.2"
                    />
                  </svg>
                  A1
                </span>
                <div className={styles.lane}>
                  {audioClips.map((clip) => (
                    <div
                      key={clip.id}
                      className={cn(
                        styles.clipSurface,
                        styles.clipAbs,
                        styles.audioClip,
                      )}
                      style={{ left: clip.left, width: clip.width }}
                      data-timeline-clip={clip.id}
                      data-timeline-track="a1"
                      data-timeline-audio
                    >
                      <div
                        className={styles.waveReveal}
                        data-timeline-wave-reveal
                      >
                        <svg
                          className={styles.waveForm}
                          viewBox={`0 0 ${clip.wave.width} ${clip.wave.height}`}
                          preserveAspectRatio="none"
                          focusable="false"
                        >
                          <path d={clip.wave.d} />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.guideLayer}>
              <span
                className={styles.alignGuide}
                style={{ left: "55%" }}
                data-timeline-guide
              />
            </div>

            <div className={styles.playheadTrack} data-timeline-playhead>
              <span className={styles.playheadLine} />
              <span className={styles.playheadHead}>
                <svg viewBox="0 0 14 18" focusable="false">
                  <path
                    d="M3.1 1H10.9C12.06 1 13 1.94 13 3.1V8.2C13 9.06 12.52 9.85 11.76 10.23L7 12.6L2.24 10.23C1.48 9.85 1 9.06 1 8.2V3.1C1 1.94 1.94 1 3.1 1Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className={styles.playheadDot} />
            </div>
          </div>
        </div>

        <div className={styles.transport} data-timeline-transport>
          <span className={styles.transportGlyph}>
            <svg viewBox="0 0 16 16" focusable="false">
              <path
                d="M4 3.4h1.5v9.2H4zM12 3.4 6.1 8l5.9 4.6z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className={cn(styles.transportGlyph, styles.transportPlay)}>
            <svg viewBox="0 0 16 16" focusable="false">
              <path d="M5.7 3.4 12.5 8l-6.8 4.6z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.transportGlyph}>
            <svg viewBox="0 0 16 16" focusable="false">
              <path
                d="M10.5 3.4H12v9.2h-1.5zM4 3.4 9.9 8 4 12.6z"
                fill="currentColor"
              />
            </svg>
          </span>
        </div>
      </div>
    </figure>
  );
}
