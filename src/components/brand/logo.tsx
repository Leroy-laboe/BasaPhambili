import Image from "next/image";
import mark from "@/assets/brand/mark.svg";
import markOnDark from "@/assets/brand/mark-on-dark.svg";
import wordmark from "@/assets/brand/wordmark.svg";
import wordmarkOnDark from "@/assets/brand/wordmark-on-dark.svg";
import fullOnDark from "@/assets/brand/logo-on-dark.svg";
import { cn } from "@/lib/cn";
import { site } from "@/lib/content";

/** "dark" is the navy logo for light backgrounds; "light" has a white gear, for navy ones. */
type Props = { className?: string; tone?: "light" | "dark" };

/** The artisan in the gear. Decorative, so put the name beside it. */
export function LogoMark({ className, tone = "light" }: Props) {
  return (
    <Image src={tone === "light" ? markOnDark : mark} alt="" loading="eager" draggable={false} className={className} />
  );
}

export function Wordmark({ className, tone = "light" }: Props) {
  return (
    <Image
      src={tone === "light" ? wordmarkOnDark : wordmark}
      alt={site.name}
      loading="eager"
      draggable={false}
      className={className}
    />
  );
}

/** Emblem and name side by side, for tight spaces. Sized by font size. */
export function Logo({ className, tone = "light" }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-[0.35em]", className)}>
      <LogoMark tone={tone} className="h-[2em] w-auto max-w-none" />
      <Wordmark tone={tone} className="h-[0.85em] w-auto max-w-none" />
    </span>
  );
}

/** The complete logo with its tagline, for navy backgrounds. */
export function FullLogo({ className }: { className?: string }) {
  return <Image src={fullOnDark} alt={`${site.name}. ${site.tagline}`} className={className} />;
}
