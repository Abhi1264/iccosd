/** Client-safe search helpers (no Node APIs). */

export interface SearchIndexEntry {
  href: string;
  label: string;
  text: string;
}

export interface SearchResultEntry {
  href: string;
  label: string;
  snippet?: string;
}

const SNIPPET_LENGTH = 120;
const SNIPPET_PADDING = 40;
const WHITESPACE_REGEX = /\s+/g;

function normalize(s: string): string {
  return s.toLowerCase().trim().replace(WHITESPACE_REGEX, " ");
}

function sliceSnippet(text: string, pos: number, length: number): string {
  const start = Math.max(0, pos - SNIPPET_PADDING);
  const end = Math.min(text.length, pos + length + SNIPPET_PADDING);
  let snippet = text.slice(start, end);
  if (start > 0) snippet = "…" + snippet;
  if (end < text.length) snippet = snippet + "…";
  return snippet.replace(WHITESPACE_REGEX, " ").trim();
}

function extractSnippet(
  text: string,
  query: string,
  maxLength: number = SNIPPET_LENGTH,
): string {
  const q = query.toLowerCase().trim();
  if (!q) {
    return text.slice(0, maxLength) + (text.length > maxLength ? "…" : "");
  }

  const lower = text.toLowerCase();
  const pos = lower.indexOf(q);
  if (pos !== -1) return sliceSnippet(text, pos, q.length);

  for (const word of q.split(WHITESPACE_REGEX)) {
    if (!word) continue;
    const p = lower.indexOf(word);
    if (p !== -1) return sliceSnippet(text, p, word.length);
  }

  return text.slice(0, maxLength) + (text.length > maxLength ? "…" : "");
}

export function searchEntries(
  entries: SearchIndexEntry[],
  query: string,
): SearchResultEntry[] {
  const q = normalize(query);
  if (!q) {
    return entries.map((e) => ({ href: e.href, label: e.label }));
  }

  const queryWords = q.split(" ");
  const results: Array<SearchResultEntry & { labelMatch: number }> = [];

  for (const entry of entries) {
    const labelNorm = normalize(entry.label);
    const searchable = `${labelNorm} ${normalize(entry.text)}`;
    if (queryWords.every((word) => searchable.includes(word))) {
      results.push({
        href: entry.href,
        label: entry.label,
        snippet: extractSnippet(entry.text, query),
        labelMatch: labelNorm.includes(q) ? 1 : 0,
      });
    }
  }

  results.sort((a, b) => b.labelMatch - a.labelMatch);
  return results.map(({ href, label, snippet }) => ({ href, label, snippet }));
}
