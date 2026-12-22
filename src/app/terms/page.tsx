import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { NAV_FORWARD } from "@/lib/motion";

export const metadata = {
  title: "Terms",
  description: "Terms for using the LensLink demonstration site.",
};

const sections = [
  {
    title: "Demonstration only",
    text: "This site is a product demo. No real bookings, payments, contracts, or messages are created.",
  },
  {
    title: "Sample content",
    text: "Profiles, prices, packages, reviews, and testimonials are samples created for demonstration.",
  },
  {
    title: "No charges",
    text: "No payment is collected and no booking is confirmed. Request confirmations are sample screens.",
  },
  {
    title: "Planned functionality",
    text: "Features shown are a preview of planned work. Payments, verification, messaging, and account storage connect before launch.",
  },
];

export default function TermsPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">Legal</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Terms
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              What this demo does and does not do.
            </p>
          </RevealItem>
        </StaggerGroup>

        <StaggerGroup className="mt-12 grid gap-6 border-t border-[var(--line)] pt-10 md:grid-cols-2">
          {sections.map((section) => (
            <RevealItem key={section.title}>
              <section>
                <h2 className="text-base font-medium text-[var(--foreground)]">{section.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{section.text}</p>
              </section>
            </RevealItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted-ink)]">
          Questions about the demo?{" "}
          <Link href="/support" className="text-link" transitionTypes={NAV_FORWARD}>Visit support</Link>
        </div>
      </main>
    </PageTransition>
  );
}
