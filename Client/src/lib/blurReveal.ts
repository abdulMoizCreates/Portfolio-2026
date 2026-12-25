import { gsap, SplitText } from "@/lib/gsap";

export type HeadingScrubOptions = {
  /** Timeline position (seconds) where the heading focus pull starts. */
  at?: number;
  stagger?: number;
  duration?: number;
  y?: number;
  blur?: number;
  /** Starting opacity so a pinned stage's first frame still reads as type. */
  opacityFrom?: number;
};

/**
 * Heading-only editorial focus pull, added to a scrubbed timeline (normally a
 * pinned ScrollTrigger). Letters start soft, slightly low and translucent,
 * then sharpen into place as the timeline advances. Never used on body copy.
 * Returns a cleanup that reverts the SplitText DOM changes.
 */
export function addHeadingScrub(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  options: HeadingScrubOptions = {},
) {
  const {
    at = 0,
    stagger = 0.014,
    duration = 0.8,
    y = 20,
    blur = 9,
    opacityFrom = 0,
  } = options;

  const split = SplitText.create(element, {
    type: "words,chars",
    wordsClass: "split-word",
    charsClass: "split-char",
    tag: "span",
    aria: "auto",
    autoSplit: false,
  });

  const chars = split.chars;

  if (chars.length) {
    timeline.fromTo(
      chars,
      { opacity: opacityFrom, y, filter: `blur(${blur}px)` },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration,
        ease: "power3.out",
        stagger,
        immediateRender: true,
      },
      at,
    );
  }

  return () => {
    split.revert();
  };
}

export type ScrolledHeadingOptions = HeadingScrubOptions & {
  trigger?: Element;
  start?: string;
  end?: string;
};

/**
 * Scroll-scrubbed heading focus pull for stages that are not full-viewport
 * pins (e.g. stacked mobile layouts): tied 1:1 to scroll progress so it plays
 * forward on scroll down and reverses on scroll up.
 */
export function scrubHeadingOnScroll(
  element: HTMLElement,
  options: ScrolledHeadingOptions = {},
) {
  const {
    trigger,
    start = "top 86%",
    end = "top 56%",
    ...headingOptions
  } = options;

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: trigger ?? element,
      start,
      end,
      scrub: true,
    },
  });

  return addHeadingScrub(timeline, element, { ...headingOptions, at: 0 });
}
