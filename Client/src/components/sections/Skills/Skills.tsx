import { AiFilmmakingArt } from "./AiFilmmakingArt";
import { DevelopmentArt } from "./DevelopmentArt";
import { SkillScene } from "./SkillScene";
import { VideoEditingArt } from "./VideoEditingArt";
import { VisualDesignArt } from "./VisualDesignArt";

import { skillChapters, skillPager } from "@/data/skills";

import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section
      id="skills"
      className={styles.skills}
      data-section="skills"
      aria-label="Skills and disciplines"
    >
      {skillChapters.map((chapter, index) => {
        const visual =
          chapter.id === "development" ? (
            <DevelopmentArt chapter={chapter} />
          ) : chapter.id === "visual-design" ? (
            <VisualDesignArt />
          ) : chapter.id === "video-editing" ? (
            <VideoEditingArt chapter={chapter} />
          ) : (
            <AiFilmmakingArt chapter={chapter} />
          );

        return (
          <SkillScene
            key={chapter.id}
            chapter={chapter}
            chapters={skillChapters}
            activeIndex={index}
            total={skillPager.total}
            visual={visual}
          />
        );
      })}
    </section>
  );
}
