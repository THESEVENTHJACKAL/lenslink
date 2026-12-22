import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BookingFlow } from "@/components/booking-flow";
import { PageTransition } from "@/components/motion/page-transition";
import { getPhotographerBySlug } from "@/lib/mock-data";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ package?: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const photographer = getPhotographerBySlug(slug);
  if (!photographer) return { title: "Booking" };
  return {
    title: `Request booking - ${photographer.displayName}`,
    description: `Send a booking request to ${photographer.displayName}.`,
  };
}

async function BookingPageContent({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const photographer = getPhotographerBySlug(slug);
  if (!photographer) notFound();

  return <BookingFlow photographer={photographer} initialPackageId={sp.package} />;
}

export default function BookingPage({ params, searchParams }: PageProps) {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
        <Suspense fallback={<div className="border border-[var(--line)] bg-[var(--surface-solid)] p-8 text-sm text-[var(--muted-ink)]">Loading booking form...</div>}>
          <BookingPageContent params={params} searchParams={searchParams} />
        </Suspense>
      </main>
    </PageTransition>
  );
}
