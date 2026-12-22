"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { EASE_OUT, MOTION } from "@/lib/motion";

const conversations = [
  { id: "c1", name: "Amara Studio", preview: "Perfect — 10:00 AM in Lekki works. I'll confirm details.", time: "2h ago", unread: true, booking: "B-1042 · Portrait Session" },
  { id: "c2", name: "Northlight Collective", preview: "Thanks. Product shots too, or just team portraits?", time: "Yesterday", unread: false, booking: "B-1043 · Brand Session" },
  { id: "c3", name: "Sunday Portraits", preview: "Request received. I'll reply shortly.", time: "2 days ago", unread: false, booking: "B-1044 · Family Session" },
];

export default function DashboardMessagesPage() {
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <Reveal>
        <p className="section-label">Dashboard</p>
        <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)]">Messages</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
          Booking chats, in context. Demo messages.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <Reveal className="border border-[var(--line)] bg-[var(--surface-solid)]">
          <div className="border-b border-[var(--line)] px-5 py-4">
            <p className="font-medium text-[var(--foreground)]">Inbox</p>
          </div>
          <ul className="divide-y divide-[var(--line)]">
            {conversations.map((c, i) => (
              <li key={c.id} className={`px-5 py-4 ${i === 0 ? "bg-[var(--surface-muted)]" : "bg-[var(--surface-solid)]"}`}>
                <div className="flex items-start justify-between gap-3">
                  <p className={`text-sm ${c.unread ? "font-semibold text-[var(--foreground)]" : "font-medium text-[var(--foreground)]"}`}>{c.name}</p>
                  <span className="shrink-0 text-xs text-[var(--muted-ink)]">{c.time}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--muted-ink)]">{c.booking}</p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted-ink)]">{c.preview}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="border border-[var(--line)] bg-[var(--surface-solid)]">
          <div className="border-b border-[var(--line)] px-5 py-4">
            <p className="font-medium text-[var(--foreground)]">Amara Studio</p>
            <p className="mt-1 text-xs text-[var(--muted-ink)]">B-1042 · Portrait Session · Sat, 24 May 2026</p>
          </div>
          <div className="space-y-5 px-5 py-6">
            <div className="max-w-lg">
              <p className="text-xs text-[var(--muted-ink)]">You · 3h ago</p>
              <div className="mt-2 border border-[var(--line)] bg-[var(--surface-muted)] px-4 py-3 text-sm leading-6 text-[var(--foreground)]">
                Hi Amara! Portrait session in Lekki on 24 May. Mornings work.
              </div>
            </div>
            <m.div
              className="ml-auto max-w-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
            >
              <p className="text-right text-xs text-[var(--muted-ink)]">Amara Studio · 2h ago</p>
              <div className="mt-2 bg-[linear-gradient(135deg,#9af0de_0%,#8cc9ff_100%)] px-4 py-3 text-sm leading-6 text-[#06201b]">
                Perfect — 10:00 AM works. I&apos;ll confirm details. Any location in mind?
              </div>
            </m.div>
          </div>
          <div className="border-t border-[var(--line)] p-4">
            <label className="field-label">
              <span className="sr-only">Write a message</span>
              <textarea className="field-input min-h-24 py-3" placeholder="Write a message (demo)" value={draft} onChange={(e) => setDraft(e.target.value)} />
            </label>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="min-h-5 text-xs text-[var(--muted-ink)]">
                <AnimatePresence mode="wait" initial={false}>
                  {notice ? (
                    <m.p
                      key={notice}
                      role="status"
                      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: MOTION.panel, ease: EASE_OUT }}
                    >
                      {notice}
                    </m.p>
                  ) : (
                    <p key="idle">Messaging is not live.</p>
                  )}
                </AnimatePresence>
              </div>
              <button type="button" className="btn-primary" onClick={() => { setNotice(draft.trim() ? "Demo only. No message was sent." : "Write a message first."); if (draft.trim()) setDraft(""); }}>
                Send
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
    </PageTransition>
  );
}
