import type { Metadata } from "next";
import Link from "next/link";
import { PHOTO_SLOTS } from "@/lib/images";
import { SCENARIOS, rankScenario } from "@/lib/scenarios";
import { StatusPill } from "@/components/site/StatusPill";
import { AmbulanceArt, FamilyArt } from "@/components/site/art";
import { Arrow, Emergency, IcuDonut, NotAPartner, Photo, PilotMetrics } from "@/components/site/bits";

export const metadata: Metadata = {
  title: "NoBed.ai · No one should die looking for a hospital bed",
  description:
    "A working prototype of hospital referral coordination for Ghana. It shows which hospital can take a patient, counting oxygen, ICU, blood and staff. Runs on sample data.",
};

const PAPER = "https://reachalliance.org/wp-content/uploads/2024/03/No-bed-syndrome.pdf";
const CASE_2018 = "https://citinewsroom.com/2018/06/man-70-dies-after-7-hospitals-rejected-him-over-lack-of-beds/";

// `Art` shows whenever the matching photo slot in lib/images.ts is null.
const DOORS = [
  { slot: "families", title: "For families", href: "/demo", tone: "green", Art: FamilyArt },
  { slot: "hospitals", title: "For hospitals", href: "/capacity", tone: "tint", Art: FamilyArt },
  { slot: "ambulance", title: "For ambulances", href: "/demo?scenario=trauma-accra", tone: "black", Art: AmbulanceArt },
] as const;

const SHORT_NAME: Record<string, string> = { ridge: "Ridge Hospital", "37-military": "37 Military", "korle-bu": "Korle Bu" };

