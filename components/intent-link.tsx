"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentProps } from "react";

type IntentLinkProps = Omit<ComponentProps<typeof Link>, "prefetch">;

const prefetchedPaths = new Set<string>();

/** Prefetches internal routes once on hover/focus instead of on viewport entry. */
export function IntentLink({
  href,
  onMouseEnter,
  onFocus,
  ...rest
}: IntentLinkProps) {
  const router = useRouter();

  const prefetchOnIntent = () => {
    if (
      typeof href === "string" &&
      href.startsWith("/") &&
      !prefetchedPaths.has(href)
    ) {
      prefetchedPaths.add(href);
      router.prefetch(href);
    }
  };

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        prefetchOnIntent();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        prefetchOnIntent();
        onFocus?.(e);
      }}
      {...rest}
    />
  );
}
