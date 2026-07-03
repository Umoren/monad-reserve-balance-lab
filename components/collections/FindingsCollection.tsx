"use client";

import { useMemo, useState } from "react";

import { FindingCard } from "@/components/cards/FindingCard";
import { FilterBar, type FilterOption } from "@/components/research/FilterBar";
import { EmptyState } from "@/components/ui/empty-state";
import type { Finding } from "@/lib/types";

const filters: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "Observed", value: "verified" },
  { label: "Needs follow-up", value: "partial" },
  { label: "Open", value: "open" }
];

export function FindingsCollection({ findings }: { findings: Finding[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const visibleFindings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return findings.filter((finding) => {
      const matchesFilter = activeFilter === "all" || finding.status === activeFilter;
      const searchable = [
        finding.statement,
        finding.summary,
        finding.reasoning,
        finding.conclusion,
        finding.status
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, findings, query]);

  return (
    <section className="grid gap-5">
      <FilterBar
        activeFilter={activeFilter}
        filters={filters}
        onFilterChange={setActiveFilter}
        onQueryChange={setQuery}
        query={query}
        resultCount={visibleFindings.length}
        totalCount={findings.length}
      />
      {visibleFindings.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleFindings.map((finding) => (
            <FindingCard finding={finding} key={finding.id} />
          ))}
        </div>
      ) : (
        <EmptyState message="No findings match the current search and filters." />
      )}
    </section>
  );
}
