"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const abilities = [
  { value: "beginner", title: "I'm starting fresh", detail: "I'm new to touch typing or still look for most keys." },
  { value: "some-practice", title: "I know a few keys", detail: "I can type a little, but my fingers don't have a clear home yet." },
  { value: "comfortable", title: "I can already touch type", detail: "I know the keyboard and want to build speed and consistency." },
] as const;

export function OnboardingForm() {
  const [ability, setAbility] = useState("beginner");
  const [goal, setGoal] = useState(40);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/onboarding", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentAbility: ability, goalWpm: goal }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "We couldn't save your starting point.");
      router.push("/dashboard"); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "We couldn't save your starting point."); setBusy(false); }
  }
  return <form onSubmit={submit} className="space-y-8">
    <fieldset><legend className="mb-3 text-sm font-bold text-ink">How much typing have you done?</legend><div className="space-y-3">
      {abilities.map((item) => <label key={item.value} className={`choice-card ${ability === item.value ? "choice-card-selected" : ""}`}><input type="radio" name="ability" value={item.value} checked={ability === item.value} onChange={() => setAbility(item.value)} className="mt-1 h-4 w-4 accent-emerald-800" /><span><span className="block font-semibold text-ink">{item.title}</span><span className="mt-1 block text-sm leading-5 text-slate-600">{item.detail}</span></span></label>)}
    </div></fieldset>
    <label className="form-label">Your comfortable speed goal<span className="mt-1 block text-sm font-normal text-slate-600">Most everyday typing feels much easier around 40 WPM.</span><span className="mt-3 flex items-center gap-4"><input type="range" min="20" max="80" step="5" value={goal} onChange={(event) => setGoal(Number(event.target.value))} className="w-full accent-emerald-800" aria-label="Goal words per minute" /><strong className="min-w-16 rounded-lg bg-mint px-3 py-2 text-center text-ink">{goal} WPM</strong></span></label>
    {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    <button className="button-primary w-full" disabled={busy}>{busy ? "Saving your path…" : "Build my learning path"}</button>
  </form>;
}