"use client";

import {
  BookOpen,
  Command,
  CornerDownLeft,
  FileText,
  FlaskConical,
  HelpCircle,
  Search,
  X
} from "lucide-react";
import { useRouter } from "next/navigation";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import type { SearchEntry, SearchEntryType } from "@/lib/search";
import { cn } from "@/lib/utils";

const MAX_RESULTS = 12;

const typeLabels: Record<SearchEntryType, string> = {
  lesson: "Lessons",
  source: "Sources",
  finding: "Findings",
  test: "Tests",
  question: "Questions"
};

const typeOrder: SearchEntryType[] = ["lesson", "source", "finding", "test", "question"];

const suggestedQueries = [
  "Foundry vs Testnet",
  "sender sponsor",
  "below reserve",
  "EIP-7702",
  "dippedIntoReserve"
];

const conceptAliases: Record<string, string[]> = {
  foundry: ["forge", "local simulation", "monad foundry", "testnet divergence", "tooling"],
  sponsor: ["sender", "authority", "relayer", "gas payer", "eip-7702"],
  sender: ["sponsor", "authority", "gas payer", "transaction from"],
  reserve: ["10 mon", "threshold", "dippedintoreserve", "balance floor"],
  balance: ["reserve", "10 mon", "threshold", "account balance"],
  boundary: ["exact 10", "below 10", "threshold", "minus 1 wei"],
  wallet: ["erc-4337", "bundler", "paymaster", "metamask", "account abstraction"],
  bundler: ["erc-4337", "paymaster", "wallet", "sponsor"],
  semantic: ["meaning", "concept", "explain", "model"],
  proof: ["formal", "specification", "algorithm", "assurance"],
  mip4: ["mip-4", "dippedintoreserve", "precompile", "reserve introspection"],
  "mip-4": ["mip4", "dippedintoreserve", "precompile", "reserve introspection"]
};

interface SearchResult {
  entry: SearchEntry;
  score: number;
  snippet: string;
}

