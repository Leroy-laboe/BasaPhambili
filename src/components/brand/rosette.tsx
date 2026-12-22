const at = (angle: number, radius: number) =>
  `${(Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;

const ring = (r: number) => `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`;

/** A closed zigzag with `n` points, running between two radii. */
function zigzag(n: number, inner: number, outer: number) {
  const corners = Array.from({ length: n * 2 }, (_, i) => at((i / n) * Math.PI, i % 2 ? inner : outer));
  return `M${corners.join("L")}Z`;
}

const beads = (n: number, r: number, size: number) =>
  Array.from({ length: n }, (_, i) => {
    const angle = ((i + 0.5) / n) * Math.PI * 2;
    const [x, y] = at(angle, r).split(" ").map(Number);
    return `M${(x - size).toFixed(2)} ${y}a${size} ${size} 0 1 0 ${size * 2} 0a${size} ${size} 0 1 0 ${-size * 2} 0Z`;
  }).join("");

/** Path data in a 200-unit box centred on 0,0. Shared by the SVG below and the printed lanyard. */
export const ROSETTE_LINES = [
  ...[97, 88, 61, 27].map(ring),
  zigzag(20, 65, 84),
  zigzag(20, 71, 90),
  zigzag(10, 31, 57),
  zigzag(10, 22, 47),
].join("");

export const ROSETTE_BEADS = beads(40, 92.5, 1.7);

/** The brand's zigzag wall pattern, turned into a wheel. Decorative. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <path d={ROSETTE_LINES} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={ROSETTE_BEADS} fill="currentColor" />
    </svg>
  );
}
