import type { CapacityStatus } from "@/lib/operational";

export const STATUS_LABEL: Record<CapacityStatus, string> = {
  available: "Available", conditional: "Conditional", limited: "Limited", full: "Full", offline: "Offline",
};

/** Each status has its own silhouette, so it survives greyscale and colour blindness. */
export function StatusShape({ status }: { status: CapacityStatus }) {
  const fill = `var(--st-${status})`;
  const mark = { fill: "none", stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (status) {
    case "available":
      return <g><circle cx="12" cy="12" r="11" fill={fill} /><path d="m7.4 12.4 3.1 3.1 6.2-6.6" {...mark} /></g>;
    case "conditional":
      return <g><circle cx="12" cy="12" r="9.6" fill="#fff" stroke={fill} strokeWidth="2.8" /><path d="M12 2.4a9.6 9.6 0 0 1 0 19.2Z" fill={fill} /></g>;
    case "limited":
      return <g><path d="M10.1 2.3a2.2 2.2 0 0 1 3.8 0l9 16.2a2.2 2.2 0 0 1-1.9 3.3H3a2.2 2.2 0 0 1-1.9-3.3Z" fill={fill} /><path d="M12 8.6v5.2M12 17.6v.1" {...mark} /></g>;
    case "full":
      return <g><rect x="1.5" y="1.5" width="21" height="21" rx="5" fill={fill} /><path d="m8 8 8 8M16 8l-8 8" {...mark} /></g>;
    case "offline":
      return <g><circle cx="12" cy="12" r="9.4" fill="#fff" stroke={fill} strokeWidth="2.6" strokeDasharray="4.6 3.2" /><path d="M8 12h8" stroke={fill} strokeWidth="2.6" strokeLinecap="round" /></g>;
  }
}

export function StatusPill({ status, large }: { status: CapacityStatus; large?: boolean }) {
  return (
    <span className={`nb-st ${large ? "nb-st--lg" : ""}`} data-status={status} style={{ "--st": `var(--st-${status})` } as React.CSSProperties}>
      <svg viewBox="0 0 24 24" aria-hidden><StatusShape status={status} /></svg>
      {STATUS_LABEL[status]}
    </span>
  );
}
