"use client";

import { useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from "react-leaflet";
import L from "leaflet";
import { HOSPITALS, STATUS_META, type OperationalHospital } from "@/lib/operational";

// OpenStreetMap-backed map for the landing page.
//
// Tiles: the standard OSM tile server (key-less), chosen to keep the MVP demo
// on zero paid accounts. We moved off CARTO's basemaps because CARTO now
// requires an API key for use outside its own platform and watermarks keyless
// requests with "API KEY REQUIRED"; it was not retired. The dark
// "command-centre" look is produced with a CSS filter on the OSM tiles instead
// (see .nobed-tiles-dark in globals.css).
//
// NOTE: the OSM Foundation tile policy allows normal interactive browser viewing
// (current-viewport tiles, HTTPS, browser UA/Referer, cache honoured) — which is
// what this demo does, so it complies. It does NOT allow heavy use (e.g. an app
// distributed on these tiles) and offers no SLA, so a higher-traffic deployment
// should move to a self-hosted or keyed provider. See docs/MAP-TILES.md. Capacity
// is never map-only: it is listed as cards and on the dashboard, and the map
// shows a readable fallback if tiles fail to load.

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const TILES = {
  dark: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    subdomains: "abc",
    className: "nobed-tiles-dark",
    attribution: OSM_ATTRIBUTION,
  },
  light: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    subdomains: "abc",
    className: "nobed-tiles-light",
    attribution: OSM_ATTRIBUTION,
  },
};

// Custom status pin: colour + glyph (never colour alone), white ring, soft glow.
function pinIcon(h: OperationalHospital, size = 24) {
  const m = STATUS_META[h.status];
  const half = size / 2;
  return L.divIcon({
    className: "nobed-cap-pin",
    html: `<span title="${h.name}: ${m.label}" style="
      display:flex;align-items:center;justify-content:center;
      width:${size}px;height:${size}px;border-radius:50%;
      background:${m.hex};color:#fff;font:800 12px/1 system-ui,sans-serif;
      border:2px solid #fff;box-shadow:0 0 0 2px ${m.hex}55, 0 2px 6px rgba(0,0,0,.5);
    ">${m.glyph}</span>`,
    iconSize: [size, size],
    iconAnchor: [half, half],
    popupAnchor: [0, -half],
  });
}

const metric = (h: OperationalHospital, label: string) =>
  h.resources.find((r) => r.label === label)?.value ?? "n/a";

// Incident + nearest available ICU (Ridge) for the hero route demo.
const INCIDENT: [number, number] = [5.55, -0.45];

export default function LiveCapacityMap({
  hospitals = HOSPITALS,
  theme = "dark",
  interactive = false,
  showRoute = false,
  className = "",
}: {
  hospitals?: OperationalHospital[];
  theme?: "dark" | "light";
  interactive?: boolean;
  showRoute?: boolean;
  className?: string;
}) {
  const tiles = TILES[theme];
  const ridge = hospitals.find((h) => h.id === "ridge");

  // Readable fallback if the basemap tiles fail (OSM has no SLA and can block
  // or go down). A few stray edge-tile errors are normal, so only surface the
  // notice after several failures; the status pins still render on the backdrop.
  const [tilesDown, setTilesDown] = useState(false);
  const tileErrors = useRef(0);

  // Frame the markers (plus the incident when a route is shown) with padding.
  const pts: [number, number][] = hospitals.map((h) => [h.lat, h.lng]);
  if (showRoute) pts.push(INCIDENT);
  const lats = pts.map((p) => p[0]);
  const lngs = pts.map((p) => p[1]);
  const bounds: [[number, number], [number, number]] = [
    [Math.min(...lats) - 0.35, Math.min(...lngs) - 0.35],
    [Math.max(...lats) + 0.35, Math.max(...lngs) + 0.35],
  ];

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        bounds={bounds}
        boundsOptions={{ padding: [12, 12] }}
        className="h-full w-full"
        style={{ height: "100%", width: "100%", background: theme === "dark" ? "#0b1220" : "#e2e8f0" }}
        zoomControl={interactive}
        scrollWheelZoom={false}
        dragging={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        boxZoom={interactive}
        keyboard={interactive}
        attributionControl={false}
      >
        <TileLayer
          url={tiles.url}
          attribution={tiles.attribution}
          subdomains={tiles.subdomains}
          className={tiles.className}
          eventHandlers={{
            tileerror: () => {
              tileErrors.current += 1;
              // Note: Leaflet's `load` fires even when tiles error, so we reset
              // on a successful `tileload` instead, never on `load`.
              if (tileErrors.current >= 4 && !tilesDown) setTilesDown(true);
            },
            tileload: () => {
              tileErrors.current = 0;
              if (tilesDown) setTilesDown(false);
            },
          }}
        />

      {showRoute && ridge && (
        <>
          <Polyline
            positions={[INCIDENT, [ridge.lat, ridge.lng]]}
            pathOptions={{ color: "#22d3ee", weight: 3, dashArray: "6 7", opacity: 0.95 }}
          />
          <CircleMarker center={INCIDENT} radius={11} pathOptions={{ color: "#22d3ee", weight: 1, opacity: 0.5, fillOpacity: 0 }} />
          <CircleMarker center={INCIDENT} radius={4.5} pathOptions={{ color: "#0b1220", weight: 1.5, fillColor: "#f8fafc", fillOpacity: 1 }} />
        </>
      )}

      {hospitals.map((h) => (
        <Marker key={h.id} position={[h.lat, h.lng]} icon={pinIcon(h)}>
          <Popup>
            <div style={{ minWidth: 190 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{h.name}</div>
              <div style={{ color: "#64748b", fontSize: 11, marginBottom: 6 }}>
                {h.facilityType} · {h.region}
              </div>
              <span
                style={{
                  display: "inline-block", padding: "2px 8px", borderRadius: 999,
                  background: STATUS_META[h.status].hex, color: "#fff", fontSize: 11, fontWeight: 700,
                }}
              >
                {STATUS_META[h.status].label}
              </span>
              <div style={{ marginTop: 8, fontSize: 12, lineHeight: 1.6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span>Emergency beds</span><b>{metric(h, "Available beds")}</b>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span>ICU</span><b>{metric(h, "ICU capacity")}</b>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span>Oxygen</span><b>{metric(h, "Oxygen supply")}</b>
                </div>
              </div>
              <a href={`/capacity/${h.id}`} style={{ display: "inline-block", marginTop: 8, fontSize: 12, fontWeight: 700, color: "#0F7A45" }}>
                View operational status →
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
      </MapContainer>

      {tilesDown && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[500] bg-slate-900/85 px-3 py-2 text-center text-[11px] font-medium text-white backdrop-blur-sm">
          Basemap couldn&apos;t load. Facility positions are still shown; full
          capacity details are listed below the map.
        </div>
      )}
    </div>
  );
}