export function SearchDialog({
  entries,
  onClose
}: {
  entries: SearchEntry[];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => searchEntries(entries, query), [entries, query]);
  const flatResults = results.flatMap((group) => group.results);

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function closeSearch() {
    setQuery("");
    setActiveIndex(0);
    setPendingHref(null);
    onClose();
  }

  function openResult(result: SearchResult | undefined) {
    if (!result || pendingHref) {
      return;
    }

    setPendingHref(result.entry.href);
    startTransition(() => {
      router.push(result.entry.href);
      closeSearch();
    });
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeSearch();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        flatResults.length === 0 ? 0 : Math.min(index + 1, flatResults.length - 1)
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      openResult(flatResults[activeIndex]);
    }
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[1000] min-h-screen overflow-y-auto bg-background/90 px-3 py-20 backdrop-blur-md sm:px-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeSearch();
        }
      }}
      role="dialog"
    >
      <div className="mx-auto grid max-h-[min(720px,calc(100vh-7rem))] max-w-2xl overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border bg-popover px-4">
          <Search className="text-muted-foreground" size={18} />
          <input
            aria-label="Search Monad Reserve Balance Lab"
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search concepts, sources, findings, tests..."
            ref={inputRef}
            type="search"
            value={query}
          />
          <Badge className="hidden sm:inline-flex" variant="muted">
            keyword + concept
          </Badge>
          <button
            aria-label="Close search"
            className="rounded-sm p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            onClick={closeSearch}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="min-h-[320px] overflow-y-auto bg-popover p-2">
          {query.trim() ? (
            results.length > 0 ? (
              <SearchResults
                activeIndex={activeIndex}
                groupedResults={results}
                isPending={isPending}
                onOpen={openResult}
                pendingHref={pendingHref}
                query={query}
              />
            ) : (
              <EmptySearch onSelect={(value) => setQuery(value)} query={query} />
            )
          ) : (
            <SearchStart onSelect={(value) => setQuery(value)} />
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-popover px-4 py-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <Command size={13} />
            Press Esc to close
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <span>Enter</span>
            <CornerDownLeft size={13} />
            <span>to open</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function SearchResults({
  groupedResults,
  activeIndex,
  query,
  pendingHref,
  isPending,
  onOpen
}: {
  groupedResults: Array<{ type: SearchEntryType; results: SearchResult[] }>;
  activeIndex: number;
  query: string;
  pendingHref: string | null;
  isPending: boolean;
  onOpen: (result: SearchResult) => void;
}) {
  let resultIndex = -1;

  return (
    <div className="grid gap-3">
      {groupedResults.map((group) => (
        <section key={group.type}>
          <div className="px-2 pb-1 pt-2 font-mono-ui text-xs font-semibold uppercase text-muted-foreground">
            {typeLabels[group.type]}
          </div>
          <div className="grid gap-1">
            {group.results.map((result) => {
              resultIndex += 1;
              const active = resultIndex === activeIndex;
              const opening = pendingHref === result.entry.href;
              return (
                <button
                  className={cn(
                    "grid w-full grid-cols-[24px_minmax(0,1fr)] gap-3 rounded-md px-3 py-3 text-left transition",
                    active || opening
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-muted",
                    isPending && !opening ? "opacity-60" : undefined
                  )}
                  disabled={Boolean(pendingHref)}
                  key={result.entry.id}
                  onClick={() => onOpen(result)}
                  type="button"
                >
                  <ResultIcon type={result.entry.type} />
                  <span className="min-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-sm font-semibold">
                        {highlightText(result.entry.title, query)}
                      </span>
                      <Badge className="shrink-0" variant="muted">
                        {typeLabel(result.entry.type)}
                      </Badge>
                      {result.entry.status ? (
                        <Badge className="shrink-0" variant="outline">
                          {readableStatus(result.entry.status)}
                        </Badge>
                      ) : null}
                      {opening ? (
                        <Badge className="shrink-0" variant="secondary">
                          Opening
                        </Badge>
                      ) : null}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-6 text-muted-foreground">
                      {highlightText(result.snippet, query)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function SearchStart({ onSelect }: { onSelect: (query: string) => void }) {
  return (
    <div className="grid gap-5 p-4">
      <div>
        <p className="text-sm font-semibold">Search the lab</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Try a concept, source, result, role, transaction path, or tool.
        </p>
      </div>
      <div className="grid gap-2">
        {suggestedQueries.map((query) => (
          <button
            className="flex items-center gap-3 rounded-md border border-border px-3 py-2 text-left text-sm transition hover:border-primary/60 hover:bg-muted"
            key={query}
            onClick={() => onSelect(query)}
            type="button"
          >
            <Search size={15} />
            {query}
          </button>
        ))}
      </div>
    </div>
  );
}

function EmptySearch({
  query,
  onSelect
}: {
  query: string;
  onSelect: (query: string) => void;
}) {
  return (
    <div className="grid gap-5 px-6 py-12 text-center">
      <div className="mx-auto max-w-sm">
        <p className="font-semibold">
          No results for <span className="font-mono-ui">{query}</span>
        </p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          Try a broader protocol term like reserve, sponsor, Foundry, boundary, or wallet.
        </p>
      </div>
      <div className="mx-auto flex max-w-md flex-wrap justify-center gap-2">
        {suggestedQueries.map((suggestion) => (
          <button
            className="rounded-sm border border-border px-2.5 py-1.5 text-xs text-muted-foreground transition hover:border-primary/60 hover:text-foreground"
            key={suggestion}
            onClick={() => onSelect(suggestion)}
            type="button"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultIcon({ type }: { type: SearchEntryType }) {
  const className = "mt-0.5 text-muted-foreground";
  if (type === "lesson") return <BookOpen className={className} size={17} />;
  if (type === "source") return <FileText className={className} size={17} />;
  if (type === "test") return <FlaskConical className={className} size={17} />;
  if (type === "question") return <HelpCircle className={className} size={17} />;
  return <Search className={className} size={17} />;
}

function searchEntries(entries: SearchEntry[], query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return [];
  }

  const queryTokens = expandTokens(tokenize(normalizedQuery));
  const scored = entries
    .map((entry) => scoreEntry(entry, normalizedQuery, queryTokens))
    .filter((result): result is SearchResult => Boolean(result))
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS);

  return typeOrder
    .map((type) => ({
      type,
      results: scored.filter((result) => result.entry.type === type)
    }))
    .filter((group) => group.results.length > 0);
}

function scoreEntry(
  entry: SearchEntry,
  normalizedQuery: string,
  queryTokens: string[]
): SearchResult | undefined {
  const title = normalize(entry.title);
  const summary = normalize(entry.summary);
  const body = normalize(entry.body);
  const tags = normalize(entry.tags.join(" "));
  const haystack = `${title} ${summary} ${body} ${tags}`;
  let score = 0;

  if (title === normalizedQuery) score += 120;
  if (title.startsWith(normalizedQuery)) score += 90;
  if (title.includes(normalizedQuery)) score += 70;
  if (summary.includes(normalizedQuery)) score += 38;
  if (body.includes(normalizedQuery)) score += 22;
  if (tags.includes(normalizedQuery)) score += 24;

  for (const token of queryTokens) {
    if (title.includes(token)) score += 26;
    else if (summary.includes(token)) score += 15;
    else if (tags.includes(token)) score += 12;
    else if (body.includes(token)) score += 7;
    else if (isSubsequence(token, title)) score += 5;
  }

  const uniqueDirectMatches = new Set(
    queryTokens.filter((token) => token.length > 2 && haystack.includes(token))
  ).size;
  score += uniqueDirectMatches * 6;

  if (score < 12) {
    return undefined;
  }

  return {
    entry,
    score,
    snippet: makeSnippet(entry, queryTokens)
  };
}

function makeSnippet(entry: SearchEntry, queryTokens: string[]) {
  const text = `${entry.summary} ${entry.body}`.replace(/\s+/g, " ").trim();
  const lower = normalize(text);
  const token = queryTokens.find((item) => lower.includes(item));

  if (!token) {
    return entry.summary;
  }

  const index = lower.indexOf(token);
  const start = Math.max(0, index - 80);
  const end = Math.min(text.length, index + 150);
  const prefix = start > 0 ? "... " : "";
  const suffix = end < text.length ? " ..." : "";
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

function highlightText(text: string, query: string) {
  const tokens = tokenize(normalize(query)).filter((token) => token.length > 2);
  if (tokens.length === 0) {
    return text;
  }

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "ig");
  return text.split(pattern).map((part, index) =>
    tokens.includes(normalize(part)) ? (
      <mark className="bg-primary/20 text-foreground" key={`${part}-${index}`}>
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    )
  );
}

function expandTokens(tokens: string[]) {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const alias of conceptAliases[token] ?? []) {
      for (const aliasToken of tokenize(normalize(alias))) {
        expanded.add(aliasToken);
      }
    }
  }
  return [...expanded].filter((token) => token.length > 1);
}

function tokenize(value: string) {
  return value
    .split(/[^a-z0-9]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[\u2019']/g, "").replace(/\s+/g, " ").trim();
}

function isSubsequence(needle: string, haystack: string) {
  if (needle.length < 3) {
    return false;
  }

  let index = 0;
  for (const char of haystack) {
    if (char === needle[index]) {
      index += 1;
      if (index === needle.length) {
        return true;
      }
    }
  }
  return false;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readableStatus(value: string) {
  return value.replace(/-/g, " ");
}

function typeLabel(type: SearchEntryType) {
  if (type === "lesson") return "Lesson";
  if (type === "source") return "Source";
  if (type === "finding") return "Finding";
  if (type === "test") return "Test";
  return "Question";
}
