"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function handleSubmit(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) router.push("/dashboard");
  }

  return (
    <div className="mt-8 space-y-5">
      <label className="field-label">
        <span>Email address</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="field-input"
          placeholder="you@example.com"
          value={email}
          aria-invalid={Boolean(errors.email)}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={handleSubmit}
        />
        {errors.email ? <span role="alert" className="text-sm text-[var(--danger)]">{errors.email}</span> : null}
      </label>
      <label className="field-label">
        <span>Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="field-input"
          placeholder="Your password"
          value={password}
          aria-invalid={Boolean(errors.password)}
          onChange={(event) => setPassword(event.target.value)}
          onKeyDown={handleSubmit}
        />
        {errors.password ? <span role="alert" className="text-sm text-[var(--danger)]">{errors.password}</span> : null}
      </label>
      <div className="grid gap-3">
        <Link href="/dashboard" className="btn-primary w-full">
          Customer (demo)
        </Link>
        <Link href="/dashboard/photographer" className="btn-secondary w-full">
          Photographer (demo)
        </Link>
      </div>
    </div>
  );
}
