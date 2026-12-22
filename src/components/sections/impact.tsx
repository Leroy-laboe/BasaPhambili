import Image from "next/image";
import { Accessibility, GraduationCap, Hammer, Sprout, Venus } from "lucide-react";
import { Carousel } from "@/components/ui/carousel";
import { Reveal } from "@/components/ui/motion";
import { ZimbabweMap } from "@/components/ui/zimbabwe-map";
import { communities } from "@/lib/content";
import { photos } from "@/lib/photos";

const media = {
  women: { icon: Venus, photo: photos.women },
  rural: { icon: Sprout, photo: photos.rural },
  disability: { icon: Accessibility, photo: photos.disability },
  informal: { icon: Hammer, photo: photos.informal },
  pathways: { icon: GraduationCap, photo: photos.pathways },
};

export function Impact() {
  return (
    <section
      id="impact"
      data-nav="impact"
      className="on-paper fold-glow relative z-10 -mt-(--fold) -scroll-mt-3 rounded-tl-(--fold) bg-[linear-gradient(180deg,#fffaf4,var(--color-paper)_40%,#eef3ff)] pb-[calc(var(--fold)+3rem)] pt-14 lg:pb-[calc(var(--fold)+4rem)] lg:pt-16"
    >
      <div className="wrap grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">Our impact</p>
          <h2 className="display-caps mt-4 text-[clamp(2.35rem,3.9vw,4.8rem)]">
            Recognition
            <br />
            should reach
            <br />
            everywhere.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[34rem] text-lg lg:pb-1">
            We are building a more inclusive skills economy where everyone — regardless of background, location or
            education — can have their skills recognised and access real opportunities.
          </p>
        </Reveal>
      </div>

      <Reveal className="wrap mt-5 lg:mt-6">
        <Carousel label="Who we are building for">
          {communities.map(({ key, title }) => {
            const { icon: Icon, photo } = media[key];
            return (
              <li
                key={key}
                className="group relative aspect-[1.08] w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl border-2 border-white shadow-[0_22px_24px_-20px_rgb(7_31_69/0.55)] sm:w-[44%] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 34vw, 110vw"
                  className="object-cover transition-transform duration-700 ease-forward group-hover:scale-105"
                  style={{ objectPosition: photo.position }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(3_26_64/0.96)_8%,rgb(3_26_64/0.55)_30%,transparent_56%)]" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 p-5 text-white">
                  <span className="grid size-13 shrink-0 place-items-center rounded-full bg-[linear-gradient(180deg,#ffd24d,#fdb714)] text-ink shadow-[inset_0_1.5px_0_rgb(255_255_255/0.6)]">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold leading-[1.15] tracking-[-0.015em] lg:text-[clamp(1.05rem,1.25vw,1.4rem)]">
                    {title}
                  </h3>
                </div>
              </li>
            );
          })}
        </Carousel>
      </Reveal>

      <ZimbabweMap />
    </section>
  );
}
