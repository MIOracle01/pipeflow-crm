import type { DealPriority } from "@/entities/deal";
import { Badge } from "@/shared/ui";

const PRIORITY_CONFIG: Record<DealPriority, { label: string; tone: "neutral" | "warning" | "danger" }> = {
  low: { label: "Low", tone: "neutral" },
  medium: { label: "Medium", tone: "warning" },
  high: { label: "High", tone: "danger" },
};

export function PriorityBadge({ priority }: { priority: DealPriority }) {
  const config = PRIORITY_CONFIG[priority];
  return <Badge tone={config.tone}>{config.label}</Badge>;
}
