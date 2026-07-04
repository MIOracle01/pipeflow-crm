import { useBoardStore } from "@/stores/board.store";
import { useUiStore } from "@/stores/ui.store";
import { DealEditor } from "@/features/deal-editor/DealEditor";
import { stageById } from "@/entities/pipeline";
import { formatDate } from "@/shared/lib/format";

export function DealDetailPanel() {
  const selectedDealId = useUiStore((state) => state.selectedDealId);
  const closeDealDetail = useUiStore((state) => state.closeDealDetail);
  const deal = useBoardStore((state) => state.deals.find((d) => d.id === selectedDealId));

  if (!selectedDealId || !deal) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close panel"
        onClick={closeDealDetail}
        className="absolute inset-0 bg-black/30"
      />
      <div className="relative flex h-full w-full max-w-md flex-col overflow-y-auto bg-[rgb(var(--color-surface))] p-6 shadow-xl">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-[rgb(var(--color-text-muted))]">
            {stageById(deal.stage).title}
          </span>
          <button
            type="button"
            onClick={closeDealDetail}
            className="text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <h2 className="mb-1 text-lg font-semibold">{deal.title}</h2>
        <p className="mb-6 text-xs text-[rgb(var(--color-text-muted))]">
          Created {formatDate(deal.createdAt)}
        </p>

        <DealEditor deal={deal} onClose={closeDealDetail} />
      </div>
    </div>
  );
}
