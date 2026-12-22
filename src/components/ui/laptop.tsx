"use client";

import { m, useTransform, type MotionValue } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";

/**
 * A laptop built from flat planes in CSS 3D. `open` runs from 0 (shut, seen from
 * above with the logo showing) to 1 (open, with the screen square to the viewer).
 * Sizes are in the "Laptop" block of globals.css.
 */

/** Key widths per row, in units of one letter key. Every row adds up to 14.5. */
const rows = [
  Array<number>(14).fill(14.5 / 14),
  [...Array<number>(13).fill(1), 1.5],
  [1.5, ...Array<number>(13).fill(1)],
  [1.8, ...Array<number>(11).fill(1), 1.7],
  [2.3, ...Array<number>(10).fill(1), 2.2],
  [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1],
];

const GAP = 7;
const UNIT = (740 + GAP) / 14.5;

const keys = rows.flatMap((row, r) => {
  let x = 70;
  return row.map((width) => {
    const key = { x, y: r === 0 ? 38 : 24 + r * 47, width: width * UNIT - GAP, height: r === 0 ? 26 : 40 };
    x += width * UNIT;
    return key;
  });
});

function Deck() {
  return (
    <svg viewBox="0 0 880 540" preserveAspectRatio="none" className="absolute inset-0 size-full">
      <defs>
        <pattern id="speaker" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.5" fill="#7c889b" />
        </pattern>
      </defs>
      <rect x="110" width="660" height="13" rx="4" fill="#1a2233" />
      <rect x="24" y="38" width="32" height="261" fill="url(#speaker)" />
      <rect x="824" y="38" width="32" height="261" fill="url(#speaker)" />
      <rect x="62" y="30" width="756" height="277" rx="14" fill="#8e9aad" />
      {keys.map((key, i) => (
        <rect key={i} {...key} rx="6" fill="#141b29" />
      ))}
      <rect x="280" y="326" width="320" height="196" rx="14" fill="#c3ccd9" stroke="#8f9bae" strokeWidth="2" />
    </svg>
  );
}

const layers = (count: number) => Array.from({ length: count }, (_, i) => i / (count - 1));

export function Laptop({ open, children }: { open: MotionValue<number>; children: ReactNode }) {
  // The camera comes down as the lid goes up, and the body settles to the foot of the stage.
  const camera = useTransform(open, [0.12, 1], [-38, -9]);
  const y = useTransform(open, [0.12, 1], ["-36cqi", "0cqi"]);
  const lid = useTransform(open, [0.12, 1], [-90, 9]);
  const glow = useTransform(open, [0.35, 1], [0, 1]);

  return (
    <div className="laptop">
      <div className="laptop-scene">
        <m.div aria-hidden="true" className="laptop-pool" style={{ y }} />
        <m.div className="laptop-body" style={{ y, rotateX: camera }}>
          <div aria-hidden="true" className="laptop-base">
            {layers(6).map((depth) => (
              <div key={depth} className="laptop-base-layer" style={{ "--depth": depth } as CSSProperties} />
            ))}
            <div className="laptop-deck">
              <Deck />
              <m.div className="laptop-glow" style={{ opacity: glow }} />
            </div>
            <div className="laptop-front" />
          </div>

          <m.div className="laptop-lid" style={{ rotateX: lid }}>
            {layers(4).map((depth) => (
              <div
                key={depth}
                aria-hidden="true"
                className="laptop-lid-layer"
                style={{ "--depth": depth } as CSSProperties}
              />
            ))}
            <div aria-hidden="true" className="laptop-lid-edge" />
            <div aria-hidden="true" className="laptop-back">
              <LogoMark tone="dark" className="h-auto w-[32%]" />
            </div>
            <div className="laptop-bezel">
              <div className="relative size-full overflow-hidden rounded-[0.7cqi] bg-black">{children}</div>
            </div>
          </m.div>
        </m.div>
      </div>
    </div>
  );
}
