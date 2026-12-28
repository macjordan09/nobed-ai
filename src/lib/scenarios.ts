import { rankFacilities, type DemoFacility, type Origin, type Ranked } from "./recommender.ts";

// Three guided scenarios. Everything here is written for the demo: statuses,
// report ages and replies are sample data. Named hospitals are illustrative
// profiles, not partners, and match the sample list at /capacity. Facilities
// marked "(fictional)" do not exist.

export interface Scenario {
  id: "trauma-accra" | "obstetric-kumasi" | "icu-north";
  title: string;
  care: string;
  careShort: string;
  /** SMS keywords that select this scenario. */
  sms: { care: string; place: string };
  place: string;
  urgency: string;
  needs: string[];
  situation: string;
  /** Scenario clock when the search starts, minutes after midnight. */
  startMin: number;
  origin: Origin;
  facilities: DemoFacility[];
  /** Simulated replies, keyed by facility id. Anything else accepts. */
  declines: Record<string, string>;
  tone: "green" | "black" | "tint";
  image: "ugmc" | "kath" | "tamale";
}

export const SCENARIOS: Scenario[] = [
  {
    id: "trauma-accra",
    title: "Trauma in Accra",
    care: "Trauma surgery",
    careShort: "trauma",
    sms: { care: "TRAUMA", place: "ACCRA" },
    place: "Kaneshie, Accra",
    urgency: "Immediate",
    needs: ["Theatre", "Blood", "CT imaging", "ICU"],
    situation: "An ambulance crew has an adult with serious injuries after a road crash.",
    startMin: 22 * 60 + 14,
    origin: { lat: 5.566, lng: -0.237, speedKmh: 25 },
    declines: {},
    tone: "green",
    image: "ugmc",
    facilities: [
      { id: "korle-bu", name: "Korle Bu Teaching Hospital", lat: 5.5366, lng: -0.2271, status: "conditional", canTake: false, reason: "Nearest, but the CT scanner is offline and the ICU is full.", restricted: "CT offline, ICU full. Medical and child emergencies only.", reportAgeMin: 4, reporterRole: "Charge nurse", confidence: "High" },
      { id: "ridge", name: "Greater Accra Regional Hospital (Ridge)", lat: 5.5641, lng: -0.1969, status: "available", canTake: true, reason: "Theatre open, blood in stock, CT online and 3 ICU beds free.", reportAgeMin: 6, reporterRole: "Hospital admin", confidence: "High" },
      { id: "37-military", name: "37 Military Hospital", lat: 5.5853, lng: -0.1869, status: "limited", canTake: true, reason: "Theatre and blood available, 2 emergency beds left.", restricted: "2 emergency beds left.", reportAgeMin: 18, reporterRole: "ED coordinator", confidence: "Medium" },
      { id: "ugmc", name: "University of Ghana Medical Centre", lat: 5.6505, lng: -0.1869, status: "available", canTake: true, reason: "All trauma services open, but a longer drive.", reportAgeMin: 12, reporterRole: "Charge nurse", confidence: "High" },
      { id: "lekma", name: "LEKMA Hospital", lat: 5.5872, lng: -0.1086, status: "offline", canTake: false, reason: "No recent report, so it is not recommended until someone confirms by phone.", restricted: "Last report is over 3 hours old.", reportAgeMin: 205, reporterRole: "System", confidence: "Low" },
    ],
  },
  {
    id: "obstetric-kumasi",
    title: "Obstetric emergency in Kumasi",
    care: "Emergency caesarean",
    careShort: "obstetrics",
    sms: { care: "OBSTETRIC", place: "KUMASI" },
    place: "Suame, Kumasi",
    urgency: "Within the hour",
    needs: ["Theatre", "Blood", "Incubator", "Oxygen"],
    situation: "A midwife at a health centre needs to refer a woman in obstructed labour.",
    startMin: 1 * 60 + 36,
    origin: { lat: 6.719, lng: -1.636, speedKmh: 25 },
    declines: { "komfo-anokye": "The only open theatre has just gone into use. Please redirect." },
    tone: "black",
    image: "kath",
    facilities: [
      { id: "kumasi-poly", name: "Suame polyclinic (fictional)", lat: 6.713, lng: -1.628, status: "conditional", canTake: false, reason: "Nearest, but it has no operating theatre.", restricted: "Normal deliveries only.", reportAgeMin: 9, reporterRole: "Midwife in charge", confidence: "High" },
      { id: "komfo-anokye", name: "Komfo Anokye Teaching Hospital", lat: 6.6975, lng: -1.6304, status: "limited", canTake: true, reason: "Obstetric team on site, one theatre open, blood available.", restricted: "Oxygen low, one theatre open.", reportAgeMin: 11, reporterRole: "ED coordinator", confidence: "Medium" },
      { id: "kumasi-district", name: "South Kumasi district hospital (fictional)", lat: 6.655, lng: -1.605, status: "available", canTake: true, reason: "Theatre free, blood and oxygen in stock, 2 incubators free.", reportAgeMin: 14, reporterRole: "Charge nurse", confidence: "High" },
      { id: "sunyani", name: "Sunyani Regional Hospital", lat: 7.3349, lng: -2.3268, status: "available", canTake: true, reason: "Can take the case, but it is several hours away by road.", reportAgeMin: 22, reporterRole: "Hospital admin", confidence: "High" },
    ],
  },
  {
    id: "icu-north",
    title: "ICU referral in the north",
    care: "Intensive care",
    careShort: "ICU",
    sms: { care: "ICU", place: "TAMALE" },
    place: "Savelugu, Northern Region",
    urgency: "Urgent, patient stabilised",
    needs: ["ICU bed", "Ventilator", "Oxygen"],
    situation: "A district hospital doctor needs a ventilated bed for a stabilised patient.",
    startMin: 19 * 60 + 5,
    origin: { lat: 9.624, lng: -0.828, speedKmh: 60 },
    declines: {},
    tone: "tint",
    image: "tamale",
    facilities: [
      { id: "tamale", name: "Tamale Teaching Hospital", lat: 9.4402, lng: -0.8393, status: "full", canTake: false, reason: "Nearest, but every ICU bed and ventilator is in use.", restricted: "Emergency department at capacity.", reportAgeMin: 8, reporterRole: "Charge nurse", confidence: "High" },
      { id: "bolgatanga", name: "Bolgatanga Regional Hospital", lat: 10.7853, lng: -0.8514, status: "limited", canTake: true, reason: "Nearest ICU bed with a ventilator and oxygen.", restricted: "1 ICU bed left.", reportAgeMin: 21, reporterRole: "Hospital admin", confidence: "Medium" },
      { id: "wa", name: "Wa Regional Hospital", lat: 10.0601, lng: -2.5057, status: "conditional", canTake: false, reason: "Beds are open, but no ventilator is free.", restricted: "No ventilator free.", reportAgeMin: 27, reporterRole: "Charge nurse", confidence: "Medium" },
      { id: "komfo-anokye", name: "Komfo Anokye Teaching Hospital", lat: 6.6975, lng: -1.6304, status: "limited", canTake: true, reason: "One ICU bed, but the drive is far longer.", restricted: "1 ICU bed, oxygen low.", reportAgeMin: 11, reporterRole: "ED coordinator", confidence: "Medium" },
    ],
  },
];

