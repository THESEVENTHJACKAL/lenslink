import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { NAV_FORWARD } from "@/lib/motion";

export default function NotFound() {
  return (
    <PageTransition>
      <main className="page-frame py-16 sm:py-24">
        <StaggerGroup className="max-w-2xl">
          <RevealItem>
            <p className="section-label">404</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              That page is not here.
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted-ink)]">
              The link may have changed. Head back to the homepage or browse sample photographers.
            </p>
          </RevealItem>
        </StaggerGroup>
        <Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary" transitionTypes={NAV_FORWARD}>Back to home</Link>
            <Link href="/photographers" className="btn-secondary" transitionTypes={NAV_FORWARD}>Browse photographers</Link>
          </div>
        </Reveal>
      </main>
    </PageTransition>
  );
}
