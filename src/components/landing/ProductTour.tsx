"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export interface TourItem {
  title: string;
  text: string;
  href: string;
  img: string;
}

// Interactive product tour implemented as an ARIA tablist: a selectable feature
// list drives a single browser-framed preview that crossfades between real
// prototype screens (sample data). Keyboard: Tab reaches the active tab, arrow
// keys move between features, Home/End jump to ends. The crossfade respects
// prefers-reduced-motion. Without JavaScript the first screen and every
// feature's description render, and each screen stays reachable via its link.
export function ProductTour({ items }: { items: TourItem[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[active] ?? items[0];

  function onKeyDown(e: React.KeyboardEvent) {
    const last = items.length - 1;
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="grid gap-7 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center">
      {/* Browser-framed preview / tabpanel (right on desktop, top on mobile) */}
      <div className="lg:order-2">
        <div
          id="tour-panel"
          role="tabpanel"
          aria-labelledby={`tour-tab-${active}`}
          tabIndex={0}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift focus-visible:outline-none"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
              Demo preview
            </span>
            <span className="ml-0.5 truncate rounded-md bg-white px-3 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-200">
              {current.href}
            </span>
          </div>
          <div className="relative aspect-[16/10] bg-slate-100">
            {items.map((m, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={m.img}
                src={m.img}
                alt={i === active ? `${m.title} — NoBed.ai prototype screen, sample data` : ""}
                loading={i === 0 ? undefined : "lazy"}
                aria-hidden={i !== active}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
        <Link
          href={current.href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-all hover:gap-2.5"
        >
          Open {current.title} in the demo
          <span aria-hidden>&rarr;</span>
        </Link>
      </div>

      {/* Selectable feature list / tablist (left on desktop) */}
      <div
        role="tablist"
        aria-label="Prototype features"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex flex-col gap-2 lg:order-1"
      >
        {items.map((m, i) => {
          const on = i === active;
          return (
            <button
              key={m.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tour-tab-${i}`}
              aria-selected={on}
              aria-controls="tour-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex w-full gap-3.5 rounded-xl border px-4 py-3.5 text-left transition duration-200 ${
                on
                  ? "border-brand-green/40 bg-white shadow-card"
                  : "border-transparent hover:border-slate-200 hover:bg-white/70"
              }`}
            >
              <span
                className={`mt-0.5 w-1 shrink-0 self-stretch rounded-full transition ${
                  on ? "bg-brand-green" : "bg-slate-200 group-hover:bg-slate-300"
                }`}
                aria-hidden
              />
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-brand-ink">
                  {m.title}
                  <span
                    className={`text-brand-green transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                    aria-hidden
                  >
                    &rarr;
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{m.text}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
