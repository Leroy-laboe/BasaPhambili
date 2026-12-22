import Image from "next/image";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { stages } from "@/lib/content";
import { photos } from "@/lib/photos";

const stagePhotos = [photos.show, photos.assess, photos.verify];

/** Viewfinder marks: stage one is about filming the work. */
function Viewfinder() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[16%] top-[9%] h-[46%] text-white/90">
      {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map(
        (corner) => (
          <span key={corner} className={cn("absolute size-9", corner)} />
        ),
      )}
      <p className="absolute left-4 top-3 flex items-center gap-2 text-sm font-bold tracking-wide">
        <span className="size-2.5 animate-pulse rounded-full bg-[#e5372b]" /> REC
      </p>
    </div>
  );
}

export function Solution() {
  return (
    <section id="solution" data-nav="story" className="grain bg-navy pt-44 text-white lg:pt-64">
      <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">Our solution</p>
          <h2 className="display-caps mt-6 text-[clamp(3rem,7.6vw,8.5rem)]">
            Make the
            <br />
            work the
            <br />
            evidence.
          </h2>
          <BrushStroke className="mt-3 w-[min(24rem,70%)]" />
        </Reveal>
        <Reveal delay={0.12}>
          <blockquote className="max-w-[31rem] text-[clamp(1.35rem,1.9vw,1.9rem)] font-semibold leading-[1.28] tracking-[-0.015em]">
            <p>
              “Don’t just tell us what you can do. Show us. Let us verify it.{" "}
              <span className="text-gold">Carry the proof wherever you go.”</span>
            </p>
          </blockquote>
        </Reveal>
      </div>

      <ol className="mt-16 flex flex-col gap-3 pb-20 lg:mt-24 lg:h-[clamp(32rem,46vw,46rem)] lg:flex-row lg:gap-0 lg:pb-0">
        {stages.map((stage, i) => (
          <li
            key={stage.number}
            className={cn(
              "group relative h-[29rem] overflow-hidden transition-[flex-grow] duration-700 ease-forward lg:h-auto lg:min-w-0 lg:flex-1 lg:hover:flex-[1.45]",
              i === 0 && "slant-start",
              i === 1 && "slant lg:-ml-[calc(clamp(1.5rem,5vw,5rem)-0.75rem)]",
              i === 2 && "slant-end lg:-ml-[calc(clamp(1.5rem,5vw,5rem)-0.75rem)]",
            )}
          >
            <PhotoSettle className="absolute inset-0">
              <Image
                src={stagePhotos[i].src}
                alt={stagePhotos[i].alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 70vw, 120vw"
                className="object-cover"
                style={{ objectPosition: stagePhotos[i].position }}
              />
            </PhotoSettle>
            {i === 0 && <Viewfinder />}
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,#071426_35%,rgb(7_20_38/0.86)_65%,transparent)] pb-9 pl-(--gutter) pr-20 pt-24 lg:pb-12 lg:pl-[clamp(2rem,4.4vw,4.5rem)] lg:pr-[7vw]">
              <div className="flex items-baseline gap-4">
                <span className="text-[clamp(1.9rem,2.6vw,2.7rem)] font-extrabold italic leading-none text-gold">
                  {stage.number}
                </span>
                <h3 className="display-caps whitespace-nowrap text-[clamp(1.9rem,2.8vw,3rem)]">{stage.title}</h3>
              </div>
              <p className="mt-3 max-w-[23rem] text-lg leading-snug lg:min-h-[4.1em]">{stage.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
