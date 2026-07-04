import type { StageId } from "@/entities/pipeline";

export type DealPriority = "low" | "medium" | "high";

export interface Deal {
  id: string;
  title: string;
  company: string;
  contactName: string;
  contactEmail: string;
  value: number;
  stage: StageId;
  priority: DealPriority;
  tags: string[];
  notes: string;
  dueDate: string;
  createdAt: string;
  order: number;
}

export interface DealFiltersState {
  search: string;
  priorities: DealPriority[];
  tags: string[];
}
