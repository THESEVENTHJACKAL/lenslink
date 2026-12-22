"use client";

import { ViewTransition } from "react";

type PageTransitionProps = {
  children: React.ReactNode;
};

export function PageTransition({
  children,
}: PageTransitionProps): React.JSX.Element {
  return (
    <ViewTransition
      default="none"
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
    >
      {children}
    </ViewTransition>
  );
}
