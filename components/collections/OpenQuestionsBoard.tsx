"use client";

import { useMemo, useState } from "react";

import { OpenQuestionCard } from "@/components/cards/OpenQuestionCard";
import { FilterBar, type FilterOption } from "@/components/research/FilterBar";
import { EmptyState } from "@/components/ui/empty-state";
import type { OpenQuestion } from "@/lib/types";

const filters: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "Open", value: "open" },
  { label: "Needs follow-up", value: "partial" },
  { label: "Resolved", value: "resolved" },
  { label: "Has test", value: "has-experiment" }
];

export function OpenQuestionsBoard({ questions }: { questions: OpenQuestion[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const visibleQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return questions.filter((question) => {
      const matchesFilter =
        activeFilter === "all" ||
        question.status === activeFilter ||
        (activeFilter === "has-experiment" && question.relatedExperiments.length > 0);
      const searchable = [
        question.question,
        question.whyItMatters,
        question.currentStatus,
        question.status,
        ...question.missingEvidence
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, query, questions]);

  return (
    <section className="grid gap-5">
      <FilterBar
        activeFilter={activeFilter}
        filters={filters}
        onFilterChange={setActiveFilter}
        onQueryChange={setQuery}
        query={query}
        resultCount={visibleQuestions.length}
        totalCount={questions.length}
      />
      {visibleQuestions.length > 0 ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {visibleQuestions.map((question) => (
            <OpenQuestionCard key={question.id} question={question} />
          ))}
        </div>
      ) : (
        <EmptyState message="No open questions match the current search and filters." />
      )}
    </section>
  );
}
