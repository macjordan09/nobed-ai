import Image from "next/image";
import { IMAGES, type ImageKey } from "@/lib/images";
import { PILOT_METRICS } from "@/lib/metrics";

export const DEMO_LABEL = "Demo scenario: sample data, not live availability";

/** Docks under the header on every demo screen. */
export function SampleDataBar() {
  return <div className="nb-sample" role="note"><span>{DEMO_LABEL}</span></div>;
}

export function NotAPartner({ className = "" }: { className?: string }) {
  return <span className={`text-[13px] font-semibold ${className}`}>Illustrative profile — not a partner</span>;
}

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={up ? "M7 17 17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

/** Fixed frame around a manifest photo. The teal ground shows if it fails to load. */
export function Photo({ image, sizes, className = "", priority, children }: {
  image: ImageKey; sizes: string; className?: string; priority?: boolean; children?: React.ReactNode;
}) {
  const i = IMAGES[image];
  return (
    <div className={`nb-photo ${className}`}>
      <Image src={i.file} alt={i.alt} fill sizes={sizes} quality={68} priority={priority} style={{ objectPosition: i.focus }} />
      {children}
    </div>
  );
}

const ICU_SOURCE = "https://doi.org/10.1016/j.jcrc.2020.10.009";

/** 16 equal segments, one per region: 10 without an ICU bed, 6 with at least one. */
export function IcuDonut() {
  const seg = (i: number) => {
    const a = (n: number) => ((n * 22.5 - 90) * Math.PI) / 180;
    const p = (r: number, n: number) => `${(100 + r * Math.cos(a(n))).toFixed(2)} ${(100 + r * Math.sin(a(n))).toFixed(2)}`;
    return `M${p(92, i + 0.07)} A92 92 0 0 1 ${p(92, i + 0.93)} L${p(60, i + 0.9)} A60 60 0 0 0 ${p(60, i + 0.1)} Z`;
  };
  return (
    <figure className="nb-card">
      <h3>ICU beds across Ghana&apos;s 16 regions, 2020</h3>
      <div className="mt-5 grid items-center gap-6 sm:grid-cols-[200px_1fr]">
        <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[220px]" role="img" aria-label="Ring of 16 regions: 10 had no ICU beds, 6 had at least one. Siaw-Frimpong and others, 2021.">
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={seg(i)} fill={i < 10 ? "var(--red)" : "var(--black)"} />)}
          <text x="100" y="98" textAnchor="middle" fontSize="38" fontWeight="800" fill="var(--ink)" letterSpacing="-1.5">10/16</text>
          <text x="100" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">Siaw-Frimpong</text>
          <text x="100" y="129" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">et al., 2021</text>
        </svg>
        <ul className="grid gap-3 text-base">
          <li className="flex gap-3"><i className="mt-1 h-4 w-4 flex-none rounded" style={{ background: "var(--red)" }} /><b>10 regions had no ICU beds</b></li>
          <li className="flex gap-3"><i className="mt-1 h-4 w-4 flex-none rounded" style={{ background: "var(--black)" }} /><b>6 regions had at least one</b></li>
        </ul>
      </div>
      <figcaption className="nb-small mt-5">
        Source: <a className="nb-link" href={ICU_SOURCE}>Siaw-Frimpong et al., 2021</a>, counted when Ghana confirmed its first Covid-19 cases (<a className="nb-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8847958/">2022 review</a>).
      </figcaption>
    </figure>
  );
}

/** Names what will be measured. Shows no numbers, because none are agreed. */
export function PilotMetrics() {
  return (
    <div>
      <span className="nb-tag nb-tag--target">Targets — not results yet</span>
      <ul className="nb-measures">
        {PILOT_METRICS.map((m) => (
          <li key={m.name}>
            <span className={`nb-icon nb-t-${m.better === "up" ? "green" : "black"}`}>
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={m.better === "up" ? "M12 20V4M5 11l7-7 7 7" : "M12 4v16M5 13l7 7 7-7"} />
            </svg>
            </span>
            {m.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Emergency({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      <b>In a life-threatening emergency, call&nbsp;112&nbsp;first.</b> NoBed.ai is not emergency dispatch.
    </p>
  );
}
