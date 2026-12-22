import Image from "next/image";
import { FileBadge, Layers, UsersRound, Waypoints } from "lucide-react";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { gaps } from "@/lib/content";
import { photos, type Photo } from "@/lib/photos";

const icons = [FileBadge, Waypoints, UsersRound, Layers];

function LeaningPhoto({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <div className={cn("lean absolute border-2 border-white bg-white shadow-lift", className)}>
      <div>
        <PhotoSettle className="absolute inset-0">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </PhotoSettle>
      </div>
    </div>
  );
}

function Tape() {
  return (
    <div className="relative w-max -rotate-6 text-[clamp(1.35rem,2.5vw,2.9rem)] font-black uppercase leading-[1.02] tracking-[-0.02em]">
      {/* The folded end of the tape, behind the label. */}
      <span
        aria-hidden="true"
        className="absolute -left-2 -top-2 h-3/4 w-2/3 rounded-xl bg-[linear-gradient(90deg,#c98400,#f3a90a)]"
      />
      <p className="relative rounded-xl bg-[linear-gradient(180deg,#ffd034,#fdb714)] px-[0.7em] py-[0.5em] shadow-[0_18px_30px_-12px_rgb(7_31_69/0.55)]">
        <span className="block whitespace-nowrap">
          Skill{" "}
          <svg viewBox="0 0 34 34" className="inline-block h-[0.68em] align-[-0.02em]" aria-hidden="true">
            <path
              d="M3 12h28M3 23h28M23 3L11 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <span className="sr-only">is not the same as a</span>
        </span>
        <span className="block">certificate</span>
      </p>
    </div>
  );
}

export function Opportunity() {
  return (
    <section
      id="about"
      data-nav="about"
      className="on-paper relative z-10 overflow-hidden rounded-br-(--fold) bg-[linear-gradient(180deg,var(--color-paper),#fff8f1_55%,var(--color-paper-deep))] pt-10 lg:pt-14"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,37fr)_minmax(0,63fr)] lg:items-center">
        <div className="px-(--edge) lg:pr-0">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <h2 className="display mt-4 text-[clamp(2.3rem,3.9vw,4.7rem)]">
              A country full of skill. A system that can’t always see it.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[27rem] text-lg">
              Across Zimbabwe, thousands of young people have practical skills, but lack formal recognition. At the same
              time, customers and employers struggle to find trusted and competent artisans for their work.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-(--gutter) mt-10 h-[clamp(15rem,29vw,34rem)] lg:mx-0 lg:mt-0 lg:mr-(--edge) lg:ml-[7%]">
          <LeaningPhoto
            photo={photos.carpenter}
            sizes="(min-width: 1024px) 45vw, 75vw"
            className="inset-y-0 left-[4%] w-[53%] rounded-[clamp(1.1rem,2vw,2.2rem)]"
          />
          <LeaningPhoto
            photo={photos.plumber}
            sizes="(min-width: 1024px) 50vw, 85vw"
            className="inset-y-0 left-[59%] w-[37%] rounded-[clamp(1.1rem,2vw,2.2rem)]"
          />
          <Reveal className="absolute -bottom-6 left-[31%] lg:-bottom-5" delay={0.25}>
            <Tape />
          </Reveal>
        </div>
      </div>

      <div className="mt-16 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]">
        <div className="order-2 px-(--edge) pb-14 lg:pb-16 lg:pl-10 lg:pt-6">
          <h3 className="sr-only">What that costs people</h3>
          <ul className="grid gap-3">
            {gaps.map((gap, i) => {
              const Icon = icons[i];
              return (
                <li key={gap.title}>
                  <Reveal
                    delay={i * 0.07}
                    className="glass grid grid-cols-[auto_1fr] items-center gap-x-5 rounded-3xl p-3.5 pr-6 xl:grid-cols-[auto_1.05fr_1fr] xl:gap-x-6 xl:p-4 xl:pr-7"
                  >
                    <span className="row-span-2 grid size-14 place-items-center rounded-2xl bg-[linear-gradient(160deg,#fff0c9,#fdd77f)] shadow-[inset_0_1.5px_0_#fff,0_10px_18px_-10px_rgb(214_140_0/0.7)] xl:row-span-1 xl:size-17">
                      <Icon className="size-7 xl:size-8" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <h4 className="text-xl font-extrabold leading-tight tracking-[-0.025em] lg:text-[clamp(1.25rem,1.6vw,1.75rem)]">
                      {gap.title}
                    </h4>
                    <p className="mt-1 leading-snug xl:mt-0">{gap.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative h-[21rem] sm:h-[30rem] lg:h-auto lg:min-h-[33rem]">
          <LeaningPhoto
            photo={photos.welder}
            sizes="(min-width: 1024px) 65vw, 120vw"
            className="-left-[14%] bottom-0 top-0 w-[108%] rounded-tr-[2.5rem] border-b-0 border-l-0 lg:rounded-r-[2.5rem]"
          />
        </div>
      </div>
    </section>
  );
}
