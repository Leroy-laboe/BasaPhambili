import { useId } from "react";

/**
 * Nested chevrons, after the patterned walling at Great Zimbabwe. Decorative.
 * Fills its parent; one repeat is `size` wide and `size` tall.
 */
export function ChevronBand({
  className,
  color = "#071F45",
  size = 26,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  const id = useId();
  const rows = [0, 0.25, 0.5, 0.75];
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={size / 10} strokeLinejoin="round">
            {/* Each row is drawn once more above the tile so the strokes meet across repeats. */}
            {[-0.5, -0.25, ...rows].map((y) => (
              <path
                key={y}
                d={`M${-size * 0.1} ${size * (y + 0.56)}L${size / 2} ${size * (y + 0.06)}L${size * 1.1} ${size * (y + 0.56)}`}
              />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
