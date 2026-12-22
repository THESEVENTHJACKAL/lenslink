"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { formatMoney } from "@/lib/mock-data";
import { EASE_OUT, MOTION, NAV_BACK, NAV_FORWARD } from "@/lib/motion";
import type { PhotographerProfile } from "@/types";

type Props = { photographer: PhotographerProfile; initialPackageId?: string };

const steps = ["Session details", "Your details", "Review request"];

export function BookingFlow({ photographer, initialPackageId }: Props) {
  const [step, setStep] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [pkgId, setPkgId] = useState(initialPackageId || photographer.packages[0]?.id || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [location, setLocation] = useState("");
  const [eventType, setEventType] = useState(photographer.specialties[0] || "");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const reduced = useReducedMotion();

  const selectedPackage = useMemo(
    () => photographer.packages.find((p) => p.id === pkgId) || photographer.packages[0],
    [photographer.packages, pkgId]
  );

  const canNext =
    (step === 0 && Boolean(pkgId && date && time && location && eventType)) ||
    (step === 1 && Boolean(name && email)) ||
    step === 2;

  const goBack = () => {
    setStepDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const goNext = () => {
    if (!canNext) return;
    setStepDirection(1);
    setStep((s) => s + 1);
  };

  if (submitted) {
    return (
      <AnimatePresence>
        <m.div
          key="booking-success"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          transition={reduced ? { duration: 0 } : { duration: MOTION.reveal, ease: EASE_OUT }}
          className="mx-auto max-w-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-8 sm:p-10"
        >
          <p className="section-label">Request sent (demo)</p>
          <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Request ready.</h1>
          <p className="mt-5 text-base leading-7 text-[var(--muted-ink)]">
            Demo only. No booking was made or payment taken.
          </p>
          <div className="mt-8 border border-[var(--line)] bg-[var(--surface-muted)] p-5 text-sm">
            <dl className="space-y-3">
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Photographer</dt><dd className="font-medium text-[var(--foreground)]">{photographer.displayName}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Package</dt><dd className="font-medium text-[var(--foreground)]">{selectedPackage?.name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Date & time</dt><dd className="font-medium text-[var(--foreground)]">{date} at {time}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Location</dt><dd className="text-right font-medium text-[var(--foreground)]">{location}</dd></div>
            </dl>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/photographers/${photographer.slug}`} className="btn-primary" transitionTypes={NAV_BACK}>Back to profile</Link>
            <Link href="/photographers" className="btn-secondary" transitionTypes={NAV_FORWARD}>Browse photographers</Link>
          </div>
        </m.div>
      </AnimatePresence>
    );
  }

  const panelTransition = reduced ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
      <div className="border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
        <p className="section-label">Booking request</p>
        <h1 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">Book {photographer.displayName}</h1>
        <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">Send the details. Photographer confirms before payment. Demo only.</p>

        <ol className="mt-8 flex flex-wrap gap-3 border-b border-[var(--line)] pb-6" aria-label="Booking steps">
          {steps.map((label, i) => {
            const active = i <= step;
            const current = i === step;
            return (
              <li key={label} className="flex items-center gap-3 text-sm" aria-current={current ? "step" : undefined}>
                <m.span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs ${active ? "border-[var(--foreground)] bg-[var(--foreground)] text-white" : "border-[var(--line)] text-[var(--muted-ink)]"}`}
                  initial={false}
                  animate={active && !reduced ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                  transition={reduced ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
                >
                  {i + 1}
                </m.span>
                <span className={current ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-ink)]"}>{label}</span>
              </li>
            );
          })}
        </ol>
        <div className="mt-2 h-px w-full bg-[var(--line)]" aria-hidden="true">
          <m.div
            className="h-full bg-[var(--foreground)]"
            style={{ transformOrigin: "left" }}
            initial={false}
            animate={{ scaleX: (step + 1) / steps.length }}
            transition={reduced ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
          />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={step}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: stepDirection * 16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, x: stepDirection * -16 }}
              transition={panelTransition}
              className="space-y-5"
            >
              {step === 0 && (
                <>
                  <label className="field-label">
                    <span>Package</span>
                    <select className="field-input" value={pkgId} onChange={(e) => setPkgId(e.target.value)}>
                      {photographer.packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>{pkg.name} — {formatMoney(pkg.priceAmount, pkg.currency)}</option>
                      ))}
                    </select>
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field-label">
                      <span>Date</span>
                      <input type="date" className="field-input" value={date} onChange={(e) => setDate(e.target.value)} />
                    </label>
                    <label className="field-label">
                      <span>Start time</span>
                      <input type="time" className="field-input" value={time} onChange={(e) => setTime(e.target.value)} />
                    </label>
                  </div>
                  <label className="field-label">
                    <span>Location</span>
                    <input className="field-input" placeholder="City, venue, or address" value={location} onChange={(e) => setLocation(e.target.value)} />
                  </label>
                  <label className="field-label">
                    <span>Session type</span>
                    <input className="field-input" placeholder="e.g. Wedding, portrait session, brand shoot" value={eventType} onChange={(e) => setEventType(e.target.value)} />
                  </label>
                  <label className="field-label">
                    <span>Notes (optional)</span>
                    <textarea className="field-input min-h-32 py-3" placeholder="Occasion, style, must-have shots." value={notes} onChange={(e) => setNotes(e.target.value)} />
                  </label>
                </>
              )}

              {step === 1 && (
                <>
                  <label className="field-label">
                    <span>Name</span>
                    <input className="field-input" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label className="field-label">
                    <span>Email</span>
                    <input type="email" className="field-input" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </label>
                  <label className="field-label">
                    <span>Phone (optional)</span>
                    <input type="tel" className="field-input" autoComplete="tel" placeholder="+234..." value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </label>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Used to coordinate the booking. No account is created (demo).</p>
                </>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-[var(--foreground)]">Review request</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Check the details. Live flow will send this to the photographer.</p>
                  </div>
                  <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm">
                    {[
                      ["Package", selectedPackage?.name],
                      ["Date & time", `${date || "—"} at ${time || "—"}`],
                      ["Location", location || "—"],
                      ["Session type", eventType || "—"],
                      ["Name", name || "—"],
                      ["Email", email || "—"],
                      ["Phone", phone || "Not provided"],
                      ["Notes", notes || "No additional notes"],
                    ].map(([label, value]) => (
                      <div key={label} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
                        <dt className="text-[var(--muted-ink)]">{label}</dt>
                        <dd className="font-medium text-[var(--foreground)]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-6">
          <button type="button" className="btn-secondary" onClick={goBack} disabled={step === 0}>
            Back
          </button>
          {step < 2 ? (
            <button type="button" className="btn-primary" onClick={goNext} disabled={!canNext}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => setSubmitted(true)}>
              Send request (demo)
            </button>
          )}
        </div>
      </div>

      <aside className="surface-card p-6 lg:sticky lg:top-6">
        <p className="section-label">Summary</p>
        <div className="mt-4 flex items-start gap-4">
          <div className="min-w-0">
            <p className="font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)]">{photographer.displayName}</p>
            <p className="mt-1 text-sm text-[var(--muted-ink)]">{photographer.location}</p>
          </div>
        </div>
        <dl className="mt-6 space-y-4 border-y border-[var(--line)] py-5 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Package</dt><dd className="text-right font-medium text-[var(--foreground)]">{selectedPackage?.name}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Price</dt><dd className="font-medium text-[var(--foreground)]">{selectedPackage ? formatMoney(selectedPackage.priceAmount, selectedPackage.currency) : "—"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Duration</dt><dd className="text-[var(--foreground)]">{selectedPackage?.durationMinutes ? `${Math.round(selectedPackage.durationMinutes / 60)} hours` : "TBC"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-[var(--muted-ink)]">Date</dt><dd className="text-[var(--foreground)]">{date || "Select a date"}</dd></div>
        </dl>
        <p className="mt-5 text-xs leading-6 text-[var(--muted-ink)]">No payment now. Photographer confirms details first.</p>
      </aside>
    </div>
  );
}
