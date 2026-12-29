"use client";

import {
  ArrowRight,
  Briefcase,
  Code2,
  CornerDownLeft,
  Mail,
  Search,
  Terminal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { scrollToTarget } from "@/components/motion/lenis-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { navItems, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

type PaletteContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const PaletteContext = createContext<PaletteContextValue | null>(null);

export function useCommandPalette() {
  const context = useContext(PaletteContext);
  if (!context) {
    throw new Error(
      "useCommandPalette must be used inside CommandPaletteProvider",
    );
  }
  return context;
}

export function CommandPaletteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo(() => ({ open, setOpen }), [open]);

  return (
    <PaletteContext.Provider value={value}>
      {children}
      <CommandPalette />
    </PaletteContext.Provider>
  );
}

export function CommandPaletteTrigger({ className }: { className?: string }) {
  const { open, setOpen } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      data-cursor
      className={cn(
        "group flex h-9 items-center gap-2 rounded-sm border border-line px-3 font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent",
        className,
      )}
      aria-label="Open command palette"
    >
      <Terminal className="size-3.5" />
      <span className="hidden sm:inline">cmd</span>
      <kbd className="rounded-[2px] border border-line px-1.5 py-0.5 text-[0.58rem] text-foreground/70 group-hover:border-accent/40">
        ⌘K
      </kbd>
    </button>
  );
}

type CommandItem = {
  id: string;
  index: string;
  label: string;
  hint: string;
  href?: string;
  external?: boolean;
  action?: "email";
};

function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listId = useId();

  const items = useMemo<CommandItem[]>(() => {
    const nav = navItems.map((item) => ({
      id: item.href,
      index: item.index,
      label: item.label,
      hint: item.command,
      href: item.href,
    }));

    const extras: CommandItem[] = [
      {
        id: "email",
        index: "✉",
        label: "copy email",
        hint: siteConfig.email,
        action: "email",
      },
      {
        id: "github",
        index: "↗",
        label: "github",
        hint: "github.com/kevinadiwiguna",
        href: siteConfig.socials[0].href,
        external: true,
      },
      {
        id: "linkedin",
        index: "↗",
        label: "linkedin",
        hint: "linkedin.com/in/kevinadiwiguna",
        href: siteConfig.socials[1].href,
        external: true,
      },
    ];

    return [...nav, ...extras];
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.index}`
        .toLowerCase()
        .includes(normalized),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    if (active >= filtered.length) setActive(0);
  }, [filtered.length, active]);

  const runItem = (item: CommandItem | undefined) => {
    if (!item) return;
    setOpen(false);

    if (item.action === "email") {
      void navigator.clipboard
        .writeText(siteConfig.email)
        .catch(() => undefined);
      return;
    }

    if (!item.href) return;

    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }

    let url: URL;
    try {
      url = new URL(item.href, window.location.origin);
    } catch {
      return;
    }

    if (url.pathname === window.location.pathname && url.hash) {
      scrollToTarget(url.hash);
      window.history.replaceState(null, "", url.hash);
      return;
    }

    router.push(item.href);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (value + 1) % Math.max(filtered.length, 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(
        (value) =>
          (value - 1 + Math.max(filtered.length, 1)) %
          Math.max(filtered.length, 1),
      );
    }
    if (event.key === "Enter") {
      event.preventDefault();
      runItem(filtered[active]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showClose={false}
        className="top-[18%] max-w-2xl translate-y-0 overflow-hidden p-0"
      >
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Jump to a section, open a page, or copy contact details.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="size-4 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            className="h-8 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted/60"
            aria-label="Search commands"
            aria-controls={listId}
            aria-activedescendant={
              filtered[active] ? `command-${filtered[active].id}` : undefined
            }
          />
          <kbd className="rounded-[2px] border border-line px-1.5 py-0.5 font-mono text-[0.58rem] text-muted">
            ESC
          </kbd>
        </div>

        <div
          id={listId}
          role="listbox"
          aria-label="Commands"
          className="hide-scrollbar max-h-[54vh] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-muted">
              zsh: no matches found: “{query}”
            </p>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                id={`command-${item.id}`}
                type="button"
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => runItem(item)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-sm px-3 py-2.5 text-left transition-colors",
                  index === active
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground",
                )}
              >
                <span
                  className={cn(
                    "w-7 shrink-0 font-mono text-[0.62rem] tracking-[0.1em]",
                    index === active
                      ? "text-accent-foreground/70"
                      : "text-muted",
                  )}
                >
                  {item.index}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-[0.78rem] tracking-[0.04em]">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "block truncate font-mono text-[0.58rem] tracking-[0.08em]",
                      index === active
                        ? "text-accent-foreground/60"
                        : "text-muted/70",
                    )}
                  >
                    {item.hint}
                  </span>
                </span>
                {item.action === "email" ? (
                  <Mail className="size-3.5 shrink-0" />
                ) : item.external ? (
                  item.label === "github" ? (
                    <Code2 className="size-3.5 shrink-0" />
                  ) : (
                    <Briefcase className="size-3.5 shrink-0" />
                  )
                ) : (
                  <ArrowRight className="size-3.5 shrink-0 opacity-50" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
          <span className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span className="flex items-center gap-1">
              <CornerDownLeft className="size-3" /> select
            </span>
          </span>
          <span>kevinadiwiguna.dev</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
