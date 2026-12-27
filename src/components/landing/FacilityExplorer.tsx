"use client";

import { useState } from "react";
import Link from "next/link";
import { formatAgo, TONE_META, type OperationalHospital } from "@/lib/operational";
import { OperationalStatusBadge } from "@/components/OperationalStatusBadge";

// Focused facility explorer: a selectable list of sample hospitals beside one
// detailed preview. The list items are real links to each facility's demo page,
// enhanced with JS to preview in place (progressive enhancement) — so without
// JavaScript every facility page is still reachable, and the first facility's
// details render server-side. Selection works by click, tap and keyboard.
// No map, no carousel. Status is shown with a glyph + label, never colour alone.

// Photo attribution, from public/hospitals/photos/CREDITS.json. Only facilities
// with a verified licence appear here; their photo is shown with a visible,
// linked credit (CC BY / BY-SA require attribution). Cape Coast is intentionally
// absent: its image licence is unverified, so its photo is not displayed.
const PHOTO_CREDITS: Record<string, { artist: string; license: string; source: string }> = {
  "korle-bu": { artist: "Fquasie", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Korle-Bu_hospital.jpg" },
  ridge: { artist: "Amuzujoe", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Ridge_Hospital_Accra.jpg" },
  "komfo-anokye": { artist: "OER Africa", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Komfo%20Anokye%20Teaching%20Hospital%2C%20Kumasi%2C%20Ghana.jpg" },
  tamale: { artist: "Masssly", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tamale_Teaching_Hospital_4.jpg" },
};

const CARE = [
  { key: "Available beds", label: "Emergency beds" },
  { key: "ICU capacity", label: "ICU" },
];
const RESOURCES = [
  { key: "Oxygen supply", label: "Oxygen" },
  { key: "Nurses on duty", label: "Nurses" },
  { key: "Ventilators", label: "Ventilators" },
  { key: "Emergency physicians", label: "Doctors" },
];

function MetricRow({ h, map }: { h: OperationalHospital; map: { key: string; label: string }[] }) {
  const rows = map
    .map((m) => ({ label: m.label, r: h.resources.find((r) => r.label === m.key) }))
    .filter((x): x is { label: string; r: NonNullable<typeof x.r> } => Boolean(x.r));
  return (
    <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3">
      {rows.map(({ label, r }) => (
        <div key={label} className="border-b border-slate-100 pb-2">
          <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-400">{label}</dt>
          <dd className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${TONE_META[r.tone].text}`}>
            <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${TONE_META[r.tone].dot}`} aria-hidden />
            <span>{r.value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function FacilityExplorer({ facilities }: { facilities: OperationalHospital[] }) {
  const [active, setActive] = useState(0);
  const h = facilities[active] ?? facilities[0];
  const credit = PHOTO_CREDITS[h.id];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-8">
      {/* Facility list — links (navigate without JS), enhanced to preview in place */}
      <nav aria-label="Sample facilities" className="flex flex-col gap-1.5">
        {facilities.map((f, i) => {
          const on = i === active;
          return (
            <Link
              key={f.id}
              href={`/capacity/${f.id}`}
              aria-current={on ? "true" : undefined}
              onClick={(e) => {
                // Preserve native link behaviour: let the browser open the
                // facility page for modified clicks (Ctrl/Cmd/Shift/Alt) and
                // anything that is not a plain left-click. Middle-click fires
                // auxclick, not click, so it already opens normally.
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                setActive(i);
              }}
              className={`group flex items-center gap-3 rounded-xl border px-4 py-3 transition duration-200 ${
                on
                  ? "border-brand-green/40 bg-white shadow-card"
                  : "border-transparent hover:border-slate-200 hover:bg-white/70"
              }`}
            >
              <span
                className={`h-8 w-1 shrink-0 rounded-full transition ${on ? "bg-brand-green" : "bg-slate-200 group-hover:bg-slate-300"}`}
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-bold tracking-tight text-brand-ink">{f.shortName}</span>
                <span className="block truncate text-xs text-slate-500">{f.facilityType} · {f.region}</span>
              </span>
              <OperationalStatusBadge status={f.status} size="sm" />
            </Link>
          );
        })}
      </nav>

      {/* Detailed preview of the selected facility */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <figure className="m-0">
          <div className="relative aspect-[16/7] bg-slate-100">
            {credit && h.photo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={h.photo} alt={`${h.name}`} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                <span className="text-sm font-medium text-slate-400">No licensed photo available</span>
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
              Sample data
            </span>
          </div>
          {credit && (
            <figcaption className="px-5 pt-2 text-[11px] text-slate-400">
              Photo:{" "}
              <a href={credit.source} target="_blank" rel="noreferrer" className="underline hover:text-slate-600">
                {credit.artist}
              </a>
              , {credit.license}
            </figcaption>
          )}
        </figure>

        <div className="p-5 pt-4 sm:p-6 sm:pt-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-lg font-extrabold tracking-tight text-brand-ink">{h.name}</h3>
              <p className="mt-0.5 text-sm text-slate-500">{h.facilityType} · {h.region}</p>
            </div>
            <OperationalStatusBadge status={h.status} size="md" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-brand-green">Care capacity</h4>
              <MetricRow h={h} map={CARE} />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">Resources &amp; staffing</h4>
              <MetricRow h={h} map={RESOURCES} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-400">Example &ldquo;updated {formatAgo(h.trust.updatedMinutesAgo)}&rdquo; · illustrative</span>
            <Link href={`/capacity/${h.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-all hover:gap-2.5">
              Open {h.shortName}&apos;s demo page
              <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
