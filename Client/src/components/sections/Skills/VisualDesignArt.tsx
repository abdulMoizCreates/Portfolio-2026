import Image from "next/image";

import { ChromeRing } from "@/components/artifacts/ChromeRing";
import { Sparkle } from "@/components/primitives/Sparkle";

import styles from "./Skills.module.css";

const palette = [
  { name: "Ink", value: "#171412" },
  { name: "Oxblood", value: "#4F1010" },
  { name: "Sand", value: "#A98F78" },
  { name: "Cream", value: "#EDE6DE" },
];

export function VisualDesignArt() {
  return (
    <div className={styles.visualArt}>
      <div className={styles.visualRing} data-skill-item>
        <ChromeRing className={styles.chromeRing} />
      </div>

      <div className={styles.designPoster} data-skill-item>
        <div className={styles.posterTop}>
          <span className={styles.posterMeta}>Type specimen / 01</span>
          <span className={styles.posterIndex}>02</span>
        </div>

        <span className={styles.posterAa}>
          A<em>a</em>
        </span>

        <span className={styles.posterRule} aria-hidden="true" />

        <div className={styles.posterBottom}>
          <div>
            <span className={styles.posterCaption}>Playfair Display</span>
            <span className={styles.posterCaption}>Inter / 400—700</span>
          </div>
          <span className={styles.posterMark}>AM</span>
        </div>
      </div>

      <div className={styles.psPanel} data-skill-item>
        <div className={styles.psBar}>
          <span className={styles.psDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={styles.psFile}>lily.psd</span>
          <span className={styles.psZoom}>100%</span>
        </div>

        <div className={styles.psBody}>
          <div className={styles.psCanvas}>
            <Image
              src="/assets/scenes/visual-lily.webp"
              alt="A white lily, used as a visual study"
              fill
              sizes="(max-width: 899px) 32vw, 22vw"
              className={styles.psImage}
            />
            <span className={styles.psCanvasLabel}>still / 01</span>
          </div>

          <div className={styles.psLayers}>
            <span className={styles.psLayersTitle}>Layers</span>
            <span className={styles.psLayer}>
              <span className={styles.psLayerSwatch} /> Type / Aa
            </span>
            <span className={styles.psLayer}>
              <span className={styles.psLayerSwatch} /> Lily / still
            </span>
            <span className={styles.psLayer}>
              <span className={styles.psLayerSwatch} /> Paper / grain
            </span>
          </div>
        </div>
      </div>

      <div className={styles.identityCard} data-skill-item>
        <span className={styles.identityMono}>AM</span>
        <div className={styles.identityCopy}>
          <strong>Abdul Moiz</strong>
          <span>Creative Technologist</span>
        </div>
        <span className={styles.identityChip}>EST. 2026</span>
      </div>

      <div className={styles.paletteCard} data-skill-item>
        <div className={styles.paletteHeader}>
          <span>Palette / 04</span>
          <span>Core tones</span>
        </div>
        <div className={styles.paletteSwatches}>
          {palette.map((tone) => (
            <span className={styles.paletteSwatch} key={tone.name}>
              <span style={{ background: tone.value }} aria-hidden="true" />
              <span>{tone.name}</span>
            </span>
          ))}
        </div>
      </div>

      <Sparkle className={styles.visualSparkle} size={24} />
    </div>
  );
}
