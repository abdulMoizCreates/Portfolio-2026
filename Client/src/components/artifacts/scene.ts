import type gsap from "gsap";

/**
 * A scroll-scrubbed artifact scene. Artifacts are presentational; their
 * timelines are built by the parent pinned section stage so every frame is
 * owned by one pinned ScrollTrigger (forward on scroll down, reverse on up).
 */
export type ArtifactScene = {
  timeline: gsap.core.Timeline;
  /** Resets non-tween DOM state (inline dash props, caret, pen, timecode). */
  cleanup?: () => void;
  /** Derives callback-driven DOM state from the scrubbed timeline time. */
  sync?: (time: number) => void;
};

/**
 * Snapshots every inline style inside an artifact root so cleanup can restore
 * the untouched server-rendered markup when a pinned scene reverts (for
 * example when reduced motion is toggled at runtime). Artifacts own their own
 * presentational styles only; GSAP-driven styles never outlive the scene.
 */
export function captureSceneStyles(root: HTMLElement) {
  const nodes: Element[] = [root, ...Array.from(root.querySelectorAll("*"))];
  const original = nodes.map((node) => node.getAttribute("style"));

  return () => {
    nodes.forEach((node, index) => {
      const value = original[index];
      if (value === null) {
        if (node.hasAttribute("style")) node.removeAttribute("style");
      } else if (node.getAttribute("style") !== value) {
        node.setAttribute("style", value);
      }
    });
  };
}
