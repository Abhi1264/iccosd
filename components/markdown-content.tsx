import ReactMarkdown, { type Components } from "react-markdown";
import Image from "next/image";

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ children }) => (
    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-8 mb-4 first:mt-0">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink mt-8 mb-3.5 first:mt-0 pb-2 border-b border-border">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="font-serif text-lg sm:text-xl font-semibold text-ink mt-6 mb-2.5">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-foreground leading-[1.78] mb-4 last:mb-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-2 my-4 text-foreground marker:text-crimson/70">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-2 my-4 text-foreground marker:font-semibold marker:text-primary">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-[1.7]">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors"
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt }) =>
    typeof src === "string" ? (
      <span className="block my-6">
        <Image
          src={src}
          alt={alt ?? ""}
          width={800}
          height={500}
          className="rounded-lg border border-border shadow-sm w-full h-auto"
        />
      </span>
    ) : null,
};

export function MarkdownContent({
  content,
  className = "",
}: {
  content: string;
  className?: string;
}) {
  if (!content?.trim()) return null;

  return (
    <div className={className}>
      <ReactMarkdown components={MARKDOWN_COMPONENTS}>{content}</ReactMarkdown>
    </div>
  );
}
