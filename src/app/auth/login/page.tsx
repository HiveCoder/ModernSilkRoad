"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function toErrorMessage(error: unknown) {
  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    const maybeFlattened = error as {
      formErrors?: string[];
      fieldErrors?: Record<string, string[] | undefined>;
    };

    if (Array.isArray(maybeFlattened.formErrors) && maybeFlattened.formErrors.length > 0) {
      return maybeFlattened.formErrors[0] ?? "Unable to sign in.";
    }

    if (maybeFlattened.fieldErrors && typeof maybeFlattened.fieldErrors === "object") {
      for (const value of Object.values(maybeFlattened.fieldErrors)) {
        if (Array.isArray(value) && value.length > 0 && value[0]) {
          return value[0];
        }
      }
    }
  }

  return "Unable to sign in.";
}

export default function LoginPage() {
  const router = useRouter();
  const search = useSearchParams();
  const redirectTo = useMemo(() => search.get("redirect") ?? "/dashboard", [search]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(toErrorMessage(payload.error));
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("Unexpected error occurred. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleSignIn() {
    window.location.href = `/api/auth/google?redirect=${encodeURIComponent(redirectTo)}`;
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md items-center px-4 py-12">
      <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to continue trading safely.</p>

        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <Input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <Button className="w-full" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>
          <Button type="button" variant="secondary" className="w-full" onClick={handleGoogleSignIn}>
            Continue with Google
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500">
          New here? <Link href="/auth/signup" className="font-semibold text-brand-700">Create account</Link>
        </p>
      </section>
    </main>
  );
}