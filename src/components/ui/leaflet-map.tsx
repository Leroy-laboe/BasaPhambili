"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { Feature, FeatureCollection } from "geojson";
import { useEffect, useRef, useState } from "react";
import { GeoJSON, MapContainer, TileLayer, useMap } from "react-leaflet";
import type { MapView } from "./zimbabwe-map";

const bounds: Record<MapView, L.LatLngBoundsExpression> = {
  zimbabwe: [
    [-22.45, 25.2],
    [-15.6, 33.1],
  ],
  africa: [
    [-35, -18],
    [37.5, 52],
  ],
};

const base: L.PathOptions = { color: "#9A6500", weight: 1.5, fillColor: "#FDBB1C", fillOpacity: 0.42 };
const selected: L.PathOptions = { color: "#071F45", weight: 2.5, fillColor: "#0A2F63", fillOpacity: 0.78 };

function Camera({ view }: { view: MapView }) {
  const map = useMap();
  const first = useRef(true);
  useEffect(() => {
    const still = first.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    first.current = false;
    map.flyToBounds(bounds[view], { padding: [24, 24], duration: 1.4, animate: !still });
  }, [map, view]);
  return null;
}

export default function LeafletMap({
  view,
  province,
  onProvince,
}: {
  view: MapView;
  province: string | null;
  onProvince: (name: string | null) => void;
}) {
  const [data, setData] = useState<FeatureCollection | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    fetch("/data/zimbabwe-provinces.json", { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(setData)
      .catch((error) => {
        if (error.name !== "AbortError") setProblem("Province outlines could not be loaded.");
      });
    return () => abort.abort();
  }, []);

  return (
    <>
      <MapContainer
        bounds={bounds.zimbabwe}
        scrollWheelZoom={false}
        zoomSnap={0.25}
        // One-finger drags should scroll the page on phones, not trap the reader in the map.
        dragging={!L.Browser.mobile}
        className="z-0"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          eventHandlers={{ tileerror: () => setProblem("The background map could not be loaded.") }}
        />
        {data && (
          <GeoJSON
            data={data}
            style={(feature) => (feature?.properties.name === province ? selected : base)}
            onEachFeature={(feature: Feature, layer) => {
              const name: string = feature.properties?.name;
              layer.bindTooltip(name, { sticky: true, direction: "top" });
              layer.on("click", () => onProvince(name));
              layer.on("mouseover", () => (layer as L.Path).setStyle({ fillOpacity: 0.72 }));
              layer.on("mouseout", (event) => {
                const active = (event.target as L.Path).options.fillColor === selected.fillColor;
                (layer as L.Path).setStyle({ fillOpacity: active ? selected.fillOpacity : base.fillOpacity });
              });
            }}
          />
        )}
        <Camera view={view} />
      </MapContainer>
      {(province || problem) && (
        <p
          role="status"
          className="pointer-events-none absolute left-4 right-4 top-4 z-10 ml-auto w-fit rounded-full bg-navy px-5 py-2 font-bold text-white"
        >
          {province ?? problem}
        </p>
      )}
    </>
  );
}
