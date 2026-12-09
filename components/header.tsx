"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, type KeyboardEvent } from "react";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { IntentLink } from "@/components/intent-link";

const SearchModal = dynamic(
  () => import("@/components/search-modal").then((m) => m.SearchModal),
  { ssr: false },
);

const DROPDOWNS = {
  committees: {
    label: "Committees",
    align: "left-0",
    width: "w-60",
    links: [
      { href: "/committee/organizing", label: "Organizing Committee" },
      { href: "/committee/technical", label: "Technical Program Committee" },
      { href: "/committee/advisory", label: "Advisory Committee" },
    ],
  },
  more: {
    label: "More",
    align: "right-0",
    width: "w-56",
    links: [
      { href: "/student-volunteers", label: "Student Volunteers" },
      { href: "/directions", label: "Directions" },
      { href: "/contact", label: "Contact" },
      { href: "/cmt-acknowledgement", label: "CMT Acknowledgement" },
    ],
  },
} as const;

type DropdownId = keyof typeof DROPDOWNS;

const NAV_ITEMS: ReadonlyArray<
  | { type: "link"; href: string; label: string }
  | { type: "dropdown"; id: DropdownId }
> = [
  { type: "link", href: "/", label: "Home" },
  { type: "link", href: "/about", label: "About" },
  { type: "link", href: "/call-for-papers", label: "Call for Papers" },
  { type: "dropdown", id: "committees" },
  { type: "link", href: "/registration", label: "Registration" },
  {
    type: "link",
    href: "/camera-ready-submission",
    label: "Camera Ready Submission",
  },
  { type: "link", href: "/keynote-speakers", label: "Keynote Speakers" },
  { type: "dropdown", id: "more" },
];

