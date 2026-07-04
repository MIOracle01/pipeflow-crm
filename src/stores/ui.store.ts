import { create } from "zustand";

interface UiState {
  selectedDealId: string | null;
  isCreateDealOpen: boolean;
  createDealStage: string | null;
  openDealDetail: (dealId: string) => void;
  closeDealDetail: () => void;
  openCreateDeal: (stage: string) => void;
  closeCreateDeal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  selectedDealId: null,
  isCreateDealOpen: false,
  createDealStage: null,

  openDealDetail: (dealId) => set({ selectedDealId: dealId }),
  closeDealDetail: () => set({ selectedDealId: null }),

  openCreateDeal: (stage) => set({ isCreateDealOpen: true, createDealStage: stage }),
  closeCreateDeal: () => set({ isCreateDealOpen: false, createDealStage: null }),
}));
