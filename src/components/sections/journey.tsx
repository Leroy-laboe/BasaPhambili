"use client";

import Image from "next/image";
import { BriefcaseBusiness, ClipboardCheck, IdCard, Info, Play, UserPlus } from "lucide-react";
import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { ArtisanCard } from "@/components/ui/artisan-card";
import { HangingBadge } from "@/components/ui/hanging-badge";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { journey } from "@/lib/content";
import { photos } from "@/lib/photos";

const media = [
  { icon: UserPlus, photo: photos.join },
  { icon: Play, photo: photos.demonstrate },
  { icon: ClipboardCheck, photo: photos.assessed },
  { icon: IdCard, photo: null },
  { icon: BriefcaseBusiness, photo: photos.opportunities },
];

/** Each step stands taller than the last: "phambili" means forward. */
const heights = ["lg:h-[11rem]", "lg:h-[15rem]", "lg:h-[20rem]", "lg:h-[25rem]", "lg:h-[31rem]"];

export function Journey({ verifyUrl }: { verifyUrl: string }) {
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.75", "end 0.65"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="how-it-works" data-nav="verification" className="on-paper grain bg-paper-deep py-20 lg:py-28">
      <div className="wrap relative">
        <Reveal className="lg:absolute lg:left-(--gutter) lg:top-0 lg:max-w-[52%]">
          <h2 className="display-caps text-[clamp(2.6rem,5vw,5.6rem)]">
            From skilled hands to trusted work.
          </h2>
          <BrushStroke className="mt-2 w-[min(18rem,60%)]" />
        </Reveal>

        <ol ref={track} className="relative mt-12 lg:mt-0 lg:grid lg:grid-cols-5 lg:gap-x-5 lg:pt-24 xl:gap-x-7">
          {/* Mobile line */}
          <div aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-4 w-[3px] bg-ink/15 lg:hidden">
            <m.div className="h-full origin-top bg-gold" style={{ scaleY: progress }} />
          </div>
          {journey.map((step, i) => {
            const { icon: Icon, photo } = media[i];
            return (
              <li
                key={step.title}
                className="relative grid gap-5 pb-12 pl-[4.25rem] last:pb-0 lg:row-span-2 lg:grid-rows-subgrid lg:gap-0 lg:pb-0 lg:pl-0"
              >
                <Reveal delay={i * 0.07} className="order-2 lg:order-none lg:self-end">
                  <div
                    className={cn(
                      "relative h-52 overflow-hidden sm:h-72",
                      !photo && "bg-navy",
                      heights[i],
                    )}
                  >
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 40vw, 85vw"
                        className="object-cover"
                      />
                    ) : (
                      <div aria-hidden="true">
                        <ArtisanCard
                          verifyUrl={verifyUrl}
                          className="absolute left-1/2 top-1/2 w-60 -translate-x-1/2 -translate-y-1/2 -rotate-6 sm:w-80 lg:hidden"
                        />
                        <div className="absolute left-1/2 top-0 hidden -translate-x-1/2 lg:block">
                          <HangingBadge verifyUrl={verifyUrl} strap="h-5" />
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
                <div className="relative lg:pr-3 lg:pt-11">
                  <span className="absolute -left-[4.25rem] top-0 grid size-12 place-items-center rounded-lg bg-gold lg:-top-6 lg:left-0">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="text-[1.45rem] font-black leading-tight tracking-[-0.03em]">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[17rem] leading-snug">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        {/* Desktop line, drawn as you scroll */}
        <div className="mt-8 hidden h-[3px] bg-ink/15 lg:block" aria-hidden="true">
          <m.div className="h-full origin-left bg-gold" style={{ scaleX: progress }} />
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex max-w-[44rem] gap-3">
            <Info size={22} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
            Registering does not make an artisan verified. Verification is only awarded once BasaPhambili has completed
            its checks.
          </p>
          <EnquiryLink intent="artisan" className="btn btn-navy shrink-0">
            Become an artisan
          </EnquiryLink>
        </div>
      </div>
    </section>
  );
}
