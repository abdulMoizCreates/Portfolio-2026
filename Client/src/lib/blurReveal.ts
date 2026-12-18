import { gsap, SplitText } from "@/lib/gsap";

type HeadingRevealOptions = {
  scrollTrigger?: {
    trigger?: Element;
    start?: string;
    once?: boolean;
  };
  delay?: number;
  stagger?: number;
  duration?: number;
  y?: number;
  blur?: number;
};

/**
 * Heading-only editorial reveal: letters start soft, slightly low and
 * transparent, then rise into place and sharpen. Never used on body copy.
 */
export function blurRevealHeading(
  element: HTMLElement,
  options: HeadingRevealOptions = {},
) {
  const {
    scrollTrigger,
    delay = 0,
    stagger = 0.014,
    duration = 0.8,
    y = 20,
    blur = 9,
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
  let tween: gsap.core.Tween | undefined;

  if (chars.length) {
    tween = gsap.fromTo(
      chars,
      { opacity: 0, y, filter: `blur(${blur}px)` },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration,
        ease: "power3.out",
        stagger,
        delay,
        clearProps: "filter,transform,opacity",
        scrollTrigger: scrollTrigger
          ? {
              trigger: scrollTrigger.trigger ?? element,
              start: scrollTrigger.start ?? "top 85%",
              once: scrollTrigger.once ?? true,
            }
          : undefined,
      },
    );
  }

  return () => {
    tween?.kill();
    split.revert();
  };
}
