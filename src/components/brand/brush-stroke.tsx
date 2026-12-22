"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/cn";

/** Two dry-brush strokes that wipe in from the left. Decorative. */
export function BrushStroke({ className }: { className?: string }) {
  return (
    // The observed element must not be the clipped one: a fully clipped element never counts as "in view".
    <m.div
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
    >
      <m.svg
        data-reveal
        viewBox="0 0 320 44"
        className="block w-full"
        variants={{ hidden: { clipPath: "inset(0% 100% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.5, 0, 0.2, 1] }}
        fill="#D5A32B"
      >
        <path d="M2 31C40 19 96 11 158 7c40-3 78-4 110-3 4 0 5 3 1 4-22 1-50 2-83 6C118 21 58 28 7 37c-6 1-9-4-5-6Z" />
        <path d="M118 35c38-10 84-17 132-20 24-1 46-1 64 0 5 1 4 4 0 4-54 2-126 10-188 21-7 1-14-3-8-5Z" />
        <path d="M30 25c60-13 128-19 196-20l-2 1.500C160 9 92 16 32 27Z" opacity=".55" />
        <path d="M150 38c44-9 96-15 150-17l-1 1.400C248 26 200 31 152 40Z" opacity=".5" />
      </m.svg>
    </m.div>
  );
}
