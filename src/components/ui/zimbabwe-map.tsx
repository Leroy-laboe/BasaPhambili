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
    <div className="absolute inset-0 grid place-items-center bg-paper-deep">
      <svg viewBox={zimbabweOutline.viewBox} className="w-[46%] animate-pulse" aria-hidden="true">
        <path d={zimbabweOutline.d} fill="rgb(213 163 43 / 0.25)" stroke="#775606" strokeWidth="1.5" />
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
    <div className="mt-20 lg:mt-28 lg:grid lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)]">
      <div className="px-(--edge) pb-10 lg:py-14 lg:pr-12">
        <h3 className="display text-[clamp(2.1rem,3.6vw,4rem)]">Start at home. Then go further.</h3>
        <div className="mt-8 flex flex-col" role="group" aria-label="Choose a map view">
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
                "flex items-center gap-5 border-t-2 py-4 text-left transition-colors",
                view === item.id ? "border-gold" : "border-ink/20 hover:border-ink/60",
              )}
            >
              <svg viewBox={item.outline.viewBox} className="h-16 w-16 shrink-0" aria-hidden="true">
                <path
                  d={item.outline.d}
                  fill={view === item.id ? "#D5A32B" : "transparent"}
                  stroke={view === item.id ? "#775606" : "#071426"}
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                <span className="block text-2xl font-black tracking-[-0.03em]">{item.title}</span>
                <span className="block">{item.body}</span>
              </span>
            </button>
          ))}
        </div>

        <h4 className="mt-6 border-t-2 border-ink/20 pt-5 font-bold">Pick a province</h4>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5">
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
                  "border-b-2 py-1.5 leading-tight transition-colors",
                  province === name ? "border-gold font-bold" : "border-transparent hover:border-ink/40",
                )}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.95rem]">
          The map shows where we want to reach. It does not mark active sites.
        </p>
      </div>

      <div ref={frame} className="map relative isolate h-[26rem] sm:h-[34rem] lg:h-auto lg:min-h-[42rem]">
        {near ? (
          <LeafletMap view={view} province={province} onProvince={setProvince} />
        ) : (
          <MapSkeleton note="Loading map…" />
        )}
      </div>
    </div>
  );
}
