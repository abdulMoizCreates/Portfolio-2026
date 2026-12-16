import Image from "next/image";

import { CinemaCamera } from "@/components/artifacts/CinemaCamera";
import { OpenAIGlyph, PikaGlyph, RunwayGlyph } from "@/components/artifacts/ToolGlyphs";
import { Sparkle } from "@/components/primitives/Sparkle";
import type { SkillChapter } from "@/types/content";

import styles from "./Skills.module.css";

const tools = [
  { name: "Runway", role: "Video", glyph: <RunwayGlyph /> },
  { name: "OpenAI", role: "Image", glyph: <OpenAIGlyph /> },
  { name: "Pika", role: "Motion", glyph: <PikaGlyph /> },
];

export function AiFilmmakingArt({ chapter }: { chapter: SkillChapter }) {
  return (
    <div className={styles.aiArt}>
      <div className={styles.aiFrame} data-skill-item>
        <span className={styles.aiPerfs} aria-hidden="true" />
        <Image
          src="/assets/scenes/ai-still-tree.webp"
          alt="A lone tree in a cinematic landscape, an AI film study"
          fill
          sizes="(max-width: 899px) 46vw, 34vw"
          className={styles.aiFrameImage}
        />
        <span className={styles.aiFrameShade} aria-hidden="true" />
        <span className={styles.aiFrameTag}>GEN / 001</span>
        <span className={styles.aiFrameTime}>00:00:08:12</span>
        <span className={styles.aiFrameTitle}>
          A quiet place,
          <em>after the wind.</em>
        </span>
      </div>

      <div className={styles.promptPanel} data-skill-item>
        <div className={styles.promptHeader}>
          <span>Prompt / Scene 04</span>
          <span className={styles.promptStatus}>
            <span aria-hidden="true" /> Ready
          </span>
        </div>

        <p className={styles.promptText}>
          A lone figure beneath a pale moon, soft wind through the trees, 35mm
          grain, muted ochre light.
        </p>

        <div className={styles.aiChips}>
          {chapter.capabilities.map((capability) => (
            <span className={styles.aiChip} key={capability.title}>
              {capability.title}
            </span>
          ))}
        </div>

        <div className={styles.promptFooter}>
          <span>Seed 2094</span>
          <span className={styles.promptGenerate}>Generate ↗</span>
        </div>
      </div>

      <div className={styles.gradePanel} data-skill-item>
        <div className={styles.gradeHeader}>
          <span>Color grade</span>
          <span>Rec. 709</span>
        </div>

        <div className={styles.gradeRow}>
          <span>Exposure</span>
          <span className={styles.gradeTrack}>
            <span style={{ left: "64%" }} />
          </span>
          <span>+0.4</span>
        </div>
        <div className={styles.gradeRow}>
          <span>Contrast</span>
          <span className={styles.gradeTrack}>
            <span style={{ left: "41%" }} />
          </span>
          <span>+12</span>
        </div>
        <div className={styles.gradeRow}>
          <span>LUT</span>
          <span className={styles.gradeTrack}>
            <span style={{ left: "76%" }} />
          </span>
          <span>Ochre</span>
        </div>
      </div>

      <div className={styles.aiTools} data-skill-item>
        <div className={styles.aiToolsHeader}>
          <span>Models</span>
          <span>03</span>
        </div>
        {tools.map((tool) => (
          <div className={styles.aiTool} key={tool.name}>
            <span className={styles.aiToolGlyph}>{tool.glyph}</span>
            <span className={styles.aiToolName}>{tool.name}</span>
            <span className={styles.aiToolRole}>{tool.role}</span>
          </div>
        ))}
      </div>

      <div className={styles.aiCamera} data-skill-item>
        <CinemaCamera variant="ai" />
      </div>

      <Sparkle className={styles.aiSparkle} size={24} />
    </div>
  );
}
