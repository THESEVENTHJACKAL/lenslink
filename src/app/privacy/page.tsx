import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { NAV_FORWARD } from "@/lib/motion";

export const metadata = {
  title: "Privacy",
  description: "How the LensLink demo handles the information you enter.",
};

const sections = [
  {
    title: "Demo scope",
    text: "LensLink is a demonstration interface. Accounts, bookings, messages, and uploads are simulated. Nothing you enter is sent to a server or stored between visits.",
  },
  {
    title: "What you enter",
    text: "Forms on this site keep sample data in your browser only so you can explore each step. Closing or refreshing the page clears it.",
  },
  {
    title: "External images",
    text: "Portfolio images load from Unsplash. Your browser requests those images directly from Unsplash when you view a page.",
  },
  {
    title: "No tracking",
    text: "This demo uses no analytics, advertising cookies, or third party tracking scripts.",
  },
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">Legal</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Privacy
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              A short note on how this demo handles information.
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
