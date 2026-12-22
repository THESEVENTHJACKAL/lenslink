"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

export function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
