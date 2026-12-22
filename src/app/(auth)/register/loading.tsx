import { ViewTransition } from "react";
import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return (
    <ViewTransition exit="slide-down">
      <main className="mx-auto w-full max-w-md px-4 py-14 sm:px-6" aria-hidden="true">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-4 h-10 w-3/4" />
          <Skeleton className="mt-3 h-4 w-full" />
          <div className="mt-6 space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}
