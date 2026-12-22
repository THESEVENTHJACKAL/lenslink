import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";

export const metadata = {
  title: "About",
  description: "About LensLink, a photographer booking marketplace.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">Company</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Built around the work.
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              LensLink helps you find and book photographers with confidence. Real portfolios, clear packages, honest availability, and a simple next step.
            </p>
          </RevealItem>
        </StaggerGroup>

        <StaggerGroup className="mt-12 grid gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-3">
          <RevealItem>
            <div>
              <h2 className="text-base font-medium text-[var(--foreground)]">For customers</h2>
              <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Compare style, place, and budget. Know what’s included.</p>
            </div>
          </RevealItem>
          <RevealItem>
            <div>
              <h2 className="text-base font-medium text-[var(--foreground)]">For photographers</h2>
              <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Show your work, set clear packages, get useful requests.</p>
            </div>
          </RevealItem>
          <RevealItem>
            <div>
              <h2 className="text-base font-medium text-[var(--foreground)]">Built with care</h2>
              <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">MVP scaffold. Payments, verification, and messaging connect before launch.</p>
            </div>
          </RevealItem>
        </StaggerGroup>
      </main>
    </PageTransition>
  );
}
