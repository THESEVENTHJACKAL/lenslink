import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/page-transition";
import { PhotographerGallery } from "@/components/photographer-gallery";
import { formatMoney, getCategoryBySlug, getPhotographerBySlug, photographers } from "@/lib/mock-data";
import { NAV_BACK, NAV_FORWARD } from "@/lib/motion";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return photographers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const photographer = getPhotographerBySlug(slug);
  if (!photographer) return { title: "Photographer not found" };
  return {
    title: `${photographer.displayName} — Photographer in ${photographer.location}`,
    description: photographer.bio,
  };
}

export default async function PhotographerProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const photographer = getPhotographerBySlug(slug);
  if (!photographer) notFound();

  const similar = photographers
    .filter((p) => p.id !== photographer.id && p.specialties.some((s) => photographer.specialties.includes(s)))
    .slice(0, 2);

  return (
    <PageTransition>
      <main>
        <div className="page-frame py-8 sm:py-10">
        <Link href="/photographers" className="text-link text-sm" transitionTypes={NAV_BACK}>
          Back to photographers
        </Link>
        </div>

      <section className="page-frame pb-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:items-start">
          <div>
            <PhotographerGallery
              slug={photographer.slug}
              cover={{ src: photographer.coverImageUrl, alt: `${photographer.displayName} featured work` }}
              portfolio={photographer.portfolio}
            />

            <div className="mt-8 border-b border-[var(--line)] pb-8">
              <p className="section-label">Photographer</p>
              <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
                      {photographer.displayName}
                    </h1>
                    {photographer.verified && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(127,217,168,0.28)] bg-[rgba(127,217,168,0.08)] px-3 py-1 text-xs font-medium text-[var(--success)]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-base text-[var(--muted-ink)]">
                    {photographer.location} <span className="mx-2 text-[var(--line-strong)]">/</span> {photographer.serviceArea}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted-ink)]">
                    <span>
                      <span className="font-medium text-[var(--foreground)]">
                        {photographer.ratingAverage ? `Rating ${photographer.ratingAverage.toFixed(1)}` : "New"}
                      </span>{" "}
                      ({photographer.reviewCount} review{photographer.reviewCount === 1 ? "" : "s"})
                    </span>
                    <span>{photographer.experienceYears}+ years experience</span>
                    <span>{photographer.responseTime}</span>
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted-ink)]">{photographer.bio}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {photographer.specialties.map((specialty) => {
                  const category = getCategoryBySlug(
                    specialty.toLowerCase().includes("wedding") ? "weddings" :
                    specialty.toLowerCase().includes("portrait") ? "portraits" :
                    specialty.toLowerCase().includes("event") ? "events" :
                    specialty.toLowerCase().includes("family") ? "family" :
                    specialty.toLowerCase().includes("commercial") ? "commercial" :
                    specialty.toLowerCase().includes("fashion") ? "fashion" : ""
                  );
                  return category ? (
                    <Link key={specialty} href={`/photographers?category=${category.slug}`} className="meta-chip hover:border-[var(--line-strong)]" transitionTypes={NAV_BACK}>
                      {specialty}
                    </Link>
                  ) : (
                    <span key={specialty} className="meta-chip">{specialty}</span>
                  );
                })}
              </div>
            </div>

            <section className="mt-10 border-b border-[var(--line)] pb-10" aria-labelledby="portfolio-heading">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="section-label">Portfolio</p>
                  <h2 id="portfolio-heading" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                    Selected work.
                  </h2>
                </div>
                <p className="text-sm text-[var(--muted-ink)]">{photographer.portfolio.length} images</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                {photographer.portfolio.map((image, index) => (
                  <div
                    key={`${image.src}-${index}`}
                    className={`relative overflow-hidden border border-[var(--line)] bg-[#182233] ${
                      image.aspect === "landscape" ? "col-span-2 aspect-[4/3] md:col-span-2" : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes={image.aspect === "landscape" ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-10 border-b border-[var(--line)] pb-10" aria-labelledby="packages-heading">
              <div className="max-w-2xl">
                <p className="section-label">Packages</p>
                <h2 id="packages-heading" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                  Clear packages.
                </h2>
                <p className="mt-3 text-base leading-7 text-[var(--muted-ink)]">
                  Pick a starting point. Confirm extras with {photographer.displayName.split(" ")[0]} later.
                </p>
              </div>
              <div className="mt-6 space-y-4">
                {photographer.packages.map((pkg) => (
                  <article key={pkg.id} className="surface-card p-6">
                    <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-2xl">
                        <h3 className="font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)]">{pkg.name}</h3>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{pkg.description}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="text-sm text-[var(--muted-ink)]">
                          {pkg.pricingType === "from" ? "Starting from" : "Fixed price"}
                        </p>
                        <p className="mt-1 text-2xl font-medium tracking-[-0.02em] text-[var(--foreground)]">
                          {formatMoney(pkg.priceAmount, pkg.currency)}
                        </p>
                        {pkg.durationMinutes && (
                          <p className="mt-2 text-sm text-[var(--muted-ink)]">{Math.round(pkg.durationMinutes / 60)} hour{Math.round(pkg.durationMinutes / 60) === 1 ? "" : "s"}</p>
                        )}
                      </div>
                    </div>
                    <ul className="mt-5 grid gap-x-6 gap-y-3 text-sm text-[var(--foreground)] sm:grid-cols-2">
                      {pkg.inclusions.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-[var(--accent)]" />
                          <span className="leading-6">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                      <p className="text-sm text-[var(--muted-ink)]">{pkg.deliveryTime ? `Delivery: ${pkg.deliveryTime}` : "Delivery: confirmed later"}</p>
                      <Link href={`/book/${photographer.slug}?package=${pkg.id}`} className="text-link text-sm font-medium" transitionTypes={NAV_FORWARD}>
                        Select package
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 border-b border-[var(--line)] pb-10" aria-labelledby="about-heading">
              <p className="section-label">About</p>
              <h2 id="about-heading" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                How {photographer.displayName.split(" ")[0]} works.
              </h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-base font-medium text-[var(--foreground)]">Approach</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{photographer.approach}</p>
                </div>
                <div>
                  <h3 className="text-base font-medium text-[var(--foreground)]">Service area</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{photographer.serviceArea}</p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted-ink)]"><span className="font-medium text-[var(--foreground)]">Availability:</span> {photographer.availabilityNote}</p>
                </div>
              </div>
            </section>

            <section className="mt-10 border-b border-[var(--line)] pb-10" aria-labelledby="reviews-heading">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="section-label">Reviews</p>
                  <h2 id="reviews-heading" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                    What clients say.
                  </h2>
                </div>
                <p className="text-sm text-[var(--muted-ink)]">
                  {photographer.ratingAverage ? `${photographer.ratingAverage.toFixed(1)} average` : "No ratings yet"}
                </p>
              </div>
              <div className="mt-6 grid gap-4">
                {photographer.reviews.map((review) => (
                  <article key={review.id} className="border border-[var(--line)] bg-[var(--surface-solid)] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-[var(--foreground)]">{review.author}</p>
                        <p className="text-sm text-[var(--muted-ink)]">{review.eventType}</p>
                      </div>
                      <p className="text-sm text-[var(--muted-ink)]">
                        <span className="text-[var(--foreground)]" aria-label={`${review.rating} out of 5`}>{"★".repeat(review.rating)}</span>
                        <span className="ml-2">{review.date}</span>
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">“{review.comment}”</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-[var(--muted-ink)]">Demo reviews. Live reviews come from completed bookings.</p>
            </section>

            <section className="mt-10" aria-labelledby="faq-heading">
              <p className="section-label">Questions</p>
              <h2 id="faq-heading" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                Before you book.
              </h2>
              <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {photographer.faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[var(--foreground)]">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="text-[var(--muted-ink)] group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-3 max-w-3xl pr-8 text-sm leading-7 text-[var(--muted-ink)]">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="surface-card p-6 lg:sticky lg:top-6">
            <p className="section-label">Booking</p>
            <h2 className="mt-4 font-serif text-4xl leading-none tracking-[-0.02em] text-[var(--foreground)]">
              Request a session
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted-ink)]">
              Send your date and details. {photographer.displayName.split(" ")[0]} confirms before payment.
            </p>

            <dl className="mt-6 space-y-4 border-y border-[var(--line)] py-5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--muted-ink)]">Starting from</dt>
                <dd className="font-medium text-[var(--foreground)]">
                  {photographer.startingPriceAmount ? formatMoney(photographer.startingPriceAmount, photographer.currency) : "Request a quote"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--muted-ink)]">Rating</dt>
                <dd className="font-medium text-[var(--foreground)]">
                  {photographer.ratingAverage ? `${photographer.ratingAverage.toFixed(1)} (${photographer.reviewCount})` : "None yet"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--muted-ink)]">Response time</dt>
                <dd className="text-right text-[var(--foreground)]">{photographer.responseTime}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--muted-ink)]">Location</dt>
                <dd className="text-right font-medium text-[var(--foreground)]">{photographer.location}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <Link href={`/book/${photographer.slug}`} className="btn-primary w-full" transitionTypes={NAV_FORWARD}>
                Check & request
              </Link>
              <Link href="/how-it-works" className="btn-secondary w-full" transitionTypes={NAV_FORWARD}>
                How booking works
              </Link>
            </div>

            <p className="mt-5 text-xs leading-6 text-[var(--muted-ink)]">
              Demo flow. No payment or real request is sent.
            </p>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="border-t border-[var(--line)] bg-[var(--surface-muted)]">
          <div className="page-frame py-14">
            <p className="section-label">More photographers</p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">Similar styles</h2>
            <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
              {similar.map((p) => (
                <Link key={p.id} href={`/photographers/${p.slug}`} className="group grid gap-4 border border-[var(--line)] bg-[var(--surface-solid)] p-3 sm:grid-cols-[180px_1fr] sm:items-center" transitionTypes={NAV_FORWARD}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#182233] sm:aspect-[4/5]">
                    <Image src={p.coverImageUrl} alt={`${p.displayName} portfolio`} fill className="object-cover transition duration-500 group-hover:scale-[1.015]" sizes="(max-width: 640px) 100vw, 180px" />
                  </div>
                  <div className="p-2">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--muted-ink)]">{p.location}</p>
                    <h3 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)]">{p.displayName}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">{p.specialties.slice(0, 2).join(" · ")}</p>
                    <p className="mt-4 text-sm text-[var(--foreground)]">{p.startingPriceAmount ? `From ${formatMoney(p.startingPriceAmount, p.currency)}` : "Request a quote"}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      </main>
    </PageTransition>
  );
}
