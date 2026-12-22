import {
  ArrowUpRight,
  ClipboardCheck,
  MapPinned,
  Megaphone,
  MonitorSmartphone,
  Sprout,
  UsersRound,
} from "lucide-react";
import { Ribbon } from "@/components/brand/ribbon";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { Counter, Reveal } from "@/components/ui/motion";
import { investment } from "@/lib/content";

const icons = [MonitorSmartphone, MapPinned, ClipboardCheck, Megaphone, Sprout];

export function Investment() {
  return (
    <section
      id="investment"
      data-nav="investment"
      className="dusk fold-glow relative isolate z-20 -mt-(--fold) -scroll-mt-3 overflow-hidden rounded-tl-(--fold) pb-[calc(var(--fold)+3rem)] pt-14 lg:pb-[calc(var(--fold)+4rem)] lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(26%_20rem_at_0%_calc(100%-var(--fold)),rgb(255_190_120/0.95),rgb(236_120_70/0.45)_38%,transparent_72%),radial-gradient(40%_50%_at_100%_0%,rgb(150_140_230/0.4),transparent_70%)]"
      />
      <Ribbon tone="dusk" className="-right-[80%] top-52 w-[240%] opacity-80 lg:-right-[6%] lg:top-16 lg:w-[112%]" />

      <div className="wrap grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-[3.2vw]">
        <Reveal>
          <p className="eyebrow">The opportunity</p>
          <h2 className="display-caps mt-4 text-[clamp(2.7rem,4.2vw,5.2rem)]">
            Invest in
            <br />
            inclusion.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="border-white/45 lg:border-l-2 lg:pl-[3.2vw]">
          <p className="flex items-start gap-[0.16em] whitespace-nowrap text-[clamp(2.7rem,4.9vw,6.2rem)] font-black leading-none tracking-[-0.035em] text-gold">
            <span className="text-[0.55em] leading-[1.15]">US$</span>
            <Counter value={investment.amountUsd} />
          </p>
          <p className="mt-4 max-w-[24rem] text-xl font-medium leading-snug">
            Investment to scale BasaPhambili across Zimbabwe.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="grid gap-3.5 lg:w-[17rem]">
          <EnquiryLink intent="partner" className="btn btn-gold min-h-15 text-lg">
            Invest in BasaPhambili <ArrowUpRight size={20} className="go [--rise:-3px]" aria-hidden="true" />
          </EnquiryLink>
          <EnquiryLink intent="partner" className="btn btn-line min-h-15 bg-navy-deep/40 text-lg">
            <UsersRound size={22} aria-hidden="true" /> Partner with us
          </EnquiryLink>
        </Reveal>
      </div>

      <div className="wrap mt-16 lg:mt-24">
        <h3 className="text-2xl font-extrabold tracking-[-0.02em]">What the investment will support</h3>
        <ul className="mt-6 grid gap-3">
          {investment.uses.map((use, i) => {
            const Icon = icons[i];
            return (
              <li key={use.title}>
                <Reveal
                  delay={i * 0.05}
                  className="glass-dark grid grid-cols-[auto_1fr] items-center gap-x-5 rounded-3xl p-3.5 pr-6 lg:grid-cols-[auto_1.1fr_1.3fr_auto] lg:gap-x-7 lg:pr-8"
                >
                  <span className="row-span-3 grid size-14 place-items-center self-start rounded-2xl bg-[linear-gradient(180deg,#ffd24d,#fdb714)] text-ink lg:row-span-1 lg:self-center">
                    <Icon size={27} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h4 className="text-xl font-extrabold leading-tight tracking-[-0.02em]">{use.title}</h4>
                  <p className="mt-1 leading-snug lg:mt-0">{use.body}</p>
                  <p className="mt-1 font-bold text-gold lg:mt-0 lg:text-right">
                    {use.allocation === null ? "Allocation to be confirmed" : `${use.allocation}% of the raise`}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
