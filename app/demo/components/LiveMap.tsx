"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// Real Bangalore route: Koramangala → 100 Feet Rd → CMH Road → Indiranagar school
export const ROUTE: [number, number][] = [
  [12.9352, 77.6245], // Home (Koramangala 5th Block)
  [12.9368, 77.6268],
  [12.9385, 77.6295],
  [12.9405, 77.6325], // Stop — Ejipura
  [12.9435, 77.6350],
  [12.9460, 77.6375],
  [12.9490, 77.6400], // Stop — 100 Feet Road
  [12.9520, 77.6415],
  [12.9548, 77.6428],
  [12.9572, 77.6422],
  [12.9595, 77.6408], // Stop — Domlur
  [12.9618, 77.6388],
  [12.9642, 77.6370],
  [12.9668, 77.6352],
  [12.9692, 77.6335],
  [12.9716, 77.6318], // Stop — CMH Road
  [12.9735, 77.6338],
  [12.9752, 77.6365],
  [12.9762, 77.6395],
  [12.9758, 77.6425], // School (Indiranagar)
];

export const HOME_POS = ROUTE[0];
export const SCHOOL_POS = ROUTE[ROUTE.length - 1];
export const BUS_START_IDX = 5; // mid-journey for demo realism

export const STOPS: { pos: [number, number]; label: string }[] = [
  { pos: ROUTE[3], label: "Ejipura Stop" },
  { pos: ROUTE[6], label: "100 Feet Road" },
  { pos: ROUTE[10], label: "Domlur Stop" },
  { pos: ROUTE[15], label: "CMH Road" },
];

interface LiveMapProps {
  height?: number;
  isDriver?: boolean;
  zoom?: number;
}

export default function LiveMap({ height = 240, isDriver = false, zoom = 14 }: LiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const busMarkerRef = useRef<import("leaflet").Marker | null>(null);
  const busIdxRef = useRef(BUS_START_IDX);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      const L = (await import("leaflet")).default;

      if (!containerRef.current || mapRef.current || !isMounted) return;

      // Fix Next.js icon path
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(containerRef.current, {
        center: ROUTE[BUS_START_IDX],
        zoom,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
      });
      mapRef.current = map;

      // CartoDB Voyager — clean, warm, modern
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          subdomains: "abcd",
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        }
      ).addTo(map);

      // Attribution (tiny, bottom right)
      L.control.attribution({ prefix: false, position: "bottomright" }).addTo(map);

      // Route shadow (thicker, blurred behind)
      L.polyline(ROUTE, { color: "rgba(0,0,0,0.10)", weight: 9, lineCap: "round", lineJoin: "round" }).addTo(map);
      // Route fill
      L.polyline(ROUTE, {
        color: "#ffd700",
        weight: 5,
        opacity: 0.9,
        lineCap: "round",
        lineJoin: "round",
        dashArray: isDriver ? undefined : "10 7",
      }).addTo(map);

      // Completed portion (green)
      L.polyline(ROUTE.slice(0, BUS_START_IDX + 1), {
        color: "#1b6d24",
        weight: 5,
        opacity: 0.8,
        lineCap: "round",
      }).addTo(map);

      // Stop markers
      STOPS.forEach((s) => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:13px;height:13px;border-radius:50%;background:#1b6d24;border:2.5px solid white;box-shadow:0 1px 6px rgba(0,0,0,0.25)"></div>`,
          iconSize: [13, 13],
          iconAnchor: [6, 6],
        });
        L.marker(s.pos, { icon })
          .addTo(map)
          .bindTooltip(s.label, { direction: "top", className: "bb-tooltip" });
      });

      // Home marker
      L.marker(HOME_POS, {
        icon: L.divIcon({
          className: "",
          html: `<div style="width:34px;height:34px;border-radius:50%;background:white;border:2.5px solid #ba1a1a;display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 3px 10px rgba(186,26,26,0.25)">🏠</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        }),
      }).addTo(map).bindTooltip("Home Pickup", { direction: "right", className: "bb-tooltip" });

      // School marker
      L.marker(SCHOOL_POS, {
        icon: L.divIcon({
          className: "",
          html: `<div style="width:38px;height:38px;border-radius:10px;background:#4c56af;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 3px 10px rgba(76,86,175,0.35);border:2px solid white">🏫</div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        }),
      }).addTo(map).bindTooltip("DPS Indiranagar", { direction: "left", className: "bb-tooltip" });

      // Bus marker with pulse ring
      const busIcon = L.divIcon({
        className: "",
        html: `
          <style>
            @keyframes bbPulse{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.6);opacity:0}}
            @keyframes bbBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
            .bb-tooltip{background:rgba(25,28,29,.88)!important;color:#fff!important;border:none!important;border-radius:7px!important;font-size:12px!important;font-weight:700!important;padding:4px 10px!important;box-shadow:0 2px 8px rgba(0,0,0,.25)!important}
            .bb-tooltip::before,.bb-tooltip.leaflet-tooltip-top::before{border-top-color:rgba(25,28,29,.88)!important}
          </style>
          <div style="position:relative;width:42px;height:42px">
            <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;background:rgba(255,215,0,.35);animation:bbPulse 2s ease-out infinite"></div>
            <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:white;border:3px solid #ffd700;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 14px rgba(255,215,0,.55);animation:bbBounce 3s ease-in-out infinite">🚌</div>
          </div>`,
        iconSize: [42, 42],
        iconAnchor: [21, 21],
      });

      const busMarker = L.marker(ROUTE[BUS_START_IDX], { icon: busIcon, zIndexOffset: 1000 }).addTo(map);
      busMarker.bindTooltip("KA-05-BB-2142", { permanent: true, direction: "top", className: "bb-tooltip", offset: [0, -20] });
      busMarkerRef.current = busMarker;

      // Animate bus along route
      animRef.current = setInterval(() => {
        if (!isMounted) return;
        busIdxRef.current = (busIdxRef.current + 1) % ROUTE.length;
        const pos = ROUTE[busIdxRef.current];
        busMarker.setLatLng(pos);
        if (busIdxRef.current % 4 === 0) {
          map.panTo(pos, { animate: true, duration: 2 });
        }
      }, 2200);
    };

    init();

    return () => {
      isMounted = false;
      if (animRef.current) clearInterval(animRef.current);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [zoom, isDriver]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height, position: "relative", borderRadius: 16, overflow: "hidden" }}
    />
  );
}
