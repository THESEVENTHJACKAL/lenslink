import { ViewTransition } from "react";
import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return (
    <ViewTransition exit="slide-down">
      <main className="page-frame py-10 sm:py-14" aria-hidden="true">
        <Skeleton className="h-4 w-40" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
            <Skeleton className="h-40 w-full rounded-2xl" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="aspect-[4/5] w-full" />
              <Skeleton className="aspect-[4/5] w-full" />
            </div>
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}
