import Image from "next/image";
import { ChevronRight, Info } from "lucide-react";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { ArtisanCard } from "@/components/ui/artisan-card";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { Reveal } from "@/components/ui/motion";
import { journey } from "@/lib/content";
import { photos } from "@/lib/photos";

/** One per step. The fourth step shows the ID card itself. */
const pictures = [photos.join, photos.demonstrate, photos.assessed, null, photos.opportunities];

export function Journey({ verifyUrl }: { verifyUrl: string }) {
  return (
    <section
      id="how-it-works"
      data-nav="how-it-works"
      className="on-paper relative bg-[linear-gradient(180deg,#fff8f1,var(--color-paper))] py-14 lg:py-16"
    >
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,25fr)_minmax(0,75fr)] lg:gap-[2.6vw]">
        <Reveal>
          <p className="eyebrow">The journey</p>
          <h2 className="display-caps mt-4 text-[clamp(2.1rem,2.75vw,3.4rem)]">From skilled hands to trusted work.</h2>
          <BrushStroke className="mt-2 w-[min(18rem,85%)]" />
        </Reveal>

        <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-x-[1.7vw]">
          {/* On phones the steps hang from one line. */}
          <div
            aria-hidden="true"
            className="absolute bottom-20 left-[3.1rem] top-10 w-[3px] rounded-full bg-gold/60 lg:hidden"
          />
          {journey.map((step, i) => {
            const photo = pictures[i];
            return (
              <li key={step.title} className="relative">
                <Reveal delay={i * 0.08} className="grid grid-cols-[8.5rem_1fr] items-center gap-x-5 lg:block">
                  <div className="relative">
                    <div className="relative aspect-[1.32] overflow-hidden rounded-[1.4rem] border-2 border-white bg-[linear-gradient(150deg,#8a5a34,#4c2c17)] shadow-lift">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          placeholder="blur"
                          sizes="(min-width: 1024px) 20vw, 40vw"
                          className="object-cover"
                          style={{ objectPosition: photo.position }}
                        />
                      ) : (
                        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
                          <ArtisanCard verifyUrl={verifyUrl} className="w-[82%] -rotate-6" />
                        </div>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-3 left-3 grid size-11 place-items-center rounded-2xl bg-[linear-gradient(180deg,#ffd24d,#fdb714)] text-lg font-black shadow-[inset_0_1.5px_0_rgb(255_255_255/0.6),0_10px_18px_-8px_rgb(7_31_69/0.6)] lg:-left-1.5"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div className="lg:mt-6 lg:pl-1.5">
                    <h3 className="text-xl font-black leading-tight tracking-[-0.025em] lg:text-[clamp(1.05rem,1.3vw,1.5rem)]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-1.5 leading-snug">{step.body}</p>
                  </div>
                </Reveal>
                {i < journey.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={3.5}
                    className="absolute left-full top-[4.2vw] ml-[calc(0.85vw-10px)] hidden text-gold lg:block"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <Reveal className="wrap mt-10">
        <div className="glass flex flex-col gap-5 rounded-3xl p-5 lg:flex-row lg:items-center lg:justify-between lg:py-4 lg:pl-7 lg:pr-4">
          <p className="flex gap-3">
            <Info size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
            Registering does not make an artisan verified. Verification is only awarded once BasaPhambili has completed
            its checks.
          </p>
          <EnquiryLink intent="artisan" className="btn btn-navy shrink-0">
            Become an artisan
          </EnquiryLink>
        </div>
      </Reveal>
    </section>
  );
}
