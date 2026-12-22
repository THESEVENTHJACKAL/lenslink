import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[rgba(7,12,20,0.72)]">
      <div className="page-frame py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-12">
          <div>
            <p className="font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)]">{siteConfig.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--muted-ink)]">
              See the work, understand the price, know what happens next.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={siteConfig.cta.primary.href} className="btn-primary min-h-11 px-4 py-2 text-sm">
                {siteConfig.cta.primary.label}
              </Link>
              <Link href={siteConfig.cta.secondary.href} className="btn-secondary min-h-11 px-4 py-2 text-sm">
                {siteConfig.cta.secondary.label}
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {siteConfig.footerGroups.map((group) => (
              <div key={group.title}>
                <p className="section-label">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={group.title + link.href + link.label}>
                      <Link href={link.href} className="nav-link text-sm">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        <div className="page-frame flex flex-col gap-3 py-5 text-xs text-[var(--muted-ink)] sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/pricing" className="nav-link">Pricing</Link>
            <Link href="/support" className="nav-link">Support</Link>
            <Link href="/privacy" className="nav-link">Privacy</Link>
            <Link href="/terms" className="nav-link">Terms</Link>
            <Link href="/login" className="nav-link">Sign in</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
