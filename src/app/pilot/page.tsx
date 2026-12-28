import type { Metadata } from "next";
import { Holding } from "@/components/site/Holding";

export const metadata: Metadata = {
  title: "Pilot plan coming · NoBed.ai",
  description: "The plan for a NoBed.ai hospital pilot in Ghana will be published here.",
  robots: { index: false, follow: true },
};

export default function PilotPage() {
  return (
    <Holding
      image="kath"
      title="The pilot plan is coming."
      body="It will say what a hospital gives, what it gets and how patient data is protected. Until then, the demo shows how a referral works, on sample data."
    />
  );
}
