import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { StatusChip } from "@/components/dashboard/status-chip";

export const metadata = { title: "Bookings" };

const bookings = [
  { id: "B-1042", name: "Amara Studio", role: "Portrait Session", date: "Sat, 24 May 2026 · 10:00", location: "Lekki, Lagos", price: "NGN 150,000", status: "Confirmed", statusTone: "success" as const, next: "View details" },
  { id: "B-1043", name: "Northlight Collective", role: "Brand Session", date: "Tue, 2 Jun 2026 · 09:00", location: "Wuse 2, Abuja", price: "NGN 350,000", status: "Awaiting payment", statusTone: "warning" as const, next: "Complete payment" },
  { id: "B-1044", name: "Sunday Portraits", role: "Family Session", date: "Sun, 14 Jun 2026 · 16:00", location: "Port Harcourt", price: "NGN 80,000", status: "Request sent", statusTone: "neutral" as const, next: "Awaiting response" },
  { id: "B-1018", name: "Luma Weddings", role: "Engagement Session", date: "Sat, 12 Apr 2026 · 15:00", location: "Ibadan", price: "NGN 400,000", status: "Completed", statusTone: "success" as const, next: "Leave a review" },
];

export default function DashboardBookingsPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="section-label">Dashboard</p>
          <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Bookings</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
            Track requests, confirmations, and completed sessions.
          </p>
        </Reveal>
        <Reveal>
          <Link href="/photographers" className="btn-secondary">New booking request</Link>
        </Reveal>
      </div>

      <Reveal className="mt-8 overflow-x-auto border border-[var(--line)] bg-[var(--surface-solid)]">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[var(--surface-muted)] text-[var(--muted-ink)]">
            <tr>
              <th className="px-5 py-4 font-medium">Booking</th>
              <th className="px-5 py-4 font-medium">Date & location</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Next step</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {bookings.map((booking) => (
              <tr key={booking.id} className="align-top">
                <td className="px-5 py-4">
                  <p className="font-medium text-[var(--foreground)]">{booking.name}</p>
                  <p className="mt-1 text-[var(--muted-ink)]">{booking.role}</p>
                  <p className="mt-1 text-xs text-[var(--muted-ink)]">{booking.id}</p>
                </td>
                <td className="px-5 py-4 text-[var(--muted-ink)]">
                  <p>{booking.date}</p>
                  <p className="mt-1">{booking.location}</p>
                </td>
                <td className="px-5 py-4 text-[var(--foreground)]">{booking.price}</td>
                <td className="px-5 py-4"><StatusChip tone={booking.statusTone} status={booking.status} /></td>
                <td className="px-5 py-4"><span className="text-[var(--foreground)]">{booking.next}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <p className="mt-4 text-xs leading-6 text-[var(--muted-ink)]">Sample booking data.</p>
    </main>
    </PageTransition>
  );
}
