import { Suspense } from "react";
import { PageTransition } from "@/components/motion/page-transition";
import { RegisterForm } from "./register-form";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <PageTransition>
      <Suspense fallback={<main className="mx-auto w-full max-w-md px-4 py-14 sm:px-6"><div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-6 text-sm text-[var(--muted-ink)]">Loading...</div></main>}>
        <RegisterForm />
      </Suspense>
    </PageTransition>
  );
}
