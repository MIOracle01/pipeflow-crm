import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Deal, DealPriority } from "@/entities/deal";
import type { StageId } from "@/entities/pipeline";

interface NewDealInput {
  title: string;
  company: string;
  contactName: string;
  contactEmail: string;
  value: number;
  priority: DealPriority;
  stage: StageId;
  dueDate: string;
}

interface BoardState {
  deals: Deal[];
  isSeeded: boolean;
  seedDeals: (deals: Deal[]) => void;
  moveDeal: (dealId: string, targetStage: StageId, targetIndex: number) => void;
  updateDeal: (dealId: string, patch: Partial<Deal>) => void;
  addDeal: (input: NewDealInput) => string;
  removeDeal: (dealId: string) => void;
}

function reindexStage(deals: Deal[], stage: StageId): Deal[] {
  const inStage = deals.filter((d) => d.stage === stage).sort((a, b) => a.order - b.order);
  const others = deals.filter((d) => d.stage !== stage);
  const reindexed = inStage.map((deal, index) => ({ ...deal, order: index }));
  return [...others, ...reindexed];
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set, get) => ({
      deals: [],
      isSeeded: false,

      seedDeals: (deals) => {
        if (get().isSeeded) return;
        set({ deals, isSeeded: true });
      },

      moveDeal: (dealId, targetStage, targetIndex) =>
        set((state) => {
          const deal = state.deals.find((d) => d.id === dealId);
          if (!deal) return state;

          const withoutMoved = state.deals.filter((d) => d.id !== dealId);
          const targetStageDeals = withoutMoved
            .filter((d) => d.stage === targetStage)
            .sort((a, b) => a.order - b.order);

          const clampedIndex = Math.max(0, Math.min(targetIndex, targetStageDeals.length));
          targetStageDeals.splice(clampedIndex, 0, { ...deal, stage: targetStage });

          const rest = withoutMoved.filter((d) => d.stage !== targetStage);
          const reindexedTarget = targetStageDeals.map((d, index) => ({ ...d, order: index }));

          return { deals: [...rest, ...reindexedTarget] };
        }),

      updateDeal: (dealId, patch) =>
        set((state) => ({
          deals: state.deals.map((deal) => (deal.id === dealId ? { ...deal, ...patch } : deal)),
        })),

      addDeal: (input) => {
        const id = `deal-${Date.now().toString(36)}`;
        set((state) => {
          const stageDeals = state.deals.filter((d) => d.stage === input.stage);
          const newDeal: Deal = {
            id,
            title: input.title,
            company: input.company,
            contactName: input.contactName,
            contactEmail: input.contactEmail,
            value: input.value,
            stage: input.stage,
            priority: input.priority,
            tags: [],
            notes: "",
            dueDate: input.dueDate,
            createdAt: new Date().toISOString(),
            order: stageDeals.length,
          };
          return { deals: [...state.deals, newDeal] };
        });
        return id;
      },

      removeDeal: (dealId) =>
        set((state) => {
          const deal = state.deals.find((d) => d.id === dealId);
          if (!deal) return state;
          const remaining = state.deals.filter((d) => d.id !== dealId);
          return { deals: reindexStage(remaining, deal.stage) };
        }),
    }),
    { name: "pipeflow-board" }
  )
);
