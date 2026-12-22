import { ViewTransition } from "react";
import { Skeleton, SkeletonGrid } from "@/components/skeleton";

export default function Loading() {
  return (
    <ViewTransition exit="slide-down">
      <main className="page-frame py-10 sm:py-14" aria-hidden="true">
        <div className="space-y-4">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-14 w-full max-w-2xl" />
          <Skeleton className="h-5 w-full max-w-xl" />
        </div>
        <SkeletonGrid count={6} />
      </main>
    </ViewTransition>
  );
}