export default function HomePage() {
  const preview = rankScenario(SCENARIOS[0]).filter((f) => SHORT_NAME[f.id]);

  return (
    <main id="main" className="nb">
      <section className="nb-hero" aria-labelledby="h1">
        <div className="nb-wrap nb-hero__grid">
          <div className="self-center">
            <h1 id="h1">No one should die looking for a hospital bed.</h1>
            <p className="nb-hero__sub">
              NoBed.ai is a working prototype for Ghana. It shows which hospital can take a patient,
              counting the oxygen, ICU, blood and staff behind each bed.
            </p>
            <div className="nb-hero__cta">
              <Link href="/demo" className="nb-btn">
                See the 2-minute demo <Arrow />
              </Link>
              <Link href="/about" className="nb-btn nb-btn--line">
                Read the evidence
              </Link>
            </div>
            <div className="nb-hero__safe">
              <p>The software is real. The data is sample.</p>
              <Emergency className="mt-1" />
            </div>
          </div>
          {/* Photo slot: change PHOTO_SLOTS.hero in lib/images.ts to swap it. */}
          <Photo image={PHOTO_SLOTS.hero!} priority sizes="(min-width: 1024px) 70vw, 150vw" className="nb-hero__photo">
            <div className="nb-hero__card">
              <p className="text-[13px] font-semibold">Sample result: trauma in Accra</p>
              <ul className="mt-1">
                {preview.map((f) => (
                  <li key={f.id}>
                    {SHORT_NAME[f.id]}
                    <StatusPill status={f.status} />
                  </li>
                ))}
              </ul>
              <NotAPartner className="mt-1 block" />
            </div>
          </Photo>
        </div>
      </section>

      <section className="nb-sec !py-12 lg:!py-16" aria-labelledby="doors">
        <h2 id="doors" className="sr-only">Choose where to start</h2>
        <div className="nb-wrap nb-doors">
          {DOORS.map(({ slot, title, href, tone, Art }) => {
            const image = PHOTO_SLOTS[slot];
            return (
              <Link key={slot} href={href} className={`nb-door nb-t-${tone}`}>
                <span className="nb-door__pic">
                  {image ? <Photo image={image} sizes="(min-width: 1024px) 40vw, 80vw" /> : <Art />}
                </span>
                <h3>
                  {title} <Arrow />
                </h3>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="nb-sec nb-sec--red" aria-labelledby="story">
        <div className="nb-wrap nb-split">
          <div>
            <h2 id="story">Seven hospitals turned one patient away.</h2>
            <p className="nb-lead">
              In June 2018 a 70-year-old man reportedly died in his car at LEKMA Hospital in Accra, after
              seven hospitals said they had no bed.
            </p>
            <p className="nb-small mt-5">
              Source:{" "}
              <a className="nb-link inline-block py-3 -my-3" href={CASE_2018}>
                Citi Newsroom, June 2018
              </a>
            </p>
            <p className="mt-4">
              <Link className="nb-link nb-go" href="/about#cases">
                Read the four reported cases
              </Link>
            </p>
          </div>
          <ol className="nb-stops" aria-label="Seven hospitals with no bed, then the question of which one can help">
            {Array.from({ length: 7 }, (_, n) => (
              <li key={n}>No bed</li>
            ))}
            <li>?</li>
          </ol>
        </div>
      </section>

      <section className="nb-sec nb-sec--mist" aria-labelledby="evidence">
        <div className="nb-wrap nb-split nb-split--top">
          <div>
            <h2 id="evidence">Researchers named the missing link.</h2>
            <blockquote className="mt-6 text-xl font-bold leading-snug md:text-2xl">
              “Establish an integrated referral system that makes use of the Bed Bureau Unit&apos;s role to
              connect the various healthcare system referral levels.”
            </blockquote>
            <p className="nb-small mt-5">
              <a className="nb-link" href={PAPER}>
                Reach Alliance, The “No Bed Syndrome” in Ghanaian Tertiary Hospitals, February 2024
              </a>
              , page 18. University of Toronto and Ashesi University.
            </p>
          </div>
          <IcuDonut />
        </div>
      </section>

      <section className="nb-sec" aria-labelledby="demo">
        <div className="nb-wrap">
          <h2 id="demo">Three referrals to try yourself</h2>
          <div className="nb-grid nb-grid--3 mt-8">
            {SCENARIOS.map((s) => (
              <Link key={s.id} href={`/demo?scenario=${s.id}`} className={`nb-pick nb-t-${s.tone}`}>
                <Photo image={s.image} sizes="(min-width: 768px) 40vw, 92vw" className="!aspect-[4/3]" />
                <h3 className="nb-pick__body flex items-center justify-between gap-3">
                  {s.title} <Arrow />
                </h3>
              </Link>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/capacity" className="nb-link nb-go">
              Open the full capacity list
            </Link>
          </p>
        </div>
      </section>

      <section className="nb-sec nb-sec--black" aria-labelledby="pilot">
        <div className="nb-wrap nb-split">
          <h2 id="pilot">Next, a 90-day pilot with 3 to 5 facilities</h2>
          <ul className="nb-rows">
            <li>One 60-second update from each hospital, every shift</li>
            <li>On-site training and support from NoBed.ai</li>
            <li>A published report, whatever the result</li>
          </ul>
        </div>
      </section>

      <section className="nb-sec" aria-labelledby="measures">
        <div className="nb-wrap">
          <h2 id="measures" className="mb-6">What the pilot will measure</h2>
          <PilotMetrics />
        </div>
      </section>

      <section className="nb-sec nb-sec--mist" aria-labelledby="trust">
        <div className="nb-wrap">
          <h2 id="trust">Safety, data and AI</h2>
          <div className="nb-grid nb-grid--3 mt-8">
            <div className="nb-block nb-t-black">
              <h3>Call the receiving hospital before any transfer.</h3>
            </div>
            <div className="nb-block nb-t-green">
              <h3>No patient names. Each referral gets a generated code.</h3>
            </div>
            <div className="nb-block nb-t-tint">
              <h3>Rankings follow written rules. Forecasting is planned.</h3>
            </div>
          </div>
          <p className="mt-6">
            <Link href="/trust" className="nb-link nb-go">
              Read how it works and where it stops
            </Link>
          </p>
        </div>
      </section>

      <section className="nb-sec nb-sec--green" aria-labelledby="close">
        <div className="nb-wrap nb-split">
          <h2 id="close">Help Ghana end No Bed Syndrome.</h2>
          <div className="nb-hero__cta !mt-0 lg:justify-end">
            <Link href="/demo" className="nb-btn">
              See the 2-minute demo
            </Link>
            <Link href="/about" className="nb-btn nb-btn--line">
              Read the evidence
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
