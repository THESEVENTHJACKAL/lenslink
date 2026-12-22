"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { EASE_OUT, MOTION } from "@/lib/motion";

export default function DashboardProfilePage() {
  const [saved, setSaved] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <Reveal>
        <p className="section-label">Dashboard</p>
        <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Profile and settings</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
          Your account details. Demo only.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <section className="surface-card p-6">
            <p className="section-label">Account</p>
            <h2 className="mt-3 font-serif text-3xl text-[var(--foreground)]">Personal details</h2>
            <div className="mt-6 space-y-4">
              <label className="field-label"><span>Full name</span><input className="field-input" defaultValue="Adaeze Okafor" /></label>
              <label className="field-label"><span>Email address</span><input type="email" className="field-input" defaultValue="adaeze@example.com" /></label>
              <label className="field-label"><span>Location</span><input className="field-input" defaultValue="Lagos, Nigeria" /></label>
              <button type="button" className="btn-secondary" onClick={() => setSaved(true)}>Save changes (demo)</button>
              <AnimatePresence initial={false}>
                {saved ? (
                  <m.p
                    key="profile-saved"
                    role="status"
                    className="text-sm text-[var(--success)]"
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
                  >
                    Demo only. No data is stored.
                  </m.p>
                ) : null}
              </AnimatePresence>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="surface-card p-6">
            <p className="section-label">Notifications</p>
            <h2 className="mt-3 font-serif text-3xl text-[var(--foreground)]">Preferences</h2>
            <div className="mt-6 space-y-4">
              {[
                ["Booking updates", "Status changes and reminders.", true],
                ["New messages", "When a photographer replies.", true],
                ["Reviews & follow-ups", "After completed sessions.", true],
                ["Product updates", "Occasional news. No spam.", false],
              ].map(([label, desc, checked]) => (
                <label key={String(label)} className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4 last:border-b-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)]">{label}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted-ink)]">{desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked={Boolean(checked)} className="mt-1 h-4 w-4 accent-[#8be3d1]" />
                </label>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <p className="mt-6 text-xs leading-6 text-[var(--muted-ink)]">Demo settings. Changes are not saved.</p>
    </main>
    </PageTransition>
  );
}
