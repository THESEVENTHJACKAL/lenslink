"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { EASE_OUT, MOTION, STAGGER } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion() ?? false;
  const hidden = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y };
  const visible = { opacity: 1, y: 0 };

  return (
    <m.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={isInView || reduceMotion ? visible : hidden}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: MOTION.reveal, ease: EASE_OUT, delay }
      }
    >
      {children}
    </m.div>
  );
}

type StaggerGroupProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
};

export function StaggerGroup({
  children,
  className,
  stagger = STAGGER,
}: StaggerGroupProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <m.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : "hidden"}
      animate={isInView || reduceMotion ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: reduceMotion
            ? { duration: 0 }
            : { staggerChildren: stagger, delayChildren: 0.04 },
        },
      }}
    >
      {children}
    </m.div>
  );
}

type RevealItemProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealItem({
  children,
  className,
}: RevealItemProps): React.JSX.Element {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <m.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: reduceMotion
            ? { duration: 0 }
            : { duration: MOTION.reveal, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </m.div>
  );
}