export function getScenario(id: string | null | undefined): Scenario | undefined {
  return SCENARIOS.find((s) => s.id === id);
}

export function rankScenario(s: Scenario): Ranked[] {
  return rankFacilities(s.origin, s.facilities);
}

/** Scenario clock, never the visitor's clock, so nothing reads as a live report. */
export function clock(min: number): string {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

// Both are estimates from an assumed road factor and speed, so they are rounded
// to what the estimate can support.
export function driveTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const rounded = Math.round(minutes / 10) * 10;
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function distance(km: number): string {
  return `${km < 10 ? km : Math.round(km)} km`;
}

/** The text-message version of the same ranking. */
export function smsReply(input: string): string {
  const text = input.trim().toUpperCase();
  const s = SCENARIOS.find((x) => text.includes(x.sms.care) && text.includes(x.sms.place));
  if (!s) {
    const known = SCENARIOS.map((x) => `${x.sms.care} ${x.sms.place}`).join(", ");
    return `DEMO. Not understood. Try: ${known}. Emergency? Call 112.`;
  }
  const lines = rankScenario(s)
    .filter((f) => f.canTake)
    .slice(0, 2)
    .map((f) => `${f.rank}. ${f.name}, ${distance(f.km)}, ${f.status}`);
  return `DEMO, SAMPLE DATA. ${s.sms.care} near ${s.place}: ${lines.join(". ")}. Call ahead to confirm. Emergency? Call 112.`;
}
