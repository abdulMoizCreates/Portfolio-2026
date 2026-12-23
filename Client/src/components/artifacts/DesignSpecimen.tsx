"use client";

import { useRef } from "react";

import { AmMonogram } from "@/components/primitives/AmMonogram";
import { profile } from "@/data/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

import styles from "./DesignSpecimen.module.css";

const swatches = [
  { key: "ink", hex: "#171412" },
  { key: "grey", hex: "#8A827A" },
  { key: "sand", hex: "#C0AC95" },
  { key: "cream", hex: "#E4DAD0" },
  { key: "oxblood", hex: "#4F1010" },
] as const;

const ariaLabel =
  "Motion-design workspace illustration: an oversized Aa type specimen in Inter and Instrument Serif selected inside a bounding box with corner handles, a bezier curve with anchor points drawn by a pen nib, a large cursor arrow, a vertical tool rail, stacked layers, a landscape image placeholder, a strip of real site palette swatches (ink #171412, grey #8A827A, sand #C0AC95, cream #E4DAD0, oxblood #4F1010), and the AM monogram with Abdul Moiz, Creative Technologist.";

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
          mobile: "(max-width: 899.98px)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const isDesktop = Boolean(context.conditions?.desktop);
          const q = gsap.utils.selector(root);

          const halo = q("[data-design-halo]");
          const gridH = q('[data-design-grid="h"]');
          const gridV = q('[data-design-grid="v"]');
          const guide = q("[data-design-guide]");
          const shadow = q("[data-design-shadow]");
          const handleLines = q("[data-design-bezier-handle]");
          const bezier = q("[data-design-bezier]");
          const nodes = q("[data-design-node]");
          const identity = q("[data-design-identity]");
          const toolbar = q("[data-design-toolbar]");
          const palette = q("[data-design-palette]");
          const paletteSwatches = q("[data-design-swatch]");
          const selection = q("[data-design-selection]");
          const handles = q("[data-design-handle]");
          const sansGlyph = q('[data-design-glyph="sans"]');
          const serifGlyph = q('[data-design-glyph="serif"]');
          const cursor = q("[data-design-cursor]");
          const pen = q("[data-design-pen]");
          const layersWrap = q("[data-design-layers]");
          const layers = q("[data-design-layer]");
          const image = q("[data-design-image]");
          const sparkle = q("[data-design-sparkle]");

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: isDesktop ? "top 88%" : "top 92%",
              end: isDesktop ? "top 40%" : "top 56%",
              scrub: 0.4,
            },
          });

          // Atmosphere
          timeline
            .fromTo(
              halo,
              { scale: 0.82, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1, duration: 0.4, ease: "power2.out" },
              0,
            )
            .fromTo(
              gridH,
              { scaleX: 0, autoAlpha: 0 },
              {
                scaleX: 1,
                autoAlpha: 1,
                duration: 0.42,
                ease: "power2.out",
                transformOrigin: "left center",
              },
              0.02,
            )
            .fromTo(
              gridV,
              { scaleY: 0, autoAlpha: 0 },
              {
                scaleY: 1,
                autoAlpha: 1,
                duration: 0.42,
                ease: "power2.out",
                transformOrigin: "center top",
              },
              0.04,
            )
            .fromTo(
              guide,
              { scale: 0.94, autoAlpha: 0 },
              { scale: 1, autoAlpha: 0.85, duration: 0.36, ease: "power2.out" },
              0.12,
            )
            .fromTo(
              shadow,
              { scaleX: 0.6, autoAlpha: 0 },
              { scaleX: 1, autoAlpha: 1, duration: 0.38, ease: "power2.out" },
              0.16,
            );

          // Measure the vector paths so the draw-on dash matches the final
          // geometry at every viewport size (dash lengths stay in user units).
          const handleLengths = handleLines.map((el) => {
            const length = (el as SVGPathElement).getTotalLength();
            (el as SVGPathElement).style.strokeDasharray = `${length}px`;
            return length;
          });
          const bezierLength = (bezier[0] as SVGPathElement).getTotalLength();
          (bezier[0] as SVGPathElement).style.strokeDasharray = `${bezierLength}px`;

          // Pen path
          handleLines.forEach((el, index) => {
            timeline.fromTo(
              el,
              { strokeDashoffset: handleLengths[index] },
              {
                strokeDashoffset: 0,
                duration: 0.26,
                ease: "power2.out",
              },
              0.08 + index * 0.04,
            );
          });

          timeline
            .fromTo(
              bezier,
              { strokeDashoffset: bezierLength },
              { strokeDashoffset: 0, duration: 0.46, ease: "power2.inOut" },
              0.14,
            )
            .fromTo(
              nodes,
              { scale: 0, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.11,
                ease: "back.out(1.8)",
              },
              0.1,
            )
            .fromTo(
              pen,
              { xPercent: 36, yPercent: -36, rotation: 18, autoAlpha: 0 },
              {
                xPercent: 0,
                yPercent: 0,
                rotation: 0,
                autoAlpha: 1,
                duration: 0.34,
                ease: "power2.out",
              },
              0.2,
            );

          // Tools and identity
          timeline
            .fromTo(
              identity,
              { xPercent: -18, yPercent: -12, autoAlpha: 0 },
              {
                xPercent: 0,
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.3,
                ease: "power2.out",
              },
              0.12,
            )
            .fromTo(
              toolbar,
              { xPercent: -34, autoAlpha: 0 },
              {
                xPercent: 0,
                autoAlpha: 1,
                duration: 0.3,
                ease: "power2.out",
              },
              0.14,
            )
            .fromTo(
              palette,
              { xPercent: 10, yPercent: -36, autoAlpha: 0 },
              {
                xPercent: 0,
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.3,
                ease: "power2.out",
              },
              0.18,
            )
            .fromTo(
              paletteSwatches,
              { scale: 0.2, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.14,
                stagger: 0.035,
                ease: "back.out(1.6)",
              },
              0.24,
            );

          // Type specimen selection and kerning
          timeline
            .fromTo(
              selection,
              { scale: 0.92, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.24,
                ease: "power2.out",
              },
              0.2,
            )
            .fromTo(
              sansGlyph,
              { yPercent: 9, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.28,
                ease: "power2.out",
              },
              0.2,
            )
            .fromTo(
              handles,
              { scale: 0, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.04,
                ease: "back.out(1.8)",
              },
              0.28,
            )
            .fromTo(
              serifGlyph,
              { xPercent: 42, autoAlpha: 0 },
              {
                xPercent: 0,
                autoAlpha: 1,
                duration: 0.28,
                ease: "power2.out",
              },
              0.34,
            );

          // Cursor glides in and presses at the selection
          timeline
            .fromTo(
              cursor,
              {
                xPercent: 42,
                yPercent: 38,
                scale: 0.82,
                autoAlpha: 0,
              },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.3,
                ease: "power2.out",
              },
              0.34,
            )
            .to(
              cursor,
              { scale: 0.92, duration: 0.05, ease: "power1.inOut" },
              0.66,
            )
            .to(
              cursor,
              { scale: 1, duration: 0.07, ease: "power1.out" },
              0.71,
            );

          // Layers, image placeholder and sparkle
          timeline
            .fromTo(
              layersWrap,
              { autoAlpha: 0, scale: 0.9 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.2,
                ease: "power2.out",
              },
              0.34,
            )
            .fromTo(
              layers,
              { autoAlpha: 0 },
              {
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.05,
                ease: "power2.out",
              },
              0.36,
            )
            .fromTo(
              layers[1],
              { xPercent: -11, yPercent: -11 },
              { xPercent: 0, yPercent: 0, duration: 0.24, ease: "power2.out" },
              0.36,
            )
            .fromTo(
              layers[2],
              { xPercent: -22, yPercent: -22 },
              { xPercent: 0, yPercent: 0, duration: 0.24, ease: "power2.out" },
              0.4,
            )
            .fromTo(
              image,
              { xPercent: 10, yPercent: 32, autoAlpha: 0 },
              {
                xPercent: 0,
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.28,
                ease: "power2.out",
              },
              0.46,
            )
            .fromTo(
              sparkle,
              { scale: 0, rotation: -90, autoAlpha: 0 },
              {
                scale: 1,
                rotation: 0,
                autoAlpha: 1,
                duration: 0.2,
                ease: "back.out(1.6)",
              },
              0.5,
            )
            .to({}, { duration: 0.08 }, 0.92);

          return () => {
            [...handleLines, ...bezier].forEach((el) => {
              const path = el as SVGPathElement;
              path.style.removeProperty("stroke-dasharray");
              path.style.removeProperty("stroke-dashoffset");
            });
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
      <div className={styles.stage} aria-hidden="true">
        <span className={styles.halo} data-design-halo />
        <span
          className={cn(styles.gridLine, styles.gridLineH)}
          data-design-grid="h"
        />
        <span
          className={cn(styles.gridLine, styles.gridLineV)}
          data-design-grid="v"
        />
        <span className={styles.guide} data-design-guide />
        <span className={styles.floorShadow} data-design-shadow />

        <svg
          className={styles.bezierSvg}
          viewBox="0 0 100 44"
          focusable="false"
        >
          <path
            className={styles.handleLine}
            d="M8 36 L30 8"
            data-design-bezier-handle
          />
          <path
            className={styles.handleLine}
            d="M92 22 L64 4"
            data-design-bezier-handle
          />
          <path
            className={styles.bezierLine}
            d="M8 36 C30 8 64 4 92 22"
            data-design-bezier
          />
          <g className={styles.node} data-design-node>
            <rect x="6.7" y="34.7" width="2.6" height="2.6" rx="0.55" />
          </g>
          <g className={styles.node} data-design-node>
            <circle cx="30" cy="8" r="1.3" />
          </g>
          <g className={styles.node} data-design-node>
            <circle cx="64" cy="4" r="1.3" />
          </g>
          <g className={styles.node} data-design-node>
            <rect x="90.7" y="20.7" width="2.6" height="2.6" rx="0.55" />
          </g>
        </svg>

        <div className={styles.identityPos}>
          <div className={styles.identityAnim} data-design-identity>
            <div className={styles.identity}>
              <AmMonogram className={styles.monogram} />
              <span className={styles.identityCopy}>
                <span className={styles.identityName}>{profile.name}</span>
                <span className={styles.identityRole}>{profile.role}</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.toolbarPos}>
          <div className={styles.toolbarAnim} data-design-toolbar>
            <div className={styles.toolbar}>
              <span className={styles.toolIcon}>
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M5 3 L5 20 L9.5 15.8 L12.8 22 L15.6 20.7 L12.4 14.8 L18.8 14.8 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className={styles.toolIcon}>
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M12 2.5 C15.8 5.8 18 10 18 13.8 C18 17.4 15.2 20.6 12 21.5 C8.8 20.6 6 17.4 6 13.8 C6 10 8.2 5.8 12 2.5 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M12 12.5 L12 20.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className={styles.toolIcon}>
                <span className={styles.toolLetter}>T</span>
              </span>
              <span className={styles.toolIcon}>
                <svg viewBox="0 0 24 24" focusable="false">
                  <rect
                    x="4.5"
                    y="4.5"
                    width="15"
                    height="15"
                    rx="2.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.palettePos}>
          <div className={styles.paletteAnim} data-design-palette>
            <div className={styles.palette}>
              {swatches.map(({ key, hex }) => (
                <span
                  key={key}
                  className={cn(styles.swatch, styles[key])}
                  data-design-swatch={key}
                  title={hex}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.selectionPos}>
          <div className={styles.selectionAnim} data-design-selection>
            <div className={styles.selectionBox}>
              <span className={cn(styles.handle, styles.handleTL)} data-design-handle />
              <span className={cn(styles.handle, styles.handleTR)} data-design-handle />
              <span className={cn(styles.handle, styles.handleBL)} data-design-handle />
              <span className={cn(styles.handle, styles.handleBR)} data-design-handle />
              <div className={styles.typePair}>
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

        <div className={styles.cursorPos}>
          <div className={styles.cursorAnim} data-design-cursor>
            <svg className={styles.cursorSvg} viewBox="0 0 40 52" focusable="false">
              <path
                d="M5 4 L5 39 L14.5 30 L21 46 L29 42.5 L22.5 26.8 L35 26.8 Z"
                className={styles.cursorShape}
              />
            </svg>
          </div>
        </div>

        <div className={styles.penPos}>
          <div className={styles.penAnim} data-design-pen>
            <svg className={styles.penSvg} viewBox="0 0 60 96" focusable="false">
              <rect
                x="17"
                y="1.5"
                width="26"
                height="13"
                rx="3.6"
                className={styles.nibBand}
              />
              <path
                d="M30 92 C27 76 13 58 11 38 C10 23 19 12 30 10 C41 12 50 23 49 38 C47 58 33 76 30 92 Z"
                className={styles.nibBody}
              />
              <path
                d="M30 92 C27 76 16 60 12.2 42 L30 44 Z"
                className={styles.nibFacet}
              />
              <circle cx="30" cy="46" r="4.6" className={styles.nibCutout} />
              <path d="M30 51 L30 89" className={styles.nibSlit} />
            </svg>
          </div>
        </div>

        <div className={styles.layersPos}>
          <div className={styles.layersAnim} data-design-layers>
            <div className={styles.layers}>
              <span
                className={cn(styles.layer, styles.layerTop)}
                data-design-layer
              />
              <span
                className={cn(styles.layer, styles.layerMid)}
                data-design-layer
              />
              <span
                className={cn(styles.layer, styles.layerBottom)}
                data-design-layer
              />
            </div>
          </div>
        </div>

        <div className={styles.imagePos}>
          <div className={styles.imageAnim} data-design-image>
            <div className={styles.imageCard}>
              <svg
                className={styles.imageSvg}
                viewBox="0 0 100 68"
                focusable="false"
              >
                <circle cx="74" cy="18" r="7" className={styles.imageSun} />
                <path
                  d="M0 68 L27 40 L46 56 L64 41 L100 68 Z"
                  className={styles.imageBack}
                />
                <path
                  d="M18 68 L48 30 L82 68 Z"
                  className={styles.imageFront}
                />
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.sparklePos}>
          <div className={styles.sparkleAnim} data-design-sparkle>
            <svg className={styles.sparkleSvg} viewBox="0 0 32 32" focusable="false">
              <path d="M16 1 C17.2 10.8 21.2 14.8 31 16 C21.2 17.2 17.2 21.2 16 31 C14.8 21.2 10.8 17.2 1 16 C10.8 14.8 14.8 10.8 16 1 Z" />
            </svg>
          </div>
        </div>
      </div>
    </figure>
  );
}
