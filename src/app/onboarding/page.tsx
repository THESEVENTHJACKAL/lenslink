import { OnboardingFlow } from "@/components/onboarding-flow";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata = {
  title: "Photographer onboarding",
  description: "Set up your photographer profile on LensLink.",
};

export default function OnboardingPage() {
  return (
    <PageTransition>
      <main className="page-frame py-10 sm:py-14">
      <div className="mb-10 max-w-3xl">
        <p className="section-label">For photographers</p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl">
          Create a profile that gets the right bookings.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted-ink)]">
          Show your style, set clear packages, and make it easy for customers to book with confidence.
        </p>
      </div>
      <OnboardingFlow />
    </main>
    </PageTransition>
  );
}
