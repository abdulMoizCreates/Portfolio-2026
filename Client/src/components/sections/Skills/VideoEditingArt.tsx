import Image from "next/image";

import { CinemaCamera } from "@/components/artifacts/CinemaCamera";
import { AeGlyph, PremiereGlyph } from "@/components/artifacts/ToolGlyphs";
import { ToolTile } from "@/components/artifacts/ToolTile";
import { Sparkle } from "@/components/primitives/Sparkle";
import type { SkillChapter } from "@/types/content";

import styles from "./Skills.module.css";

const frames = [
  { src: "/assets/scenes/film-still-mountain.webp", alt: "Mountain ridge in film still" },
  { src: "/assets/scenes/film-still-desert.webp", alt: "Desert light in film still" },
  { src: "/assets/scenes/contact-film-01.webp", alt: "Cinematic frame study" },
  { src: "/assets/scenes/contact-film-02.webp", alt: "Cinematic frame study" },
];

const trackLayout = [
  { left: "4%", width: "41%", tone: "a" },
  { left: "14%", width: "56%", tone: "b" },
  { left: "27%", width: "38%", tone: "c" },
];

const wave = [3, 7, 4, 10, 6, 13, 5, 9, 4, 12, 7, 5, 11, 3, 8, 6, 13, 5, 9, 4];

export function VideoEditingArt({ chapter }: { chapter: SkillChapter }) {
  return (
    <div className={styles.videoArt}>
      <div className={styles.filmStrip} data-skill-item>
        <div className={styles.filmFrames}>
          {frames.map((frame, index) => (
            <div className={styles.filmFrame} key={frame.src}>
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 899px) 17vw, 12vw"
                className={styles.filmFrameImage}
              />
              <span className={styles.filmFrameIndex}>0{index + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.editBay} data-skill-item>
        <div className={styles.editBar}>
          <span className={styles.editDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={styles.editFile}>sequence-01.prproj</span>
          <span className={styles.editFormat}>4K · 24 FPS</span>
        </div>

        <div className={styles.editBody}>
          <div className={styles.editPreview}>
            <Image
              src="/assets/scenes/film-still-mountain.webp"
              alt="Mountain sequence preview"
              fill
              sizes="(max-width: 899px) 38vw, 30vw"
              className={styles.editPreviewImage}
            />
            <span className={styles.previewPlay} aria-hidden="true">
              ▶
            </span>
            <div className={styles.previewMetaRow}>
              <span>SCENE 04</span>
              <span>00:00:12:08</span>
            </div>
          </div>

          <div className={styles.editSide}>
            <span className={styles.editSideTitle}>Sequence 01</span>
            <div className={styles.editStat}>
              <span>Duration</span>
              <span>00:24:16</span>
            </div>
            <div className={styles.editStat}>
              <span>Resolution</span>
              <span>3840 × 2160</span>
            </div>
            <div className={styles.editStat}>
              <span>Color</span>
              <span>Rec. 709</span>
            </div>
            <span className={styles.editSideNote}>A story is built in the cut.</span>
          </div>
        </div>

        <div className={styles.editTimeline}>
          <div className={styles.timelineRuler} aria-hidden="true">
            {Array.from({ length: 25 }, (_, index) => (
              <span key={index} />
            ))}
          </div>

          {chapter.capabilities.map((capability, index) => {
            const track = trackLayout[index];
            return (
              <div className={styles.editTrack} key={capability.title}>
                <span className={styles.editTrackLabel}>{capability.title}</span>
                <span className={styles.trackLane}>
                  <span
                    className={styles.trackClip}
                    data-tone={track.tone}
                    style={{ left: track.left, width: track.width }}
                  />
                </span>
              </div>
            );
          })}

          <span className={styles.playhead} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.playbar} data-skill-item>
        <span className={styles.playbarIcon} aria-hidden="true">
          ▶
        </span>
        <span className={styles.playbarLabel}>Play sequence</span>
        <span className={styles.playbarWave} aria-hidden="true">
          {wave.map((height, index) => (
            <span key={index} style={{ height: `${height}px` }} />
          ))}
        </span>
        <span className={styles.playbarTime}>00:24</span>
      </div>

      <div className={styles.videoCamera} data-skill-item>
        <CinemaCamera variant="video" />
      </div>

      <ToolTile
        label="Premiere Pro"
        className={styles.videoPr}
        size="4.25rem"
        tilt="6deg"
      >
        <PremiereGlyph />
      </ToolTile>

      <ToolTile
        label="After Effects"
        className={styles.videoAe}
        size="4.25rem"
        tilt="-5deg"
      >
        <AeGlyph />
      </ToolTile>

      <Sparkle className={styles.videoSparkle} size={24} />
    </div>
  );
}
