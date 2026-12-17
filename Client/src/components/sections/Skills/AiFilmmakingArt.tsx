import Image from "next/image";

import styles from "./Skills.module.css";

export function AiFilmmakingArt() {
  return (
    <Image
      src="/assets/scenes/ai-still-tree.webp"
      alt="A lone tree in a cinematic landscape, an AI film study"
      fill
      sizes="(max-width: 899px) 92vw, 42vw"
      className={styles.plateImg}
      data-skill-image
    />
  );
}
