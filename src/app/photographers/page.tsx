import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { PhotographerCard } from "@/components/photographer-card";
import { Skeleton, SkeletonGrid } from "@/components/skeleton";
import { PageTransition } from "@/components/motion/page-transition";
import { categories, photographers } from "@/lib/mock-data";
import { NAV_BACK, NAV_FORWARD } from "@/lib/motion";

type SearchParams = Promise<{ category?: string; location?: string; date?: string; q?: string; maxPrice?: string; verified?: string; sort?: string }>;

export const metadata = {
  title: "Discover photographers",
  description: "Browse photographers by category, location, date, and budget.",
};

function normalize(value: string) {
  return value.toLowerCase().trim();
}

async function PhotographerResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const category = normalize(params.category ?? "");
  const location = normalize(params.location ?? "");
  const q = normalize(params.q ?? "");
  const date = params.date ?? "";
  const maxPrice = Number(params.maxPrice || 0);
  const verifiedOnly = params.verified === "1";
  const sort = params.sort || "recommended";

  const selectedCategory = categories.find((c) => c.slug === category);

  let filtered = photographers.filter((photographer) => {
    const matchesCategory =
      !category ||
      photographer.specialties.some((s) => normalize(s).includes(category.replace(/-/g, " "))) ||
      photographer.specialties.some((s) => normalize(s).includes(normalize(selectedCategory?.name ?? "")));
    const matchesLocation = !location || normalize(photographer.location).includes(location) || normalize(photographer.serviceArea).includes(location);
    const matchesQuery =
      !q ||
      normalize(photographer.displayName).includes(q) ||
      normalize(photographer.bio).includes(q) ||
      photographer.specialties.some((s) => normalize(s).includes(q));
    const matchesPrice = !maxPrice || (photographer.startingPriceAmount ?? 0) <= maxPrice;
    const matchesVerified = !verifiedOnly || photographer.verified;
    return matchesCategory && matchesLocation && matchesQuery && matchesPrice && matchesVerified;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sort === "rating") return (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0);
    if (sort === "price-low") return (a.startingPriceAmount ?? 999999999) - (b.startingPriceAmount ?? 999999999);
    if (sort === "price-high") return (b.startingPriceAmount ?? 0) - (a.startingPriceAmount ?? 0);
    if (sort === "reviews") return b.reviewCount - a.reviewCount;
    // recommended: verified + rating + reviews
    const score = (p: typeof a) => (p.verified ? 2 : 0) + (p.ratingAverage ?? 0) + p.reviewCount / 100;
    return score(b) - score(a);
  });

  const hasFilters = Boolean(category || location || q || date || maxPrice || verifiedOnly || (sort && sort !== "recommended"));

  return (
    <>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <p className="text-sm text-[var(--muted-ink)]">
            <span className="font-medium text-[var(--foreground)]">{filtered.length}</span>{" "}
            photographer{filtered.length === 1 ? "" : "s"}
            {selectedCategory ? ` for ${selectedCategory.name.toLowerCase()}` : ""}
            {location ? ` near “${params.location}”` : ""}
            {q ? ` matching “${params.q}”` : ""}
          </p>
          {date && (
            <p className="mt-1 text-sm text-[var(--muted-ink)]">
              Date: <span className="font-medium text-[var(--foreground)]">{date}</span> · Photographer confirms in demo.
            </p>
          )}
        </div>
        {hasFilters && (
          <Link href="/photographers" className="text-link text-sm" transitionTypes={NAV_BACK}>Clear filters</Link>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((photographer) => (
            <PhotographerCard
              key={photographer.id}
              photographer={photographer}
              imageTransitionName={`photographer-${photographer.slug}`}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-[var(--line-strong)] bg-[var(--surface-solid)] px-6 py-12 text-center">
          <p className="section-label">No matches</p>
          <h2 className="mt-3 font-serif text-3xl text-[var(--foreground)]">Try a wider search</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--muted-ink)]">
            Try another category, city, budget, or clear filters.
          </p>
          <Link href="/photographers" className="btn-secondary mt-6" transitionTypes={NAV_FORWARD}>Show all photographers</Link>
        </div>
      )}
    </>
  );
}

