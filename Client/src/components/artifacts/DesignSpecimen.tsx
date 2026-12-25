"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./DesignSpecimen.module.css";

const tones = [
  { key: "ink", hex: "#121010" },
  { key: "charcoal", hex: "#3A3632" },
  { key: "grey", hex: "#8A827A" },
  { key: "cream", hex: "#E4DAD0" },
] as const;

const toneClasses = {
  ink: styles.toneInk,
  charcoal: styles.toneCharcoal,
  grey: styles.toneGrey,
  cream: styles.toneCream,
} as const;

const layerRows = [
  { key: "editorial", width: "54%" },
  { key: "shape", width: "68%" },
  { key: "tone", width: "42%" },
] as const;

const ariaLabel =
  "Monochrome motion-design workspace illustration: a pointer cursor drags out a dark artboard holding an oversized Aa type specimen in Inter and Instrument Serif, selected inside a bounding box with four corner handles; a vertical tool rail sits beside it; an inspector panel holds an easing graph whose bezier handles, anchor points and curve are drawn by a pen cursor, three stacked layer rows and four tonal swatches; a caption reads Inter / Instrument Serif.";

export function DesignSpecimen() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 900px)",
          tablet: "(min-width: 640px) and (max-width: 899.98px)",
          mobile: "(max-width: 639.98px)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const isDesktop = Boolean(context.conditions?.desktop);
          const q = gsap.utils.selector(root);

          const stage = q<HTMLElement>("[data-design-stage]")[0];
          const cursorTrack = q<HTMLElement>("[data-design-cursor-track]")[0];
          const cursorRest = q<HTMLElement>("[data-design-cursor]")[0];
          const artboardClip = q<HTMLElement>("[data-design-artboard]")[0];
          const artboardShadow = q<HTMLElement>(
            "[data-design-artboard-shadow]",
          )[0];
          const pointerTool = q<HTMLElement>('[data-design-tool="pointer"]')[0];
          const typeTool = q<HTMLElement>('[data-design-tool="type"]')[0];
          const sansGlyph = q<HTMLElement>('[data-design-glyph="sans"]')[0];
          const serifGlyph = q<HTMLElement>('[data-design-glyph="serif"]')[0];
          const selection = q<HTMLElement>("[data-design-selection]")[0];
          const handles = q<HTMLElement>("[data-design-handle]");
          const layers = q<HTMLElement>("[data-design-layer]");
          const toneDots = q<HTMLElement>("[data-design-tone]");
          const graphHandles = q<SVGPathElement>("[data-design-graph-handle]");
          const graphCurve = q<SVGPathElement>("[data-design-graph-curve]")[0];
          const graphStart = q<SVGGElement>(
            '[data-design-graph-node="start"]',
          )[0];
          const graphEnd = q<SVGGElement>('[data-design-graph-node="end"]')[0];
          const graphControls = q<SVGGElement>(
            '[data-design-graph-node="control"]',
          );
          const penCursor = q<SVGGElement>("[data-design-pen]")[0];

          if (
            !stage ||
            !cursorTrack ||
            !cursorRest ||
            !artboardClip ||
            !artboardShadow ||
            !pointerTool ||
            !typeTool ||
            !sansGlyph ||
            !serifGlyph ||
            !selection ||
            !layers[0] ||
            !graphCurve ||
            !penCursor
          ) {
            return;
          }

          /* Measure the resting layout once so cursor moves stay in stage
             percentages across every viewport size inside a breakpoint. */
          const stageRect = stage.getBoundingClientRect();
          const stageW = stageRect.width || 1;
          const stageH = stageRect.height || 1;
          const pct = (clientX: number, clientY: number) => ({
            x: ((clientX - stageRect.left) / stageW) * 100,
            y: ((clientY - stageRect.top) / stageH) * 100,
          });
          const centerPct = (el: Element) => {
            const r = el.getBoundingClientRect();
            return pct(r.left + r.width / 2, r.top + r.height / 2);
          };
          const artRect = artboardClip.getBoundingClientRect();
          const artPoint = (fx: number, fy: number) =>
            pct(
              artRect.left + artRect.width * fx,
              artRect.top + artRect.height * fy,
            );
          const restRect = cursorRest.getBoundingClientRect();
          /* macOS arrow hotspot: the tip sits near (4, 4.2) in the 17×24 viewBox. */
          const rest = pct(
            restRect.left + restRect.width * (4 / 17),
            restRect.top + restRect.height * (4.2 / 24),
          );
          const targets = {
            artTL: pct(artRect.left, artRect.top),
            artBR: pct(artRect.right, artRect.bottom),
            typeTool: centerPct(typeTool),
            layers: centerPct(layers[0]),
            sans: artPoint(0.34, 0.58),
            serif: artPoint(0.6, 0.62),
          };
          const offset = (point: { x: number; y: number }) => ({
            xPercent: point.x - rest.x,
            yPercent: point.y - rest.y,
          });

          /* Measure the graph once so the pen can ride the curve from its
             drawn length, including when a restored timeline mounts mid-scroll. */
          const handleLengths = graphHandles.map((el) => {
            const length = el.getTotalLength();
            el.style.strokeDasharray = `${length}px`;
            return length;
          });
          const curveLength = graphCurve.getTotalLength();
          graphCurve.style.strokeDasharray = `${curveLength}px`;
          const placePen = (progress: number) => {
            const point = graphCurve.getPointAtLength(
              gsap.utils.clamp(0, 1, progress) * curveLength,
            );
            penCursor.style.transform = `translate(${point.x}px, ${point.y}px)`;
          };
          const syncPen = () => {
            const current = Number(
              gsap.getProperty(graphCurve, "strokeDashoffset"),
            );
            placePen(1 - current / curveLength);
          };

          let active = true;

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: isDesktop ? "top 88%" : "top 92%",
              end: isDesktop ? "top 40%" : "top 56%",
              scrub: 0.4,
              onRefresh: (self) => {
                /* Scrubbed callbacks are suppressed when a timeline mounts
                   already scrolled past; derive the pen from trigger progress. */
                if (!active) return;
                const duration = self.animation?.duration() ?? 1.6;
                const raw = gsap.utils.clamp(
                  0,
                  1,
                  (self.progress * duration - 1.04) / 0.34,
                );
                const eased =
                  raw < 0.5 ? 2 * raw * raw : 1 - 2 * (1 - raw) * (1 - raw);
                placePen(eased);
              },
            },
          });

          const cursorMove = (
            point: { x: number; y: number },
            duration: number,
            ease: string,
            time: number,
          ) => {
            timeline.to(
              cursorTrack,
              { ...offset(point), duration, ease },
              time,
            );
          };
          const pressDown = (time: number) => {
            timeline.to(
              cursorRest,
              { scale: 0.84, duration: 0.045, ease: "power1.in" },
              time,
            );
          };
          const release = (time: number) => {
            timeline.to(
              cursorRest,
              { scale: 1, duration: 0.085, ease: "power2.out" },
              time,
            );
          };
          const click = (time: number) => {
            pressDown(time);
            release(time + 0.055);
          };

          /* 0.00 — pointer enters and drags out the dark artboard */
          timeline
            .fromTo(
              cursorTrack,
              {
                autoAlpha: 0,
                ...offset({
                  x: targets.artTL.x + 16,
                  y: targets.artTL.y + 12,
                }),
              },
              {
                autoAlpha: 1,
                ...offset(targets.artTL),
                duration: 0.16,
                ease: "power2.out",
              },
              0,
            )
            .fromTo(
              artboardClip,
              { clipPath: "inset(0% 100% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.25,
                ease: "power1.inOut",
              },
              0.17,
            )
            .fromTo(
              artboardShadow,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.1, ease: "none" },
              0.38,
            );
          pressDown(0.14);
          cursorMove(targets.artBR, 0.25, "power1.inOut", 0.17);
          release(0.43);

          /* 0.48 — pointer clicks the type tool, then stamps the Aa pair */
          cursorMove(targets.typeTool, 0.13, "power2.inOut", 0.48);
          click(0.61);
          cursorMove(targets.sans, 0.12, "power2.inOut", 0.67);
          click(0.78);
          cursorMove(targets.serif, 0.1, "power2.inOut", 0.84);
          click(0.94);
          cursorMove(targets.layers, 0.13, "power2.inOut", 1.02);
          click(1.15);

          /* Tool rail active state follows the pointer */
          const ACTIVE_BG = "rgb(18, 16, 16)";
          const ACTIVE_COLOR = "rgb(248, 243, 236)";
          const IDLE_BG = "rgba(18, 16, 16, 0)";
          const IDLE_COLOR = "rgb(85, 80, 75)";
          timeline
            .to(
              pointerTool,
              {
                backgroundColor: IDLE_BG,
                color: IDLE_COLOR,
                duration: 0.14,
                ease: "power1.out",
              },
              0.62,
            )
            .to(
              typeTool,
              {
                backgroundColor: ACTIVE_BG,
                color: ACTIVE_COLOR,
                duration: 0.14,
                ease: "power1.out",
              },
              0.62,
            )
            .to(
              typeTool,
              {
                backgroundColor: IDLE_BG,
                color: IDLE_COLOR,
                duration: 0.14,
                ease: "power1.out",
              },
              1.16,
            )
            .to(
              pointerTool,
              {
                backgroundColor: ACTIVE_BG,
                color: ACTIVE_COLOR,
                duration: 0.14,
                ease: "power1.out",
              },
              1.16,
            );

          /* 0.78 — type lands, then the selection box and handles lock on */
          timeline
            .fromTo(
              sansGlyph,
              {
                yPercent: 12,
                scale: 0.9,
                autoAlpha: 0,
                transformOrigin: "50% 74%",
              },
              {
                yPercent: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.2,
                ease: "power3.out",
              },
              0.78,
            )
            .fromTo(
              serifGlyph,
              { xPercent: 34, autoAlpha: 0 },
              {
                xPercent: 0,
                autoAlpha: 1,
                duration: 0.22,
                ease: "power2.out",
              },
              0.94,
            )
            .fromTo(
              selection,
              { scale: 0.95, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.18,
                ease: "power2.out",
              },
              0.96,
            )
            .fromTo(
              handles,
              { scale: 0, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.035,
                ease: "back.out(1.9)",
              },
              1,
            );

          /* 1.15 — clicking the active layer adds the stack and tone chips */
          timeline
            .fromTo(
              layers,
              { xPercent: 16, autoAlpha: 0 },
              {
                xPercent: 0,
                autoAlpha: 1,
                duration: 0.2,
                stagger: 0.05,
                ease: "power2.out",
              },
              1.17,
            )
            .fromTo(
              toneDots,
              { scale: 0.2, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.035,
                ease: "back.out(1.6)",
              },
              1.25,
            )
            .to(
              cursorTrack,
              { xPercent: 0, yPercent: 0, duration: 0.16, ease: "power2.inOut" },
              1.26,
            );

          /* 0.78 — pen cursor draws the easing curve in the inspector graph */
          timeline
            .fromTo(
              penCursor,
              { x: 102, y: 56, autoAlpha: 0 },
              {
                x: 8,
                y: 53,
                autoAlpha: 1,
                duration: 0.16,
                ease: "power2.out",
              },
              0.78,
            )
            .fromTo(
              graphStart,
              { scale: 0, autoAlpha: 0, transformOrigin: "center" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                ease: "back.out(1.8)",
              },
              0.92,
            );

          graphHandles.forEach((el, index) => {
            timeline.fromTo(
              el,
              { strokeDashoffset: handleLengths[index] },
              {
                strokeDashoffset: 0,
                duration: 0.14,
                ease: "power2.out",
              },
              0.94 + index * 0.04,
            );
          });

          timeline
            .fromTo(
              graphControls,
              { scale: 0, autoAlpha: 0, transformOrigin: "center" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.14,
                stagger: 0.04,
                ease: "back.out(1.8)",
              },
              1.04,
            )
            .fromTo(
              graphCurve,
              { strokeDashoffset: curveLength },
              {
                strokeDashoffset: 0,
                duration: 0.34,
                ease: "power1.inOut",
                onUpdate: syncPen,
              },
              1.04,
            )
            .fromTo(
              graphEnd,
              { scale: 0, autoAlpha: 0, transformOrigin: "center" },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                ease: "back.out(1.8)",
              },
              1.36,
            )
            .to({}, { duration: 0.08 }, 1.52);

          return () => {
            active = false;
            [...graphHandles, graphCurve].forEach((path) => {
              path.style.removeProperty("stroke-dasharray");
              path.style.removeProperty("stroke-dashoffset");
            });
            penCursor.removeAttribute("style");
            penCursor.setAttribute("transform", "translate(92 11)");
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <figure
      ref={rootRef}
      className={styles.specimen}
      role="img"
      aria-label={ariaLabel}
      data-design-specimen
    >
      <div className={styles.stage} aria-hidden="true" data-design-stage>
        <span className={styles.caption} data-design-caption>
          <span className={styles.captionDot} />
          Inter / Instrument Serif
        </span>

        <div className={styles.toolbarPos}>
          <div className={styles.toolbar} data-design-toolbar>
            <span
              className={cn(styles.toolIcon, styles.toolIconActive)}
              data-design-tool="pointer"
            >
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  d="M5 2.8 L5 19.4 L9.4 15.4 L12.5 22.5 L15.3 21.2 L12.2 14.3 L18.6 14.3 Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className={styles.toolIcon} data-design-tool="pen">
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  d="M12 2.4 C15.6 5.6 17.9 9.8 18 13.6 C18.1 17.3 15.2 20.5 12 21.5 C8.8 20.5 5.9 17.3 6 13.6 C6.1 9.8 8.4 5.6 12 2.4 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="11.3" r="1.5" fill="currentColor" />
                <path
                  d="M12 13.2 L12 20.4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className={styles.toolIcon} data-design-tool="type">
              <span className={styles.toolLetter}>T</span>
            </span>
            <span className={styles.toolIcon} data-design-tool="frame">
              <svg viewBox="0 0 24 24" focusable="false">
                <rect
                  x="4.6"
                  y="4.6"
                  width="14.8"
                  height="14.8"
                  rx="3.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className={styles.artboardPos}>
          <span
            className={styles.artboardShadow}
            data-design-artboard-shadow
          />
          <div className={styles.artboardClip} data-design-artboard>
            <div className={styles.artboard}>
              <span className={styles.artboardRing} />
              <div className={styles.typeWrap}>
                <div className={styles.selection} data-design-selection>
                  <span
                    className={cn(styles.handle, styles.handleTL)}
                    data-design-handle
                  />
                  <span
                    className={cn(styles.handle, styles.handleTR)}
                    data-design-handle
                  />
                  <span
                    className={cn(styles.handle, styles.handleBL)}
                    data-design-handle
                  />
                  <span
                    className={cn(styles.handle, styles.handleBR)}
                    data-design-handle
                  />
                </div>
                <span
                  className={cn(styles.glyph, styles.glyphSans)}
                  data-design-glyph="sans"
                >
                  A
                </span>
                <span
                  className={cn(styles.glyph, styles.glyphSerif)}
                  data-design-glyph="serif"
                >
                  a
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.inspectorPos} data-design-inspector>
          <div className={styles.inspector}>
            <div className={styles.graphWrap}>
              <svg
                className={styles.graphSvg}
                viewBox="0 0 100 64"
                focusable="false"
              >
                <path
                  className={styles.graphGrid}
                  d="M8 11 H92 M8 32 H92 M8 53 H92 M8 11 V53 M50 11 V53 M92 11 V53"
                />
                <path
                  className={styles.graphHandle}
                  d="M8 53 L24 53"
                  data-design-graph-handle
                />
                <path
                  className={styles.graphHandle}
                  d="M92 11 L32 11"
                  data-design-graph-handle
                />
                <path
                  className={styles.graphCurve}
                  d="M8 53 C24 53 32 11 92 11"
                  data-design-graph-curve
                />
                <g
                  className={styles.graphNode}
                  data-design-graph-node="start"
                >
                  <rect x="6.4" y="51.4" width="3.2" height="3.2" rx="0.6" />
                </g>
                <g
                  className={styles.graphNode}
                  data-design-graph-node="end"
                >
                  <rect x="90.4" y="9.4" width="3.2" height="3.2" rx="0.6" />
                </g>
                <g
                  className={styles.graphNode}
                  data-design-graph-node="control"
                >
                  <circle cx="24" cy="53" r="1.8" />
                </g>
                <g
                  className={styles.graphNode}
                  data-design-graph-node="control"
                >
                  <circle cx="32" cy="11" r="1.8" />
                </g>
                <g
                  className={styles.penCursor}
                  data-design-pen
                  transform="translate(92 11)"
                >
                  <rect
                    x="-3.3"
                    y="-17"
                    width="6.6"
                    height="3.4"
                    rx="1.2"
                    className={styles.penBand}
                  />
                  <path
                    d="M0 0 C-2.2 -2.8 -4.4 -5.5 -4.4 -8.8 C-4.4 -11.8 -2.5 -13.8 0 -14.1 C2.5 -13.8 4.4 -11.8 4.4 -8.8 C4.4 -5.5 2.2 -2.8 0 0 Z"
                    className={styles.penBody}
                  />
                  <circle cx="0" cy="-8.9" r="1.25" className={styles.penDot} />
                  <path d="M0 -7.3 V-2.2" className={styles.penSlit} />
                </g>
              </svg>
            </div>

            <span className={styles.inspectorRule} />

            <div className={styles.inspectorSide}>
              <div className={styles.layers} data-design-layers>
                {layerRows.map((layer, index) => (
                  <div
                    key={layer.key}
                    className={cn(
                      styles.layerRow,
                      index === 0 && styles.layerRowActive,
                    )}
                    data-design-layer
                  >
                    <span className={styles.layerThumb} />
                    <span className={styles.layerTrack}>
                      <span
                        className={styles.layerBar}
                        style={{ width: layer.width }}
                      />
                    </span>
                    <span className={styles.layerDot} />
                  </div>
                ))}
              </div>

              <span className={styles.inspectorRule} />

              <div className={styles.tones}>
                {tones.map(({ key, hex }) => (
                  <span
                    key={key}
                    className={cn(styles.tone, toneClasses[key])}
                    data-design-tone={key}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.cursorTrack} data-design-cursor-track>
          <div className={styles.cursorRest} data-design-cursor>
            <svg
              className={styles.cursorSvg}
              viewBox="0 0 17 24"
              focusable="false"
            >
              <path
                className={styles.cursorShape}
                d="M4 4.53033C4 4.39933 4.159 4.33333 4.251 4.42633L12.159 12.3513C12.59 12.7833 12.284 13.5203 11.674 13.5203L8.97 13.5188L10.7696 17.7947C10.9966 18.3347 10.7426 18.9557 10.2036 19.1817C9.6626 19.4087 9.0426 19.1557 8.8166 18.6167L6.999 14.2928L5.139 15.9403C4.723 16.3083 4.0811 16.0518 4.007 15.5285L4 15.4273V4.53033Z"
              />
            </svg>
          </div>
        </div>
      </div>
    </figure>
  );
}
