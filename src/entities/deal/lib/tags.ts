import type { Deal } from "../model/types";

export function collectTags(deals: Deal[]): string[] {
  const set = new Set<string>();
  for (const deal of deals) {
    for (const tag of deal.tags) set.add(tag);
  }
  return Array.from(set).sort();
}

export function isOverdue(deal: Deal): boolean {
  if (deal.stage === "won" || deal.stage === "lost") return false;
  return new Date(deal.dueDate).getTime() < Date.now();
}

export interface DealFilterCriteria {
  search: string;
  priorities: Deal["priority"][];
  tags: string[];
}

export function applyDealFilters(deals: Deal[], criteria: DealFilterCriteria): Deal[] {
  let result = deals;

  if (criteria.search.trim()) {
    const query = criteria.search.trim().toLowerCase();
    result = result.filter(
      (deal) =>
        deal.title.toLowerCase().includes(query) ||
        deal.company.toLowerCase().includes(query) ||
        deal.contactName.toLowerCase().includes(query)
    );
  }

  if (criteria.priorities.length > 0) {
    result = result.filter((deal) => criteria.priorities.includes(deal.priority));
  }

  if (criteria.tags.length > 0) {
    result = result.filter((deal) => deal.tags.some((tag) => criteria.tags.includes(tag)));
  }

  return result;
}
