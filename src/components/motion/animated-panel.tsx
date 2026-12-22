"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { EASE_OUT, MOTION } from "@/lib/motion";

type AnimatedPanelProps = {
  open: boolean;
  children: React.ReactNode;
  className?: string;
  origin?: "top" | "bottom";
  id?: string;
};

export function AnimatedPanel({
  open,
  children,
  className,
  origin = "bottom",
  id,
}: AnimatedPanelProps): React.JSX.Element {
  const reduceMotion = useReducedMotion() ?? false;
  const offset = origin === "top" ? -6 : 6;

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          id={id}
          className={className}
          initial={reduceMotion ? false : { opacity: 0, y: offset, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduceMotion
              ? { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } }
              : { opacity: 0, scale: 0.99 }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: MOTION.panel, ease: EASE_OUT }
          }
        >
          {children}
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
