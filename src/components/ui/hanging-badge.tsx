import Image from "next/image";
import { Check } from "lucide-react";
import { ChevronBand } from "@/components/brand/chevron-band";
import { Logo } from "@/components/brand/logo";
import { Qr } from "@/components/ui/qr";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { demoArtisan } from "@/lib/verification";

/** Sample verified artisan pass on a lanyard. Hangs from the top edge of its container. */
export function HangingBadge({
  verifyUrl,
  strap = "h-[clamp(5rem,16vh,10rem)]",
}: {
  verifyUrl: string;
  /** Height class for the lanyard strap. */
  strap?: string;
}) {
  return (
    <div className="badge-swing w-[13.5rem]">
      <div className={cn("relative mx-auto w-7 overflow-hidden bg-gold", strap)}>
        <ChevronBand size={14} className="opacity-70" />
      </div>
      <div className="mx-auto -mb-2 h-5 w-10 rounded-t-md border-[5px] border-b-0 border-[#b9bec6]" />
      <div className="relative overflow-hidden rounded-2xl bg-white text-ink shadow-[0_28px_50px_-18px_rgb(0_0_0/0.75)]">
        <div className="flex items-center justify-between bg-navy px-3.5 pb-2.5 pt-4">
          <Logo className="text-[0.92rem]" />
          <span className="rounded bg-gold px-1.5 py-0.5 text-[0.68rem] font-extrabold">DEMO</span>
        </div>
        <div className="relative h-44 bg-[#a9acb0]">
          <Image src={photos.idPortrait.src} alt="" fill sizes="220px" className="object-cover object-top" />
        </div>
        <div className="flex items-end justify-between gap-2 p-3.5">
          <div>
            <p className="text-xl font-black leading-none tracking-tight">{demoArtisan.name}</p>
            <p className="mt-1 text-[0.8rem] font-medium leading-tight">{demoArtisan.trade}</p>
            <p className="mt-2.5 inline-flex items-center gap-1 rounded bg-verified px-2 py-1 text-xs font-extrabold text-white">
              <Check size={13} strokeWidth={3.5} aria-hidden="true" /> Verified
            </p>
          </div>
          <div className="w-[4.9rem] shrink-0">
            <Qr value={verifyUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
