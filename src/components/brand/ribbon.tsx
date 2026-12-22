import Image from "next/image";
import day from "@/assets/art/ribbon-day.webp";
import dusk from "@/assets/art/ribbon-dusk.webp";
import { cn } from "@/lib/cn";

type RibbonProps = {
  tone: "day" | "dusk";
  className?: string;
  /** Set on the hero, where the ribbon is on screen straight away. */
  eager?: boolean;
};

/** A drifting ribbon of light. `day` is for pale backgrounds, `dusk` for navy. Decorative. */
export function Ribbon({ tone, className, eager }: RibbonProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute -z-10 aspect-[22/9]", className)}>
      <Image
        src={tone === "day" ? day : dusk}
        alt=""
        fill
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 100vw, 180vw"
        className="ribbon-drift object-fill"
      />
    </div>
  );
}
