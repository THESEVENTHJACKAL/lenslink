import { ViewTransition } from "react";
import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return (
    <ViewTransition exit="slide-down">
      <main className="page-frame py-10 sm:py-14" aria-hidden="true">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="mt-4 h-12 w-3/4" />
            <Skeleton className="mt-3 h-4 w-full max-w-md" />
            <div className="mt-8 space-y-5">
              <Skeleton className="h-12 w-full" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
          <div className="surface-card p-6">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-4 h-8 w-2/3" />
            <Skeleton className="mt-6 h-40 w-full" />
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}
