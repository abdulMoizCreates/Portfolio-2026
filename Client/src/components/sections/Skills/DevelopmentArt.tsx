import Image from "next/image";

import { ReactGlyph } from "@/components/artifacts/ToolGlyphs";
import { ToolTile } from "@/components/artifacts/ToolTile";
import { Sparkle } from "@/components/primitives/Sparkle";
import type { SkillChapter } from "@/types/content";

import styles from "./Skills.module.css";

export function DevelopmentArt({ chapter }: { chapter: SkillChapter }) {
  return (
    <div className={styles.devArt}>
      <div className={styles.devPhotoA} data-skill-item>
        <Image
          src="/assets/scenes/dev-facade.webp"
          alt="Modern glass facade with repeating structural lines"
          fill
          sizes="(max-width: 899px) 34vw, 24vw"
          className={styles.devPhotoImage}
        />
      </div>

      <div className={styles.devPhotoB} data-skill-item>
        <Image
          src="/assets/scenes/about-monolith-02.webp"
          alt="Architectural study in concrete and glass"
          fill
          sizes="(max-width: 899px) 22vw, 14vw"
          className={styles.devPhotoImage}
        />
      </div>

      <div className={styles.devBrowser} data-skill-item>
        <div className={styles.devBrowserBar}>
          <span className={styles.browserDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={styles.browserUrl}>abdulmoiz.dev / build</span>
          <span className={styles.browserArrow} aria-hidden="true">
            ↗
          </span>
        </div>

        <div className={styles.devBrowserBody}>
          <div className={styles.devCode} aria-hidden="true">
            <div className={styles.devCodeLine}>
              <span className={styles.codeMuted}>01</span>{" "}
              <span className={styles.codeKeyword}>const</span> build = (
              <span className={styles.codeFn}>idea</span>) =&gt; {"{"}
            </div>
            <div className={styles.devCodeLine} data-indent="1">
              <span className={styles.codeMuted}>02</span>{" "}
              <span className={styles.codeKeyword}>return</span> idea
            </div>
            <div className={styles.devCodeLine} data-indent="2">
              <span className={styles.codeMuted}>03</span> .<span className={styles.codeFn}>design</span>()
            </div>
            <div className={styles.devCodeLine} data-indent="2">
              <span className={styles.codeMuted}>04</span> .<span className={styles.codeFn}>develop</span>()
            </div>
            <div className={styles.devCodeLine} data-indent="2">
              <span className={styles.codeMuted}>05</span> .<span className={styles.codeFn}>deliver</span>();
            </div>
            <div className={styles.devCodeLine}>
              <span className={styles.codeMuted}>06</span> {"};"}
            </div>
            <div className={styles.devCodeLine}>
              <span className={styles.codeMuted}>07</span>
            </div>
            <div className={styles.devCodeLine}>
              <span className={styles.codeMuted}>08</span>{" "}
              <span className={styles.codeComment}>{"// always curious"}</span>
            </div>
          </div>

          <div className={styles.devPreview}>
            <span className={styles.previewMeta}>Portfolio / 2026</span>
            <p className={styles.previewTitle}>
              Creative
              <em>developer.</em>
            </p>
            <span className={styles.previewRule} aria-hidden="true" />
            <div className={styles.previewImage}>
              <Image
                src="/assets/scenes/dev-facade.webp"
                alt=""
                fill
                sizes="(max-width: 899px) 30vw, 20vw"
                className={styles.previewImageInner}
              />
            </div>
            <span className={styles.previewCta}>View the work ↗</span>
          </div>
        </div>
      </div>

      <div className={styles.devStack} data-skill-item>
        {chapter.capabilities.map((capability) => (
          <div className={styles.devStackItem} key={capability.title}>
            <span className={styles.devStackTitle}>{capability.title}</span>
            <span className={styles.devStackDetail}>{capability.detail}</span>
          </div>
        ))}
      </div>

      <ToolTile
        label="React"
        className={styles.devReact}
        size="5.1rem"
        tilt="8deg"
      >
        <ReactGlyph size={32} />
      </ToolTile>

      <Sparkle className={styles.devSparkle} size={26} />
    </div>
  );
}
