"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { EASE_OUT, MOTION } from "@/lib/motion";

const steps = [
  "Account",
  "Your details",
  "Work & area",
  "Portfolio",
  "Packages",
  "Review",
];

const categoryOptions = [
  "Weddings & engagements",
  "Portraits & headshots",
  "Events & parties",
  "Family & maternity",
  "Commercial & brand",
  "Fashion & editorial",
];

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  bio: "",
  years: "",
  responseTime: "Within a few hours",
  categories: ["Weddings & engagements", "Portraits & headshots"] as string[],
  baseCity: "",
  serviceAreas: "",
  styleLine: "",
  packageName: "Portrait Session",
  price: "150000",
  duration: "90 minutes",
  inclusions: "90-minute session\n15 edited images\nOnline gallery\n5-day delivery",
  availability: "",
};

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const [saved, setSaved] = useState(false);
  const [uploadNote, setUploadNote] = useState("");
  const [form, setForm] = useState(initialForm);
  const reduced = useReducedMotion();

  const panelTransition = reduced ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT };

  const toggleCategory = (category: string) => {
    setForm((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }));
  };

  const goBack = () => {
    setStepDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const goNext = () => {
    setSaved(false);
    setStepDirection(1);
    setStep((s) => Math.min(steps.length - 1, s + 1));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
      <aside className="surface-card p-5 lg:sticky lg:top-6">
        <p className="section-label">Onboarding</p>
        <p className="mt-3 font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)]">Set up your profile</p>
        <ol className="mt-6 space-y-3">
          {steps.map((label, i) => {
            const active = i <= step;
            const current = i === step;
            return (
              <li key={label} className="flex items-start gap-3 text-sm" aria-current={current ? "step" : undefined}>
                <m.span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] ${active ? "border-[var(--foreground)] bg-[var(--foreground)] text-white" : "border-[var(--line)] text-[var(--muted-ink)]"}`}
                  initial={false}
                  animate={current && !reduced ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                  transition={reduced ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
                >
                  {i + 1}
                </m.span>
                <span className={current ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-ink)]"}>{label}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 border-t border-[var(--line)] pt-4 text-xs leading-6 text-[var(--muted-ink)]">Demo only. Nothing is saved.</p>
      </aside>

      <div className="border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
        <p className="section-label">Step {step + 1} of {steps.length}</p>
        <h1 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-[var(--foreground)]">{steps[step]}</h1>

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
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Start with the basics.</p>
                  <label className="field-label"><span>Full name / studio name</span><input className="field-input" placeholder="e.g. Amara Studio" value={form.fullName} onChange={(e) => setForm((current) => ({ ...current, fullName: e.target.value }))} /></label>
                  <label className="field-label"><span>Email address</span><input type="email" className="field-input" placeholder="you@example.com" value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} /></label>
                  <label className="field-label"><span>Password</span><input type="password" className="field-input" placeholder="Create a password" value={form.password} onChange={(e) => setForm((current) => ({ ...current, password: e.target.value }))} /></label>
                </>
              )}
              {step === 1 && (
                <>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Tell clients who you are and how you work.</p>
                  <label className="field-label"><span>Short bio</span><textarea className="field-input min-h-32 py-3" placeholder="What do you photograph, and what should clients expect?" value={form.bio} onChange={(e) => setForm((current) => ({ ...current, bio: e.target.value }))} /></label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field-label"><span>Years of experience</span><input type="number" className="field-input" placeholder="e.g. 5" value={form.years} onChange={(e) => setForm((current) => ({ ...current, years: e.target.value }))} /></label>
                    <label className="field-label"><span>Response time</span><select className="field-input" value={form.responseTime} onChange={(e) => setForm((current) => ({ ...current, responseTime: e.target.value }))}><option>Within a few hours</option><option>Within a day</option><option>Within 2 days</option></select></label>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Choose your work and service areas.</p>
                  <fieldset>
                    <legend className="text-sm text-[var(--foreground)]">Photography categories</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {categoryOptions.map((c) => (
                        <label key={c} className="flex items-center gap-3 border border-[var(--line)] px-4 py-3 text-sm text-[var(--foreground)]">
                          <input type="checkbox" className="h-4 w-4 accent-[#8be3d1]" checked={form.categories.includes(c)} onChange={() => toggleCategory(c)} />
                          <span>{c}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field-label"><span>Base city</span><input className="field-input" placeholder="e.g. Lagos" value={form.baseCity} onChange={(e) => setForm((current) => ({ ...current, baseCity: e.target.value }))} /></label>
                    <label className="field-label"><span>Service areas</span><input className="field-input" placeholder="e.g. Lagos, Ibadan, destination" value={form.serviceAreas} onChange={(e) => setForm((current) => ({ ...current, serviceAreas: e.target.value }))} /></label>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Your strongest work goes first.</p>
                  <div className="border border-dashed border-[var(--line-strong)] bg-[var(--surface-muted)] px-6 py-12 text-center">
                    <p className="font-medium text-[var(--foreground)]">Upload portfolio images</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">JPG or PNG. Reorder and group images live.</p>
                    <button type="button" className="btn-secondary mt-5" onClick={() => setUploadNote("Uploads aren’t connected in this demo.")}>Select images (demo)</button>
                    <AnimatePresence initial={false}>
                      {uploadNote ? (
                        <m.p
                          key="upload-note"
                          className="mt-4 text-sm leading-6 text-[var(--muted-ink)]"
                          role="status"
                          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                          exit={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          transition={panelTransition}
                        >
                          {uploadNote}
                        </m.p>
                      ) : null}
                    </AnimatePresence>
                  </div>
                  <label className="field-label"><span>Style line (optional)</span><input className="field-input" placeholder="A short line about your style" value={form.styleLine} onChange={(e) => setForm((current) => ({ ...current, styleLine: e.target.value }))} /></label>
                </>
              )}
              {step === 4 && (
                <>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Set clear pricing and what’s included.</p>
                  <label className="field-label"><span>Package name</span><input className="field-input" placeholder="e.g. Portrait Session" value={form.packageName} onChange={(e) => setForm((current) => ({ ...current, packageName: e.target.value }))} /></label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field-label"><span>Price (NGN)</span><input className="field-input" placeholder="150000" value={form.price} onChange={(e) => setForm((current) => ({ ...current, price: e.target.value }))} /></label>
                    <label className="field-label"><span>Duration</span><input className="field-input" placeholder="e.g. 90 minutes" value={form.duration} onChange={(e) => setForm((current) => ({ ...current, duration: e.target.value }))} /></label>
                  </div>
                  <label className="field-label"><span>What&apos;s included</span><textarea className="field-input min-h-28 py-3" value={form.inclusions} onChange={(e) => setForm((current) => ({ ...current, inclusions: e.target.value }))} /></label>
                </>
              )}
              {step === 5 && (
                <>
                  <p className="text-sm leading-7 text-[var(--muted-ink)]">Set availability, then review.</p>
                  <label className="field-label"><span>Availability note</span><input className="field-input" placeholder="e.g. Accepting bookings for weekends in 2026" value={form.availability} onChange={(e) => setForm((current) => ({ ...current, availability: e.target.value }))} /></label>
                  <div className="border border-[var(--line)] bg-[var(--surface-muted)] p-5">
                    <p className="font-medium text-[var(--foreground)]">Ready to publish?</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">Live checks: photo, portfolio, package, and area.</p>
                  </div>
                </>
              )}
            </m.div>
          </AnimatePresence>
        </div>

        <AnimatePresence initial={false}>
          {saved ? (
            <m.p
              key="saved-note"
              className="mt-6 text-sm text-[var(--success)]"
              role="status"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              transition={panelTransition}
            >
              Draft saved (demo).
            </m.p>
          ) : null}
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-6">
          <button type="button" className="btn-secondary" onClick={goBack} disabled={step === 0}>Back</button>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-secondary" onClick={() => setSaved(true)}>Save draft</button>
            {step < steps.length - 1 ? (
              <button type="button" className="btn-primary" onClick={goNext}>Continue</button>
            ) : (
              <button type="button" className="btn-primary" onClick={() => router.push("/dashboard/photographer")}>Publish profile (demo)</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
