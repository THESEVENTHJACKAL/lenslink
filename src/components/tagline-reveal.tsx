"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const TAGLINE = "See the work before you ask. Know the price before you plan.";
const WORDS = TAGLINE.split(" ");

export function TaglineReveal() {
  const reduceMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState<Set<number>>(() => new Set());
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (reduceMotion) return;

    let observer: IntersectionObserver | null = null;

    const activate = (indexes: number[]) => {
      const ordered = [...new Set(indexes)].sort((a, b) => a - b);
      ordered.forEach((index, order) => {
        const node = wordRefs.current[index];
        if (node) observer?.unobserve(node);
        const delay = Math.min(order, 7) * 60;
        const timer = window.setTimeout(() => {
          setActive((current) => {
            if (current.has(index)) return current;
            const next = new Set(current);
            next.add(index);
            return next;
          });
        }, delay);
        timers.current.push(timer);
      });
    };

    observer = new IntersectionObserver(
      (entries) => {
        const newlyVisible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number((entry.target as HTMLElement).dataset.wordIndex))
          .filter((index) => Number.isInteger(index));
        if (newlyVisible.length > 0) activate(newlyVisible);
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    wordRefs.current.forEach((node) => {
      if (node) observer?.observe(node);
    });

    // Activate any words already in view on mount.
    const initiallyVisible = wordRefs.current
      .map((node, index) => ({ node, index }))
      .filter(({ node }) => {
        if (!node) return false;
        const rect = node.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
      })
      .map(({ index }) => index);
    if (initiallyVisible.length > 0) activate(initiallyVisible);

    return () => {
      observer?.disconnect();
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    };
  }, [reduceMotion]);

  return (
    <section aria-label="Our promise" className="border-y border-[var(--line)] bg-[var(--background-deep)]">
      <div className="page-frame py-16 sm:py-24">
        <p className="heading-3 tagline-reveal-text measure font-serif tracking-[-0.025em] text-[var(--foreground)]">
          {WORDS.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span
                ref={(node) => { wordRefs.current[index] = node; }}
                data-word-index={index}
                data-active={active.has(index) || reduceMotion ? "true" : "false"}
                className="tagline-word"
              >
                {word}
              </span>
              {index < WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
