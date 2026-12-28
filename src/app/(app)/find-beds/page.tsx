import { getHospitalViews } from "@/lib/hospitals";
import { MapView } from "@/components/MapView";
import { SampleDataBar } from "@/components/site/bits";

export const dynamic = "force-dynamic";

export default async function FindBedsPage() {
  const hospitals = await getHospitalViews();
  return (
    <div className="space-y-4">
      <SampleDataBar />
      <div className="rounded-xl border border-red-200 bg-red-50 p-4">
        <p className="text-sm font-semibold text-red-800">
          In a life-threatening emergency, call 112 immediately for an ambulance.
        </p>
        <p className="text-xs text-red-700">
          Use the filters to find the nearest facility with the bed type you need, then call ahead
          using the contact number on the pin.
        </p>
      </div>
      <h1 className="text-2xl font-bold">Bed search (demo)</h1>
      <p className="-mt-2 text-sm text-slate-600">
        A demo on sample data, not current hospital availability. It shows how the search would work.
      </p>
      <MapView hospitals={hospitals} />
    </div>
  );
}
