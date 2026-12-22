"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { PhotographerProfile } from "@/types";
import { formatMoney } from "@/lib/mock-data";
import { NAV_FORWARD } from "@/lib/motion";

export function PhotographerCard({
  photographer,
  imageTransitionName,
}: {
  photographer: PhotographerProfile;
  imageTransitionName?: string;
}) {
  return (
    <article className="group photographer-card">
      <Link
        href={`/photographers/${photographer.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8be3d1]"
        transitionTypes={NAV_FORWARD}
      >
        <div className="photographer-card__image relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--line)] bg-[#182233] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
          {imageTransitionName ? (
            <ViewTransition name={imageTransitionName} share="morph" default="none">
              <Image
                src={photographer.coverImageUrl}
                alt={`${photographer.displayName} portfolio preview`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </ViewTransition>
          ) : (
            <Image
              src={photographer.coverImageUrl}
              alt={`${photographer.displayName} portfolio preview`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          <div className="absolute left-3 top-3 flex gap-2">
            {photographer.verified && (
              <span className="inline-flex items-center gap-1.5 bg-[rgba(10,16,26,0.78)] px-2.5 py-1 text-[11px] font-medium text-[var(--success)] shadow-sm backdrop-blur">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                Verified
              </span>
            )}
          </div>
        </div>
        <div className="pt-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--muted-ink)]">
                {photographer.location}
              </p>
              <h3 className="mt-2 font-serif text-[2rem] leading-none tracking-[-0.02em] text-[var(--foreground)]">
                {photographer.displayName}
              </h3>
            </div>
            <p className="mt-1 shrink-0 text-sm text-[var(--muted-ink)]">
              <span className="font-medium text-[var(--foreground)]">
                {photographer.ratingAverage ? `Rating ${photographer.ratingAverage.toFixed(1)}` : "New"}
              </span>
            </p>
          </div>

          <p className="mt-3 text-sm leading-6 text-[var(--muted-ink)]">
            {photographer.specialties.slice(0, 2).join(" · ")}
          </p>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-3 text-sm">
            <p className="text-[var(--muted-ink)]">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                Available
              </span>
            </p>
            <p className="font-medium text-[var(--foreground)]">
              {photographer.startingPriceAmount
                ? `From ${formatMoney(photographer.startingPriceAmount, photographer.currency)}`
                : "Request a quote"}
            </p>
          </div>
          <p className="mt-2 text-xs text-[var(--muted-ink)]">{photographer.reviewCount} review{photographer.reviewCount === 1 ? "" : "s"} · {photographer.responseTime.replace("Usually responds ", "Responds ")}</p>
        </div>
      </Link>
    </article>
  );
}

