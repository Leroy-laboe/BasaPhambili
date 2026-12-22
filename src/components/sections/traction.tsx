"use client";

import { m } from "framer-motion";
import { Counter, Reveal } from "@/components/ui/motion";
import { pendingMetrics, traction } from "@/lib/content";

/** A gesture, not a chart: it has no data behind it and the label says so. */
function GrowthLine() {
  return (
    <m.div
      aria-hidden="true"
      className="absolute bottom-[calc(var(--fold)-0.5rem)] left-0 right-[8%] -z-10 h-32 lg:bottom-[calc(var(--fold)-1.5rem)] lg:left-[31%] lg:right-[9%] lg:h-[62%]"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      <m.div
        data-reveal
        className="absolute inset-0"
        variants={{ hidden: { clipPath: "inset(-20% 100% 0% 0%)" }, shown: { clipPath: "inset(-20% 0% 0% 0%)" } }}
        transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="growth-line" x1="0" x2="1">
              <stop stopColor="#fdbb1c" stopOpacity="0" />
              <stop offset=".5" stopColor="#ffd566" />
              <stop offset="1" stopColor="#fff3cf" />
            </linearGradient>
            <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#ffcf5a" stopOpacity=".2" />
              <stop offset="1" stopColor="#ffcf5a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 84C34 83 68 70 100 14V100H0Z" fill="url(#growth-fill)" />
          <path
            d="M0 84C34 83 68 70 100 14"
            stroke="url(#growth-line)"
            strokeOpacity=".28"
            strokeWidth="12"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 84C34 83 68 70 100 14"
            stroke="url(#growth-line)"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </m.div>
      <m.span
        data-reveal
        className="absolute left-full top-[14%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#fdbb1c] bg-white shadow-[0_0_28px_8px_rgb(253_187_28/0.75)]"
        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
        transition={{ delay: 1.5, duration: 0.4 }}
      />
    </m.div>
  );
}

export function Traction() {
  const confirmed = pendingMetrics.filter((metric) => metric.value !== null);

  return (
    <section
      id="traction"
      data-nav="impact"
      className="dusk relative isolate overflow-hidden pb-[calc(var(--fold)+7rem)] pt-12 lg:pb-[calc(var(--fold)+2.5rem)] lg:pt-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(30%_60%_at_100%_100%,rgb(70_160_255/0.65),transparent_70%),radial-gradient(36%_50%_at_42%_100%,rgb(255_170_110/0.4),transparent_70%)]"
      />
      <GrowthLine />
      <div className="wrap grid gap-10 lg:grid-cols-[auto_auto_auto_1fr] lg:gap-0">
        <Reveal className="lg:pr-[4vw]">
          <p className="eyebrow">Our progress</p>
          <h2 className="display-caps mt-4 text-[clamp(2.3rem,2.9vw,3.6rem)]">
            We’re already
            <br />
            in motion.
          </h2>
          <p className="mt-4 max-w-[17rem] text-lg font-medium leading-snug">
            Artisan registrations are increasing every month.
          </p>
        </Reveal>

        <dl className="contents">
          <div className="flex flex-col-reverse justify-end border-white/45 lg:border-l-2 lg:px-[3.2vw]">
            <dt className="mt-3 font-medium lg:text-center">Months operating</dt>
            <dd className="text-[clamp(4.5rem,5.6vw,7rem)] font-black leading-[0.85] tracking-[-0.02em] lg:text-center">
              <Counter value={traction.monthsOperating} minDigits={2} />
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end border-white/45 lg:border-l-2 lg:px-[2.8vw]">
            <dt className="mt-3 font-medium">Approx. monthly profit</dt>
            <dd className="flex items-start gap-[0.12em] text-[clamp(4.5rem,5.6vw,7rem)] font-black leading-[0.85] tracking-[-0.03em] text-gold">
              <span className="text-[0.5em] leading-none">US$</span>
              <Counter value={traction.monthlyProfitUsd} />
            </dd>
          </div>
          {confirmed.length > 0 && (
            <div className="grid gap-6 border-t border-white/25 pt-6 sm:grid-cols-3 lg:col-span-4 lg:mt-8">
              {confirmed.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse">
                  <dt className="mt-1 font-semibold">{metric.label}</dt>
                  <dd className="text-4xl font-black tracking-[-0.03em]">
                    <Counter value={metric.value ?? 0} />
                  </dd>
                </div>
              ))}
            </div>
          )}
        </dl>
      </div>
      <p className="wrap mt-8 text-sm text-white/85 lg:mt-4">
        Line is illustrative and not drawn from data. Figures reported by BasaPhambili.
      </p>
    </section>
  );
}
