import { create } from "zustand";
import type { DealPriority } from "@/entities/deal";

interface DealFiltersState {
  search: string;
  priorities: DealPriority[];
  tags: string[];
  setSearch: (search: string) => void;
  togglePriority: (priority: DealPriority) => void;
  toggleTag: (tag: string) => void;
  resetFilters: () => void;
}

export const useDealFiltersStore = create<DealFiltersState>((set) => ({
  search: "",
  priorities: [],
  tags: [],

  setSearch: (search) => set({ search }),

  togglePriority: (priority) =>
    set((state) => ({
      priorities: state.priorities.includes(priority)
        ? state.priorities.filter((p) => p !== priority)
        : [...state.priorities, priority],
    })),

  toggleTag: (tag) =>
    set((state) => ({
      tags: state.tags.includes(tag) ? state.tags.filter((t) => t !== tag) : [...state.tags, tag],
    })),

  resetFilters: () => set({ search: "", priorities: [], tags: [] }),
}));
