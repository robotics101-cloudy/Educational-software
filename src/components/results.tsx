"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { PageHeading } from "./app-shell";
type Result = {
  id: string; wpm: number; accuracy: number; errors: number; correctChars: number; durationSec: number; completed: boolean;
  errorsByKey: Record<string, number>; lesson: { id: string; title: string; targetAccuracy: number } | null;
  nextLesson: { id: string; title: string } | null; xpEarned: number;
};
export function Results({ attemptId }: { attemptId: string }) {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`/api/attempt/${attemptId}`).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "This result could not be loaded.");
      setResult(data);
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "This result could not be loaded."));
  }, [attemptId]);
  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{error}</p>;
  if (!result) return <div className="h-52 animate-pulse rounded-2xl bg-emerald-50" aria-label="Loading results" />;
  const errors = Object.entries(result.errorsByKey).sort((a, b) => b[1] - a[1]);
  const duration = `${Math.floor(result.durationSec / 60)}:${String(result.durationSec % 60).padStart(2, "0")}`;
  const destination = result.nextLesson ? `/lesson/${result.nextLesson.id}` : result.lesson ? `/lesson/${result.lesson.id}` : "/practice";
  const action = result.nextLesson ? "Continue to the next lesson" : result.lesson ? "Practice this lesson again" : "Practice another passage";
  return <div className="mx-auto max-w-3xl"><PageHeading eyebrow={result.lesson?.title ?? "Independent practice"} title={result.completed ? "A lovely bit of progress." : "Every attempt teaches you something."} description={result.completed ? "You met the lesson accuracy goal. Your steady practice is adding up." : result.lesson ? `Your next try can unlock this lesson at ${result.lesson.targetAccuracy}% accuracy.` : "Your practice is saved. Take what you noticed into the next session."} />
    {result.completed && <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-950"><CheckCircle2 size={20} />Lesson complete — {result.xpEarned} XP added to your progress.</div>}
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Attempt summary">{[["Typing speed", `${Math.round(result.wpm)} WPM`], ["Accuracy", `${Math.round(result.accuracy)}%`], ["Errors", String(result.errors)], ["Time", duration]].map(([label, value]) => <div key={label} className="result-stat"><span>{label}</span><strong>{value}</strong></div>)}</section>
    <section className="mt-5 grid gap-5 md:grid-cols-2"><div className="panel p-6"><h2 className="section-title flex items-center gap-2"><Target size={18} />Keys to revisit</h2><p className="mt-1 text-sm text-slate-500">Each error points to a useful next practice.</p>{errors.length ? <ul className="mt-4 space-y-2">{errors.map(([key, count]) => <li key={key} className="flex justify-between rounded-lg bg-paper px-3 py-2 text-sm"><span className="font-semibold capitalize text-ink">{key === "space" ? "Space bar" : key}</span><span className="text-slate-600">{count} {count === 1 ? "error" : "errors"}</span></li>)}</ul> : <p className="mt-4 rounded-lg bg-paper p-3 text-sm text-slate-600">No key errors recorded. Keep the same calm, accurate approach.</p>}</div>
      <div className="panel p-6"><h2 className="section-title flex items-center gap-2"><TrendingUp size={18} />A useful next step</h2><p className="mt-3 text-sm leading-6 text-slate-600">{result.nextLesson ? `Your next recommended lesson is “${result.nextLesson.title}.”` : result.lesson ? "Repeat this lesson at a comfortable pace until your accuracy reaches the target." : "Try a short passage with a few of the keys that felt less familiar."}</p><Link href={destination} className="button-primary mt-5 w-full">{action}<ArrowRight size={16} /></Link><Link href="/dashboard" className="button-secondary mt-2 w-full">Back to dashboard</Link></div>
    </section>
    {!result.completed && result.lesson && <p className="mt-5 text-center text-sm text-slate-600"><RotateCcw className="mr-1 inline" size={14} />The next lesson stays locked until you meet the accuracy target.</p>}
  </div>;
}