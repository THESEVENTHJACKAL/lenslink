import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { categories } from "@/lib/mock-data";
import { NAV_FORWARD } from "@/lib/motion";

export const metadata = {
  title: "Categories",
  description: "Browse photography categories on LensLink.",
};

export default function CategoriesPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup>
          <RevealItem>
            <p className="section-label">Categories</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Start with the kind of shoot.
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              Pick a category. Narrow by place and date next.
            </p>
          </RevealItem>
        </StaggerGroup>
        <StaggerGroup className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <RevealItem key={category.id}>
              <Link
                href={`/photographers?category=${category.slug}`}
                className="group block bg-[var(--surface-solid)] p-6 transition-colors hover:bg-[rgba(255,255,255,0.07)]"
                transitionTypes={NAV_FORWARD}
              >
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--muted-ink)]">Category</p>
                <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)]">{category.name}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{category.description}</p>
                <span className="mt-6 inline-flex items-center text-sm font-medium text-[var(--accent)]">
                  Browse
                  <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">-&gt;</span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </StaggerGroup>
      </main>
    </PageTransition>
  );
}


