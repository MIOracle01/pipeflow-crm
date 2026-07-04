import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { PIPELINE_STAGES, type StageId } from "@/entities/pipeline";
import { applyDealFilters } from "@/entities/deal";
import { useBoardStore } from "@/stores/board.store";
import { useDealFiltersStore } from "@/stores/deal-filters.store";
import { KanbanColumn } from "@/widgets/kanban-column/KanbanColumn";
import { DealCard } from "@/widgets/deal-card/DealCard";

export function KanbanBoard() {
  const deals = useBoardStore((state) => state.deals);
  const moveDeal = useBoardStore((state) => state.moveDeal);
  const search = useDealFiltersStore((state) => state.search);
  const priorities = useDealFiltersStore((state) => state.priorities);
  const tags = useDealFiltersStore((state) => state.tags);

  const [activeDealId, setActiveDealId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const filteredDeals = applyDealFilters(deals, { search, priorities, tags });
  const activeDeal = deals.find((d) => d.id === activeDealId) ?? null;

  function dealsForStage(stageId: StageId) {
    return filteredDeals.filter((deal) => deal.stage === stageId).sort((a, b) => a.order - b.order);
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveDealId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveDealId(null);
    const { active, over } = event;
    if (!over) return;

    const activeDeal = deals.find((d) => d.id === active.id);
    if (!activeDeal) return;

    const overStage = (over.data.current?.stage as StageId | undefined) ?? activeDeal.stage;
    const overDeals = deals
      .filter((d) => d.stage === overStage && d.id !== activeDeal.id)
      .sort((a, b) => a.order - b.order);

    const overIndex = overDeals.findIndex((d) => d.id === over.id);
    const targetIndex = overIndex === -1 ? overDeals.length : overIndex;

    moveDeal(activeDeal.id, overStage, targetIndex);
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_STAGES.map((stage) => (
          <KanbanColumn key={stage.id} stage={stage} deals={dealsForStage(stage.id)} />
        ))}
      </div>

      <DragOverlay>{activeDeal ? <DealCard deal={activeDeal} /> : null}</DragOverlay>
    </DndContext>
  );
}
