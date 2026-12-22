import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, Play, ShieldCheck } from "lucide-react";
import type { CSSProperties, SVGProps } from "react";
import { ZimbabweFlag } from "@/components/brand/flag";
import { Ribbon } from "@/components/brand/ribbon";
import { HeroBadge } from "@/components/ui/hero-badge";
import { WatchDemoLink } from "@/components/ui/watch-demo-link";
import { photos } from "@/lib/photos";

// x and y are where each ember drifts to, in px. Fixed values keep server and client markup identical.
const embers = [
  [150, -210, 3, 3.6, 0],
  [-70, -180, 3, 4.4, 0.7],
  [230, -130, 4, 3.2, 1.3],
  [-130, -110, 3, 4.8, 0.3],
  [80, -260, 3, 5.2, 2.1],
  [270, -220, 4, 4.1, 1.8],
  [-20, -240, 3, 3.9, 2.8],
  [190, -60, 3, 3.1, 0.9],
  [-160, -150, 3, 5, 1.6],
  [110, -150, 4, 3.4, 2.4],
  [310, -120, 3, 4.6, 3.2],
  [-90, -250, 3, 5.4, 3.6],
];

function RisingBars(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="14" width="5" height="7" rx="1" />
      <rect x="9.5" y="9" width="5" height="12" rx="1" />
      <rect x="16.5" y="3.5" width="5" height="17.5" rx="1" />
    </svg>
  );
}

const promises = [
  { icon: ShieldCheck, text: "Verified skills" },
  { icon: BriefcaseBusiness, text: "Real opportunities" },
  { icon: RisingBars, text: "Inclusive growth" },
];

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * Desktop: the hero fills the window, but on short ones (laptops with display scaling) it runs past the fold
 * rather than shrink. The figure stands on the closing curve, reaches the header and starts where the headline ends.
 */
const sizes = {
  "--hero": "max(min(100svh, 64rem), min(62vw, 50rem))",
  "--headline": "clamp(2.35rem, min(4.55vw, calc(var(--hero) * 0.086)), 5.2rem)",
  "--figure": "min(70vw, calc((var(--hero) - 13.25rem) * 1.395))",
} as CSSProperties;

