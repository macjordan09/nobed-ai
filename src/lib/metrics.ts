// What the pilot will measure. No baseline or target value has been agreed, so
// none is stored here: the interface has no field for one on purpose.
export interface PilotMetric {
  name: string;
  better: "up" | "down";
}

export const PILOT_METRICS: PilotMetric[] = [
  { name: "More referrals accepted", better: "up" },
  { name: "Less time to an acceptance", better: "down" },
  { name: "Fewer facilities contacted per referral", better: "down" },
  { name: "Fewer patients turned away on arrival", better: "down" },
  { name: "More shifts with a report on time", better: "up" },
  { name: "Lower cost per successful referral", better: "down" },
];
