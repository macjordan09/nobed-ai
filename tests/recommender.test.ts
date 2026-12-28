import { test } from "node:test";
import assert from "node:assert/strict";
import { rankFacilities, turnawaysAvoided, type DemoFacility } from "../src/lib/recommender.ts";
import { SCENARIOS, clock, distance, driveTime, rankScenario, smsReply } from "../src/lib/scenarios.ts";

const origin = { lat: 5.55, lng: -0.2, speedKmh: 30 };
const make = (id: string, over: Partial<DemoFacility>): DemoFacility => ({
  id, name: id, lat: 5.56, lng: -0.2, status: "available", canTake: true, reason: "",
  reportAgeMin: 5, reporterRole: "", confidence: "High", ...over,
});

test("a nearer facility that cannot take the case never outranks one that can", () => {
  const r = rankFacilities(origin, [make("near", { canTake: false, status: "full" }), make("far", { lat: 5.7 })]);
  assert.deepEqual(r.map((f) => f.id), ["far", "near"]);
});

test("an old report loses to a fresh one at the same distance", () => {
  const r = rankFacilities(origin, [make("old", { reportAgeMin: 90 }), make("fresh", {})]);
  assert.equal(r[0].id, "fresh");
});

test("restricted status costs time, so an available facility at the same distance wins", () => {
  const r = rankFacilities(origin, [make("limited", { status: "limited" }), make("open", {})]);
  assert.equal(r[0].id, "open");
});

test("turnaways count only nearer facilities that could not take the case", () => {
  const r = rankFacilities(origin, [
    make("near-full", { canTake: false }), make("chosen", { lat: 5.6 }), make("far-full", { lat: 5.9, canTake: false }),
  ]);
  assert.equal(turnawaysAvoided(r, r[0]), 1);
});

for (const s of SCENARIOS) {
  test(`${s.id}: completable, and every decline leaves another option`, () => {
    const takers = rankScenario(s).filter((f) => f.canTake);
    assert.ok(takers.some((f) => !s.declines[f.id]), "someone must accept");
    for (const id of Object.keys(s.declines)) assert.ok(takers.some((f) => f.id === id), `${id} must be contactable`);
  });
}

test("the Kumasi scenario shows a decline first, then an acceptance", () => {
  const s = SCENARIOS.find((x) => x.id === "obstetric-kumasi")!;
  const takers = rankScenario(s).filter((f) => f.canTake);
  assert.ok(s.declines[takers[0].id]);
  assert.ok(!s.declines[takers[1].id]);
});

test("scenario clock wraps past midnight", () => {
  assert.equal(clock(1440 + 5), "00:05");
  assert.equal(clock(-10), "23:50");
  assert.equal(driveTime(172), "2 h 50 min");
  assert.equal(driveTime(119), "2 h");
  assert.equal(distance(5.8), "5.8 km");
  assert.equal(distance(167.9), "168 km");
});

test("text replies always carry the sample-data label and 112", () => {
  for (const q of ["trauma accra", "ICU Tamale", "nonsense"]) {
    assert.match(smsReply(q), /DEMO/);
    assert.match(smsReply(q), /112/);
  }
  assert.match(smsReply("trauma accra"), /Ridge/);
});
