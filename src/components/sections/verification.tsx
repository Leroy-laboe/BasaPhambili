import Link from "next/link";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { Reveal } from "@/components/ui/motion";
import { VerificationDemo } from "@/components/ui/verification-demo";
import { demoArtisan } from "@/lib/verification";

function Stamp() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="absolute -right-20 bottom-4 -z-10 size-72 -rotate-12 text-gold-dark opacity-20 lg:bottom-auto lg:left-[52%] lg:right-auto lg:top-[27rem] lg:size-[25rem]"
    >
      <defs>
        <path id="stamp-ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" strokeWidth="3" />
        <circle cx="100" cy="100" r="66" strokeWidth="2" />
        <path d="M66 102l24 24 46-52" strokeWidth="9" />
      </g>
      {/* Sized so the words fill the ring exactly once. Longer text gets cut off. */}
      <text fill="currentColor" fontSize="16" fontWeight="800" letterSpacing="2.75">
        <textPath href="#stamp-ring">SHOW IT • ASSESS IT • VERIFY IT • CARRY IT •</textPath>
      </text>
    </svg>
  );
}

export function Verification({ verifyUrl }: { verifyUrl: string }) {
  return (
    <section
      id="verification"
      data-nav="verification"
      className="on-paper grain overflow-x-clip bg-paper pb-24 pt-20 lg:pb-32 lg:pt-28"
    >
      <Stamp />
      <div className="wrap">
        <VerificationDemo verifyUrl={verifyUrl}>
          <Reveal>
            <h2 className="display text-[clamp(2.9rem,6.3vw,7.2rem)]">
              A small scan.
              <br />A bigger opportunity.
            </h2>
            <BrushStroke className="mt-3 w-[min(22rem,65%)]" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[31rem] text-lg lg:text-xl">
              Approved artisans carry an ID with a QR code. Before the job starts, a customer or employer scans it and
              sees whether that person is verified.
            </p>
          </Reveal>
        </VerificationDemo>
        <p className="mt-10 max-w-[46rem] text-[0.95rem] lg:mt-14">
          {demoArtisan.name} and ID {demoArtisan.id} are sample data, not a real artisan. The QR code works: scan it with
          your phone, or{" "}
          <Link href={`/verify/${demoArtisan.id}`} className="font-bold underline decoration-gold decoration-2 underline-offset-4">
            open the demo profile page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
