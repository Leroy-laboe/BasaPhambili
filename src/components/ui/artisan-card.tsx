import Image from "next/image";
import { Check } from "lucide-react";
import { ChevronBand } from "@/components/brand/chevron-band";
import { LogoMark } from "@/components/brand/logo";
import { Qr } from "@/components/ui/qr";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { demoArtisan } from "@/lib/verification";

/** The physical ID card. Scales with its container (see .id-card in globals.css). */
export function ArtisanCard({ verifyUrl, className }: { verifyUrl: string; className?: string }) {
  return (
    <div className={cn("id-card", className)}>
      <div className="relative flex aspect-[1.7] flex-col overflow-hidden rounded-[1.6em] bg-navy-deep text-ink shadow-[0_2.2em_3.4em_-1.4em_rgb(7_20_38/0.55)]">
        <div className="flex h-[21%] items-center gap-[1em] px-[1.8em] text-white">
          <LogoMark className="h-[2.9em] w-auto" />
          <div className="leading-[1.15]">
            <p className="text-[1.45em] font-extrabold tracking-[-0.02em]">BasaPhambili</p>
            <p className="text-[0.95em]">Verified Artisan</p>
          </div>
          <p className="ml-auto rounded-[0.35em] bg-gold px-[0.8em] py-[0.35em] text-[0.95em] font-extrabold tracking-[0.02em] text-ink">
            DEMO PROFILE
          </p>
        </div>

        <div className="mx-[0.9em] flex grow items-stretch gap-[1.7em] rounded-[1.1em] bg-white p-[1.1em]">
          <div className="relative w-[27%] shrink-0 overflow-hidden rounded-[0.7em] bg-[#a9acb0]">
            <Image src={photos.idPortrait.src} alt="" fill sizes="200px" className="object-cover object-top" />
          </div>
          <div className="flex grow flex-col justify-center gap-[0.35em]">
            <p className="text-[2em] font-black leading-none tracking-[-0.03em]">{demoArtisan.name}</p>
            <p className="text-[1.15em] font-medium leading-tight">{demoArtisan.trade}</p>
            <p className="mt-[0.7em] text-[1em] font-semibold">
              ID: <span className="tabular-nums">{demoArtisan.id}</span>
            </p>
          </div>
          <div className="flex w-[24%] shrink-0 flex-col justify-center gap-[0.5em]">
            <Qr value={verifyUrl} />
            <p className="flex items-center justify-center gap-[0.4em] rounded-[0.35em] bg-verified py-[0.3em] text-[0.95em] font-extrabold text-white">
              <Check className="size-[1.2em]" strokeWidth={3.5} aria-hidden="true" /> VERIFIED
            </p>
          </div>
        </div>

        <div className="relative h-[12%] shrink-0">
          <div className="absolute inset-x-0 bottom-0 top-[24%] bg-gold">
            <ChevronBand className="w-[46%] opacity-80" size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}
