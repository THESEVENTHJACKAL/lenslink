import Link from "next/link";
import { Reveal, RevealItem, StaggerGroup } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { StatusChip } from "@/components/dashboard/status-chip";
import { NAV_FORWARD } from "@/lib/motion";

export const metadata = { title: "Dashboard" };

const stats = [
  { label: "Upcoming bookings", value: "2", note: "Next: 24 May 2026" },
  { label: "Pending requests", value: "1", note: "Awaiting reply" },
  { label: "Saved photographers", value: "3", note: "Saved for later" },
  { label: "Messages", value: "1", note: "New reply" },
];

const upcoming = [
  { id: "B-1042", name: "Amara Studio", type: "Portrait Session", date: "Sat, 24 May 2026 · 10:00", location: "Lekki, Lagos", status: "Confirmed", statusTone: "success" as const },
  { id: "B-1043", name: "Northlight Collective", type: "Brand Session", date: "Tue, 2 Jun 2026 · 09:00", location: "Wuse 2, Abuja", status: "Awaiting payment", statusTone: "warning" as const },
];

const pending = [
  { id: "B-1044", name: "Sunday Portraits", type: "Family Session", date: "Sun, 14 Jun 2026 · 16:00", location: "Port Harcourt", status: "Request sent", statusTone: "neutral" as const },
];

export default function DashboardPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal className="max-w-3xl">
          <p className="section-label">Customer dashboard</p>
          <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Welcome back</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
            Your requests, messages, and saved photographers. Demo data.
          </p>
        </Reveal>
        <Reveal className="flex flex-wrap gap-3">
          <Link href="/photographers" className="btn-primary" transitionTypes={NAV_FORWARD}>Find a photographer</Link>
          <Link href="/dashboard/photographer" className="btn-secondary" transitionTypes={NAV_FORWARD}>Photographer view</Link>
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

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_.8fr]">
        <section className="border border-[var(--line)] bg-[var(--surface-solid)]">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
            <Reveal>
              <h2 className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">Upcoming bookings</h2>
              <p className="mt-1 text-sm text-[var(--muted-ink)]">Sessions and next actions.</p>
            </Reveal>
            <Reveal>
              <Link href="/dashboard/bookings" className="text-link text-sm" transitionTypes={NAV_FORWARD}>View all</Link>
            </Reveal>
          </div>
          <StaggerGroup className="divide-y divide-[var(--line)]">
            {upcoming.map((booking) => (
              <RevealItem key={booking.id}>
                <div className="grid gap-3 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-medium text-[var(--foreground)]">{booking.name}</p>
                      <StatusChip tone={booking.statusTone} status={booking.status} />
                    </div>
                    <p className="mt-2 text-sm text-[var(--foreground)]">{booking.type}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted-ink)]">{booking.date}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted-ink)]">{booking.location} · <span className="text-[var(--muted-ink)]">{booking.id}</span></p>
                  </div>
                  <Link href="/dashboard/bookings" className="btn-secondary sm:self-center" transitionTypes={NAV_FORWARD}>View details</Link>
                </div>
              </RevealItem>
            ))}
          </StaggerGroup>
        </section>

        <div className="space-y-6">
          <section className="border border-[var(--line)] bg-[var(--surface-solid)] p-5">
            <div className="flex items-center justify-between gap-4">
              <Reveal>
                <h2 className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">Pending requests</h2>
              </Reveal>
              <span className="text-sm text-[var(--muted-ink)]">1</span>
            </div>
            <StaggerGroup className="mt-5 space-y-4">
              {pending.map((item) => (
                <RevealItem key={item.id}>
                  <div className="border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[var(--foreground)]">{item.name}</p>
                      <StatusChip tone={item.statusTone} status={item.status} />
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted-ink)]">{item.type}</p>
                    <p className="mt-1 text-sm text-[var(--muted-ink)]">{item.date}</p>
                  </div>
                </RevealItem>
              ))}
            </StaggerGroup>
          </section>

          <section className="border border-[var(--line)] bg-[var(--surface-muted)] p-5">
            <Reveal>
              <p className="section-label">Quick links</p>
            </Reveal>
            <StaggerGroup className="mt-4 grid gap-3">
              <RevealItem><Link href="/dashboard/messages" className="nav-link text-sm" transitionTypes={NAV_FORWARD}>Messages</Link></RevealItem>
              <RevealItem><Link href="/dashboard/bookings" className="nav-link text-sm" transitionTypes={NAV_FORWARD}>Booking history</Link></RevealItem>
              <RevealItem><Link href="/dashboard/profile" className="nav-link text-sm" transitionTypes={NAV_FORWARD}>Account settings</Link></RevealItem>
              <RevealItem><Link href="/photographers" className="nav-link text-sm" transitionTypes={NAV_FORWARD}>Saved photographers</Link></RevealItem>
            </StaggerGroup>
          </section>
        </div>
      </div>
    </main>
    </PageTransition>
  );
}
