import type { Metadata } from "next";
import { Holding } from "@/components/site/Holding";

export const metadata: Metadata = {
  title: "Funder brief coming · NoBed.ai",
  description: "The NoBed.ai funder brief will be published here.",
  robots: { index: false, follow: true },
};

export default function FundersPage() {
  return (
    <Holding
      image="ridge"
      title="The funder brief is coming."
      body="It will say what a pilot costs, who runs it and how the results are reported. Until then, the demo shows what is already built, on sample data."
    />
  );
}
