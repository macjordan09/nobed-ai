import type { Metadata } from "next";
import { HOSPITALS } from "@/lib/operational";
import { HeroLive } from "@/components/landing/HeroLive";
import { EmergencyTimeline } from "@/components/landing/EmergencyTimeline";
import { CTASection } from "@/components/landing/CTASection";
import { StickyEmergencyBar } from "@/components/landing/StickyEmergencyBar";
import { Reveal } from "@/components/landing/Reveal";
import { ProductTour } from "@/components/landing/ProductTour";
import { FacilityExplorer } from "@/components/landing/FacilityExplorer";

export const metadata: Metadata = {
  title: "NoBed.ai · Hospital operational-capacity prototype for Ghana (demo)",
  description:
    "A working demo of a shared view of hospital operational capacity in Ghana — beds, ICU, oxygen, staff, imaging and theatre — built to help end No Bed Syndrome. An MVP running on sample data, not a live service.",
};

// How the full system is designed to work. Steps 1–3 are exercised in the demo
// on sample data; step 4 (referral confirmation + tracking) is planned, not built.
const HOW = [
  { n: 1, title: "Facilities report capacity", text: "Charge nurses or admins update beds, ICU, oxygen, staffing, imaging and theatre, from a dashboard or by SMS." },
  { n: 2, title: "Capacity is computed and dated", text: "Reports become a functional-capacity status, and how recently each was updated is shown, so you can judge how much to trust a number." },
  { n: 3, title: "People search by the care needed", text: "Search by location and the care actually needed, such as trauma, ICU or obstetrics, not just an empty bed. Reported capacity is still not a promise a facility will accept a given patient." },
  { n: 4, title: "Referrals, in the staff portals", text: "Behind sign-in, a referral can be created, a bed reserved at the destination, and each step logged, all on sample data. Live ambulance routing is not built yet." },
];

// Three trust principles, written for visitors. Icons are restrained line
// glyphs (no shields or seals); each principle is one clear idea.
const TRUST_PRINCIPLES = [
  {
    title: "Understand the data",
    body: "Every figure here is sample data. Each facility shows who would report it and how recently it was updated, so you can judge how much to trust a number at a glance.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5" />
        <path d="M12 7.6h.01" />
      </>
    ),
  },
  {
    title: "Confirm before transfer",
    body: "Reported capacity is not a guarantee of acceptance. A hospital can look open and still be unable to take a specific case, so always confirm with the receiving facility before moving a patient.",
    icon: (
      <>
        <path d="M4 7h11l-3-3M20 17H9l3 3" />
        <path d="M4 7l3 3M20 17l-3-3" />
      </>
    ),
  },
  {
    title: "Protect information",
    body: "Capacity updates are accepted only from a signed-in facility account, every change is written to an audit log, and referrals are keyed to a reference code the system generates, not a patient's name.",
    icon: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
];

// Real screens of the prototype, running on sample data.
const MODULES = [
  { title: "Capacity dashboard", text: "Operational status for every facility: beds, ICU, oxygen, staff, imaging, theatre.", href: "/capacity", img: "/showcase/capacity.png" },
  { title: "Ghana hospital map", text: "Facilities across the regions, coloured by functional-capacity status.", href: "/map", img: "/showcase/map.png" },
  { title: "SMS lookup (simulator)", text: "A text-message lookup for the nearest facilities, for feature phones. Shown in a simulator, with no live shortcode yet.", href: "/sms", img: "/showcase/sms.png" },
  { title: "Referral guidance", text: "Per-facility resource breakdown and service-specific acceptance, so you can see what a hospital can take.", href: "/capacity/korle-bu", img: "/showcase/capacity-detail.png" },
];

