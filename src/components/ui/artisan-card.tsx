import Image from "next/image";
import { BadgeCheck, IdCard } from "lucide-react";
import { ChevronBand } from "@/components/brand/chevron-band";
import { LogoMark, Wordmark } from "@/components/brand/logo";
import { Qr } from "@/components/ui/qr";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { demoArtisan } from "@/lib/verification";

/** The physical ID card. Scales with its container (see .id-card in globals.css). */
export function ArtisanCard({ verifyUrl, className }: { verifyUrl: string; className?: string }) {
  return (
    <div className={cn("id-card", className)}>
      {/* The stacked gold shadows are the edge of the card. */}
      <div className="relative flex aspect-[1.62] flex-col overflow-hidden rounded-[2em] bg-[linear-gradient(115deg,#0b3672,#031d47_60%)] text-ink shadow-[0_0.15em_0_#f0ab0c,0_0.35em_0_#d99400,0_0.55em_0_#b97a00,0_2.6em_3em_-1.2em_rgb(7_31_69/0.6)]">
        <div className="flex h-[22%] items-center gap-[1em] px-[2em] text-white">
          <LogoMark className="h-[3.9em] w-auto" />
          <div className="leading-[1.15]">
            <Wordmark className="h-[1.6em] w-auto" />
            <p className="mt-[0.4em] text-[1.05em]">Verified artisan</p>
          </div>
          <p className="ml-auto rounded-[0.5em] bg-[linear-gradient(180deg,#ffd24d,#fdb714)] px-[0.9em] py-[0.4em] text-[1.15em] font-black text-ink">
            DEMO ID
          </p>
        </div>

        <div className="relative z-10 mx-[1em] flex grow items-stretch gap-[1.6em] rounded-[1.5em] bg-white p-[1.2em]">
          <div className="relative w-[27%] shrink-0 overflow-hidden rounded-[1em] bg-[#a9acb0]">
            <Image src={photos.idPortrait.src} alt="" fill sizes="200px" className="object-cover object-top" />
          </div>
          <div className="flex grow flex-col justify-center">
            <p className="text-[2.3em] font-black leading-none tracking-[-0.03em]">{demoArtisan.name}</p>
            <p className="mt-[0.4em] text-[1.2em] font-medium leading-tight">{demoArtisan.trade}</p>
            <p className="mt-[0.8em] flex items-center gap-[0.5em] border-t border-ink/20 pt-[0.8em] text-[1.1em] font-bold">
              <IdCard className="size-[1.4em]" aria-hidden="true" />
              <span className="sr-only">ID</span>
              <span className="tabular-nums">{demoArtisan.id}</span>
            </p>
          </div>
          <div className="flex w-[25%] shrink-0 flex-col justify-center gap-[0.6em]">
            <Qr value={verifyUrl} />
            <p className="flex items-center justify-center gap-[0.35em] rounded-[0.6em] bg-verified py-[0.4em] text-[1.1em] font-extrabold text-white">
              <BadgeCheck className="size-[1.3em]" strokeWidth={2.6} aria-hidden="true" /> Verified
            </p>
          </div>
        </div>

        <div className="relative -mt-[2.2em] h-[17%] shrink-0 bg-[linear-gradient(180deg,#fdb714,#f6a800)]">
          <div className="absolute inset-0 [mask-image:linear-gradient(90deg,#000_45%,transparent_88%)]">
            <ChevronBand size={22} />
          </div>
        </div>
      </div>
    </div>
  );
}
