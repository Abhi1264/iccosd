"use client";

import { useRouter } from "next/navigation";
import { IntentLink } from "@/components/intent-link";
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Search as SearchIcon, Loader2, X, CornerDownLeft } from "lucide-react";
import { searchEntries, type SearchIndexEntry } from "@/lib/search-utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SEARCH_INDEX_URL = "/search-index.json";

let cachedSearchIndex: SearchIndexEntry[] | null = null;

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  if (!isOpen) return null;
  return <SearchDialog onClose={onClose} />;
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [entries, setEntries] = useState<SearchIndexEntry[]>(
    () => cachedSearchIndex ?? [],
  );
  const [indexLoading, setIndexLoading] = useState(
    () => cachedSearchIndex === null,
  );
  const [highlightState, setHighlightState] = useState({ query: "", index: 0 });

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => (entries.length > 0 ? searchEntries(entries, deferredQuery) : []),
    [entries, deferredQuery],
  );

  const highlightedIndex =
    highlightState.query === deferredQuery
      ? Math.min(highlightState.index, Math.max(0, results.length - 1))
      : 0;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let cancelled = false;
    if (cachedSearchIndex === null) {
      fetch(SEARCH_INDEX_URL)
        .then((res) => res.json())
        .then((data: SearchIndexEntry[]) => {
          cachedSearchIndex = data;
          if (!cancelled) setEntries(data);
        })
        .catch(() => {
          if (!cancelled) setEntries([]);
        })
        .finally(() => {
          if (!cancelled) setIndexLoading(false);
        });
    }

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${highlightedIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex]);

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length === 0) return;
      const delta = e.key === "ArrowDown" ? 1 : -1;
      const next = (highlightedIndex + delta + results.length) % results.length;
      setHighlightState({ query: deferredQuery, index: next });
      return;
    }
    if (e.key === "Enter" && results[highlightedIndex]) {
      e.preventDefault();
      const targetHref = results[highlightedIndex].href;
      onClose();
      router.push(targetHref);
    }
  };

  const activeOptionId =
    results.length > 0 ? `search-option-${highlightedIndex}` : undefined;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center pt-[12vh] sm:pt-[15vh] px-4 bg-ink/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search site"
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-[0_24px_64px_-12px_rgba(15,27,45,0.38)]">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border transition-colors focus-within:border-primary focus-within:bg-primary/[0.025]">
          <SearchIcon
            className="h-5 w-5 text-primary shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            name="site-search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results-list"
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages and content…"
            className="flex-1 min-w-0 py-1.5 bg-transparent text-base text-ink placeholder:text-muted-foreground focus-visible:outline-none"
            autoComplete="off"
            spellCheck={false}
            aria-label="Search"
          />
          {indexLoading ? (
            <Loader2
              className="h-4 w-4 text-primary animate-spin shrink-0"
              aria-hidden="true"
            />
          ) : (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="inline-flex items-center justify-center rounded-md border border-border px-2 py-1 text-xs font-mono text-muted-foreground hover:border-border-strong hover:text-ink transition-colors"
            >
              <span className="hidden sm:inline">Esc</span>
              <X className="h-4 w-4 sm:hidden" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {indexLoading
            ? "Loading…"
            : `${results.length} ${results.length === 1 ? "result" : "results"}`}
        </div>

        <div
          ref={listRef}
          className="max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain py-2"
        >
          {indexLoading && results.length === 0 ? (
            <p className="px-4 py-8 text-center text-muted-foreground text-sm">
              Loading…
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-8 text-center text-muted-foreground text-sm">
              No pages match &ldquo;{query}&rdquo;
            </p>
          ) : (
            <ul
              id="search-results-list"
              className="divide-y divide-border/50"
              role="listbox"
              aria-label="Search results"
            >
              {results.map((entry, i) => {
                const isHighlighted = i === highlightedIndex;
                return (
                  <li
                    key={entry.href}
                    id={`search-option-${i}`}
                    role="option"
                    aria-selected={isHighlighted}
                    data-index={i}
                    onMouseEnter={() =>
                      setHighlightState({ query: deferredQuery, index: i })
                    }
                  >
                    <IntentLink
                      href={entry.href}
                      onClick={onClose}
                      className={`flex items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors border-l-2 ${
                        isHighlighted
                          ? "border-l-crimson bg-primary/[0.06] text-ink"
                          : "border-l-transparent text-ink-body hover:bg-surface-subtle"
                      }`}
                    >
                      <span className="flex flex-col gap-0.5 min-w-0">
                        <span
                          className={`font-medium ${isHighlighted ? "text-primary" : "text-ink"}`}
                        >
                          {entry.label}
                        </span>
                        {entry.snippet ? (
                          <span className="text-xs truncate text-muted-foreground">
                            {entry.snippet}
                          </span>
                        ) : null}
                      </span>
                      {isHighlighted ? (
                        <CornerDownLeft
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      ) : null}
                    </IntentLink>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 text-xs text-muted-foreground border-t border-border bg-background/80">
          <p>
            <kbd className="font-mono rounded border border-border bg-surface px-1.5 py-0.5 text-[11px]">
              ↑
            </kbd>{" "}
            <kbd className="font-mono rounded border border-border bg-surface px-1.5 py-0.5 text-[11px]">
              ↓
            </kbd>{" "}
            to move •{" "}
            <kbd className="font-mono rounded border border-border bg-surface px-1.5 py-0.5 text-[11px]">
              Enter
            </kbd>{" "}
            to open
          </p>
        </div>
      </div>
    </div>
  );
}
