import Link from "next/link";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { StatusChip } from "@/components/dashboard/status-chip";

export const metadata = { title: "Photographer dashboard" };

const stats = [
  { label: "New requests", value: "3", note: "2 need a reply today" },
  { label: "Upcoming shoots", value: "4", note: "Next: Sat, 24 May 2026" },
  { label: "This month (demo)", value: "NGN 720,000", note: "Confirmed bookings" },
  { label: "Profile views", value: "128", note: "Last 30 days" },
];

const requests = [
  { id: "R-2041", client: "Adaeze Okafor", type: "Portrait Session", date: "Sat, 24 May 2026", location: "Lekki, Lagos", value: "NGN 150,000", status: "New", tone: "warning" as const },
  { id: "R-2042", client: "Tomi A.", type: "Family Session", date: "Sun, 14 Jun 2026", location: "Port Harcourt", value: "NGN 80,000", status: "New", tone: "warning" as const },
  { id: "R-2039", client: "Kemi & Tunde", type: "Engagement Session", date: "Fri, 5 Jun 2026", location: "Ibadan", value: "NGN 400,000", status: "Replied", tone: "neutral" as const },
];

const upcoming = [
  { id: "B-1042", client: "Adaeze Okafor", type: "Portrait Session", when: "Sat, 24 May 2026 · 10:00", status: "Confirmed" },
  { id: "B-1043", client: "Studio Luma", type: "Brand Session", when: "Tue, 2 Jun 2026 · 09:00", status: "Awaiting payment" },
];

export default function PhotographerDashboardPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <p className="section-label">Photographer dashboard</p>
          <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Your bookings, at a glance</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
            Requests, packages, and profile stats. Demo data.
          </p>
        </Reveal>
        <Reveal className="flex flex-wrap gap-3">
          <Link href="/onboarding" className="btn-secondary">Edit profile setup</Link>
          <Link href="/dashboard" className="btn-secondary">Customer view</Link>
        </Reveal>
      </div>

      <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <RevealItem key={stat.label}>
            <div className="surface-card p-5">
              <p className="text-sm text-[var(--muted-ink)]">{stat.label}</p>
              <p className="mt-3 font-serif text-4xl tracking-[-0.02em] text-[var(--foreground)]">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">{stat.note}</p>
            </div>
          </RevealItem>
        ))}
      </StaggerGroup>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.35fr_.85fr]">
        <section className="border border-[var(--line)] bg-[var(--surface-solid)]">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
            <Reveal>
              <h2 className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">Booking requests</h2>
              <p className="mt-1 text-sm text-[var(--muted-ink)]">Reply with clear details.</p>
            </Reveal>
            <span className="text-sm text-[var(--muted-ink)]">{requests.length} open</span>
          </div>
          <StaggerGroup className="divide-y divide-[var(--line)]">
            {requests.map((r) => (
              <RevealItem key={r.id}>
                <div className="grid gap-4 px-5 py-5 md:grid-cols-[1fr_auto] md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-medium text-[var(--foreground)]">{r.client}</p>
                      <StatusChip tone={r.tone} status={r.status} />
                    </div>
                    <p className="mt-2 text-sm text-[var(--foreground)]">{r.type} <span className="text-[var(--muted-ink)]">· {r.value}</span></p>
                    <p className="mt-1 text-sm text-[var(--muted-ink)]">{r.date} · {r.location}</p>
                    <p className="mt-1 text-xs text-[var(--muted-ink)]">{r.id}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <Link href="/dashboard/bookings" className="btn-primary min-h-10 px-4 py-2 text-sm">Review request</Link>
                    <Link href="/dashboard/messages" className="btn-secondary min-h-10 px-4 py-2 text-sm">Message</Link>
                  </div>
                </div>
              </RevealItem>
            ))}
          </StaggerGroup>
        </section>

        <div className="space-y-6">
          <section className="border border-[var(--line)] bg-[var(--surface-solid)] p-5">
            <Reveal>
              <h2 className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">Upcoming shoots</h2>
            </Reveal>
            <StaggerGroup className="mt-5 space-y-4">
              {upcoming.map((b) => (
                <RevealItem key={b.id}>
                  <div className="border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[var(--foreground)]">{b.client}</p>
                      <StatusChip tone={b.status === "Confirmed" ? "success" : "warning"} status={b.status} />
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted-ink)]">{b.type}</p>
                    <p className="mt-1 text-sm text-[var(--muted-ink)]">{b.when}</p>
                  </div>
                </RevealItem>
              ))}
            </StaggerGroup>
          </section>

          <section className="border border-[var(--line)] bg-[var(--surface-muted)] p-5">
            <Reveal>
              <p className="section-label">Manage</p>
            </Reveal>
            <StaggerGroup className="mt-4 grid gap-3">
              <RevealItem><Link href="/onboarding" className="nav-link text-sm">Profile &amp; portfolio</Link></RevealItem>
              <RevealItem><Link href="/onboarding" className="nav-link text-sm">Packages &amp; pricing</Link></RevealItem>
              <RevealItem><Link href="/dashboard/messages" className="nav-link text-sm">Messages</Link></RevealItem>
              <RevealItem><Link href="/dashboard/profile" className="nav-link text-sm">Account settings</Link></RevealItem>
            </StaggerGroup>
            <p className="mt-5 border-t border-[var(--line)] pt-4 text-xs leading-6 text-[var(--muted-ink)]">
              Payments and analytics come later. No earnings are processed (demo).
            </p>
          </section>
        </div>
      </div>
    </main>
    </PageTransition>
  );
}
