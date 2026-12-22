"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "@/components/ui/enquiry-context";
import { EnquiryForm } from "@/components/ui/enquiry-form";
import { PhotoSettle, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { enquiryForms, intents } from "@/lib/enquiry";
import { photos } from "@/lib/photos";

export function FinalCall() {
  const { intent, setIntent } = useEnquiry();

  return (
    <section className="relative isolate bg-ink">
      <div className="absolute inset-x-0 top-0 -z-10 h-[46rem] overflow-hidden lg:h-[62rem]">
        <PhotoSettle className="absolute inset-0">
          <Image
            src={photos.sunset.src}
            alt={photos.sunset.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: photos.sunset.position }}
          />
        </PhotoSettle>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_20_38/0.9),rgb(7_20_38/0.66)_36%,rgb(7_20_38/0.05)_60%,#071426)]" />
      </div>

      <div className="wrap pb-20 pt-28 lg:pb-28 lg:pt-44">
        <Reveal>
          <h2 className="display-caps text-[clamp(2.7rem,5.6vw,5.9rem)] text-white">
            Talent is everywhere.
            <br />
            Opportunity should be too.
          </h2>
        </Reveal>

        <div
          id="enquire"
          data-nav="investment"
          className="on-paper mt-16 grid bg-paper lg:mt-40 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <div role="group" aria-label="What would you like to do?" className="flex flex-col bg-navy text-white">
            {intents.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={intent === id}
                onClick={() => setIntent(id)}
                className={cn(
                  "flex grow items-center justify-between gap-4 border-b border-white/25 px-6 py-4 text-left text-xl font-extrabold leading-tight tracking-[-0.02em] transition-colors last:border-0 focus-visible:-outline-offset-4 focus-visible:outline-white lg:px-10 lg:py-6 lg:text-[1.7rem]",
                  intent === id ? "bg-gold text-ink" : "hover:bg-navy-deep",
                )}
              >
                {enquiryForms[id].cta}
                <ArrowRight
                  className={cn(
                    "shrink-0 transition-transform duration-300 ease-forward",
                    intent === id ? "rotate-90 lg:rotate-0" : "-translate-x-1 opacity-70",
                  )}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <div className="px-6 py-10 lg:min-h-[43rem] lg:px-14 lg:py-14">
            <EnquiryForm key={intent} intent={intent} />
          </div>
        </div>
      </div>
    </section>
  );
}
