import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Deal } from "@/entities/deal";
import type { StageDefinition } from "@/entities/pipeline";
import { DealCard } from "@/widgets/deal-card/DealCard";
import { formatCompactCurrency } from "@/shared/lib/format";
import { useUiStore } from "@/stores/ui.store";
import { cn } from "@/shared/lib/cn";

interface KanbanColumnProps {
  stage: StageDefinition;
  deals: Deal[];
}

export function KanbanColumn({ stage, deals }: KanbanColumnProps) {
  const openCreateDeal = useUiStore((state) => state.openCreateDeal);
  const { setNodeRef, isOver } = useDroppable({ id: stage.id, data: { stage: stage.id } });

  const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);

  return (
    <div className="flex w-72 shrink-0 flex-col">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", stage.colorClass)} />
          <h3 className="text-sm font-semibold">{stage.title}</h3>
          <span className="text-xs text-[rgb(var(--color-text-muted))]">{deals.length}</span>
        </div>
        <button
          type="button"
          onClick={() => openCreateDeal(stage.id)}
          className="flex h-6 w-6 items-center justify-center rounded-md text-[rgb(var(--color-text-muted))] hover:bg-black/5"
          aria-label={`Add deal to ${stage.title}`}
        >
          +
        </button>
      </div>

      <p className="mb-2 px-1 text-xs text-[rgb(var(--color-text-muted))]">{formatCompactCurrency(totalValue)}</p>

      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-24 flex-1 flex-col gap-2.5 rounded-xl border border-transparent p-1.5 transition-colors",
          isOver && "border-dashed border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/5"
        )}
      >
        <SortableContext items={deals.map((d) => d.id)} strategy={verticalListSortingStrategy}>
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </SortableContext>

        {deals.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-[rgb(var(--color-border))] py-6 text-xs text-[rgb(var(--color-text-muted))]">
            Drop deals here
          </div>
        )}
      </div>
    </div>
  );
}
