import type { Ranked } from "@/lib/recommender";
import { clock, distance, driveTime, type Scenario } from "@/lib/scenarios";
import type { ImageKey } from "@/lib/images";
import { StatusPill } from "@/components/site/StatusPill";
import { NotAPartner, Photo } from "@/components/site/bits";

const PHOTO: Record<string, ImageKey> = {
  "korle-bu": "korleBu",
  ridge: "ridge",
  ugmc: "ugmc",
  "komfo-anokye": "kath",
  tamale: "tamale",
};

export function FacilityResult({ f, scenario, selected, onSelect }: {
  f: Ranked;
  scenario: Scenario;
  selected: boolean;
  onSelect: () => void;
}) {
  const photo = PHOTO[f.id];
  return (
    <li className="nb-fac" data-on={selected}>
      <button type="button" className="nb-fac__sel" onClick={onSelect} aria-pressed={selected} disabled={!f.canTake}>
        <span className={`nb-rank ${f.canTake ? "" : "nb-rank--no"}`} aria-hidden>
          {f.canTake ? f.rank : "–"}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-extrabold leading-tight">{f.name}</span>
          <span className="mt-1 block text-[15px]">
            {distance(f.km)}, about {driveTime(f.minutes)} by road
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-2">
            <StatusPill status={f.status} />
            {!f.canTake && <span className="nb-tag" style={{ background: "#e3e7e4" }}>Cannot take this case</span>}
          </span>
        </span>
        {photo && (
          <Photo image={photo} sizes="72px" className="hidden h-[72px] w-[72px] flex-none !rounded-2xl sm:block" />
        )}
      </button>
      <div className="mt-3 border-t pt-3 text-[15px] leading-relaxed" style={{ borderColor: "var(--line)" }}>
        <p>
          <b>{f.canTake ? "Why this one: " : "Why not: "}</b>
          {f.reason}
        </p>
        {f.restricted && f.canTake && (
          <p className="mt-1">
            <b>Why restricted: </b>
            {f.restricted}
          </p>
        )}
        <p className="nb-small mt-2">
          Reported {clock(scenario.startMin - f.reportAgeMin)}{f.reportAgeMin >= 180 && ", over 3 hours old"}, {f.reporterRole.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}, {f.confidence.toLowerCase()} confidence
        </p>
        <NotAPartner className="mt-1 block" />
      </div>
    </li>
  );
}
