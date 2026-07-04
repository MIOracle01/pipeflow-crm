import type { DealPriority } from "@/entities/deal";
import { collectTags } from "@/entities/deal";
import { Input, Badge } from "@/shared/ui";
import { useDealFiltersStore } from "@/stores/deal-filters.store";
import { useBoardStore } from "@/stores/board.store";
import { cn } from "@/shared/lib/cn";

const PRIORITIES: DealPriority[] = ["low", "medium", "high"];

export function DealFilters() {
  const deals = useBoardStore((state) => state.deals);
  const search = useDealFiltersStore((state) => state.search);
  const priorities = useDealFiltersStore((state) => state.priorities);
  const tags = useDealFiltersStore((state) => state.tags);
  const setSearch = useDealFiltersStore((state) => state.setSearch);
  const togglePriority = useDealFiltersStore((state) => state.togglePriority);
  const toggleTag = useDealFiltersStore((state) => state.toggleTag);
  const resetFilters = useDealFiltersStore((state) => state.resetFilters);

  const availableTags = collectTags(deals);
  const hasActiveFilters = search || priorities.length > 0 || tags.length > 0;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="w-48">
        <Input placeholder="Search deals..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {PRIORITIES.map((priority) => (
        <button
          key={priority}
          type="button"
          onClick={() => togglePriority(priority)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
            priorities.includes(priority)
              ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))]"
              : "border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] hover:bg-black/5"
          )}
        >
          {priority}
        </button>
      ))}

      {availableTags.map((tag) => (
        <button key={tag} type="button" onClick={() => toggleTag(tag)}>
          <Badge tone={tags.includes(tag) ? "accent" : "neutral"} className="cursor-pointer">
            {tag}
          </Badge>
        </button>
      ))}

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-medium text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]"
        >
          Clear
        </button>
      )}
    </div>
  );
}
