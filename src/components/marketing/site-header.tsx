"use client";

import { useEffect, useState } from "react";
import { Link, useRouterState } from "@/lib/next-compat/router";
import { ArrowRight, Contrast, Menu, Moon, Sun, X } from "lucide-react";
import { GlobalSearchTrigger } from "@/components/marketing/global-search";
import { cn } from "@/lib/utils";
import { applyTheme, nextTheme, themeLabel, themeName, type ThemeChoice } from "@/lib/theme";

type SiteNavItem = { label: string; to: string; featured?: boolean };

const nav: SiteNavItem[] = [
  { label: "Free lessons", to: "/blog" },
  { label: "Courses & fees", to: "/classes" },
  { label: "Free practice", to: "/practice/computer-basics" },
  { label: "iDICE guide", to: "/opportunities/idice-skills-to-jobs", featured: true },
  { label: "Visit us", to: "/visit" },
];

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("group flex min-w-0 items-center gap-2.5", className)}
      aria-label="Cyber Elias Academy — home"
    >
      <span className="bg-primary text-primary-foreground grid size-10 shrink-0 place-items-center rounded-lg">
        <span className="font-display text-xs font-extrabold tracking-wide">CEA</span>
      </span>
      <span className="min-w-0 leading-tight">
        <span className="font-display block truncate text-sm font-bold sm:text-base">
          Cyber Elias Academy
        </span>
        <span className="text-muted-foreground block text-xs">Port Harcourt</span>
      </span>
    </Link>
  );
}

export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("light");

  useEffect(() => {
    const root = document.documentElement;
    setChoice(
      root.classList.contains("dark")
        ? "dark"
        : root.classList.contains("is-accessible")
          ? "accessible"
          : "light",
    );
  }, []);

  const advance = () => {
    const next = nextTheme(choice);
    setChoice(next);
    applyTheme(next, "marketing");
  };

  return (
    <button
      type="button"
      aria-label={`${themeLabel(choice)} (currently ${themeName(choice)})`}
      title={`Display: ${themeName(choice)}. Change display settings.`}
      onClick={advance}
      className="border-border bg-card hover:bg-muted grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border transition-colors"
    >
      {choice === "dark" ? (
        <Moon className="size-4" aria-hidden="true" />
      ) : choice === "accessible" ? (
        <Contrast className="size-4" aria-hidden="true" />
      ) : (
        <Sun className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-[70] w-full border-b border-border bg-background">
      <div className="container-page">
        <div className="flex min-h-16 items-center justify-between gap-3">
          <BrandMark />

          <nav className="hidden items-center gap-3 xl:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    item.featured
                      ? "inline-flex min-h-10 items-center rounded-lg border border-primary/40 bg-primary/5 px-3 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10"
                      : "inline-flex min-h-11 items-center border-b-2 px-1 text-sm font-medium transition-colors",
                    item.featured && active && "border-primary/70 bg-primary/10",
                    !item.featured && active && "border-primary text-foreground",
                    !item.featured &&
                      !active &&
                      "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <GlobalSearchTrigger className="border-border bg-card text-muted-foreground hover:bg-muted inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border px-3 transition-colors" />
            <ThemeToggle />
            <Link
              to="/auth/sign-in"
              rel="nofollow"
              className="text-muted-foreground hover:text-foreground hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              to="/apply"
              className="bg-primary text-primary-foreground hover:opacity-90 hidden min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold transition-opacity sm:inline-flex"
            >
              Apply
            </Link>
            <button
              type="button"
              className="border-border bg-card hover:bg-muted grid size-11 place-items-center rounded-lg border transition-colors xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              onClick={() => setOpen((current) => !current)}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-site-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto border-t border-border bg-background xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav
            className="container-page mx-auto flex max-w-2xl flex-col gap-2 py-6"
            aria-label="Mobile"
          >
            <p className="mb-2 text-sm font-semibold">Where would you like to start?</p>
            {nav.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-lg border px-4 text-base font-semibold",
                    item.featured
                      ? "border-primary/40 bg-primary/5 text-foreground hover:bg-primary/10"
                      : "border-border",
                    active && item.featured && "border-primary/70 bg-primary/10",
                    !item.featured &&
                      (active ? "bg-muted text-foreground" : "bg-card hover:bg-muted"),
                  )}
                >
                  {item.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              );
            })}

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm font-semibold">Need help?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium underline underline-offset-4"
                >
                  Contact us
                </Link>
                <Link
                  to="/auth/sign-in"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium underline underline-offset-4"
                >
                  Sign in
                </Link>
              </div>
            </div>

            <Link
              to="/apply"
              onClick={() => setOpen(false)}
              className="bg-primary text-primary-foreground mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold"
            >
              Apply to join a class <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function MenuButton({ className }: { className?: string }) {
  return <Menu className={cn("size-4", className)} />;
}