export default function HomePage() {
  return (
    <div className="-mb-6 pb-16 md:pb-0">
      {/* ───────────── 1 · HERO (human first, live map second) ───────────── */}
      <HeroLive />

      {/* ───────────── 2 · CRISIS ───────────── */}
      <Section>
        <SectionHead
          eyebrow="The crisis"
          eyebrowTone="red"
          title="The beds may exist. The visibility does not."
          sub="No Bed Syndrome is rarely a pure shortage. A bed only counts if the hospital can actually use it, with the oxygen, ICU, blood and staff to match. No one can see, in the moment, which facility can take the patient."
        />
        <div className="mt-8">
          <EmergencyTimeline />
        </div>
      </Section>

      {/* ───────────── 3 · HOW IT WORKS ───────────── */}
      <Section id="how-it-works" tint>
        <SectionHead
          eyebrow="How it works"
          title="How it's meant to work."
          sub="Steps 1–3 are in the public demo on sample data. Step 4 lives in the staff portals behind sign-in. Everything runs on sample data."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((s, idx) => (
            <Reveal key={s.n} delay={idx * 80}>
              <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green/10 text-base font-extrabold text-brand-green">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>
                <h3 className="mt-4 text-base font-bold tracking-tight text-brand-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────── 4 · PRODUCT (real screenshots) ───────────── */}
      <Section>
        <SectionHead
          eyebrow="See it working"
          title="The software is real. The data is sample."
          sub="These are real screens from the prototype, running on sample data. Pick a feature to preview it, or open it in the demo."
        />
        <Reveal className="mt-12">
          <ProductTour items={MODULES} />
        </Reveal>
      </Section>

      {/* ───────────── 5 · TRUST & SAFETY (editorial) ───────────── */}
      <Section tint>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Left: heading, intro, emergency guidance */}
          <Reveal>
            <SectionHead eyebrow="Trust & safety" title="Built to be trusted with the worst nights." align="left" />
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              A capacity view is only useful if people can believe it. Here is how to read what you
              see, and the limits we are honest about.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/70 p-4">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
              </svg>
              <p className="text-sm leading-relaxed text-red-800">
                <strong className="font-bold">In a life-threatening emergency, call 112 first.</strong>{" "}
                NoBed.ai helps you choose where to go. It is not emergency dispatch.
              </p>
            </div>
          </Reveal>

          {/* Right: three principles, hairline-divided */}
          <Reveal delay={100}>
            <ul className="divide-y divide-slate-200">
              {TRUST_PRINCIPLES.map((p) => (
                <li key={p.title} className="flex gap-5 py-7 first:pt-0 last:pb-0">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-brand-green" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {p.icon}
                  </svg>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-brand-ink">{p.title}</h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ───────────── 6 · SAMPLE FACILITIES (explorer) ───────────── */}
      <Section id="partners">
        <SectionHead
          eyebrow="Sample facilities across Ghana"
          title="Explore the hospital capacity demo."
          sub="Sample profiles of Ghanaian hospitals show how capacity information could support referral decisions. These are not participating partners, and the figures do not show current availability."
        />
        <Reveal className="mt-12">
          <FacilityExplorer facilities={HOSPITALS} />
        </Reveal>
      </Section>

      {/* ───────────── 7 · FINAL CTA ───────────── */}
      <CTASection />

      {/* Mobile sticky emergency bar */}
      <StickyEmergencyBar />
    </div>
  );
}

/* ── Local section helpers ─────────────────────────────────────────────── */
function Section({ children, id, tint }: { children: React.ReactNode; id?: string; tint?: boolean }) {
  if (tint) {
    return (
      <section id={id} className="full-bleed border-y border-slate-200/70 bg-slate-100/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className="mx-auto max-w-7xl py-16 sm:py-24">
      {children}
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  align = "center",
  eyebrowTone = "green",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  eyebrowTone?: "green" | "red";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={`inline-flex items-center gap-2 text-[13px] font-semibold ${eyebrowTone === "red" ? "text-brand-red" : "text-brand-green"}`}>
        <span className={`h-px w-6 ${eyebrowTone === "red" ? "bg-brand-red/50" : "bg-brand-green/50"}`} />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-[1.75rem] font-extrabold leading-[1.1] tracking-tightest text-brand-ink sm:text-4xl">{title}</h2>
      {sub && <p className={`mt-4 text-base leading-relaxed text-slate-600 sm:text-lg ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>{sub}</p>}
    </div>
  );
}