const INSTITUTION_SEALS = [
  {
    href: "https://www.ieee.org/",
    label: "IEEE official website (opens in a new tab)",
    src: "/ieee.avif",
    alt: "IEEE",
    width: 56,
    height: 24,
    imgClass: "h-6 w-auto object-contain",
  },
  {
    href: "https://www.bitmesra.ac.in/",
    label: "BIT Mesra official website (opens in a new tab)",
    src: "/bit-mesra.png",
    alt: "BIT Mesra",
    width: 40,
    height: 40,
    imgClass: "h-9 w-auto object-contain",
  },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileMenuState, setMobileMenuState] = useState({
    open: false,
    path: "",
  });
  const [mobileAccordion, setMobileAccordion] = useState<DropdownId | null>(
    null,
  );
  const [desktopDropdown, setDesktopDropdown] = useState<{
    id: DropdownId | null;
    path: string;
  }>({ id: null, path: "" });
  const [searchOpen, setSearchOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<DropdownId, HTMLButtonElement | null>>({
    committees: null,
    more: null,
  });
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isOpen = mobileMenuState.open && mobileMenuState.path === pathname;
  const activeDropdown =
    desktopDropdown.path === pathname ? desktopDropdown.id : null;

  const setIsOpen = (open: boolean) => {
    setMobileMenuState({ open, path: pathname });
    if (!open) setMobileAccordion(null);
  };

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMenu = (id: DropdownId) => {
    clearCloseTimer();
    setDesktopDropdown({ id, path: pathname });
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopDropdown({ id: null, path: pathname });
    }, 120);
  };

  const closeMenuImmediately = () => {
    clearCloseTimer();
    setDesktopDropdown({ id: null, path: pathname });
  };

  // Single rAF-throttled scroll handler drives both header elevation and progress bar without React re-renders.
  useEffect(() => {
    let rafId = 0;
    let maxScroll = 0;

    const measure = () => {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      if (headerRef.current) {
        headerRef.current.dataset.scrolled = y > 12 ? "true" : "false";
      }
      if (progressBarRef.current) {
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();

    const observer = new ResizeObserver(onResize);
    observer.observe(document.documentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  useEffect(() => {
    const onShortcut = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (!activeDropdown && !isOpen) return;

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (activeDropdown) {
        triggerRefs.current[activeDropdown]?.focus();
        setDesktopDropdown({ id: null, path: pathname });
      }
      if (isOpen) {
        setMobileMenuState({ open: false, path: pathname });
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (
        activeDropdown &&
        navRef.current &&
        !navRef.current.contains(e.target as Node)
      ) {
        setDesktopDropdown({ id: null, path: pathname });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [activeDropdown, isOpen, pathname]);

  useEffect(() => clearCloseTimer, []);

  const handleDropdownTriggerKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    id: DropdownId,
  ) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    openMenu(id);
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>(`#desktop-${id}-menu [role="menuitem"]`)
        ?.focus();
    });
  };

  const navLinkClass = (active: boolean) =>
    `academic-link relative px-2.5 py-2 text-[13.5px] xl:text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
      active ? "text-crimson" : "text-ink/85 hover:text-primary"
    }`;

  const renderInstitutionalSeals = (linkClass: string) =>
    INSTITUTION_SEALS.map((seal) => (
      <a
        key={seal.href}
        href={seal.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={seal.label}
        className={linkClass}
      >
        <Image
          src={seal.src}
          alt={seal.alt}
          width={seal.width}
          height={seal.height}
          className={seal.imgClass}
          draggable={false}
        />
      </a>
    ));

  return (
    <header
      ref={headerRef}
      data-scrolled="false"
      className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-border transition-[box-shadow,border-color] duration-200 data-[scrolled=true]:border-border-strong data-[scrolled=true]:shadow-[0_6px_24px_-10px_rgba(15,27,45,0.14)]"
    >
      <div
        className="h-[2.5px] w-full bg-linear-to-r from-ink via-primary to-crimson"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-[4.5rem] gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group rounded-md"
            translate="no"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-border bg-white p-0.5 shadow-2xs transition-transform duration-200 group-hover:scale-[1.03]">
              <Image
                src="/icon.jpeg"
                alt="ICCoSD-26 Logo"
                height={44}
                width={44}
                className="h-full w-full object-contain"
                draggable={false}
              />
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight text-ink group-hover:text-primary transition-colors">
              ICCoSD-26
            </span>
          </Link>

          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              if (item.type === "link") {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClass(active)}
                  >
                    {item.label}
                  </Link>
                );
              }

              const menu = DROPDOWNS[item.id];
              const open = activeDropdown === item.id;
              const isActive = menu.links.some((l) => l.href === pathname);

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => openMenu(item.id)}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[item.id] = el;
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="menu"
                    aria-controls={`desktop-${item.id}-menu`}
                    onClick={() =>
                      open ? closeMenuImmediately() : openMenu(item.id)
                    }
                    onKeyDown={(e) => handleDropdownTriggerKeyDown(e, item.id)}
                    className={`${navLinkClass(isActive)} inline-flex items-center gap-1 cursor-pointer`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`desktop-${item.id}-menu`}
                    role="menu"
                    className={`absolute ${menu.align} top-full pt-2 ${menu.width} transition-[opacity,transform] duration-150 ${
                      open
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="rounded-lg border border-border bg-surface py-1.5 shadow-[0_14px_34px_-8px_rgba(15,27,45,0.16)]">
                      {menu.links.map((link, idx) => {
                        const active = pathname === link.href;
                        return (
                          <IntentLink
                            key={link.href}
                            href={link.href}
                            role="menuitem"
                            tabIndex={open ? 0 : -1}
                            aria-current={active ? "page" : undefined}
                            onClick={closeMenuImmediately}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              idx > 0 ? "border-t border-border/60" : ""
                            } ${
                              active
                                ? "bg-surface-subtle font-medium text-crimson border-l-2 border-l-crimson"
                                : "text-ink-body hover:bg-surface-subtle hover:text-primary"
                            }`}
                          >
                            {link.label}
                          </IntentLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-keyshortcuts="Control+K Meta+K"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-[border-color,background-color,color] duration-150 hover:border-border-strong hover:bg-surface-subtle hover:text-ink cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">Search site</span>
              <kbd className="font-mono text-[11px] tracking-tight text-muted-foreground">
                ⌘&nbsp;K
              </kbd>
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-border">
              {renderInstitutionalSeals(
                "opacity-90 hover:opacity-100 transition-opacity rounded-sm",
              )}
            </div>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {renderInstitutionalSeals("shrink-0")}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-surface-subtle hover:text-primary transition-colors"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-ink hover:bg-surface-subtle hover:text-primary transition-colors"
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-linear-to-r from-primary via-crimson to-brass will-change-transform motion-reduce:hidden"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-surface px-4 pb-5 pt-3 shadow-lg"
        >
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium text-ink-body hover:bg-surface-subtle hover:text-primary transition-colors text-left"
            >
              <Search
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span>Search</span>
            </button>

            {NAV_ITEMS.map((item) => {
              if (item.type === "link") {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-surface-subtle text-crimson border-l-2 border-crimson"
                        : "text-ink-body hover:bg-surface-subtle hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const menu = DROPDOWNS[item.id];
              const open = mobileAccordion === item.id;
              const isActive = menu.links.some((l) => l.href === pathname);

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`mobile-${item.id}-submenu`}
                    onClick={() => setMobileAccordion(open ? null : item.id)}
                    className={`w-full flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-crimson bg-surface-subtle/60"
                        : "text-ink-body hover:bg-surface-subtle hover:text-primary"
                    }`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  {open ? (
                    <div
                      id={`mobile-${item.id}-submenu`}
                      className="ml-3 mt-1 space-y-0.5 border-l border-border pl-3"
                    >
                      {menu.links.map((link) => {
                        const active = pathname === link.href;
                        return (
                          <IntentLink
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                              active
                                ? "font-medium text-crimson bg-surface-subtle"
                                : "text-ink-body hover:bg-surface-subtle hover:text-primary"
                            }`}
                          >
                            {link.label}
                          </IntentLink>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </nav>
      ) : null}

      {searchOpen ? (
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      ) : null}
    </header>
  );
}