async function Filters({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  return (
    <form className="mt-8 border border-[var(--line)] bg-[var(--surface-solid)] p-4 sm:p-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.1fr_.9fr_.9fr_.8fr]">
        <label className="field-label">
          <span>Name or style</span>
          <input name="q" defaultValue={params.q ?? ""} placeholder="e.g. editorial, Amara" className="field-input" />
        </label>
        <label className="field-label">
          <span>Category</span>
          <select name="category" defaultValue={params.category ?? ""} className="field-input">
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>{cat.name}</option>
            ))}
          </select>
        </label>
        <label className="field-label">
          <span>Location</span>
          <input name="location" defaultValue={params.location ?? ""} placeholder="City or area" className="field-input" />
        </label>
        <label className="field-label">
          <span>Date</span>
          <input type="date" name="date" defaultValue={params.date ?? ""} className="field-input" />
        </label>
      </div>
      <div className="mt-4 grid gap-4 border-t border-[var(--line)] pt-4 md:grid-cols-2 xl:grid-cols-[.8fr_.8fr_.8fr_auto] md:items-end">
        <label className="field-label">
          <span>Max budget (NGN)</span>
          <select name="maxPrice" defaultValue={params.maxPrice ?? ""} className="field-input">
            <option value="">Any budget</option>
            <option value="100000">Up to NGN 100,000</option>
            <option value="200000">Up to NGN 200,000</option>
            <option value="350000">Up to NGN 350,000</option>
            <option value="500000">Up to NGN 500,000</option>
            <option value="1000000">Up to NGN 1,000,000</option>
          </select>
        </label>
        <label className="field-label">
          <span>Sort by</span>
          <select name="sort" defaultValue={params.sort ?? "recommended"} className="field-input">
            <option value="recommended">Recommended</option>
            <option value="rating">Highest rated</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="reviews">Most reviewed</option>
          </select>
        </label>
        <label className="flex min-h-12 items-center gap-3 self-end rounded-[2px] border border-[var(--line)] bg-[var(--background)] px-4 text-sm text-[var(--foreground)]">
          <input type="checkbox" name="verified" value="1" defaultChecked={params.verified === "1"} className="h-4 w-4 accent-[#8be3d1]" />
          <span>Verified only</span>
        </label>
        <div className="flex gap-3 md:justify-end">
          <button type="submit" className="btn-primary w-full md:w-auto">Search</button>
        </div>
      </div>
    </form>
  );
}

function ResultsFallback() {
  return <SkeletonGrid count={6} />;
}

export default function PhotographersPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <div className="grid gap-6 border-b border-[var(--line)] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="section-label">Discover photographers</p>
          <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
            Find the person behind the camera.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)] sm:text-lg">
            Filter by style, place, and budget. Compare, then request.
          </p>
        </div>
        <p className="max-w-xs text-sm leading-6 text-[var(--muted-ink)]">
          <span className="font-medium text-[var(--foreground)]">Demo data.</span> Profiles and reviews are samples.
        </p>
      </div>

      <Suspense
        fallback={
          <ViewTransition exit="slide-down">
            <Skeleton className="mt-8 h-52 w-full rounded-none border border-[var(--line)] bg-[var(--surface-solid)]" />
          </ViewTransition>
        }
      >
        <ViewTransition enter="slide-up" default="none">
          <Filters searchParams={searchParams} />
        </ViewTransition>
      </Suspense>

      <Suspense
        fallback={
          <ViewTransition exit="slide-down">
            <ResultsFallback />
          </ViewTransition>
        }
      >
        <ViewTransition enter="slide-up" default="none">
          <PhotographerResults searchParams={searchParams} />
        </ViewTransition>
      </Suspense>
    </main>
    </PageTransition>
  );
}
