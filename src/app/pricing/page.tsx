import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { NAV_FORWARD } from "@/lib/motion";

export const metadata = {
  title: "Pricing",
  description: "Simple pricing for customers and photographers on LensLink.",
};

const plans = [
  {
    name: "For customers",
    price: "Free",
    note: "to browse and request bookings",
    points: [
      "Browse portfolios and packages",
      "Compare by style and location",
      "Send clear requests",
      "Messages and bookings together",
    ],
    cta: { href: "/photographers", label: "Find a photographer" },
  },
  {
    name: "For photographers",
    price: "Commission-based",
    note: "simple pricing when bookings go live",
    points: [
      "Public profile and portfolio",
      "Clear packages and pricing",
      "Booking requests and messaging",
      "Reviews from completed bookings",
    ],
    cta: { href: "/register?role=photographer", label: "Create a profile" },
    featured: true,
  },
  {
    name: "Teams & studios",
    price: "Custom",
    note: "for multi-photographer studios",
    points: [
      "Team members and calendars",
      "Shared inbox and booking management",
      "Onboarding and support",
      "Priority verification (planned)",
    ],
    cta: { href: "/support", label: "Talk to us" },
  },
];

export default function PricingPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">Pricing</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Simple pricing, built for trust.
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              Browsing is free. Photographer fees are demo-only until launch.
            </p>
          </RevealItem>
        </StaggerGroup>

        <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <RevealItem key={plan.name}>
              <section className={`border p-6 sm:p-7 ${plan.featured ? "border-[var(--foreground)] bg-[var(--surface-solid)]" : "border-[var(--line)] bg-[var(--surface)]"}`}>
                <p className="section-label">{plan.name}</p>
                <p className="mt-4 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">{plan.price}</p>
                <p className="mt-2 text-sm text-[var(--muted-ink)]">{plan.note}</p>
                <ul className="mt-6 space-y-3 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted-ink)]">
                  {plan.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-[var(--accent)]" />
                      <span className="leading-6">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.cta.href} className={`${plan.featured ? "btn-primary" : "btn-secondary"} mt-7 w-full`} transitionTypes={NAV_FORWARD}>
                  {plan.cta.label}
                </Link>
              </section>
            </RevealItem>
          ))}
        </StaggerGroup>

        <p className="mt-6 text-xs leading-6 text-[var(--muted-ink)]">Demo pricing. No payments are collected.</p>
      </main>
    </PageTransition>
  );
}
