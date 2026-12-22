import Image from "next/image";
import { Accessibility, GraduationCap, Hammer, Sprout, Venus } from "lucide-react";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { ZimbabweMap } from "@/components/ui/zimbabwe-map";
import { cn } from "@/lib/cn";
import { communities } from "@/lib/content";
import { photos } from "@/lib/photos";

const media = {
  women: { icon: Venus, photo: photos.women, frame: "col-span-2 h-[26rem] lg:col-span-4 lg:h-[36rem]" },
  rural: { icon: Sprout, photo: photos.rural, frame: "h-72 lg:col-span-2 lg:mt-28 lg:h-[29rem]" },
  disability: { icon: Accessibility, photo: photos.disability, frame: "h-72 lg:col-span-3 lg:mt-10 lg:h-[36rem]" },
  informal: { icon: Hammer, photo: photos.informal, frame: "h-72 lg:col-span-3 lg:mt-24 lg:h-[29rem]" },
  pathways: { icon: GraduationCap, photo: photos.pathways, frame: "h-72 lg:col-span-12 lg:h-[34rem]" },
};

export function Impact() {
  return (
    <section id="impact" data-nav="impact" className="on-paper grain bg-paper pt-20 lg:pt-28">
      <div className="wrap grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">Our impact</p>
          <h2 className="display-caps mt-6 text-[clamp(2.7rem,6vw,6.8rem)]">
            Recognition should reach everywhere.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[28rem] text-lg lg:pb-2 lg:text-xl">
            We are building for people who are too often left out of formal work, and for a clear route from informal
            skill to formal qualification.
          </p>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-2 lg:mt-16 lg:grid-cols-12 lg:gap-3">
        {communities.map(({ key, title }) => {
          const { icon: Icon, photo, frame } = media[key];
          return (
            <li key={key} className={cn("relative overflow-hidden", frame)}>
              <PhotoSettle className="absolute inset-0">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes={
                    key === "pathways" ? "(min-width: 1024px) 100vw, 100vw" : "(min-width: 1024px) 55vw, 100vw"
                  }
                  className="object-cover"
                  style={{ objectPosition: photo.position }}
                />
              </PhotoSettle>
              <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 bg-linear-to-t from-ink/95 via-ink/60 to-transparent p-4 pt-20 text-white lg:p-6 lg:pt-28">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-ink lg:size-12">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="self-center text-lg font-extrabold leading-[1.1] tracking-[-0.02em] lg:text-2xl">
                  {title}
                </h3>
              </div>
            </li>
          );
        })}
      </ul>

      <ZimbabweMap />
    </section>
  );
}
