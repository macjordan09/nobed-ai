"use client";

import { useEffect, useRef, useState } from "react";

// Real, publicly reported No Bed Syndrome deaths in Ghana, in chronological order.
// Presented factually, with attribution and dignity. Not exhaustive.
const CASES = [
  {
    date: "June 2018",
    name: "Anthony Opoku-Acheampong, 70",
    place: "Accra",
    tag: "The case that named it",
    body:
      "Turned away from seven hospitals, he reportedly died in his car at LEKMA Hospital. His death put “No Bed Syndrome” in the national news.",
    source: "Citi Newsroom, June 2018",
    url: "https://citinewsroom.com/2018/06/man-70-dies-after-7-hospitals-rejected-him-over-lack-of-beds/",
  },
  {
    date: "July 2018",
    name: "Angela Afriyie Agyemang, 30",
    place: "Suntreso Government Hospital, Kumasi",
    body: "She died on 4 July, together with her unborn baby. The hospital said its only theatre bed was in use. Her husband said she was refused because he could not pay a fee, which the hospital denied.",
    source: "Starr FM, July 2018",
    url: "https://starrfm.com.gh/?p=302975",
  },
  {
    date: "April 2025",
    name: "A patient at Tamale Teaching Hospital",
    place: "Tamale",
    body:
      "A patient referred for specialist care died. The hospital said all four of its ICU beds were occupied. The health minister ordered an investigation.",
    source: "Pulse Ghana, April 2025",
    url: "https://www.pulse.com.gh/story/tamale-hospital-saga-how-a-death-chaos-and-ministers-outburst-led-to-ceos-sack-2025042310283967514",
  },
  {
    date: "February 2026",
    name: "Charles Amissah, 29",
    place: "Accra",
    body:
      "After a hit-and-run, he was reportedly refused emergency care at the Police, Ridge and Korle Bu hospitals for close to three hours before he died. The health minister ordered an investigation.",
    source: "Graphic Online, February 2026",
    url: "https://www.graphic.com.gh/news/general-news/no-bed-syndrome-and-how-a-hit-and-run-victim-was-refused-emergency-care-by-ridge-police-korle-bu-hospitals-for-3-hours-before-he-died.html",
  },
];

function Item({ c, i }: { c: (typeof CASES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative pb-10 pl-16 transition-all duration-700 ease-out ${
        vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${i * 90}ms` }}
    >
      <span className="absolute left-[14px] top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-red ring-4 ring-red-100">
        <span className="h-2 w-2 rounded-full bg-white" />
      </span>
      <div className="lift rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-brand-red">{c.date}</span>
          {c.tag && (
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">{c.tag}</span>
          )}
        </div>
        <div className="mt-2 text-lg font-bold text-slate-900">{c.name}</div>
        <div className="text-xs text-slate-500">{c.place}</div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.body}</p>
        <p className="mt-3 text-sm text-slate-600">
          Source:{" "}
          <a href={c.url} className="font-semibold underline underline-offset-4 hover:text-slate-900">
            {c.source}
          </a>
        </p>
      </div>
    </div>
  );
}

export function CaseTimeline() {
  return (
    <div className="relative mx-auto max-w-2xl">
      {/* timeline rail */}
      <span className="absolute bottom-10 left-[27px] top-2 w-0.5 bg-red-100" />
      {CASES.map((c, i) => (
        <Item key={c.name} c={c} i={i} />
      ))}
      <div className="relative pl-16 text-sm text-slate-500">
        <span className="absolute left-[14px] top-0 h-7 w-7 rounded-full border-2 border-dashed border-red-300" />
        …and the many more that never made the news.
      </div>
    </div>
  );
}
