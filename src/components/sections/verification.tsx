import Link from "next/link";
import { Reveal } from "@/components/ui/motion";
import { VerificationDemo } from "@/components/ui/verification-demo";
import { demoArtisan } from "@/lib/verification";

/** Fine arcs of light behind the card and phone. */
function Orbits() {
  return (
    <svg
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-y-0 right-0 -z-10 h-full w-full lg:w-[72%]"
      fill="none"
    >
      <defs>
        <linearGradient id="orbit" x1="0" x2="1">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".45" stopColor="#fff" />
          <stop offset="1" stopColor="#ffdfbd" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <g stroke="url(#orbit)" strokeWidth="2.5">
        <path d="M40 620C70 260 330 20 720 34C910 40 1010 150 1020 300" />
        <path d="M-20 470C240 640 700 610 1020 330" opacity=".9" />
        <path d="M180 640C260 430 640 470 1020 180" opacity=".5" />
      </g>
    </svg>
  );
}

export function Verification({ verifyUrl }: { verifyUrl: string }) {
  return (
    <section
      id="verification"
      data-nav="how-it-works"
      className="haze on-paper fold-glow relative isolate z-10 -mt-(--fold) -scroll-mt-3 overflow-hidden rounded-tr-(--fold) pb-14 pt-14 lg:pb-12 lg:pt-14"
    >
      <Orbits />
      <div className="wrap">
        <VerificationDemo verifyUrl={verifyUrl}>
          <Reveal>
            <p className="eyebrow">The ID</p>
            <h2 className="display mt-4 text-[clamp(2.5rem,3.9vw,4.7rem)]">
              A small scan.
              <br />A bigger opportunity.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[27rem] text-lg">
              Every verified artisan receives a BasaPhambili ID with a unique QR code. Customers and employers can scan
              it to confirm their skills and status.
            </p>
          </Reveal>
        </VerificationDemo>
        <p className="mt-8 max-w-[44rem] text-[0.95rem] lg:mt-6">
          {demoArtisan.name} and ID {demoArtisan.id} are sample data, not a real artisan. The QR code works: scan it
          with your phone, or{" "}
          <Link
            href={`/verify/${demoArtisan.id}`}
            className="font-bold underline decoration-gold decoration-2 underline-offset-4"
          >
            open the demo profile page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
