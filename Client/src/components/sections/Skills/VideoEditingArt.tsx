import Image from "next/image";

import styles from "./Skills.module.css";

export function VideoEditingArt() {
  return (
    <Image
      src="/assets/scenes/film-still-mountain.webp"
      alt="Mountain ridge emerging through haze, a cinematic film still"
      fill
      sizes="(max-width: 899px) 92vw, 42vw"
      className={styles.plateImg}
      data-skill-image
    />
  );
}
