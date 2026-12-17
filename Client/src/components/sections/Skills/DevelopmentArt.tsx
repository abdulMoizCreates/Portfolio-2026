import Image from "next/image";

import styles from "./Skills.module.css";

export function DevelopmentArt() {
  return (
    <Image
      src="/assets/scenes/ai-still-city.webp"
      alt="Aerial view of a city skyline beside a lake at dusk"
      fill
      sizes="(max-width: 899px) 92vw, 42vw"
      className={styles.plateImg}
      data-skill-image
    />
  );
}
