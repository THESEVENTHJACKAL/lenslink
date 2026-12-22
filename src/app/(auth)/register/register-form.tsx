"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "photographer" ? "photographer" : "customer";
  const photographer = searchParams.get("photographer");
  const [role, setRole] = useState(initialRole);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const nextErrors: { name?: string; email?: string; password?: string } = {};

    if (!name) nextErrors.name = "Enter your full name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!password) nextErrors.password = "Create a password.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    handleDemoContinue();
  }

  function handleDemoContinue() {
    if (role === "photographer") {
      router.push("/onboarding");
      return;
    }
    if (photographer) {
      router.push(`/photographers/${photographer}`);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="page-frame py-12 sm:py-16">
      <div className="mx-auto max-w-lg border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8">
        <p className="section-label">Create account</p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)]">
          {role === "photographer" ? "Show your work. Get booked." : "Find the right photographer."}
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted-ink)]">
          {role === "photographer"
            ? "Publish your work, prices, and packages."
            : "Request, message, and track bookings."}
        </p>
        {photographer && (
          <p className="mt-4 border border-[rgba(242,201,138,0.25)] bg-[rgba(245,180,120,0.08)] px-4 py-3 text-sm text-[#f2d7c9]">
            Continue booking with <span className="font-medium">{photographer}</span> after sign-up.
          </p>
        )}

        <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit}>
          <label className="field-label">
            <span>Account type</span>
            <select name="role" value={role} onChange={(e) => setRole(e.target.value as "customer" | "photographer")} className="field-input">
              <option value="customer">Customer — I want to book</option>
              <option value="photographer">Photographer — I want bookings</option>
            </select>
          </label>
          <label className="field-label">
            <span>Full name</span>
            <input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} className="field-input" placeholder="Your name" />
            {errors.name ? <span role="alert" className="text-sm text-[var(--danger)]">{errors.name}</span> : null}
          </label>
          <label className="field-label">
            <span>Email address</span>
            <input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} className="field-input" placeholder="you@example.com" />
            {errors.email ? <span role="alert" className="text-sm text-[var(--danger)]">{errors.email}</span> : null}
          </label>
          <label className="field-label">
            <span>Password</span>
            <input name="password" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.password)} className="field-input" placeholder="Create a password" />
            {errors.password ? <span role="alert" className="text-sm text-[var(--danger)]">{errors.password}</span> : null}
          </label>
          <button type="submit" className="btn-primary w-full">
            {role === "photographer" ? "Profile setup (demo)" : "Create account (demo)"}
          </button>
          <p className="text-xs leading-6 text-[var(--muted-ink)]">
            Demo only. No account or data is stored.
          </p>
        </form>

        <p className="mt-6 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted-ink)]">
          Already have an account?{" "}
          <Link href="/login" className="text-link">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
