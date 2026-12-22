import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <PageTransition>
      <main className="page-frame py-12 sm:py-16">
      <div className="mx-auto max-w-lg border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
        <p className="section-label">Sign in</p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)]">
          Welcome back.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted-ink)]">
          Manage bookings and messages. Demo only: no real sign-in.
        </p>

        <LoginForm />

        <p className="mt-6 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted-ink)]">
          New to LensLink?{" "}
          <Link href="/register" className="text-link">
            Create an account
          </Link>
        </p>
      </div>
    </main>
    </PageTransition>
  );
}
