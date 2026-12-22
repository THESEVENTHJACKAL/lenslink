import Image from "next/image";
import Link from "next/link";
import { PhotographerCard } from "@/components/photographer-card";
import { TaglineReveal } from "@/components/tagline-reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { categories, photographers, testimonials } from "@/lib/mock-data";
import { NAV_FORWARD } from "@/lib/motion";

const steps = [
  {
    title: "Search your way",
    description: "Pick a style, place, and date.",
  },
  {
    title: "Compare clearly",
    description: "See work, packages, and reviews.",
  },
  {
    title: "Request and track",
    description: "Send one clear request. Track it here.",
  },
];

const trustPoints = [
  { label: "Style first", text: "See the work before you ask." },
  { label: "Clear packages", text: "Know the price and what’s included." },
  { label: "Booking clarity", text: "Requests and next steps stay visible." },
];

const faqs = [
  {
    question: "What can I try in this demo?",
    answer: "Browse sample portfolios, filter by style and location, and walk through a booking request. Sign in, messaging, uploads, and payments are demo only.",
  },
  {
    question: "Does sending a request book a photographer?",
    answer: "No. The confirmation screen is a demo. No booking is created and no payment is taken.",
  },
  {
    question: "Are the profiles and reviews real?",
    answer: "No. Photographer profiles, packages, prices, and testimonials are sample content for demonstration.",
  },
  {
    question: "How do I compare photographers?",
    answer: "Open any profile to see the portfolio, packages, inclusions, and sample reviews. Use the discover filters to narrow by category, city, and budget.",
  },
  {
    question: "What does browsing cost?",
    answer: "Browsing is free. Prices shown in sample packages are demo values and are never charged.",
  },
  {
    question: "Can I set up a photographer profile?",
    answer: "Yes. Registration and profile setup are interactive demos. Nothing you type is stored or published.",
  },
  {
    question: "Where do my bookings and messages appear?",
    answer: "The dashboards show sample bookings and messages so you can explore the layout. No data is saved between visits.",
  },
  {
    question: "What is planned for launch?",
    answer: "Payments, verification, messaging, and account storage connect before launch. The about page describes the current scope.",
  },
];

