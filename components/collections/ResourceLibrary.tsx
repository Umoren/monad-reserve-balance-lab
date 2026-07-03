"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ResourceCard } from "@/components/cards/ResourceCard";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterBar, type FilterOption } from "@/components/research/FilterBar";
import type { Resource } from "@/lib/types";

const filters: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "Official docs", value: "official-doc" },
  { label: "Specification", value: "specification" },
  { label: "Formal proof", value: "formal-proof" },
  { label: "Repository notes", value: "repo-doc" },
  { label: "Source code", value: "source-code" },
  { label: "Test", value: "test" },
  { label: "Script", value: "script" },
  { label: "Observed", value: "verified" },
  { label: "Needs follow-up", value: "partial" },
  { label: "Open", value: "open" }
];

export function ResourceLibrary({
  resources
}: {
  resources: Resource[];
}) {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState(searchParams.get("query") ?? "");

  const visibleResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesFilter =
        activeFilter === "all" ||
        resource.sourceType === activeFilter ||
        resource.status === activeFilter ||
        resource.tags.includes(activeFilter);
      const searchable = [
        resource.title,
        resource.summary,
        resource.whyItMatters,
        resource.sourceType,
        resource.status,
        ...resource.tags
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, query, resources]);

  return (
    <section className="grid gap-5">
      <FilterBar
        activeFilter={activeFilter}
        filters={filters}
        onFilterChange={setActiveFilter}
        onQueryChange={setQuery}
        query={query}
        resultCount={visibleResources.length}
        totalCount={resources.length}
      />
      {visibleResources.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <EmptyState message="No resources match the current search and filters." />
      )}
    </section>
  );
}
