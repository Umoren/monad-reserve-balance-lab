import { Github, Scale } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getSearchEntries } from "@/lib/search";
import { ThemeToggle } from "./ThemeToggle";
import { NavbarSearch } from "./NavbarSearch";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/modules/monad-async-execution/", label: "Lessons" },
  { href: "/library/", label: "Sources" },
  { href: "/findings/", label: "Findings" },
  { href: "/experiments/", label: "Tests" },
  { href: "/open-questions/", label: "Questions" }
];

export function Navbar() {
  const searchEntries = getSearchEntries();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link className="flex min-w-fit items-center gap-2 font-semibold" href="/">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/12 text-primary">
            <Scale size={21} />
          </span>
          <span className="hidden leading-tight sm:block">
            Monad Reserve
            <br />
            Balance Lab
          </span>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <NavbarSearch entries={searchEntries} />
        <Button asChild size="icon" variant="ghost">
          <a aria-label="GitHub" href="https://github.com/" rel="noreferrer" target="_blank">
            <Github size={18} />
          </a>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
