"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { EASE_OUT, MOTION } from "@/lib/motion";

export type GalleryImage = { src: string; alt: string };

type GalleryLightboxProps = {
  images: GalleryImage[];
  initialIndex: number;
  open: boolean;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

const FOCUSABLE =
  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function GalleryLightbox({
  images,
  initialIndex,
  open,
  onClose,
  onIndexChange,
}: GalleryLightboxProps): React.JSX.Element {
  const reduceMotion = useReducedMotion() ?? false;
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const [direction, setDirection] = useState(1);
  const titleId = useId();

  const count = images.length;
  const index = count === 0 ? 0 : ((initialIndex % count) + count) % count;
  const current = images[index];

  const goTo = (nextIndex: number, dir: number) => {
    if (count === 0) return;
    setDirection(dir);
    onIndexChange(((nextIndex % count) + count) % count);
  };

  const goPrev = () => goTo(index - 1, -1);
  const goNext = () => goTo(index + 1, 1);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      // Focus the close button after the dialog mounts.
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }

    if (!open && wasOpenRef.current) {
      triggerRef.current?.focus();
    }

    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (count === 0) return;
        setDirection(-1);
        onIndexChange(((index - 1) % count + count) % count);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (count === 0) return;
        setDirection(1);
        onIndexChange(((index + 1) % count + count) % count);
        return;
      }
      if (event.key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const focusable = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1,
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, index, count, onClose, onIndexChange]);

  const panelTransition = reduceMotion
    ? { duration: 0 }
    : { duration: MOTION.panel, ease: EASE_OUT };
  const imageTransition = reduceMotion
    ? { duration: 0 }
    : { duration: MOTION.micro, ease: EASE_OUT };

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0 }}
          transition={panelTransition}
        >
          <button
            type="button"
            aria-label="Close gallery backdrop"
            className="absolute inset-0 bg-[rgba(6,10,18,0.82)]"
            onClick={onClose}
            tabIndex={-1}
          />
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={current?.alt ?? "Image gallery"}
            aria-describedby={titleId}
            className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden border border-[var(--line)] bg-[rgba(13,20,32,0.96)] shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 1, scale: 1, y: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.98, y: 8 }
            }
            transition={panelTransition}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-4 py-3 sm:px-5">
              <p id={titleId} className="min-w-0 truncate text-sm text-[var(--muted-ink)]">
                <span className="font-medium text-[var(--foreground)]">
                  {index + 1} / {count}
                </span>
                <span className="mx-2 text-[var(--line-strong)]">/</span>
                <span className="truncate">{current?.alt}</span>
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="btn-secondary min-h-11 px-4 py-2 text-sm"
              >
                Close
              </button>
            </div>

            <div className="relative bg-[#0b121d]">
              <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  {current ? (
                    <m.div
                      key={current.src + "-" + index}
                      custom={direction}
                      className="absolute inset-0"
                      variants={{
                        enter: (dir: number) =>
                          reduceMotion
                            ? { opacity: 0, x: 0 }
                            : { opacity: 0, x: dir * 16 },
                        center: { opacity: 1, x: 0 },
                        exit: (dir: number) =>
                          reduceMotion
                            ? { opacity: 0, x: 0 }
                            : { opacity: 0, x: dir * -16 },
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={imageTransition}
                    >
                      <Image
                        src={current.src}
                        alt={current.alt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 1280px) 100vw, 1200px"
                        priority
                      />
                    </m.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-3 sm:px-5">
              <p className="text-xs text-[var(--muted-ink)]">
                Use left and right arrow keys to navigate. Press Escape to close.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="btn-secondary min-h-11 px-4 py-2 text-sm"
                  aria-label="Previous image"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="btn-secondary min-h-11 px-4 py-2 text-sm"
                  aria-label="Next image"
                >
                  Next
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
