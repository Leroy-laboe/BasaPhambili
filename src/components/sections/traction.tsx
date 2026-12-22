"use client";

import { m } from "framer-motion";
import { BrushStroke } from "@/components/brand/brush-stroke";
import { Counter, Reveal } from "@/components/ui/motion";
import { pendingMetrics, traction } from "@/lib/content";

export function Traction() {
  const confirmed = pendingMetrics.filter((metric) => metric.value !== null);

  return (
    <section id="traction" data-nav="impact" className="grain overflow-hidden bg-ink py-20 text-white lg:pb-24 lg:pt-28">
      <div className="wrap">
        <Reveal>
          <h2 className="display-caps text-[clamp(2.8rem,6.2vw,7rem)]">
            We’re already
            <br />
            in motion.
          </h2>
          <BrushStroke className="mt-3 w-[min(20rem,62%)]" />
        </Reveal>

        <dl className="mt-14 grid gap-y-12 lg:mt-20 lg:grid-cols-[auto_1fr] lg:gap-x-16">
          <div className="flex flex-col-reverse">
            <dt className="mt-3 text-xl font-semibold">Months operating</dt>
            <dd className="font-black leading-[0.8] tracking-normal text-[clamp(7rem,19vw,21rem)]">
              <Counter value={traction.monthsOperating} minDigits={2} />
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-start lg:border-l-2 lg:border-gold lg:pl-16">
            <dt className="mt-3 text-xl font-semibold">Approximate monthly profit</dt>
            <dd className="font-black leading-[0.8] tracking-[-0.03em] text-gold">
              <span className="mr-[0.12em] align-top text-[clamp(1.8rem,4.4vw,5rem)] leading-none tracking-[-0.03em]">
                US$
              </span>
              <span className="text-[clamp(7rem,19vw,21rem)]">
                <Counter value={traction.monthlyProfitUsd} />
              </span>
            </dd>
          </div>
          {confirmed.length > 0 && (
            <div className="grid gap-8 border-t border-white/25 pt-8 sm:grid-cols-3 lg:col-span-2">
              {confirmed.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse">
                  <dt className="mt-1 font-semibold">{metric.label}</dt>
                  <dd className="text-5xl font-black tracking-[-0.04em]">
                    <Counter value={metric.value ?? 0} />
                  </dd>
                </div>
              ))}
            </div>
          )}
        </dl>
      </div>

      <div className="relative mt-16 lg:mt-14">
        <div className="wrap relative z-10 lg:absolute lg:inset-x-0 lg:top-0">
          <Reveal>
            <p className="max-w-[26rem] text-[clamp(1.6rem,2.6vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Artisan registrations are increasing every month.
            </p>
          </Reveal>
        </div>
        {/* A gesture, not a chart: it has no data behind it and the label says so. */}
        <svg
          viewBox="0 0 1440 300"
          className="mt-6 block h-auto w-full overflow-visible lg:mt-0"
          fill="none"
          stroke="#D5A32B"
          aria-hidden="true"
        >
          <m.path
            d="M0 286C150 280 260 262 380 250C520 236 560 246 690 206C800 172 850 184 960 138C1070 92 1130 104 1372 26"
            strokeWidth="5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
          />
          <m.path
            d="M1334 12L1376 25L1350 60"
            strokeWidth="5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 1.8, duration: 0.3 }}
          />
        </svg>
        <p className="wrap mt-4 text-sm text-white/80 lg:text-right">
          Line is illustrative and not drawn from data. Figures reported by BasaPhambili.
        </p>
      </div>
    </section>
  );
}
