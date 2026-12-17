import Image from "next/image";

import { ChromeRing } from "@/components/artifacts/ChromeRing";

import styles from "./Skills.module.css";

export function VisualDesignArt() {
  return (
    <>
      <Image
        src="/assets/scenes/visual-lily.webp"
        alt="Hands holding a bouquet of pink roses and yellow flowers against a pink backdrop"
        fill
        sizes="(max-width: 899px) 92vw, 42vw"
        className={styles.plateImg}
        data-skill-image
      />
      <div className={styles.plateRing}>
        <ChromeRing />
      </div>
    </>
  );
}
