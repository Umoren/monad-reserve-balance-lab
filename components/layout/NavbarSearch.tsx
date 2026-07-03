"use client";

import { Search, X } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { SearchEntry } from "@/lib/search";

const SearchDialog = lazy(() =>
  import("./SearchDialog").then((module) => ({ default: module.SearchDialog }))
);

export function NavbarSearch({ entries }: { entries: SearchEntry[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function closeSearch() {
    setOpen(false);
  }

  return (
    <>
      <button
        className="ml-auto hidden h-10 w-64 items-center justify-between rounded-md border border-border bg-background px-3 text-sm text-muted-foreground transition hover:border-primary/60 hover:text-foreground md:flex"
        onClick={() => setOpen(true)}
        type="button"
      >
        <span className="flex items-center gap-2">
          <Search size={16} />
          <span>Search</span>
        </span>
        <kbd className="hidden rounded-sm border border-border bg-muted px-1.5 py-0.5 font-mono-ui text-[10px] text-muted-foreground lg:inline-flex">
          Ctrl K
        </kbd>
      </button>
      <Button
        aria-label="Search"
        className="ml-auto md:hidden"
        onClick={() => setOpen(true)}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Search size={18} />
      </Button>

      {open ? (
        <Suspense fallback={<SearchDialogFallback onClose={closeSearch} />}>
          <SearchDialog entries={entries} onClose={closeSearch} />
        </Suspense>
      ) : null}
    </>
  );
}

function SearchDialogFallback({ onClose }: { onClose: () => void }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1000] min-h-screen overflow-y-auto bg-background/90 px-3 py-20 backdrop-blur-md sm:px-6"
    >
      <div className="mx-auto grid max-w-2xl overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl">
        <div className="flex h-14 items-center gap-3 border-b border-border bg-popover px-4">
          <Search className="text-muted-foreground" size={18} />
          <div className="h-4 flex-1 rounded-sm bg-muted" />
          <button
            aria-label="Close search"
            className="rounded-sm p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-2 bg-popover p-4">
          <div className="h-11 rounded-md border border-border bg-background/60" />
          <div className="h-11 rounded-md border border-border bg-background/60" />
          <div className="h-11 rounded-md border border-border bg-background/60" />
        </div>
      </div>
    </div>
  );
}
