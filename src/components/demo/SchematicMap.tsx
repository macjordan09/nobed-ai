import type { Origin, Ranked } from "@/lib/recommender";
import { StatusShape } from "@/components/site/StatusPill";

const CX = 180;
const CY = 150;
const R_MIN = 44;
const R_MAX = 118;
const MIN_GAP = 48;

interface Point {
  x: number;
  y: number;
}

/** Push overlapping pins apart, away from the origin marker too. */
function spread(start: Point[]): Point[] {
  let pts = start;
  for (let pass = 0; pass < 40; pass++) {
    pts = pts.map((p, i) => {
      const others = [{ x: CX, y: CY }, ...pts.filter((_, j) => j !== i)];
      return others.reduce<Point>((q, o) => {
        const dx = q.x - o.x;
        const dy = q.y - o.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d >= MIN_GAP) return q;
        const push = (MIN_GAP - d) / 2;
        return {
          x: Math.min(330, Math.max(30, q.x + (dx / d) * push)),
          y: Math.min(270, Math.max(30, q.y + (dy / d) * push)),
        };
      }, p);
    });
  }
  return pts;
}

/**
 * Roughly right directions, compressed distances, and pins nudged apart so each
 * one can be read and tapped. No map tiles: it draws offline and on a slow connection. The
 * list beside it carries the same information, so the drawing is hidden from
 * screen readers.
 */
export function SchematicMap({ origin, facilities, selectedId, onSelect }: {
  origin: Origin;
  facilities: Ranked[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const far = Math.max(...facilities.map((f) => f.km));
  const place = (f: Ranked): Point => {
    const r = R_MIN + (R_MAX - R_MIN) * (Math.log1p(f.km) / Math.log1p(far));
    const dx = (f.lng - origin.lng) * Math.cos((origin.lat * Math.PI) / 180);
    const a = Math.atan2(f.lat - origin.lat, dx);
    return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) };
  };
  const points = spread(facilities.map(place));
  return (
    <div className="nb-map">
      <svg viewBox="0 0 360 300" aria-hidden>
        {[R_MIN, (R_MIN + R_MAX) / 2, R_MAX].map((r) => (
          <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#fff" strokeWidth="2" />
        ))}
        {facilities.map((f, i) => {
          const p = points[i];
          const on = f.id === selectedId;
          return (
            <g key={f.id} role={f.canTake ? "button" : undefined} onClick={f.canTake ? () => onSelect(f.id) : undefined}>
              <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="var(--ink)" strokeWidth={on ? 4 : 1.5} strokeDasharray={on ? undefined : "2 5"} opacity={on ? 1 : 0.55} />
              <circle cx={p.x} cy={p.y} r="25" fill="transparent" />
              <circle cx={p.x} cy={p.y} r={on ? 22 : 17} fill="#fff" stroke={on ? "var(--ink)" : "none"} strokeWidth="3" />
              <svg x={p.x - 12} y={p.y - 12} width="24" height="24" viewBox="0 0 24 24">
                <StatusShape status={f.status} />
              </svg>
              {f.canTake && (
                <g>
                  <circle cx={p.x + 17} cy={p.y - 15} r="10" fill="var(--ink)" />
                  <text x={p.x + 17} y={p.y - 10.6} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fff">
                    {f.rank}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r="13" fill="var(--ink)" />
        <path d="M180 143v14M173 150h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
