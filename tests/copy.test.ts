import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Guards the promises the public copy must keep. Plain text checks on source.
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : [],
  );
const files = walk("src").map((path) => ({ path, text: readFileSync(path, "utf8") }));
const hits = (re: RegExp) => files.filter((f) => re.test(f.text)).map((f) => f.path);

test("no Gmail address in the site", () => assert.deepEqual(hits(/@gmail\.com/i), []));
test("no founder location in the site", () => assert.deepEqual(hits(/based in canada/i), []));
test("no end-to-end tracking claim without 'planned'", () =>
  assert.deepEqual(hits(/tracked\s+end[\s-]to[\s-]end/i), []));
test("the unlicensed Cape Coast photo is gone", () => {
  assert.deepEqual(hits(/cape-coast\.jpg/), []);
  assert.equal(existsSync("public/hospitals/photos/cape-coast.jpg"), false);
});
test("no placeholder reaches the site", () => assert.deepEqual(hits(/TO CONFIRM/), []));
test("the pilot and funder pages are unlinked and not indexed until their facts are in", () => {
  assert.deepEqual(hits(/["'`]\/(pilot|funders)\b/), []);
  for (const p of ["pilot", "funders"]) {
    assert.match(readFileSync(`src/app/${p}/page.tsx`, "utf8"), /robots: \{ index: false/, p);
  }
});
test("every demo screen carries the sample-data bar", () => {
  for (const p of ["src/app/demo/page.tsx", "src/app/(app)/capacity/page.tsx", "src/app/(app)/capacity/[id]/page.tsx",
    "src/app/(app)/map/page.tsx", "src/app/(app)/find-beds/page.tsx", "src/app/(app)/sms/layout.tsx"]) {
    assert.match(readFileSync(p, "utf8"), /<SampleDataBar/, p);
  }
});
test("facility cards say they are not partners", () => {
  for (const p of ["src/components/OperationalCapacityCard.tsx", "src/components/demo/FacilityResult.tsx", "src/app/(app)/capacity/[id]/page.tsx"]) {
    assert.match(readFileSync(p, "utf8"), /<NotAPartner/, p);
  }
});
