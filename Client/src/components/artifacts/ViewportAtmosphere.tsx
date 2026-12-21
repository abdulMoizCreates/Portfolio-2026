import styles from "./ViewportAtmosphere.module.css";

export function ViewportAtmosphere() {
  return (
    <>
      <div className={styles.edgeBlur} aria-hidden="true">
        <span data-edge="top" data-layer="wide" />
        <span data-edge="top" data-layer="core" />
        <span data-edge="bottom" data-layer="wide" />
        <span data-edge="bottom" data-layer="core" />
        <span data-edge="left" data-layer="wide" />
        <span data-edge="left" data-layer="core" />
        <span data-edge="right" data-layer="wide" />
        <span data-edge="right" data-layer="core" />
      </div>
      <div className={styles.vignette} aria-hidden="true" />
    </>
  );
}
