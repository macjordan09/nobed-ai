import Link from "next/link";
import type { Metadata } from "next";
import { HOSPITALS, ALL_STATUSES } from "@/lib/operational";
import { CapacityDashboard } from "@/components/CapacityDashboard";
import { OperationalStatusBadge } from "@/components/OperationalStatusBadge";
import { SampleDataBar } from "@/components/site/bits";

export const metadata: Metadata = {
  title: "Operational Capacity (demo) · noBed.ai",
  description:
    "A demo of hospital operational capacity across Ghana on sample data: beds, ICU, oxygen, staffing, imaging, blood bank and service-specific acceptance. Whether a hospital can accept a patient depends on logistics, not just beds.",
};

export default function CapacityPage() {
  return (
    <div>
      <SampleDataBar />
    <div className="py-8">
      {/* Intro / positioning */}
      <div className="max-w-3xl">
        <h1 className="text-3xl font-black tracking-tight text-brand-ink sm:text-4xl">
          A bed is only real if the hospital can actually use it.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          NoBed.ai is an <strong>operational capacity</strong> platform, not a
          bed counter. A facility can have empty beds and still be unable to admit a patient
          because oxygen is low, the ICU is full, there&apos;s no surgeon on call, the CT scanner
          is down, or nursing coverage is stretched. Whether a hospital can accept a patient
          depends on <strong>logistics, staffing, supplies and service availability</strong>,
          so that&apos;s what we show.
        </p>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
        {ALL_STATUSES.map((s) => {
          return (
            <span key={s} className="inline-flex items-center gap-2 text-sm">
              <OperationalStatusBadge status={s} />
              <span className="text-slate-600">{LEGEND[s]}</span>
            </span>
          );
        })}
      </div>

      {/* Dashboard */}
      <div className="mt-8">
        <CapacityDashboard hospitals={HOSPITALS} />
      </div>

      {/* Honest demo note */}
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-slate-600">
        Sample data for five Ghanaian hospitals, shown to illustrate the platform.
        These figures are not live reports, and the hospitals are not participating partners. In a
        real emergency, still call <strong>112</strong> (National Ambulance Service).{" "}
        <Link href="/find-beds" className="text-brand-green hover:underline">
          Bed-level view →
        </Link>
      </p>
    </div>
    </div>
  );
}

const LEGEND: Record<string, string> = {
  available: "open across services",
  conditional: "accepting some services, not others",
  limited: "reduced, call ahead",
  full: "saturated / diverting",
  offline: "no recent update, verify by phone",
};
