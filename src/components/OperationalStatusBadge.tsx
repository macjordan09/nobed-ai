import type { CapacityStatus } from "@/lib/operational";
import { StatusPill } from "@/components/site/StatusPill";

/** Operational status: shape + word + colour, the same pill everywhere. */
export function OperationalStatusBadge({ status, size = "md" }: { status: CapacityStatus; size?: "sm" | "md" | "lg" }) {
  return <StatusPill status={status} large={size === "lg"} />;
}
