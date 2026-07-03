"use client";

import { Search, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

export interface FilterOption {
  label: string;
  value: string;
}

export function FilterBar({
  filters,
  activeFilter,
  onFilterChange,
  query,
  onQueryChange,
  resultCount,
  totalCount
}: {
  filters: FilterOption[];
  activeFilter: string;
  onFilterChange: (value: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}) {
  const isFiltered = activeFilter !== "all" || query.trim().length > 0;

  return (
    <div className="grid gap-3 rounded-lg border border-border bg-card/70 p-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="w-full sm:max-w-64">
          <Select onValueChange={onFilterChange} value={activeFilter}>
            <SelectTrigger aria-label="Filter results">
              <SelectValue placeholder="Filter results" />
            </SelectTrigger>
            <SelectContent>
              {filters.map((filter) => (
                <SelectItem key={filter.value} value={filter.value}>
                  {filter.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              key={filter.value}
              onClick={() => onFilterChange(filter.value)}
              type="button"
            >
              <Badge variant={activeFilter === filter.value ? "default" : "outline"}>
                {filter.label}
              </Badge>
            </button>
          ))}
        </div>
        <div className="relative w-full lg:ml-auto lg:max-w-sm">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={16}
          />
          <Input
            className="pl-9"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search"
            type="search"
            value={query}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono-ui text-xs text-muted-foreground">
          Showing {resultCount} of {totalCount}
        </p>
        {isFiltered ? (
          <Button
            onClick={() => {
              onFilterChange("all");
              onQueryChange("");
            }}
            size="sm"
            type="button"
            variant="ghost"
          >
            <X size={14} />
            Reset
          </Button>
        ) : null}
      </div>
    </div>
  );
}
