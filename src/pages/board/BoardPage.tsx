import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { dealApi } from "@/entities/deal";
import { useBoardStore } from "@/stores/board.store";
import { KanbanBoard } from "@/widgets/kanban-board/KanbanBoard";
import { DealFilters } from "@/features/deal-filters/DealFilters";
import { DealDetailPanel } from "@/widgets/deal-detail-panel/DealDetailPanel";
import { CreateDealModal } from "@/features/create-deal/CreateDealModal";
import { Skeleton } from "@/shared/ui";

export function BoardPage() {
  const isSeeded = useBoardStore((state) => state.isSeeded);
  const seedDeals = useBoardStore((state) => state.seedDeals);

  const { data, isLoading } = useQuery({
    queryKey: ["initial-deals"],
    queryFn: () => dealApi.getDeals(),
    enabled: !isSeeded,
  });

  useEffect(() => {
    if (data && !isSeeded) seedDeals(data);
  }, [data, isSeeded, seedDeals]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] px-4 py-3 md:px-6">
        <DealFilters />
      </div>

      <div className="flex-1 overflow-x-auto px-4 py-4 md:px-6">
        {!isSeeded && isLoading ? (
          <div className="flex gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-96 w-72 shrink-0 rounded-xl" />
            ))}
          </div>
        ) : (
          <KanbanBoard />
        )}
      </div>

      <DealDetailPanel />
      <CreateDealModal />
    </div>
  );
}
