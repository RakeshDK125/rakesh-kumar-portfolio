"use client";

import { FileText, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/navigation";
import { profile } from "@/content/profile";
import { resumeConfig } from "@/content/resume";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { RkMonogram } from "@/components/ui/RkMonogram";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navLinks
      .map((item) => item.sectionId)
      .filter((id): id is string => Boolean(id));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0.05,
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  function isLinkActive(itemId: string): boolean {
    if (isHome) return activeSection === itemId;
    if (itemId === "research" && pathname.startsWith("/research")) return true;
    if (itemId === "projects" && pathname.startsWith("/projects")) return true;
    return false;
  }

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-overlay)] px-3 shadow-sm backdrop-blur-md sm:gap-3 sm:px-5">
        <Link
          href="/"
          className="inline-flex min-h-[44px] min-w-0 items-center gap-2 rounded-lg pr-1 transition-opacity hover:opacity-90 active:scale-[0.98]"
          aria-label={`${profile.name} — Home`}
        >
          <RkMonogram className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="truncate font-serif text-sm font-bold whitespace-nowrap tracking-tight text-[var(--text-primary)] sm:text-lg">
            {profile.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((item) => {
            const active = isLinkActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative inline-flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-[var(--accent-primary)]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {resumeConfig.available ? (
            <a
              href={resumeConfig.filePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Résumé</span>
            </a>
          ) : null}

          <ThemeSwitcher />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-4 shadow-lg lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1"
          >
            {navLinks.map((item) => {
              const active = isLinkActive(item.id);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--bg-elevated)] text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  ) : null}
                </Link>
              );
            })}
            {resumeConfig.available ? (
              <a
                href={resumeConfig.filePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>View Résumé</span>
              </a>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
