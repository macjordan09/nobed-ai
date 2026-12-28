// Line illustrations for colour-block cards. They stand in where a real,
// rights-cleared photo is still to come, and are finished pieces on their own.
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const solid = { fill: "rgba(255,255,255,.16)", stroke: "currentColor", strokeWidth: 5, strokeLinejoin: "round" } as const;

export function FamilyArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <path d="M36 66v80h128V66" {...solid} />
      <path d="M18 78 100 16l82 62" {...line} />
      <circle cx="78" cy="82" r="11" {...line} />
      <path d="M58 146v-22a20 20 0 0 1 40 0v22" {...line} />
      <circle cx="124" cy="96" r="9" {...line} />
      <path d="M108 146v-14a16 16 0 0 1 32 0v14" {...line} />
    </svg>
  );
}

export function AmbulanceArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <path d="M12 128V44a8 8 0 0 1 8-8h100v92Z" {...solid} />
      <path d="M120 62h34l32 34v32h-66Z" {...solid} />
      <path d="M136 78h14l17 18h-31Z" {...line} />
      <path d="M66 60v36M48 78h36" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
      <path d="M48 36V24h24v12Z" {...line} fill="var(--logo-red)" stroke="var(--logo-red)" />
      <circle cx="52" cy="130" r="15" fill="#fff" stroke="currentColor" strokeWidth="5" />
      <circle cx="150" cy="130" r="15" fill="#fff" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}

const ICONS = {
  trauma: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",
  icu: "M2 12h4l3-7 5 14 3-7h5",
  obstetric: "M12 21s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 6-8 11-8 11ZM12 10v5M9.500 12.500h5",
  report: "M8 3h8v4H8ZM6 5H4v16h16V5h-2M8 14l2.500 2.500L16 11",
  route: "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 18h5a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-4h5",
  people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a7 7 0 0 1 14 0v1M17 4a4 4 0 0 1 0 7M19 14a7 7 0 0 1 3 6v1",
  lock: "M6 11h12v10H6ZM8 11V8a4 4 0 0 1 8 0v3M12 15v2",
  phone: "M7 2h10v20H7ZM11 18h2",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 26 }: { name: IconName; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  );
}
