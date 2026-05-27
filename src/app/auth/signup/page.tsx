"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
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
      return maybeFlattened.formErrors[0] ?? "Unable to sign up.";
    }

    if (maybeFlattened.fieldErrors && typeof maybeFlattened.fieldErrors === "object") {
      for (const value of Object.values(maybeFlattened.fieldErrors)) {
        if (Array.isArray(value) && value.length > 0 && value[0]) {
          return value[0];
        }
      }
    }
  }

  return "Unable to sign up.";
}

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(toErrorMessage(payload.error));
        return;
      }

      router.push(payload.data?.redirectTo ?? "/onboarding");
      router.refresh();
    } catch {
      setError("Unexpected error occurred. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleSignUp() {
    window.location.href = "/api/auth/google?redirect=/onboarding";
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md items-center px-4 py-12">
      <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900">Create account</h1>
        <p className="mt-1 text-sm text-slate-600">Join a trusted community of direct traders.</p>

        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <Input placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} />
          <Input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <Button className="w-full" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </Button>
          <Button type="button" variant="secondary" className="w-full" onClick={handleGoogleSignUp}>
            Sign Up with Google
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link href="/auth/login" className="font-semibold text-brand-700">Sign in</Link>
        </p>
      </section>
    </main>
  );
}