function Figure() {
  return (
    <div className="relative mx-auto mt-6 w-[min(44rem,112%)] max-sm:-ml-[11%] lg:absolute lg:bottom-30 lg:left-[calc(var(--edge)+8.1*var(--headline)-0.06*var(--figure))] lg:-z-10 lg:mt-0 lg:w-(--figure)">
      <div
        className="hero-figure relative"
        style={{ aspectRatio: `${photos.hero.src.width} / ${photos.hero.src.height}` }}
      >
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          preload
          fetchPriority="high"
          quality={80}
          sizes="(min-width: 1024px) 70vw, 112vw"
          className="[mask-image:linear-gradient(0deg,transparent,#000_9%)]"
        />
        <div className="absolute left-[57%] top-[89.5%]" aria-hidden="true">
          <span className="arc-pulse absolute -left-24 -top-24 size-48 rounded-full bg-[radial-gradient(circle,#fff_0%,rgb(255_236_190/0.95)_9%,rgb(255_180_80/0.55)_26%,rgb(255_140_50/0.18)_48%,transparent_70%)] lg:-left-36 lg:-top-36 lg:size-72" />
          {embers.map(([x, y, s, t, d], i) => (
            <span
              key={i}
              className="ember"
              style={
                { "--x": `${x}px`, "--y": `${y}px`, "--s": `${s}px`, "--t": `${t}s`, "--d": `${d}s` } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero({ verifyUrl }: { verifyUrl: string }) {
  return (
    <section
      id="top"
      data-nav="top"
      style={sizes}
      className="day on-paper relative isolate flex flex-col overflow-hidden pt-(--header) lg:min-h-(--hero)"
    >
      <Ribbon tone="day" eager className="-right-[30%] top-[22%] w-[190%] lg:-right-[4%] lg:top-[-6%] lg:w-[108%]" />

      <div className="wrap relative flex grow flex-col lg:static lg:justify-center lg:pb-20">
        <div className="pt-8 max-sm:relative max-sm:z-10 lg:relative lg:w-[46%] lg:pt-2">
          <p className="hero-fade mb-5 flex items-center gap-2.5 text-sm font-bold sm:gap-3 sm:text-base" style={delay(0.1)}>
            <ZimbabweFlag className="h-5 w-9 shrink-0 rounded-[3px]" />
            Built in Zimbabwe. For Zimbabwean skills.
          </p>
          <h1 className="display-caps text-(length:--headline) lg:whitespace-nowrap">
            <span className="hero-line" style={delay(0.15)}>
              <span>The skill is real.</span>
            </span>
            <span className="hero-line" style={delay(0.27)}>
              <span>
                The <span className="marked">proof</span>
              </span>
            </span>
            <span className="hero-line" style={delay(0.39)}>
              <span>should be too.</span>
            </span>
          </h1>
          <p className="hero-fade mt-6 max-w-[29rem] text-lg font-medium leading-normal sm:max-w-[24rem] lg:max-w-[20rem] xl:max-w-[29rem] xl:text-xl" style={delay(0.6)}>
            We make practical skills visible, verifiable and valuable — connecting Zimbabwean artisans to real work and
            opportunity.
          </p>
          <div className="hero-fade mt-8 flex flex-col gap-3 sm:items-start md:flex-row md:gap-4 lg:max-xl:flex-col" style={delay(0.75)}>
            <a href="#solution" className="btn btn-gold">
              Explore the model <ArrowUpRight size={20} className="go [--rise:-3px]" aria-hidden="true" />
            </a>
            <WatchDemoLink className="btn btn-glass">
              <span className="-ml-2 grid size-8 place-items-center rounded-full bg-navy text-white">
                <Play size={14} fill="currentColor" className="ml-0.5" aria-hidden="true" />
              </span>
              Watch how it works
            </WatchDemoLink>
          </div>
        </div>
        <div className="relative sm:static">
          <Figure />
          {/* On phones the lanyard comes out from behind the button above; from tablets up, from under the header. */}
          <HeroBadge
            verifyUrl={verifyUrl}
            className="absolute -inset-x-(--gutter) -bottom-8 -top-1 [--badge:min(8.25rem,34vw)] [--drop:1.9rem] sm:inset-0 sm:[--badge:9.5rem] sm:[--drop:min(6rem,11svh)] lg:left-[38%] lg:top-(--header) lg:[--badge:min(10.5rem,calc(var(--hero)*0.24))] xl:[--badge:min(13.5rem,calc(var(--hero)*0.26))]"
          />
        </div>
      </div>

      {/* The hero ends on a shallow curve, with the promises floating across it. */}
      <div className="relative z-10 -mt-2 pb-6 lg:-mt-6 lg:pb-8">
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 -z-10 h-full w-full text-paper lg:h-[calc(100%+1.5rem)]"
          aria-hidden="true"
        >
          <path d="M0 26C420 -14 980 -8 1440 74V200H0Z" fill="currentColor" className="max-lg:hidden" />
          <path d="M0 20C420 -8 980 -4 1440 42V200H0Z" fill="currentColor" className="lg:hidden" />
        </svg>
        <div className="wrap">
          <ul className="glass grid grid-cols-3 rounded-3xl py-4 lg:py-6">
            {promises.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex flex-col items-center justify-center gap-2 border-l border-ink/15 px-2 text-center text-sm font-extrabold leading-tight first:border-0 sm:flex-row sm:gap-4 sm:text-base lg:text-xl"
              >
                <Icon className="size-7 shrink-0 lg:size-10" strokeWidth={1.8} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
