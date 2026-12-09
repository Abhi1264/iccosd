import Link from "next/link";
import { type ReactNode } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

type CTAVariant = "primary" | "secondary" | "hero";

const variantStyles: Record<CTAVariant, string> = {
  primary:
    "bg-crimson text-white border border-crimson hover:bg-crimson-deep hover:border-crimson-deep shadow-[0_6px_18px_-6px_rgba(155,34,38,0.45)] hover:shadow-[0_10px_24px_-6px_rgba(155,34,38,0.55)] focus-visible:ring-crimson focus-visible:ring-offset-white",
  secondary:
    "bg-surface text-ink border border-border-strong hover:border-ink hover:bg-surface-subtle focus-visible:ring-primary focus-visible:ring-offset-white",
  hero:
    "bg-crimson text-white border border-white/25 hover:bg-[#b0262b] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.45)] focus-visible:ring-brass-light focus-visible:ring-offset-ink",
};

export function CTAButton({
  href,
  children,
  className = "",
  newTab = false,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  newTab?: boolean;
  variant?: CTAVariant;
}) {
  const isExternal = newTab || href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-3 text-sm sm:text-base font-medium tracking-[0.005em] text-center transition-[background-color,border-color,color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantStyles[variant]}${className ? ` ${className}` : ""}`}
    >
      <span>{children}</span>
      {isExternal ? (
        <ExternalLink
          className="h-4 w-4 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : (
        <ArrowRight
          className="h-4 w-4 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
