"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ROSETTE_BEADS, ROSETTE_LINES } from "@/components/brand/rosette";
import { cn } from "@/lib/cn";

/**
 * An event badge hanging from a printed lanyard.
 *
 * Two strands meet at a side-release buckle; a short strap and a ring hold the
 * card. The strap is a verlet rope drawn on a 2D canvas. The card is real HTML
 * turned in 3D with CSS, so both faces can hold anything.
 *
 * Drag the card and the strap pulls taut; flick it sideways and it spins on the
 * ring; tap it (or press Enter) to flip it over. It rests while off screen.
 */

type LanyardBadgeProps = {
  front: ReactNode;
  back: ReactNode;
  /** Read out in place of the card, so it should include the words printed on it. */
  label: string;
  /** Card width as a CSS length. Height follows at 3:2, strap width at a tenth. */
  cardWidth: string;
  /** Where the buckle hangs inside the root, as CSS lengths. */
  hangLeft?: string;
  hangTop?: string;
  /** Printed along the strap, with the rosette between repeats. */
  strapText: string;
  strapLabel: string;
  strapColor?: string;
  inkColor?: string;
  /** Must position and size the root. Only the card itself takes pointer events. */
  className?: string;
};

// Physics ---------------------------------------------------------------

type Point = { x: number; y: number; px: number; py: number; w: number };
type Link = [from: number, to: number, rest: number];
type Spin = { a: number; v: number };

const STEP = 1 / 120;
const GRAVITY = 2400;
const ITERATIONS = 18;
const SEGMENTS = 14;

/** Verlet step. `w` is inverse mass; 0 pins a point in place. */
function integrate(points: Point[], damping: number) {
  for (const p of points) {
    if (!p.w) continue;
    const vx = (p.x - p.px) * damping;
    const vy = (p.y - p.py) * damping;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + GRAVITY * STEP * STEP;
  }
}

/** Relax distance constraints, heavier points moving less. */
function solve(points: Point[], links: Link[]) {
  for (let k = 0; k < ITERATIONS; k++) {
    for (const [i, j, rest] of links) {
      const a = points[i];
      const b = points[j];
      const ws = a.w + b.w;
      if (!ws) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      const f = (d - rest) / (d * ws);
      a.x += dx * f * a.w;
      a.y += dy * f * a.w;
      b.x -= dx * f * b.w;
      b.y -= dy * f * b.w;
    }
  }
}

/** The strap's own twist pulls the card back to `target`; `drive` is what is twisting it now. */
function spinStep(s: Spin, target: number, drive: number) {
  s.v += (-(s.a - target) * 18 - s.v * 3.2 + drive) * STEP;
  s.a += s.v * STEP;
}

// Strap -----------------------------------------------------------------

type StrapPrint = { color: string; ink: string; text: string; label: string; font: string; start: number; plain?: boolean };

/**
 * The printed strap, `length` px long, laid out along the canvas height so each
 * rope segment can crop its own slice. Printing begins `start` px down.
 */
function printStrap(length: number, width: number, dpr: number, print: StrapPrint) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(length * dpr));
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  // Strap space: x runs down the strap, y runs across it.
  ctx.setTransform(0, dpr, -dpr, 0, canvas.width, 0);
  ctx.fillStyle = print.color;
  ctx.fillRect(0, 0, length, width);
  ctx.strokeStyle = ctx.fillStyle = print.ink;

  if (!print.plain) {
    const lines = new Path2D(ROSETTE_LINES);
    const beads = new Path2D(ROSETTE_BEADS);
    const textFont = `600 ${width * 0.46}px ${print.font}`;
    const labelFont = `900 ${width * 0.46}px ${print.font}`;
    const gap = width * 0.55;
    ctx.textBaseline = "middle";
    let x = print.start + gap;
    let side = 1;
    while (x < length) {
      ctx.font = labelFont;
      ctx.fillText(print.label, x, width * 0.53);
      x += ctx.measureText(print.label).width + gap;

      // A rosette too big for the strap, so only an arc of it shows.
      const r = width * 1.35;
      ctx.save();
      ctx.globalAlpha = 0.7;
      ctx.translate(x + r, width * (0.5 + side * 0.28));
      ctx.scale(r / 100, r / 100);
      ctx.lineWidth = 3;
      ctx.stroke(lines);
      ctx.fill(beads);
      ctx.restore();
      x += r * 2 + gap;

      ctx.font = textFont;
      ctx.fillText(print.text, x, width * 0.53);
      x += ctx.measureText(print.text).width + gap;
      side = -side;
    }
  }

  // Woven edges catch a little light.
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.lineTo(length, 1.5);
  ctx.moveTo(0, width - 1.5);
  ctx.lineTo(length, width - 1.5);
  ctx.stroke();
  return canvas;
}

