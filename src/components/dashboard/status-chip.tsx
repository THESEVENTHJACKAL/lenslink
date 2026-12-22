"use client";

import { m, useReducedMotion } from "framer-motion";
import { EASE_OUT, MOTION } from "@/lib/motion";

type StatusChipProps = {
  status: string;
  tone?: "neutral" | "success" | "warning";
};

const styles = {
  success: "bg-[rgba(127,217,168,0.12)] text-[var(--success)] border-[rgba(127,217,168,0.28)]",
  warning: "bg-[rgba(245,180,120,0.10)] text-[#f2c98a] border-[rgba(242,201,138,0.28)]",
  neutral: "bg-[rgba(255,255,255,0.05)] text-[var(--muted-ink)] border-[var(--line)]",
} as const;

export function StatusChip({ status, tone = "neutral" }: StatusChipProps): React.JSX.Element {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <m.span
      key={status}
      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: MOTION.micro, ease: EASE_OUT }}
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${styles[tone]}`}
    >
      {status}
    </m.span>
  );
}
