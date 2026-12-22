import Image from "next/image";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { gaps } from "@/lib/content";
import { photos } from "@/lib/photos";

function Tape() {
  return (
    <div className="relative -rotate-6 px-7 py-4 font-marker text-[clamp(1.5rem,3vw,2.9rem)] uppercase leading-[0.95] text-ink">
      <svg
        viewBox="0 0 300 120"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 h-full w-full drop-shadow-[0_8px_10px_rgb(7_20_38/0.35)]"
        aria-hidden="true"
      >
        <path
          fill="#D5A32B"
          d="M5 6L60 3l70 3 80-4 84 3-4 13 5 14-6 13 4 16-5 14 5 15-4 17-78 4-72-3-66 4-70-3 5-15-6-14 5-17-5-13 6-16-5-15Z"
        />
      </svg>
      <span className="block whitespace-nowrap">
        Skill{" "}
        <svg viewBox="0 0 34 34" className="inline-block h-[0.8em] align-[-0.06em]" aria-hidden="true">
          <path d="M3 13l27-2M4 23l26-2M24 2L10 32" fill="none" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
        </svg>
        <span className="sr-only">is not the same as a</span>
      </span>
      <span className="block">certificate</span>
    </div>
  );
}

export function Opportunity() {
  return (
    <section id="story" data-nav="story" className="on-paper grain z-10 bg-paper pt-20 lg:pt-28">
      <div className="lg:grid lg:grid-cols-[minmax(0,41fr)_minmax(0,59fr)]">
        <div className="px-(--edge) lg:pr-0">
          <Reveal>
            <p className="eyebrow">The opportunity</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,4.7vw,5.6rem)] lg:-mr-4">
              A country full of skill. A system that can’t always see it.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-[27rem] space-y-4 text-lg lg:pb-10">
            <p>
              Across Zimbabwe, thousands of young people can weld, plumb, build and repair. Without formal credentials,
              their abilities are often overlooked.
            </p>
            <p>At the same time, customers struggle to find artisans they can trust.</p>
          </Reveal>
        </div>

        <div className="relative mt-12 h-[clamp(21rem,46vw,46rem)] lg:mt-6">
          <div className="absolute inset-y-0 left-[3%] w-[59%] overflow-hidden [clip-path:polygon(17%_0,100%_0,83%_100%,0_100%)] lg:left-0">
            <PhotoSettle className="absolute inset-0">
              <Image
                src={photos.carpenter.src}
                alt={photos.carpenter.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
              />
            </PhotoSettle>
          </div>
          <div className="absolute inset-y-0 right-0 w-[48%] overflow-hidden [clip-path:polygon(21%_0,100%_0,100%_100%,0_100%)]">
            <PhotoSettle className="absolute inset-0">
              <Image
                src={photos.plumber.src}
                alt={photos.plumber.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 70vw, 90vw"
                className="object-cover"
                style={{ objectPosition: photos.plumber.position }}
              />
            </PhotoSettle>
          </div>
          <div className="absolute bottom-[9%] left-[34%] isolate">
            <Tape />
          </div>
        </div>
      </div>

      <div className="mt-14 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,41fr)_minmax(0,59fr)]">
        <div className="relative z-10 order-2 px-(--edge) lg:pb-28 lg:pl-20 lg:pt-20">
          <h3 className="sr-only">What that costs people</h3>
          <ul>
            {gaps.map((gap, i) => (
              <li key={gap.title}>
                <Reveal
                  delay={i * 0.06}
                  className="grid gap-x-10 gap-y-1 border-t border-ink/25 py-6 xl:grid-cols-[1.05fr_1fr] xl:items-baseline"
                >
                  <h4 className="text-[clamp(1.45rem,2.1vw,2.1rem)] font-extrabold leading-tight tracking-[-0.03em]">
                    {gap.title}
                  </h4>
                  <p>{gap.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        {/* Runs past the end of the section, into the navy below. */}
        <div className="relative z-10 -mb-24 mt-10 h-[26rem] overflow-hidden [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] sm:h-[34rem] lg:-mb-40 lg:mt-0 lg:h-auto lg:min-h-[44rem]">
          <PhotoSettle className="absolute inset-0">
            <Image
              src={photos.welder.src}
              alt={photos.welder.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 85vw, 120vw"
              className="object-cover"
              style={{ objectPosition: photos.welder.position }}
            />
          </PhotoSettle>
        </div>
      </div>
    </section>
  );
}
