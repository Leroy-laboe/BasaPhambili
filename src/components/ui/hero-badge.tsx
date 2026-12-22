import Image from "next/image";
import { CalendarDays, Check, IdCard, MapPin } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { Rosette } from "@/components/brand/rosette";
import { LanyardBadge } from "@/components/ui/lanyard-badge";
import { Qr } from "@/components/ui/qr";
import { photos } from "@/lib/photos";
import { demoArtisan } from "@/lib/verification";

// Both faces are sized in em, and 1em is a twentieth of the card's width.
const face = "relative h-full overflow-hidden bg-[#fff6ea] text-[calc(var(--card)/20)] leading-[1.15] text-ink";
const small = "text-[max(1.4em,0.7rem)]";

function DemoTag({ className }: { className: string }) {
  return (
    <span
      className={`absolute rounded-[0.4em] bg-[linear-gradient(180deg,#ffd24d,#fdb714)] px-[0.6em] py-[0.15em] font-black ${small} ${className}`}
    >
      Demo
    </span>
  );
}

const details = [
  { icon: IdCard, text: demoArtisan.id },
  { icon: MapPin, text: demoArtisan.location },
  { icon: CalendarDays, text: `Verified: ${demoArtisan.verifiedOn}` },
];

function Front({ verifyUrl }: { verifyUrl: string }) {
  return (
    <div className={face}>
      <Rosette className="absolute -bottom-[7em] -right-[7em] w-[19em] max-w-none text-[#e39a00]/25" />
      <div className="absolute inset-x-[1.3em] top-[3em] flex h-[11.6em] gap-[1em]">
        <div className="relative grow overflow-hidden rounded-[1.1em] bg-[#a9acb0]">
          <Image src={photos.idPortrait.src} alt="" fill sizes="140px" className="object-cover object-top" draggable={false} />
          <DemoTag className="bottom-[0.4em] left-[0.4em]" />
        </div>
        <div className="flex w-[7.6em] shrink-0 flex-col justify-between">
          <div className="overflow-hidden rounded-[0.8em] bg-white">
            <Qr value={verifyUrl} />
          </div>
          <p className="flex items-center justify-center gap-[0.25em] rounded-[0.6em] bg-verified py-[0.5em] text-[1.2em] font-extrabold text-white">
            <Check className="size-[1.1em]" strokeWidth={4} /> Verified
          </p>
        </div>
      </div>
      <div className="absolute inset-x-[1.3em] top-[15.6em]">
        <p className="whitespace-nowrap text-[2.5em] font-black leading-none tracking-[-0.03em]">{demoArtisan.name}</p>
        <p className="mt-[0.5em] whitespace-nowrap text-[1.4em] font-extrabold uppercase">{demoArtisan.trade}</p>
        <span className="my-[0.9em] block h-[0.25em] w-[5em] rounded-full bg-gold" />
        <ul className="space-y-[0.45em] text-[1.45em] font-semibold tabular-nums">
          {details.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-[0.5em] whitespace-nowrap">
              <Icon className="size-[1.2em] shrink-0" strokeWidth={2.2} />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Back({ verifyUrl }: { verifyUrl: string }) {
  return (
    <div className={face}>
      <Rosette className="absolute -right-[5em] top-[1em] w-[13em] max-w-none text-[#e39a00]/70" />
      <div className="absolute left-[1.7em] top-[3.4em]">
        <LogoMark tone="dark" className="h-[3.8em] w-auto" />
        <p className="mt-[0.7em] text-[2.6em] font-black leading-none tracking-[-0.03em]">{demoArtisan.name}</p>
        <p className={`mt-[0.35em] font-semibold ${small}`}>{demoArtisan.trade}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[54%] overflow-hidden rounded-tl-[4em] bg-[linear-gradient(160deg,#0b3672,#031d47)] text-gold">
        <Rosette className="absolute -left-[5em] -top-[3em] w-[24em] max-w-none opacity-80" />
        <div className="absolute bottom-[1.6em] right-[1.4em] w-[10.2em] overflow-hidden rounded-[1.2em] bg-white p-[0.3em]">
          <Qr value={verifyUrl} />
        </div>
      </div>
      <DemoTag className="bottom-[1.6em] left-[0.8em]" />
    </div>
  );
}

/** The sample artisan's badge, hanging in the hero. Both faces say it is a demo. */
export function HeroBadge({ verifyUrl, className }: { verifyUrl: string; className?: string }) {
  return (
    <LanyardBadge
      front={<Front verifyUrl={verifyUrl} />}
      back={<Back verifyUrl={verifyUrl} />}
      label={`Demo badge. ${demoArtisan.name}, ${demoArtisan.trade}, ${demoArtisan.id}, ${demoArtisan.location}. Verified: ${demoArtisan.verifiedOn}. Press to turn it over.`}
      cardWidth="var(--badge)"
      hangLeft="calc(100% - var(--edge) - var(--badge) / 2)"
      hangTop="var(--drop)"
      strapText="the skill is real"
      strapLabel="BasaPhambili"
      className={className}
    />
  );
}
