"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const button =
  "grid size-13 shrink-0 place-items-center rounded-full border border-white bg-white shadow-lift transition-[opacity,transform] duration-300 ease-forward hover:scale-107 disabled:opacity-40 disabled:hover:scale-100";

/** A swipeable row with previous and next buttons. Pass the slides as <li> elements. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const measure = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      resize.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = rail.current;
    const slide = el?.querySelector("li");
    if (!el || !slide) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (slide.offsetWidth + 24), behavior: still ? "auto" : "smooth" });
  };

  return (
    <div role="group" aria-label={label} className="lg:-mb-5 lg:flex lg:items-center lg:gap-5">
      <button
        type="button"
        onClick={() => move(-1)}
        disabled={edge.start}
        aria-label="Previous"
        className={`${button} max-lg:hidden`}
      >
        <ChevronLeft size={26} aria-hidden="true" />
      </button>
      {/* Focusable, so the row can be scrolled with the arrow keys. */}
      <div
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label={label}
        className="rail -mx-(--gutter) snap-x snap-mandatory scroll-px-(--gutter) overflow-x-auto rounded-3xl px-(--gutter) pb-10 pt-5 lg:mx-0 lg:min-w-0 lg:grow lg:scroll-px-1 lg:px-1"
      >
        <ul className="flex gap-4 lg:gap-6">{children}</ul>
      </div>
      <button
        type="button"
        onClick={() => move(1)}
        disabled={edge.end}
        aria-label="Next"
        className={`${button} max-lg:hidden`}
      >
        <ChevronRight size={26} aria-hidden="true" />
      </button>
      <div className="-mt-4 flex justify-end gap-3 lg:hidden">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous" className={button}>
          <ChevronLeft size={26} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next" className={button}>
          <ChevronRight size={26} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
