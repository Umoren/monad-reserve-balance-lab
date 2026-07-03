"use client";

import { useMemo, useState } from "react";

import { ExperimentCard } from "@/components/cards/ExperimentCard";
import { FilterBar, type FilterOption } from "@/components/research/FilterBar";
import { EmptyState } from "@/components/ui/empty-state";
import type { Experiment } from "@/lib/types";

const filters: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "Observed", value: "verified" },
  { label: "Needs follow-up", value: "partial" },
  { label: "Open", value: "open" },
  { label: "Has tx hash", value: "has-tx" }
];

export function ExperimentsCollection({ experiments }: { experiments: Experiment[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const visibleExperiments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return experiments.filter((experiment) => {
      const matchesFilter =
        activeFilter === "all" ||
        experiment.status === activeFilter ||
        (activeFilter === "has-tx" && experiment.transactionHashes.length > 0);
      const searchable = [
        experiment.title,
        experiment.question,
        experiment.hypothesis,
        experiment.setup,
        experiment.observedResult,
        experiment.status
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, experiments, query]);

  return (
    <section className="grid gap-5">
      <FilterBar
        activeFilter={activeFilter}
        filters={filters}
        onFilterChange={setActiveFilter}
        onQueryChange={setQuery}
        query={query}
        resultCount={visibleExperiments.length}
        totalCount={experiments.length}
      />
      {visibleExperiments.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleExperiments.map((experiment) => (
            <ExperimentCard experiment={experiment} key={experiment.id} />
          ))}
        </div>
      ) : (
        <EmptyState message="No tests match the current search and filters." />
      )}
    </section>
  );
}
