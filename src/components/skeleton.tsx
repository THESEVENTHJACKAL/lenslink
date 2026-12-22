export function Skeleton({
  className,
}: {
  className?: string;
}): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className={className ? `skeleton ${className}` : "skeleton"}
    />
  );
}

export function SkeletonGrid({
  count = 6,
}: {
  count?: number;
}): React.JSX.Element {
  return (
    <div
      className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="overflow-hidden border border-[var(--line)] bg-[var(--surface-solid)]"
        >
          <div className="skeleton aspect-[4/5]" />
          <div className="space-y-3 p-4">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-1/2" />
            <div className="skeleton h-3 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
