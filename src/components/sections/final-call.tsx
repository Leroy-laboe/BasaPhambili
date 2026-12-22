"use client";

import { ArrowRight, Handshake, MessageCircle, Search, UserRoundPlus } from "lucide-react";
import { Ribbon } from "@/components/brand/ribbon";
import { useEnquiry } from "@/components/ui/enquiry-context";
import { EnquiryForm } from "@/components/ui/enquiry-form";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { enquiryForms, intents } from "@/lib/enquiry";

const icons = { partner: Handshake, artisan: UserRoundPlus, find: Search, contact: MessageCircle };

export function FinalCall() {
  const { intent, setIntent } = useEnquiry();

  return (
    <section className="day on-paper fold-glow relative isolate z-30 -mt-(--fold) overflow-hidden rounded-tr-(--fold) pb-[calc(var(--fold)+3rem)] pt-16 lg:pt-20">
      <Ribbon tone="day" className="-right-[60%] top-0 w-[220%] lg:-right-[4%] lg:-top-[6%] lg:w-[110%]" />
      <div className="wrap">
        <Reveal>
          <h2 className="display-caps text-[clamp(2.35rem,4.2vw,5.2rem)]">
            Talent is everywhere.
            <br />
            Opportunity <span className="min-[360px]:whitespace-nowrap">should be too.</span>
          </h2>
        </Reveal>

        <div
          id="enquire"
          className="glass mt-9 grid gap-4 rounded-[2.25rem] p-3 lg:mt-11 lg:grid-cols-[minmax(0,2fr)_minmax(0,3.4fr)] lg:p-4"
        >
          <div role="group" aria-label="What would you like to do?" className="grid content-start gap-2 lg:gap-2.5">
            {intents.map((id) => {
              const Icon = icons[id];
              const on = intent === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setIntent(id)}
                  className={cn(
                    "flex items-center gap-4 rounded-[1.5rem] p-3 pr-5 text-left text-lg font-extrabold leading-tight tracking-[-0.015em] transition-[background-color,box-shadow] duration-300 lg:p-4 lg:pr-6 lg:text-xl",
                    on
                      ? "bg-[linear-gradient(180deg,#13498f,#062350)] text-white shadow-lift"
                      : "bg-white/60 hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl text-ink lg:size-14",
                      on
                        ? "bg-[linear-gradient(180deg,#ffd24d,#fdb714)]"
                        : "bg-[linear-gradient(160deg,#fff0c9,#fdd77f)]",
                    )}
                  >
                    <Icon size={25} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="grow">{enquiryForms[id].cta}</span>
                  <ArrowRight
                    className={cn(
                      "shrink-0 transition-[transform,opacity] duration-300 ease-forward",
                      on ? "rotate-90 lg:rotate-0" : "-translate-x-1 opacity-60",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <div className="rounded-[1.5rem] bg-white px-5 py-8 shadow-soft lg:min-h-[41rem] lg:px-11 lg:py-10">
            <EnquiryForm key={intent} intent={intent} />
          </div>
        </div>
      </div>
    </section>
  );
}
