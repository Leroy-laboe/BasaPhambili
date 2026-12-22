import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { Ribbon } from "@/components/brand/ribbon";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { stages } from "@/lib/content";
import { photos } from "@/lib/photos";

const stagePhotos = [photos.show, photos.assess, photos.verify];

export function Solution() {
  return (
    <section
      id="solution"
      data-nav="how-it-works"
      className="dusk relative isolate -mt-(--fold) -scroll-mt-(--fold) overflow-hidden pb-[calc(var(--fold)+3rem)] pt-[calc(var(--fold)+3rem)] lg:pb-[calc(var(--fold)+2.5rem)]"
    >
      <Ribbon tone="dusk" className="-right-[70%] top-10 w-[230%] opacity-55 lg:-right-[9%] lg:top-[4%] lg:w-[73%] lg:opacity-100" />

      <div className="wrap grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-[7vw]">
        <Reveal>
          <p className="eyebrow">Our solution</p>
          <h2 className="display-caps mt-4 text-[clamp(2.7rem,4.9vw,6rem)]">
            Make the
            <br />
            work the
            <br />
            evidence.
          </h2>
          <BrushStroke className="mt-2 w-[min(23rem,78%)]" />
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-[27rem] text-xl font-medium leading-relaxed lg:text-[clamp(1.15rem,1.5vw,1.6rem)]">
            Our practical, skills-based model allows real work to be seen, assessed and verified. Let people’s work
            speak for their skills.
          </p>
        </Reveal>
      </div>

      <ol className="wrap mt-12 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {stages.map((stage, i) => (
          <li key={stage.number} className="group relative">
            <Reveal
              delay={i * 0.12}
              className="relative h-full overflow-hidden rounded-3xl border border-white/25 bg-[#032452] shadow-[0_30px_50px_-30px_rgb(0_10_30/0.9),inset_0_1px_0_rgb(160_205_255/0.6)]"
            >
              <div className="relative h-60 overflow-hidden lg:h-[clamp(13rem,17vw,20rem)]">
                <PhotoSettle className="absolute inset-0">
                  <Image
                    src={stagePhotos[i].src}
                    alt={stagePhotos[i].alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-forward group-hover:scale-105"
                    style={{ objectPosition: stagePhotos[i].position }}
                  />
                </PhotoSettle>
                <div className="absolute inset-0 bg-[linear-gradient(0deg,#032452_4%,rgb(3_36_82/0.7)_26%,transparent_60%)]" />
              </div>
              <div className="relative -mt-9 px-6 pb-8 lg:px-8">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[linear-gradient(180deg,#ffd24d,#fdb714)] text-lg font-black tabular-nums text-ink shadow-[inset_0_1.5px_0_rgb(255_255_255/0.6),0_10px_20px_-8px_rgb(0_10_30/0.8)]">
                    {stage.number}
                  </span>
                  <h3 className="display-caps text-[1.7rem]">{stage.title}</h3>
                </div>
                <p className="mt-3 max-w-[21rem] text-lg leading-snug lg:pl-[4.5rem]">{stage.body}</p>
              </div>
            </Reveal>
            {i < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-full z-10 mt-2.5 grid size-13 -translate-x-1/2 -translate-y-1/2 rotate-90 place-items-center rounded-full border border-sky-deep/70 bg-[linear-gradient(180deg,#15509a,#052a60)] shadow-[0_0_24px_rgb(80_160_240/0.5)] lg:left-full lg:top-[62%] lg:ml-3 lg:mt-0 lg:rotate-0"
              >
                <ChevronRight size={26} strokeWidth={2.6} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
