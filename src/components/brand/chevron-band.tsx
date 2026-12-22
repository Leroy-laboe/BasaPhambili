import { useId } from "react";

/**
 * Chevron course, after the patterned walling at Great Zimbabwe. Decorative.
 * Rows are half of `size` apart, so give the parent a height that is a multiple of that.
 */
export function ChevronBand({
  className,
  color = "#071426",
  size = 26,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  const id = useId();
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={size / 11}>
            <path d={`M0 ${size * 0.43}L${size / 2} ${size * 0.07}L${size} ${size * 0.43}`} />
            <path d={`M0 ${size * 0.93}L${size / 2} ${size * 0.57}L${size} ${size * 0.93}`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
