import type { Metadata } from "next";
import Link from "next/link";
import { ALL_STATUSES } from "@/lib/operational";
import { SCENARIOS, rankScenario } from "@/lib/scenarios";
import { StatusPill } from "@/components/site/StatusPill";
import { NotAPartner, Photo } from "@/components/site/bits";

export const metadata: Metadata = {
  title: "Safety, data and AI · NoBed.ai",
  description:
    "What NoBed.ai can and cannot tell you, how it handles data, and how its rankings work. What is built, what is in the demo and what is planned.",
};

const STATUS_MEANING = {
  available: "Open across its main services.",
  conditional: "Accepts some kinds of case and not others.",
  limited: "Open, with something running low. Call ahead.",
  full: "Cannot take more patients now.",
  offline: "No recent report. Call to find out.",
} as const;

const LEDGER: { tone: "deep" | "tint" | "white"; label: string; items: string[] }[] = [
  {
    tone: "deep",
    label: "Built",
    items: [
      "Capacity reports that count oxygen, ventilators and incubators, as well as beds",
      "Staff accounts with roles and permissions",
      "Referrals that hold a bed when accepted",
      "A log of sign-ins, capacity changes and referrals",
    ],
  },
  {
    tone: "tint",
    label: "In the demo only",
    items: [
      "All hospital figures, which are sample data",
      "The guided scenarios and their replies",
      "The SMS simulator, with no live short code",
    ],
  },
  {
    tone: "white",
    label: "Planned",
    items: [
      "Capacity forecasting",
      "Live SMS short code",
      "Live ambulance routing and transfer tracking",
      "Links to hospital record systems",
      "Local languages",
    ],
  },
];

export default function TrustPage() {
  const top = rankScenario(SCENARIOS[0])[0];
  return (
    <main id="main" className="nb">
      <section className="nb-hero" aria-labelledby="h1">
        <div className="nb-wrap grid gap-8 py-6 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:py-14">
          <div>
            <h1 id="h1" className="!text-[clamp(2.2rem,1.2rem+3.9vw,4.2rem)]">
              Safety, data and AI: what we do and where we stop
            </h1>
          </div>
          <div className="rounded-[28px] p-6 text-white" style={{ background: "var(--red)" }}>
            <p className="text-xl font-extrabold leading-snug">In a life-threatening emergency, call&nbsp;112&nbsp;first.</p>
            <p className="mt-2 text-lg leading-relaxed">NoBed.ai is not emergency dispatch and does not give medical advice.</p>
          </div>
        </div>
      </section>

      <section className="nb-sec" aria-labelledby="clinical">
        <div className="nb-wrap">
          <h2 id="clinical">
            Limits on clinical use
          </h2>
          <div className="nb-grid nb-grid--3 mt-8">
            <div className="nb-block nb-t-black">
              <h3>Call the receiving hospital before moving a patient, whatever the screen says.</h3>
            </div>
            <div className="nb-block nb-t-green">
              <h3>The ranking suggests where to ask first. Clinicians decide what is safe.</h3>
            </div>
            <div className="nb-block nb-t-tint">
              <h3>Every report shows its age, who made it and how sure they were.</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="nb-sec nb-sec--mist" aria-labelledby="status">
        <div className="nb-wrap">
          <h2 id="status">Five statuses, each with its own shape</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ALL_STATUSES.map((s) => (
              <div key={s}>
                <dt><StatusPill status={s} large /></dt>
                <dd className="mt-3 text-lg leading-snug">{STATUS_MEANING[s]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="nb-sec nb-sec--black" aria-labelledby="ai">
        <div className="nb-wrap nb-split nb-split--top">
          <div>
            <h2 id="ai">
              How the recommender works
            </h2>
            <p className="nb-lead">
              Written rules, with no machine learning. Anyone can check a result by hand.
            </p>
            <ol className="mt-6 grid gap-4 text-lg leading-relaxed">
              <li><b>1. Can it treat this?</b> Hospitals without the care needed drop below every hospital that has it.</li>
              <li><b>2. How far is it?</b> Estimated road time at an assumed average speed.</li>
              <li><b>3. Is it stretched?</b> Conditional adds 10 minutes to the score and Limited adds 15.</li>
              <li><b>4. How old is the report?</b> Over 30 minutes adds another 10.</li>
            </ol>
          </div>
          <div className="grid gap-4">
            <div className="nb-card">
              <span className="nb-tag nb-tag--demo">Sample result</span>
              <h3 className="mt-4 !text-2xl">1. {top.name}</h3>
              <p>
                About {top.minutes} minutes away. {top.reason} Report {top.reportAgeMin} minutes old.
              </p>
              <NotAPartner className="mt-3 block" />
            </div>
            <div className="nb-card">
              <span className="nb-tag nb-tag--planned">Planned</span>
              <h3 className="mt-4 !text-2xl">Capacity forecasting</h3>
              <p>
                It needs real reports to learn from, so it comes after the pilot starts. Modelled values will be
                labelled apart from staff reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="nb-sec" aria-labelledby="data">
        <div className="nb-wrap nb-split nb-split--top">
          <div>
            <h2 id="data">
              Data protection, done and to do
            </h2>
            <p className="nb-lead">
              A pilot would fall under Ghana&apos;s Data Protection Act, 2012 (Act 843). We make no claim of
              compliance until the open items here are closed.
            </p>
            <Photo image="ugmc" sizes="(min-width: 1024px) 46vw, 92vw" className="mt-8 aspect-[16/9]" />
          </div>
          <div className="grid gap-4">
            <div className="nb-card">
              <span className="nb-tag nb-tag--built">Built</span>
              <ul className="mt-4 grid gap-3 text-lg leading-relaxed">
                <li>No field for a patient&apos;s name. The system makes a reference code for each referral.</li>
                <li>Roles decide who can see and change what, checked on every write.</li>
                <li>Sign-ins, capacity changes and referrals go to an audit log.</li>
              </ul>
            </div>
            <div className="nb-card">
              <span className="nb-tag nb-tag--planned">Open before launch</span>
              <ul className="mt-4 grid gap-3 text-lg leading-relaxed">
                <li>The notes field is free text, so a name could be typed into it.</li>
                <li>
                  Before launch we will publish:
                  <ul className="mt-2 grid list-disc gap-2 pl-5">
                    <li>who is responsible for the data, and their registration</li>
                    <li>our data protection policy, and how long records are kept</li>
                    <li>where the data is hosted</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="nb-sec nb-sec--mist" aria-labelledby="ledger">
        <div className="nb-wrap">
          <h2 id="ledger">
            Built, in the demo, and planned
          </h2>
          <div className="nb-grid nb-grid--3 mt-8">
            {LEDGER.map((c) => (
              <div key={c.tone} className={`nb-block nb-t-${c.tone}`}>
                <h3>{c.label}</h3>
                <ul className="mt-5 grid list-disc gap-3 pl-5 leading-relaxed">
                  {c.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8"><Link href="/demo" className="nb-btn">See the 2-minute demo</Link></p>
        </div>
      </section>
    </main>
  );
}
