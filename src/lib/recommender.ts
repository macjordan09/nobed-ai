// The facility recommender used by the guided demo and the SMS preview.
//
// It is rules-based on purpose: every position in the list can be explained in
// one sentence. There is no model and no learned weight. All facility records
// passed in are sample data.

export type Status = "available" | "conditional" | "limited" | "full" | "offline";

export interface DemoFacility {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: Status;
  /** Can this facility take the care the scenario asks for? */
  canTake: boolean;
  /** What makes the answer yes or no, in plain words. */
  reason: string;
  /** Set when something restricts the facility. */
  restricted?: string;
  /** Age of the report when the scenario starts. */
  reportAgeMin: number;
  reporterRole: string;
  confidence: "High" | "Medium" | "Low";
}

export interface Origin {
  lat: number;
  lng: number;
  /** Assumed average road speed for the area, in km/h. */
  speedKmh: number;
}

export interface Ranked extends DemoFacility {
  rank: number;
  km: number;
  minutes: number;
}

const ROAD_FACTOR = 1.3; // straight line to road distance
const STATUS_PENALTY_MIN: Record<Status, number> = {
  available: 0,
  conditional: 10,
  limited: 15,
  full: 0,
  offline: 0,
};
const STALE_AFTER_MIN = 30;
const STALE_PENALTY_MIN = 10;

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Facilities that can take the case come first, ordered by travel time plus a
 * fixed penalty for restricted status and for old reports. Facilities that
 * cannot take it follow, nearest first, so the reader sees what was ruled out.
 */
export function rankFacilities(origin: Origin, facilities: DemoFacility[]): Ranked[] {
  return facilities
    .map((f) => {
      const km = distanceKm(origin, f) * ROAD_FACTOR;
      const minutes = Math.max(1, Math.round((km / origin.speedKmh) * 60));
      const stale = f.reportAgeMin > STALE_AFTER_MIN ? STALE_PENALTY_MIN : 0;
      return { f, km, minutes, score: minutes + STATUS_PENALTY_MIN[f.status] + stale };
    })
    .sort((a, b) => {
      if (a.f.canTake !== b.f.canTake) return a.f.canTake ? -1 : 1;
      return a.f.canTake ? a.score - b.score : a.km - b.km;
    })
    .map(({ f, km, minutes }, i) => ({ ...f, rank: i + 1, km: Math.round(km * 10) / 10, minutes }));
}

/** Nearer facilities that could not take the case: each is a likely turnaway. */
export function turnawaysAvoided(ranked: Ranked[], accepted: Ranked): number {
  return ranked.filter((f) => !f.canTake && f.km < accepted.km).length;
}
