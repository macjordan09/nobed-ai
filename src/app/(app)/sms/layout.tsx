import { SampleDataBar } from "@/components/site/bits";

export default function SmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <SampleDataBar />
      {children}
    </div>
  );
}
