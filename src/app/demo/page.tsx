import type { Metadata } from "next";
import { GuidedDemo } from "@/components/demo/GuidedDemo";
import { SampleDataBar } from "@/components/site/bits";
import { getScenario } from "@/lib/scenarios";

export const metadata: Metadata = {
  title: "Guided demo · NoBed.ai",
  description:
    "Walk through a simulated hospital referral in about 90 seconds: trauma in Accra, an obstetric emergency in Kumasi, or an ICU referral in the north. Sample data.",
};

export default function DemoPage({ searchParams }: { searchParams: { scenario?: string | string[] } }) {
  const raw = Array.isArray(searchParams.scenario) ? searchParams.scenario[0] : searchParams.scenario;
  const initial = getScenario(raw)?.id;
  return (
    <main id="main" className="nb">
      <SampleDataBar />
      <GuidedDemo key={initial ?? "pick"} initial={initial} />
    </main>
  );
}
