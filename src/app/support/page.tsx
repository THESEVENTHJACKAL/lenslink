import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";

export const metadata = {
  title: "Support",
  description: "Get help using LensLink.",
};

const topics = [
  { title: "Booking a photographer", text: "Requests, confirmations, and cancellations.", href: "/how-it-works" },
  { title: "For photographers", text: "Profile, packages, and availability.", href: "/onboarding" },
  { title: "Account & sign in", text: "Dashboard and account details.", href: "/login" },
];

export default function SupportPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">Help</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Support
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              Demo MVP. Guides below are the fastest help for now.
            </p>
          </RevealItem>
        </StaggerGroup>

        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
          {topics.map((topic) => (
            <RevealItem key={topic.title}>
              <Link href={topic.href} className="surface-card block p-6 transition-colors hover:bg-[rgba(255,255,255,0.07)]">
                <h2 className="text-lg font-medium text-[var(--foreground)]">{topic.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{topic.text}</p>
                <span className="mt-5 inline-block text-sm font-medium text-[var(--accent)]">View -&gt;</span>
              </Link>
            </RevealItem>
          ))}
        </StaggerGroup>

        <Reveal>
          <div className="mt-10 border border-[var(--line)] bg-[var(--surface-muted)] p-6">
            <p className="font-medium text-[var(--foreground)]">Need something else?</p>
            <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Live contact comes later. Explore the demo dashboards for now.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/photographers" className="btn-secondary">Browse photographers</Link>
              <Link href="/dashboard" className="btn-secondary">Open dashboard</Link>
            </div>
          </div>
        </Reveal>
      </main>
    </PageTransition>
  );
}
