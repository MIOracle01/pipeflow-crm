import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Deal } from "@/entities/deal";
import { isOverdue } from "@/entities/deal";
import { Avatar, Badge } from "@/shared/ui";
import { PriorityBadge } from "./PriorityBadge";
import { formatCurrency, formatDate } from "@/shared/lib/format";
import { useUiStore } from "@/stores/ui.store";
import { cn } from "@/shared/lib/cn";

export function DealCard({ deal }: { deal: Deal }) {
  const openDealDetail = useUiStore((state) => state.openDealDetail);
  const overdue = isOverdue(deal);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: deal.id,
    data: { stage: deal.stage },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => openDealDetail(deal.id)}
      className={cn(
        "cursor-grab rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] p-3.5 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing",
        isDragging && "opacity-40"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{deal.title}</p>
        <PriorityBadge priority={deal.priority} />
      </div>
      <p className="mt-1 text-xs text-[rgb(var(--color-text-muted))]">{deal.company}</p>

      {deal.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {deal.tags.map((tag) => (
            <Badge key={tag} tone="accent">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-semibold">{formatCurrency(deal.value)}</span>
        <Avatar name={deal.contactName} size="xs" />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className={cn(overdue ? "font-medium text-red-600" : "text-[rgb(var(--color-text-muted))]")}>
          {overdue ? "Overdue" : "Due"} {formatDate(deal.dueDate)}
        </span>
      </div>
    </div>
  );
}
