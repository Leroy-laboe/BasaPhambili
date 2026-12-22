import Image from "next/image";
import { ArrowRight, CalendarDays, Coins, Play, TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";
import { ZimbabweFlag } from "@/components/brand/flag";
import { HangingBadge } from "@/components/ui/hanging-badge";
import { photos } from "@/lib/photos";

// x and y are where each ember drifts to, in px. Fixed values keep server and client markup identical.
const embers = [
  [120, -190, 3, 3.6, 0], [-90, -160, 2, 4.4, 0.7], [180, -120, 2, 3.2, 1.3], [-150, -90, 3, 4.8, 0.3],
  [60, -240, 2, 5.2, 2.1], [220, -200, 3, 4.1, 1.8], [-40, -220, 2, 3.9, 2.8], [150, -60, 2, 3.1, 0.9],
  [-190, -140, 2, 5, 1.6], [90, -130, 3, 3.4, 2.4], [260, -110, 2, 4.6, 3.2], [-120, -230, 2, 5.4, 3.6],
];

const facts = [
  { icon: CalendarDays, text: "4 months operating" },
  { icon: Coins, text: "Approx. US$900 monthly profit" },
  { icon: TrendingUp, text: "Growing artisan registrations" },
];

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export function Hero({ verifyUrl }: { verifyUrl: string }) {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10">
        {/* On wide screens the photograph starts a third of the way in, so the welder clears the headline. */}
        <div className="hero-photo absolute inset-x-0 top-0 h-[54%] lg:left-[27%] lg:h-full">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            priority
            placeholder="blur"
            quality={80}
            sizes="(min-width: 1024px) 110vw, 230vw"
            className="object-cover object-[33%_30%]"
          />
        </div>
        {/* Darkens the side the headline sits on, so the type stays readable over the photograph. */}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#071426_46.5%,rgb(7_20_38/0.82)_62%,transparent_82%,rgb(7_20_38/0.55))] lg:bg-[linear-gradient(90deg,#071426_28%,rgb(7_20_38/0.72)_42%,transparent_64%),linear-gradient(0deg,#071426,transparent_28%),linear-gradient(180deg,rgb(7_20_38/0.75),transparent_18%)]" />
        <div className="absolute left-[70%] top-[34%] lg:left-[66%] lg:top-[66%]" aria-hidden="true">
          {embers.map(([x, y, s, t, d], i) => (
            <span
              key={i}
              className="ember"
              style={{ "--x": `${x}px`, "--y": `${y}px`, "--s": `${s}px`, "--t": `${t}s`, "--d": `${d}s` } as CSSProperties}
            />
          ))}
        </div>
        <svg
          className="absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          stroke="#D5A32B"
          aria-hidden="true"
        >
          <path className="draw" pathLength="1" d="M1388 486L1297 795" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path
            className="draw"
            style={delay(0.9)}
            pathLength="1"
            d="M1440 486L1349 795"
            strokeWidth="10"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="wrap relative flex grow flex-col justify-end pb-10 pt-[calc(var(--header)+2rem)] lg:justify-center lg:pb-12">
        <p className="hero-fade mb-6 flex items-center gap-3.5 text-[0.98rem] font-semibold" style={delay(0.1)}>
          <ZimbabweFlag className="h-5 w-10 shrink-0" />
          Born in Zimbabwe. Built for skilled hands.
        </p>
        <h1 className="display-caps text-[clamp(2.65rem,min(5.7vw,11vh),7rem)]">
          <span className="hero-line" style={delay(0.15)}>
            <span>The skill is real.</span>
          </span>
          <span className="hero-line" style={delay(0.27)}>
            <span>
              The <span className="text-gold">proof</span>
            </span>
          </span>
          <span className="hero-line" style={delay(0.39)}>
            <span>should be too.</span>
          </span>
        </h1>
        <p className="hero-fade mt-7 max-w-[34rem] text-lg leading-normal lg:text-xl" style={delay(0.6)}>
          We make practical skills visible, verifiable and valuable — connecting Zimbabwean artisans to work and
          opportunity.
        </p>
        <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.75)}>
          <a href="#solution" className="btn btn-gold">
            Discover the model <ArrowRight size={20} aria-hidden="true" />
          </a>
          <a href="#how-it-works" className="btn btn-line">
            <Play size={17} fill="currentColor" aria-hidden="true" /> See how it works
          </a>
        </div>
      </div>

      <div className="hero-fade absolute right-[6vw] top-0 hidden lg:block" style={delay(0.9)}>
        <a
          href="#verification"
          aria-label="Sample verified artisan pass. See how verification works."
          className="block rounded-2xl"
        >
          <HangingBadge verifyUrl={verifyUrl} />
        </a>
      </div>

      <div className="wrap relative">
        <ul className="grid gap-x-10 gap-y-3 border-t border-white/25 py-6 text-[0.95rem] font-semibold sm:grid-cols-3">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 sm:justify-center sm:first:justify-start sm:last:justify-end">
              <Icon size={22} className="shrink-0 text-gold" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
