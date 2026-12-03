"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function AuthForm({ mode }: { mode: "signup" | "login" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.get("name"), email: form.get("email"), password: form.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "We couldn't sign you in. Please try again.");
      router.push(mode === "signup" ? "/onboarding" : "/dashboard"); router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't sign you in. Please try again."); setBusy(false);
    }
  }
  return <form onSubmit={submit} className="space-y-4">
    {mode === "signup" && <label className="form-label">Your name<input className="form-input" name="name" autoComplete="name" minLength={2} maxLength={60} required /></label>}
    <label className="form-label">Email address<input className="form-input" name="email" type="email" autoComplete="email" required /></label>
    <label className="form-label">Password<input className="form-input" name="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : undefined} required />{mode === "signup" && <span className="mt-1 block text-xs font-normal text-slate-500">At least 8 characters.</span>}</label>
    {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
    <button className="button-primary w-full" disabled={busy}>{busy ? "One moment…" : mode === "signup" ? "Create your free account" : "Sign in"}</button>
    <p className="text-center text-sm text-slate-600">{mode === "signup" ? "Already learning here?" : "New to TypePath?"} <Link className="font-semibold text-emerald-800 underline underline-offset-2" href={mode === "signup" ? "/login" : "/signup"}>{mode === "signup" ? "Sign in" : "Create an account"}</Link></p>
  </form>;
}