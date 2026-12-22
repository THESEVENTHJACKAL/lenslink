import { PageTransition } from "@/components/motion/page-transition";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";

export const metadata = {
  title: "How it works",
  description: "How customers and photographers use LensLink.",
};

const customerSteps = [
  { title: "Search your way", detail: "Pick a style, place, and date." },
  { title: "Compare first", detail: "Review work, packages, price, and policies." },
  { title: "Send one clear request", detail: "Share your brief and must-haves. Photographer can accept or ask." },
  { title: "Confirm and prepare", detail: "Agreed details and next steps stay together." },
];

const photographerSteps = [
  { title: "Show your style", detail: "Add work, areas, and the jobs you want." },
  { title: "Set clear packages", detail: "Price, inclusions, and availability in one place." },
  { title: "Reply with context", detail: "Ask questions. Accept the work you want." },
  { title: "Deliver and build trust", detail: "Finish the booking, then get verified reviews." },
];

export default function HowItWorksPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup className="max-w-3xl">
          <RevealItem>
            <p className="section-label">How it works</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
              Book with fewer surprises.
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              Style, price, availability, and next steps. Nothing hidden.
            </p>
          </RevealItem>
        </StaggerGroup>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <section aria-labelledby="for-customers">
          <Reveal>
            <div className="border-b border-[var(--line)] pb-5">
              <p className="section-label">For customers</p>
              <h2 id="for-customers" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                From search to shoot day
              </h2>
            </div>
          </Reveal>
          <StaggerGroup>
            <ol className="mt-2">
              {customerSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[var(--line)] py-6">
                  <RevealItem>
                    <span className="font-serif text-3xl leading-none text-[var(--accent)]">0{index + 1}</span>
                  </RevealItem>
                  <RevealItem>
                    <div>
                      <h3 className="text-lg font-medium text-[var(--foreground)]">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{step.detail}</p>
                    </div>
                  </RevealItem>
                </li>
              ))}
            </ol>
          </StaggerGroup>
        </section>

        <section aria-labelledby="for-photographers">
          <Reveal>
            <div className="border-b border-[var(--line)] pb-5">
              <p className="section-label">For photographers</p>
              <h2 id="for-photographers" className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">
                Work you want, with context
              </h2>
            </div>
          </Reveal>
          <StaggerGroup>
            <ol className="mt-2">
              {photographerSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[var(--line)] py-6">
                  <RevealItem>
                    <span className="font-serif text-3xl leading-none text-[var(--accent)]">0{index + 1}</span>
                  </RevealItem>
                  <RevealItem>
                    <div>
                      <h3 className="text-lg font-medium text-[var(--foreground)]">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{step.detail}</p>
                    </div>
                  </RevealItem>
                </li>
              ))}
            </ol>
          </StaggerGroup>
        </section>
      </div>

      <div className="mt-12 border border-[var(--line)] bg-[var(--surface-muted)] p-6 sm:p-8">
        <Reveal>
          <p className="section-label">Trust and clarity</p>
        </Reveal>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          <div>
            <h2 className="text-base font-medium text-[var(--foreground)]">Transparent before booking</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Packages and policies up front.</p>
          </div>
          <div>
            <h2 className="text-base font-medium text-[var(--foreground)]">Status you can follow</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Every booking has a clear state.</p>
          </div>
          <div>
            <h2 className="text-base font-medium text-[var(--foreground)]">Built for real work</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Details stay next to the booking.</p>
          </div>
        </div>
      </div>
    </main>
    </PageTransition>
  );
}