export default function Home() {
  const featured = photographers.slice(0, 4);

  return (
    <PageTransition>
      <main>
      <section className="aurora-panel border-b border-[var(--line)] bg-[linear-gradient(180deg,#0a101a_0%,#0d1522_45%,#0a101a_100%)]">
        <div className="page-frame grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:gap-14 lg:py-20">
          <div>
            <StaggerGroup>
              <RevealItem>
                <p className="section-label">Find and book photographers</p>
              </RevealItem>
              <RevealItem>
                <h1 className="mt-5 max-w-3xl font-serif text-[3.25rem] leading-[0.92] tracking-[-0.035em] text-[var(--foreground)] sm:text-6xl lg:text-[4.5rem]">
                  Book the photographer whose work feels right.
                </h1>
              </RevealItem>
              <RevealItem>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted-ink)]">
                  Compare styles, packages, and reviews for any shoot.
                </p>
              </RevealItem>
            </StaggerGroup>

            <form action="/photographers" className="mt-8 rounded-2xl border border-[var(--line)] bg-[rgba(18,26,39,0.72)] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md sm:p-5">
              <div className="grid gap-4 md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-end">
                <label className="field-label">
                  <span>Shoot type</span>
                  <select name="category" className="field-input">
                    <option value="">All categories</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.slug}>{category.name}</option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  <span>Location</span>
                  <input name="location" placeholder="City or area" className="field-input" autoComplete="off" />
                </label>
                <label className="field-label">
                  <span>Date</span>
                  <input type="date" name="date" className="field-input" />
                </label>
                <button type="submit" className="btn-primary w-full md:w-auto">Search</button>
              </div>
              <p className="mt-4 text-sm text-[var(--muted-ink)]">
                Popular:{" "}
                {categories.slice(0, 3).map((category, index) => (
                  <span key={category.id}>
                    <Link href={`/photographers?category=${category.slug}`} className="text-link" transitionTypes={NAV_FORWARD}>{category.name}</Link>
                    {index < 2 ? <span className="text-[var(--muted-ink)]">, </span> : null}
                  </span>
                ))}
              </p>
            </form>

            <dl className="mt-8 grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <div key={point.label}>
                  <dt className="text-sm font-medium text-[var(--foreground)]">{point.label}</dt>
                  <dd className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">{point.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-6 text-[var(--muted-ink)]">
              “{testimonials[0].quote}”{" "}
              <span className="font-medium text-[var(--foreground)]">{testimonials[0].name}</span>, {testimonials[0].role}. Sample testimonial for demonstration.
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--line)] bg-[#182233] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"><div className="pointer-events-none absolute -inset-6 z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_top,rgba(139,227,209,0.18),transparent_60%)]" />
              <ImageReveal className="absolute inset-0" priority>
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
                  alt="A photographer capturing an outdoor wedding moment"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </ImageReveal>
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto] items-end gap-4 border-t border-[var(--line)] pt-4">
              <p className="max-w-sm text-sm leading-6 text-[var(--muted-ink)]">
                For moments worth more than a quick search.
              </p>
              <p className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">Weddings, portraits, brands</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-frame py-14 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-label">Browse by category</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                Choose your shoot.
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <Link href="/categories" className="text-link text-sm font-medium" transitionTypes={NAV_FORWARD}>All categories</Link>
          </Reveal>
        </div>
        <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((category) => (
            <RevealItem key={category.id}>
              <Link href={`/photographers?category=${category.slug}`} className="group block relative overflow-hidden border border-[var(--line)] bg-[#182233]" transitionTypes={NAV_FORWARD}>
                <div className="relative aspect-[4/3]">
                  <ImageReveal className="absolute inset-0">
                    <Image src={category.imageUrl} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  </ImageReveal>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  
                    <h3 className="mt-2 font-serif text-3xl tracking-[-0.02em]">{category.name}</h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">{category.description}</p>
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-muted)]">
        <div className="page-frame py-14 sm:py-16">
          <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <div>
                <p className="section-label">Featured photographers</p>
                <h2 className="mt-4 font-serif text-4xl leading-[1] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">Good work speaks first.</h2>
              </div>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
                Sample profiles with clear work, styles, and pricing.
              </p>
            </Reveal>
          </div>
          <StaggerGroup className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((photographer) => (
              <RevealItem key={photographer.id}>
                <PhotographerCard
                  photographer={photographer}
                  imageTransitionName={`photographer-${photographer.slug}`}
                />
              </RevealItem>
            ))}
          </StaggerGroup>
          <Reveal>
            <div className="mt-10">
              <Link href="/photographers" className="btn-secondary" transitionTypes={NAV_FORWARD}>Browse all photographers</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <TaglineReveal />

      <section className="page-frame py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="section-label">How it works</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                Simple from search to request.
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-[var(--muted-ink)]">
                Find the right fit. Know the next step.
              </p>
            </Reveal>
            <Reveal>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/how-it-works" className="btn-secondary" transitionTypes={NAV_FORWARD}>Full process</Link>
                <Link href={siteConfig.cta.secondary.href} className="text-link self-center text-sm font-medium" transitionTypes={NAV_FORWARD}>Join as a photographer</Link>
              </div>
            </Reveal>
          </div>
          <StaggerGroup>
            <ol className="grid gap-0 border-t border-[var(--line)]">
              {steps.map((step, index) => (
                <li key={step.title} className="grid gap-3 border-b border-[var(--line)] py-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <RevealItem>
                    <p className="font-serif text-3xl leading-none text-[var(--accent)]">0{index + 1}</p>
                  </RevealItem>
                  <RevealItem>
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.01em] text-[var(--foreground)]">{step.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--muted-ink)]">{step.description}</p>
                    </div>
                  </RevealItem>
                </li>
              ))}
            </ol>
          </StaggerGroup>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-solid)]">
        <div className="page-frame py-14 sm:py-16">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-label">Sample stories</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                Details that build trust.
              </h2>
            </div>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <RevealItem key={item.name}>
                <figure className="border border-[var(--line)] bg-[var(--background)] p-6">
                  <blockquote className="text-base leading-8 text-[var(--foreground)]">“{item.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-[var(--line)] pt-4">
                    <p className="font-medium text-[var(--foreground)]">{item.name}</p>
                    <p className="mt-1 text-sm text-[var(--muted-ink)]">{item.role}</p>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </StaggerGroup>
          <p className="mt-6 text-xs text-[var(--muted-ink)]">Sample testimonials for demonstration.</p>
        </div>
      </section>

      <section className="aurora-panel border-t border-[var(--line)] bg-[rgba(139,227,209,0.06)]">
        <div className="page-frame grid gap-6 py-12 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-label">For photographers</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                Let your work speak.
              </h2>
              <p className="mt-4 text-base leading-7 text-[var(--muted-ink)]">
                Show your style, set clear prices, and get useful requests.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div>
              <Link href="/register?role=photographer" className="btn-primary" transitionTypes={NAV_FORWARD}>Create your profile</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="border-t border-[var(--line)] bg-[var(--surface-muted)]">
        <div className="page-frame py-14 sm:py-16">
          <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <div className="max-w-2xl">
                <p className="section-label">Questions</p>
                <h2 id="faq-heading" className="heading-4 mt-4 font-serif tracking-[-0.03em] text-[var(--foreground)]">
                  Know what happens before you start.
                </h2>
              </div>
            </Reveal>
            <Reveal>
              <p className="body-3 max-w-xl text-[var(--muted-ink)]">
                Explore every flow freely. No payment is taken, no message is sent, and nothing you enter is stored.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-3 lg:grid-cols-2">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary className="text-base">{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col gap-4 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h3 className="heading-4 font-serif tracking-[-0.03em] text-[var(--foreground)]">
                  Start with the work.
                </h3>
                <p className="body-3 mt-2 text-[var(--muted-ink)]">
                  Browse sample photographers by style, place, and budget.
                </p>
              </div>
              <Link href="/photographers" className="btn-primary shrink-0" transitionTypes={NAV_FORWARD}>Find a photographer</Link>
            </div>
          </Reveal>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
      </section>
    </main>
    </PageTransition>
  );
}

