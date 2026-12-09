import { type ReactNode } from "react";

const styles = {
  notice:
    "border border-border border-l-[3px] border-l-primary bg-primary/[0.035]",
  highlight:
    "border border-border border-l-[3px] border-l-crimson bg-surface shadow-[0_1px_2px_rgba(15,27,45,0.04)]",
};

export function InfoBlock({
  children,
  title,
  type = "highlight",
  headingLevel = "h3",
  className = "",
}: {
  children: ReactNode;
  title?: string;
  type?: keyof typeof styles;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}) {
  const Heading = headingLevel;

  return (
    <div
      className={`rounded-lg p-6 sm:p-7 ${styles[type]} ${className}`.trim()}
    >
      {title && (
        <Heading className="font-serif text-xl font-semibold text-ink mb-3 leading-snug">
          {title}
        </Heading>
      )}
      <div className="text-[15px] sm:text-base text-foreground leading-relaxed space-y-3">
        {children}
      </div>
    </div>
  );
}
