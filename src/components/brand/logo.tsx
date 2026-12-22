import { cn } from "@/lib/cn";

/** The BasaPhambili "B", redrawn as a vector from the brand reference. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="62 48 252 222" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="#D5A32B" strokeWidth="29">
        <path d="M116 70H246C303 70 303 153 246 153" />
        <path d="M222 153H246C306 153 306 248 246 248H92" />
      </g>
      <path
        fill="#D5A32B"
        d="M127 98H166L131 184C152 162 172 139 200 138.500H250V167.500H214C168 168 150 216 70 262.500Z"
      />
      {/* Slanted terminals, cut to the same angle as the slash. */}
    </svg>
  );
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-[1.55em] w-auto" />
      <span
        className={cn(
          "font-extrabold leading-none tracking-[-0.025em]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        BasaPhambili
        <sup className="ml-0.5 align-super text-[0.42em] font-medium tracking-normal">TM</sup>
      </span>
    </span>
  );
}
