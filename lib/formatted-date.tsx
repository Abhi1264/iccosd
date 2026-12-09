import Link from "next/link";

const EXTENDED_DATE_PATTERN = /^~~(.+?)~~\s*(.+)$/;
const SEGMENT_SPLIT_REGEX = /(\*\*.+?\*\*|~~.+?~~)/g;
const STRIKE_REGEX = /^~~(.+?)~~$/;
const BOLD_REGEX = /^\*\*(.+?)\*\*$/;
const URL_SPLIT_REGEX = /(https?:\/\/[^\s]+)/g;
const URL_TEST_REGEX = /^https?:\/\//;

function parseExtendedDate(text: string): {
  previous?: string;
  current: string;
} {
  const match = text.match(EXTENDED_DATE_PATTERN);
  return match ? { previous: match[1], current: match[2] } : { current: text };
}

export function FormattedDate({
  text,
  className,
  strikeClassName = "line-through decoration-crimson/70 decoration-[1.5px] opacity-65 font-normal",
  currentClassName,
}: {
  text: string;
  className?: string;
  strikeClassName?: string;
  currentClassName?: string;
}) {
  const { previous, current } = parseExtendedDate(text);

  return (
    <span className={`tabular-nums ${className ?? ""}`.trim()}>
      {previous ? (
        <>
          <del className={strikeClassName}>{previous}</del>{" "}
        </>
      ) : null}
      <span className={currentClassName}>{current}</span>
    </span>
  );
}

export function DatesLedger({
  dates,
  dateClassName = "text-[15px] sm:text-base",
}: {
  dates: ReadonlyArray<{ label: string; date: string; href?: string }>;
  dateClassName?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface overflow-hidden divide-y divide-border shadow-[0_2px_12px_-6px_rgba(15,27,45,0.08)]">
      {dates.map((item) => (
        <div
          key={item.label}
          className="ledger-row flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-6 px-5 py-4 sm:px-7 sm:py-5 hover:bg-background/90"
        >
          <span className="font-semibold text-ink text-[15px] sm:text-base">
            {item.href ? (
              <Link
                href={item.href}
                className="text-primary underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </span>
          <FormattedDate
            text={item.date}
            className={`text-ink font-medium sm:text-right shrink-0 ${dateClassName}`}
          />
        </div>
      ))}
    </div>
  );
}

export function renderTextWithStrikethroughSegments(text: string) {
  return text.split(SEGMENT_SPLIT_REGEX).map((part, idx) => {
    const strike = part.match(STRIKE_REGEX);
    if (strike) {
      return (
        <del
          key={idx}
          className="line-through decoration-crimson/70 decoration-[1.5px] opacity-65 tabular-nums"
        >
          {strike[1]}
        </del>
      );
    }

    const bold = part.match(BOLD_REGEX);
    if (bold) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {bold[1]}
        </strong>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

export function linkifyUrls(text: string) {
  return text.split(URL_SPLIT_REGEX).map((part, idx) =>
    URL_TEST_REGEX.test(part) ? (
      <a
        key={`${part}-${idx}`}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors break-all"
      >
        {part}
      </a>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}
