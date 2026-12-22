import { PageTransition } from "@/components/motion/page-transition";
import { RevealItem, StaggerGroup } from "@/components/motion/reveal";

export const metadata = { title: "Admin" };

const items = [
  { label: "Verification queue", value: "0", note: "Awaiting review" },
  { label: "Open reports", value: "0", note: "Flagged items" },
  { label: "Bookings today", value: "0", note: "Requests and confirmations" },
  { label: "Payments", value: "—", note: "Provider connection pending" },
];

export default function AdminPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <StaggerGroup>
          <RevealItem>
            <p className="section-label">Admin</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Operations</h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
              Verification, moderation, and ops tools go here (demo).
            </p>
          </RevealItem>
        </StaggerGroup>
        <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <RevealItem key={item.label}>
              <div className="surface-card p-5">
                <p className="text-sm text-[var(--muted-ink)]">{item.label}</p>
                <p className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">{item.note}</p>
              </div>
            </RevealItem>
          ))}
        </StaggerGroup>
      </main>
    </PageTransition>
  );
}
