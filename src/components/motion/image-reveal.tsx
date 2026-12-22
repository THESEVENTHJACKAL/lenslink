"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { EASE_OUT, MOTION } from "@/lib/motion";

type ImageRevealProps = {
  children: React.ReactNode;
  className?: string;
  priority?: boolean;
};

export function ImageReveal({
  children,
  className,
  priority = false,
}: ImageRevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion() ?? false;
  const animateScale = !priority && !reduceMotion;
  const hidden = {
    opacity: reduceMotion ? 1 : 0,
    scale: animateScale ? 1.04 : 1,
  };
  const visible = { opacity: 1, scale: 1 };

  return (
    <m.div
      ref={ref}
      className={className ? `overflow-hidden ${className}` : "overflow-hidden"}
      initial={reduceMotion ? false : hidden}
      animate={isInView || reduceMotion ? visible : hidden}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: MOTION.image, ease: EASE_OUT }
      }
    >
      {children}
    </m.div>
  );
}
