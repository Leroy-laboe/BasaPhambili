import { ArrowRight } from "lucide-react";
import { ChevronBand } from "@/components/brand/chevron-band";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { Reveal } from "@/components/ui/motion";
import { investment } from "@/lib/content";

export function Investment() {
  return (
    <section id="investment" data-nav="investment" className="grain relative bg-navy text-white">
      <div className="h-6 bg-gold lg:h-9" aria-hidden="true">
        <ChevronBand size={24} color="#102D53" />
      </div>
      <div className="wrap pb-20 pt-20 lg:pb-28 lg:pt-28">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">The investment opportunity</p>
            <h2 className="display-caps mt-6 text-[clamp(2.8rem,6vw,6.8rem)]">
              Capital to take proof further.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[29rem] text-lg lg:pb-2 lg:text-xl">
              We are seeking US$1 million in investment funding to speed up growth, widen access and create more
              opportunities for skilled Zimbabweans.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal y={60}>
        <p className="whitespace-nowrap text-center text-[13.7vw] font-black leading-[0.8] tracking-[-0.02em] text-gold">
          {investment.amount}
        </p>
      </Reveal>

      <div className="wrap pb-20 pt-14 lg:pb-28 lg:pt-20">
        <h3 className="text-xl font-extrabold lg:text-2xl">What the investment will support</h3>
        <ul className="mt-6">
          {investment.uses.map((use, i) => (
            <li key={use.title}>
              <Reveal
                delay={i * 0.05}
                className="grid gap-x-10 gap-y-1 border-t border-white/30 py-6 lg:grid-cols-[1.25fr_1.1fr_auto] lg:items-baseline"
              >
                <h4 className="text-[clamp(1.45rem,2.3vw,2.3rem)] font-extrabold leading-tight tracking-[-0.03em]">
                  {use.title}
                </h4>
                <p className="text-lg">{use.body}</p>
                <p className="font-bold text-gold lg:w-60 lg:text-right">
                  {use.allocation === null ? "Allocation to be confirmed" : `${use.allocation}% of the raise`}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="border-t border-white/30 pt-10">
          <EnquiryLink intent="partner" className="btn btn-gold text-lg">
            Talk to us about investing <ArrowRight size={20} aria-hidden="true" />
          </EnquiryLink>
        </div>
      </div>
    </section>
  );
}
