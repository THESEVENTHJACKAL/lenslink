"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { ActiveNavMarker } from "@/components/active-nav-marker";
import { AnimatedPanel } from "@/components/motion/animated-panel";
import { siteConfig } from "@/config/site";
import { NAV_FORWARD } from "@/lib/motion";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    mobileNavRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && !headerRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(10,16,26,0.72)] backdrop-blur-xl"
    >
      <div className="page-frame py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            transitionTypes={NAV_FORWARD}
            className="group inline-flex items-baseline gap-3 text-[var(--foreground)] no-underline"
          >
            <span className="font-serif text-[2rem] leading-none tracking-[-0.03em]">{siteConfig.name}</span>
            <span className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted-ink)] sm:inline">
              Photographer bookings
            </span>
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            <nav aria-label="Primary" className="flex items-center gap-6">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  transitionTypes={NAV_FORWARD}
                  data-nav-href={item.href}
                  className="nav-link text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4 border-l border-[var(--line)] pl-5">
              <Link
                href="/login"
                transitionTypes={NAV_FORWARD}
                className="nav-link text-sm"
              >
                Sign in
              </Link>
              <Link
                href={siteConfig.cta.primary.href}
                transitionTypes={NAV_FORWARD}
                className="btn-primary min-h-11 px-4 py-2 text-sm"
              >
                {siteConfig.cta.primary.label}
              </Link>
            </div>
          </div>

          <Link
            href={siteConfig.cta.primary.href}
            transitionTypes={NAV_FORWARD}
            className="btn-primary min-h-11 px-4 py-2 text-sm md:hidden"
          >
            Find a photographer
          </Link>
        </div>

        <div className="mt-4 border-t border-[var(--line)] pt-3 md:hidden">
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="nav-link inline-flex min-h-11 items-center gap-2 text-sm"
          >
            Menu
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className={`h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <AnimatedPanel open={menuOpen} id="mobile-navigation" origin="top" className="md:hidden">
          <nav
            ref={mobileNavRef}
            aria-label="Primary mobile"
            className="flex flex-wrap gap-x-5 gap-y-2 pb-1 pt-3"
          >
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                transitionTypes={NAV_FORWARD}
                onNavigate={() => setMenuOpen(false)}
                data-nav-href={item.href}
                className="mobile-nav-link nav-link text-sm"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              transitionTypes={NAV_FORWARD}
              onNavigate={() => setMenuOpen(false)}
              className="nav-link text-sm"
            >
              Sign in
            </Link>
          </nav>
        </AnimatedPanel>
        <Suspense fallback={null}>
          <ActiveNavMarker />
        </Suspense>
      </div>
    </header>
  );
}