// Component -------------------------------------------------------------

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const METAL = "linear-gradient(90deg, #f6f8fc, #98a2b1 50%, #e8edf4)";

const face: CSSProperties = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  borderRadius: "calc(var(--card) * 0.07)",
  backfaceVisibility: "hidden",
  boxShadow: "0 22px 40px -14px rgb(4 26 60 / 0.55), 0 2px 6px rgb(4 26 60 / 0.2)",
};

/** The punched slot, then the light that slides across the card as it turns. */
const finish = (
  <>
    <div className="absolute left-1/2 top-[3.4%] h-[2.4%] w-1/5 -translate-x-1/2 rounded-full bg-black/30 shadow-[inset_0_1px_2px_rgb(0_0_0/0.5)]" />
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "linear-gradient(105deg, transparent 35%, rgb(255 255 255 / 0.2) 50%, transparent 65%) var(--shine, 50%) 0 / 250% 100% no-repeat, rgb(0 0 0 / var(--dim, 0))",
      }}
    />
  </>
);

export function LanyardBadge({
  front,
  back,
  label,
  cardWidth,
  hangLeft = "50%",
  hangTop = "20%",
  strapText,
  strapLabel,
  strapColor = "#0a2f63",
  inkColor = "#fdbb1c",
  className,
}: LanyardBadgeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hookRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef(() => {});
  // The effect owns the physics. These mirror which face is showing, and outlive a rebuild.
  const facingBack = useRef(false);
  const [showBack, setShowBack] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

  useEffect(() => {
    const root = rootRef.current;
    const hook = hookRef.current;
    const canvas = canvasRef.current;
    const card = cardRef.current;
    const inner = innerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !hook || !canvas || !card || !inner || !ctx) return;

    let points: Point[] = [];
    let links: Link[] = [];
    let left: number[] = [];
    let right: number[] = [];
    let low: number[] = [];
    let buckle = 0;
    let ring = 0;
    let mass = 0;
    let rest = 1;
    let hidden = 0;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let cardW = 0;
    let ringR = 0;
    let strapW = 0;
    let lowLength = 0;
    let printed: HTMLCanvasElement | null = null;
    let plain: HTMLCanvasElement | null = null;
    const spin: Spin = { a: facingBack.current ? Math.PI : 0, v: 0 };
    let spinTarget = spin.a;

    const addPoint = (x: number, y: number, w: number) => points.push({ x, y, px: x, py: y, w }) - 1;

    const addStrand = (from: number, to: number, n: number, slack: number) => {
      const a = points[from];
      const b = points[to];
      const segment = (Math.hypot(b.x - a.x, b.y - a.y) * slack) / n;
      const ids = [from];
      for (let i = 1; i < n; i++) {
        ids.push(addPoint(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, 1));
      }
      ids.push(to);
      for (let i = 0; i < n; i++) links.push([ids[i], ids[i + 1], segment]);
      return { ids, segment };
    };

    const print = () => {
      const look = {
        color: strapColor,
        ink: inkColor,
        text: strapText,
        label: strapLabel,
        font: getComputedStyle(root).fontFamily,
        // Skip the part above the root's top edge, so the label is not cut off.
        start: hidden,
      };
      printed = printStrap(rest * SEGMENTS + 4, strapW, dpr, look);
      plain = printStrap(lowLength + 4, strapW * 0.8, dpr, { ...look, plain: true });
    };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = root.clientWidth;
      height = root.clientHeight;
      cardW = card.offsetWidth;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      ringR = cardW * 0.036;
      strapW = Math.max(14, Math.round(cardW * 0.1));
      lowLength = strapW * 2;
      // From the ring to the card's centre of mass.
      const arm = ringR * 2 + cardW * 0.1 + cardW * 1.5 * 0.55;
      const x = hook.offsetLeft;
      const y = hook.offsetTop;
      const top = -strapW * 2;
      const spread = Math.min(cardW * 0.42, (y - top) * 0.55);

      points = [];
      links = [];
      const topLeft = addPoint(x - spread, top, 0);
      buckle = addPoint(x, y, 1.4);
      const l = addStrand(topLeft, buckle, SEGMENTS, 1.02);
      const topRight = addPoint(x + spread, top, 0);
      const r = addStrand(topRight, buckle, SEGMENTS, 1.02);
      ring = addPoint(x, y + lowLength, 0.8);
      const lower = addStrand(buckle, ring, 3, 1);
      mass = addPoint(x, y + lowLength + arm, 0.25);
      links.push([ring, mass, arm]);
      left = l.ids;
      right = r.ids;
      low = lower.ids;
      rest = l.segment;
      hidden = (rest * SEGMENTS * -top) / (y - top);
      print();

      if (reduced) {
        for (let i = 0; i < 600; i++) {
          integrate(points, 0.98);
          solve(points, links);
        }
      } else {
        // Enter mid-swing, as if someone just let go of it.
        points[mass].x += cardW * 0.5;
        points[mass].px = points[mass].x;
        spin.v = 5;
      }
    };

    // Drawing

    const ribbon = (ids: number[], texture: HTMLCanvasElement, segment: number, light: number) => {
      const w = texture.width;
      for (let i = 0; i < ids.length - 1; i++) {
        const a = points[ids[i]];
        const b = points[ids[i + 1]];
        const dx = (b.x - a.x) * dpr;
        const dy = (b.y - a.y) * dpr;
        const len = Math.hypot(dx, dy) || 1e-6;
        const tx = dx / len;
        const ty = dy / len;
        // This pairing keeps the print readable rather than mirrored.
        const nx = ty;
        const ny = -tx;
        const from = i * segment * dpr;
        const size = segment * dpr;
        const k = len / size;
        ctx.setTransform(
          nx,
          ny,
          tx * k,
          ty * k,
          a.x * dpr - (nx * w) / 2 - tx * k * from,
          a.y * dpr - (ny * w) / 2 - ty * k * from,
        );
        // The extra 1.5px overlaps the next slice, so bends never show a seam.
        const source = Math.min(size + 1.5, texture.height - from);
        if (source > 0) ctx.drawImage(texture, 0, from, w, source, 0, from, w, source);
        // A strand turned away from the light reads darker.
        ctx.fillStyle = `rgb(0 0 0 / ${(0.22 * (1 - Math.max(0, nx * light))).toFixed(3)})`;
        ctx.fillRect(0, from, w, size + 1);
      }
    };

    const metal = (x0: number, y0: number, x1: number, y1: number) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, "#f6f8fc");
      g.addColorStop(0.45, "#aeb6c2");
      g.addColorStop(0.55, "#7f8896");
      g.addColorStop(1, "#e8edf4");
      return g;
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!printed || !plain) return;
      ribbon(left, printed, rest, -1);
      ribbon(right, printed, rest, 1);
      ribbon(low, plain, lowLength / 3, 0);

      // The buckle turns to follow the short strap.
      const b = points[buckle];
      const t = points[ring];
      const u = strapW / 20;
      ctx.setTransform(dpr, 0, 0, dpr, b.x * dpr, b.y * dpr);
      ctx.rotate(-Math.atan2(t.x - b.x, t.y - b.y));
      ctx.shadowColor = "rgb(4 26 60 / 0.35)";
      ctx.shadowBlur = 6 * dpr;
      ctx.shadowOffsetY = 2 * dpr;
      ctx.fillStyle = metal(-16 * u, 0, 16 * u, 0);
      ctx.beginPath();
      ctx.roundRect(-15 * u, -14 * u, 30 * u, 17 * u, 3 * u);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-11 * u, u, 22 * u, 15 * u, [2 * u, 2 * u, 6 * u, 6 * u]);
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "rgb(20 32 52 / 0.55)";
      ctx.fillRect(-10 * u, -9 * u, 20 * u, 2.2 * u);
      ctx.fillRect(-5 * u, 6 * u, 10 * u, 3 * u);

      // Split ring
      ctx.setTransform(dpr, 0, 0, dpr, t.x * dpr, (t.y + ringR * 0.8) * dpr);
      ctx.lineWidth = Math.max(2, ringR * 0.38);
      ctx.strokeStyle = metal(-ringR, -ringR, ringR, ringR);
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();
    };

    const place = () => {
      const t = points[ring];
      const c = points[mass];
      const swing = Math.atan2(c.x - t.x, c.y - t.y);
      card.style.transform = `translate3d(${(t.x - cardW / 2).toFixed(2)}px, ${(t.y + ringR).toFixed(2)}px, 0) rotate(${(-swing).toFixed(4)}rad)`;
      inner.style.transform = `perspective(1100px) rotateY(${spin.a.toFixed(4)}rad)`;
      inner.style.setProperty("--dim", ((1 - Math.abs(Math.cos(spin.a))) * 0.5).toFixed(3));
      inner.style.setProperty("--shine", `${(50 + Math.sin(spin.a) * 70 + swing * 90).toFixed(1)}%`);
    };

    // Interaction

    let drag: { id: number; ox: number; oy: number; x: number; y: number; sx: number; sy: number; moved: boolean } | null =
      null;

    const locate = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      return [e.clientX - box.left, e.clientY - box.top];
    };

    const flip = () => {
      facingBack.current = !facingBack.current;
      spinTarget = facingBack.current ? Math.PI : 0;
      if (reduced) spin.a = spinTarget;
      setShowBack(facingBack.current);
    };
    flipRef.current = flip;

    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const [x, y] = locate(e);
      const t = points[ring];
      drag = { id: e.pointerId, ox: t.x - x, oy: t.y - y, x: t.x, y: t.y, sx: x, sy: y, moved: false };
      t.w = 0;
      card.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return;
      const [x, y] = locate(e);
      drag.x = x + drag.ox;
      drag.y = y + drag.oy;
      if (Math.hypot(x - drag.sx, y - drag.sy) > 5) drag.moved = true;
    };
    const release = () => {
      drag = null;
      points[ring].w = 0.8;
    };
    const onUp = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return;
      if (!drag.moved) flip();
      release();
    };
    // The browser cancels the pointer when a touch turns into a page scroll. That is not a tap.
    const onCancel = (e: PointerEvent) => {
      if (drag?.id === e.pointerId) release();
    };
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onCancel);

    // Loop

    let frame = 0;
    let owed = 0;
    let last = 0;
    let time = 0;

    const tick = (now: number) => {
      owed += Math.min(0.05, (now - last) / 1000);
      last = now;
      for (let steps = 0; owed >= STEP && steps < 8; steps++) {
        owed -= STEP;
        time += STEP;
        if (drag) {
          const t = points[ring];
          t.px = t.x;
          t.py = t.y;
          t.x += (drag.x - t.x) * 0.35;
          t.y += (drag.y - t.y) * 0.35;
        }
        const c = points[mass];
        // A draught in the room, so the badge is never perfectly still.
        if (!reduced && !drag) c.x += (22 * Math.sin(time * 0.7) + 12 * Math.sin(time * 1.9)) * STEP * STEP;
        integrate(points, 0.992);
        solve(points, links);
        const sway = reduced ? 0 : 0.6 * Math.sin(time * 0.5);
        spinStep(spin, spinTarget, ((c.x - c.px) / STEP) * 0.03 + sway);
      }
      draw();
      place();
      frame = requestAnimationFrame(tick);
    };

    const refresh = () => {
      build();
      draw();
      place();
      card.style.opacity = "1";
    };
    refresh();

    const resize = new ResizeObserver(() => {
      if (root.clientWidth === width && root.clientHeight === height && card.offsetWidth === cardW) return;
      refresh();
    });
    resize.observe(root);

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visibility.observe(root);

    // The first print may have used a fallback font.
    let live = true;
    document.fonts.ready.then(() => {
      if (live) print();
    });

    return () => {
      live = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onCancel);
    };
  }, [reduced, strapText, strapLabel, strapColor, inkColor]);

  return (
    <div
      ref={rootRef}
      className={cn("pointer-events-none select-none overflow-hidden", className)}
      style={{ "--card": cardWidth } as CSSProperties}
    >
      <span ref={hookRef} aria-hidden="true" className="absolute" style={{ left: hangLeft, top: hangTop }} />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={label}
        aria-pressed={showBack}
        // Screen readers send a click with no pointer events, which has no detail count.
        onClick={(e) => e.detail === 0 && flipRef.current()}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          flipRef.current();
        }}
        className="pointer-events-auto absolute left-0 top-0 h-[calc(var(--card)*1.6)] w-(--card) origin-top cursor-grab touch-pan-y rounded-xl opacity-0 transition-opacity duration-500 will-change-transform active:cursor-grabbing"
      >
        {/* Badge clip: hooks the ring, bites the card. */}
        <div
          className="absolute left-1/2 top-0 z-10 h-[calc(var(--card)*0.15)] w-[7.5%] -translate-x-1/2 rounded-[calc(var(--card)*0.02)] shadow-[0_1px_3px_rgb(4_26_60/0.35)]"
          style={{ background: METAL }}
        />
        <div ref={innerRef} className="absolute inset-x-0 bottom-0 h-[calc(var(--card)*1.5)] [transform-style:preserve-3d]">
          <div style={face}>
            {front}
            {finish}
          </div>
          <div style={{ ...face, transform: "rotateY(180deg)" }}>
            {back}
            {finish}
          </div>
        </div>
      </div>
    </div>
  );
}
