"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./DevTerminal.module.css";

type Tone = "prompt" | "command" | "keyword" | "separator";

type Segment = {
  text: string;
  tone: Tone;
};

type TerminalScriptGroup = {
  id: string;
  command: Segment[];
  output: Segment[][];
};

// Mirrors the Web Development capabilities in src/data/skills.ts.
const script: TerminalScriptGroup[] = [
  {
    id: "frontend",
    command: [
      { text: "$ ", tone: "prompt" },
      { text: "stack frontend", tone: "command" },
    ],
    output: [
      [
        { text: "React", tone: "keyword" },
        { text: " · ", tone: "separator" },
        { text: "Tailwind", tone: "keyword" },
        { text: " · ", tone: "separator" },
        { text: "GSAP", tone: "keyword" },
      ],
    ],
  },
  {
    id: "backend",
    command: [
      { text: "$ ", tone: "prompt" },
      { text: "stack backend", tone: "command" },
    ],
    output: [
      [
        { text: "Node.js", tone: "keyword" },
        { text: " · ", tone: "separator" },
        { text: "Express", tone: "keyword" },
        { text: " · ", tone: "separator" },
        { text: "MongoDB", tone: "keyword" },
      ],
    ],
  },
  {
    id: "systems",
    command: [
      { text: "$ ", tone: "prompt" },
      { text: "stack systems", tone: "command" },
    ],
    output: [
      [
        { text: "REST APIs", tone: "keyword" },
        { text: " · ", tone: "separator" },
        { text: "integrations", tone: "keyword" },
      ],
      [{ text: "scalable architecture", tone: "keyword" }],
    ],
  },
];

const ariaLabel =
  "Terminal window showing the web development stack: frontend — React, Tailwind, GSAP; backend — Node.js, Express, MongoDB; systems — REST APIs, integrations, scalable architecture.";

const stepDelay = 0.055;
const commandPause = 0.26;
const linePause = 0.08;
const outputPause = 0.36;

type PauseKind = "command" | "line" | "output";

function renderLine(segments: Segment[], pause: PauseKind) {
  const characters = segments.flatMap((segment) =>
    Array.from(segment.text).map((character) => ({
      character,
      tone: segment.tone,
    })),
  );

  return characters.map(({ character, tone }, index) => {
    const isLineEnd = index === characters.length - 1;

    return (
      <span
        key={`${index}-${character}`}
        className={cn(styles.char, styles[tone])}
        data-terminal-char
        data-pause={isLineEnd ? pause : undefined}
      >
        {character}
      </span>
    );
  });
}

export function DevTerminal() {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const body = bodyRef.current;
      const caret = caretRef.current;
      if (!root || !body || !caret) return;

      const chars = gsap.utils.toArray<HTMLElement>("[data-terminal-char]", root);
      if (!chars.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 900px)",
          mobile: "(max-width: 899.98px)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const isDesktop = Boolean(context.conditions?.desktop);
          const charTimes: number[] = [];
          let time = 0.05;

          gsap.set(chars, { autoAlpha: 0 });
          gsap.set(caret, { opacity: 0 });

          const moveCaret = (current: number) => {
            let low = 0;
            let high = charTimes.length - 1;
            let active = -1;

            while (low <= high) {
              const middle = (low + high) >> 1;
              if (charTimes[middle] <= current) {
                active = middle;
                low = middle + 1;
              } else {
                high = middle - 1;
              }
            }

            if (active < 0) {
              caret.style.opacity = "0";
              return;
            }

            const char = chars[active];
            const charRect = char.getBoundingClientRect();
            const bodyRect = body.getBoundingClientRect();
            const caretHeight = charRect.height * 1.12;

            caret.style.height = `${caretHeight}px`;
            caret.style.opacity = "1";
            caret.style.transform = `translate3d(${
              charRect.right - bodyRect.left + 1
            }px, ${charRect.top - bodyRect.top - charRect.height * 0.06}px, 0)`;
          };

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: isDesktop ? "top 85%" : "top 88%",
              end: isDesktop ? "top 22%" : "bottom 66%",
              scrub: 0.35,
              onRefresh: () => moveCaret(timeline.time()),
            },
            onUpdate: () => moveCaret(timeline.time()),
          });

          chars.forEach((char) => {
            charTimes.push(time);
            timeline.set(char, { autoAlpha: 1 }, time);
            time += stepDelay;

            if (char.dataset.pause === "command") {
              time += commandPause;
            } else if (char.dataset.pause === "output") {
              time += outputPause;
            } else if (char.dataset.pause === "line") {
              time += linePause;
            }
          });

          // Hold the completed frame briefly so the last character settles
          // before the scrub range ends.
          timeline.to({}, { duration: 0.08 }, time);
          moveCaret(timeline.time());

          return () => {
            caret.style.removeProperty("opacity");
            caret.style.removeProperty("transform");
            caret.style.removeProperty("height");
          };
        },
      );

      return () => {
        mm.revert();
        caret.style.removeProperty("opacity");
        caret.style.removeProperty("transform");
        caret.style.removeProperty("height");
      };
    },
    { scope: rootRef },
  );

  return (
    <figure
      ref={rootRef}
      className={styles.terminal}
      role="img"
      aria-label={ariaLabel}
      data-dev-terminal
    >
      <div className={styles.window} aria-hidden="true" data-terminal-window>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <span className={styles.dot} data-terminal-dot />
            <span className={styles.dot} data-terminal-dot />
            <span className={styles.dot} data-terminal-dot />
          </span>
          <span className={styles.path} data-terminal-path>
            ~/web-development
          </span>
        </div>

        <div ref={bodyRef} className={styles.body} data-terminal-body>
          <div className={styles.transcript}>
            {script.map((group) => (
              <div className={styles.group} key={group.id}>
                <p
                  className={cn(styles.line, styles.commandLine)}
                  data-terminal-line
                >
                  {renderLine(group.command, "command")}
                </p>
                {group.output.map((segments, lineIndex) => (
                  <p
                    className={cn(styles.line, styles.outputLine)}
                    key={`${group.id}-${lineIndex}`}
                    data-terminal-line
                  >
                    {renderLine(
                      segments,
                      lineIndex === group.output.length - 1 ? "output" : "line",
                    )}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <span ref={caretRef} className={styles.caret} data-terminal-caret />
        </div>
      </div>
    </figure>
  );
}
