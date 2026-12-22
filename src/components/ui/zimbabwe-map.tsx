"use client";

import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { africaOutline, zimbabweOutline } from "@/lib/outlines";

export type MapView = "zimbabwe" | "africa";

const provinces = [
  "Bulawayo",
  "Harare",
  "Manicaland",
  "Mashonaland Central",
  "Mashonaland East",
  "Mashonaland West",
  "Masvingo",
  "Matabeleland North",
  "Matabeleland South",
  "Midlands",
];

function MapSkeleton({ note }: { note: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-sky">
      <svg viewBox={zimbabweOutline.viewBox} className="w-[46%] animate-pulse" aria-hidden="true">
        <path d={zimbabweOutline.d} fill="rgb(253 187 28 / 0.35)" stroke="#9A6500" strokeWidth="1.5" />
      </svg>
      <p className="absolute bottom-5 text-sm font-semibold">{note}</p>
    </div>
  );
}

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => <MapSkeleton note="Loading map…" />,
});

export function ZimbabweMap() {
  const [view, setView] = useState<MapView>("zimbabwe");
  const [province, setProvince] = useState<string | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  // Map code and tiles are only requested once the section is close.
  const near = useInView(frame, { once: true, margin: "500px 0px" });

  const views = [
    { id: "zimbabwe" as const, title: "Zimbabwe", body: "Our first market.", outline: zimbabweOutline },
    { id: "africa" as const, title: "Africa", body: "Our long-term ambition.", outline: africaOutline },
  ];

  return (
    <div className="wrap mt-14 lg:mt-16">
      <div className="glass grid gap-2 rounded-[2.25rem] p-3 lg:grid-cols-[minmax(0,37fr)_minmax(0,63fr)] lg:gap-4 lg:p-4">
        <div className="px-3 py-5 lg:px-6 lg:py-7">
          <h3 className="display text-[clamp(1.9rem,2.6vw,3.1rem)]">Start at home. Then go further.</h3>
          <div className="mt-6 grid gap-2.5" role="group" aria-label="Choose a map view">
            {views.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={view === item.id}
                onClick={() => {
                  setView(item.id);
                  setProvince(null);
                }}
                className={cn(
                  "flex items-center gap-4 rounded-3xl border-2 bg-white/70 px-4 py-3 text-left transition-colors",
                  view === item.id ? "border-gold" : "border-white hover:border-ink/25",
                )}
              >
                <svg viewBox={item.outline.viewBox} className="size-14 shrink-0" aria-hidden="true">
                  <path
                    d={item.outline.d}
                    fill={view === item.id ? "#FDBB1C" : "transparent"}
                    stroke={view === item.id ? "#9A6500" : "#071F45"}
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>
                  <span className="block text-xl font-black leading-tight tracking-[-0.03em]">{item.title}</span>
                  <span className="block">{item.body}</span>
                </span>
              </button>
            ))}
          </div>

          <h4 className="mt-6 font-extrabold">Pick a province</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {provinces.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={province === name}
                  onClick={() => {
                    setView("zimbabwe");
                    setProvince((current) => (current === name ? null : name));
                  }}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[0.95rem] font-semibold leading-tight transition-colors",
                    province === name
                      ? "border-navy bg-navy text-white"
                      : "border-ink/20 bg-white/70 hover:border-ink/60",
                  )}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.95rem]">The map shows where we want to reach. It does not mark active sites.</p>
        </div>

        <div
          ref={frame}
          className="map relative isolate h-[24rem] overflow-hidden rounded-[1.5rem] sm:h-[32rem] lg:h-auto lg:min-h-[34rem]"
        >
          {near ? (
            <LeafletMap view={view} province={province} onProvince={setProvince} />
          ) : (
            <MapSkeleton note="Loading map…" />
          )}
        </div>
      </div>
    </div>
  );
}
