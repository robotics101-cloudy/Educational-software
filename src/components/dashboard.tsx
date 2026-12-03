"use client";
import Link from "next/link";
import { ArrowRight, Flame, KeyRound, Sparkles, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState, PageHeading } from "./app-shell";

type Data = {
  user: { name: string };
  course: { totalLessons: number; completedLessons: number; progressPercent: number; xp: number; streak: number };
  nextLesson: { id: string; title: string; objective: string; targetWpm: number } | null;
  recentAttempts: { id: string; wpm: number; accuracy: number; createdAt: string; lesson: { title: string } | null }[];
  weakKeys: { key: string; errors: number; accuracy: number }[];
};
function Metric({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: typeof Flame }) {
  return <div className="metric-card"><span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-emerald-900"><Icon size={20} aria-hidden="true" /></span><p className="text-sm text-slate-600">{label}</p><p className="mt-1 font-display text-2xl font-extrabold text-ink">{value}</p><p className="mt-1 text-xs text-slate-500">{note}</p></div>;
}
export function Dashboard() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/dashboard").then(async (response) => {
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Dashboard could not be loaded.");
      setData(result);
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Dashboard could not be loaded."));
  }, []);
  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{error}</p>;
  if (!data) return <div className="h-52 animate-pulse rounded-2xl bg-emerald-50" aria-label="Loading dashboard" />;
  return <>
    <PageHeading eyebrow="Your learning space" title={`Welcome back, ${data.user.name.split(" ")[0]}.`} description="A few focused minutes today will make your fingers more confident tomorrow." />
    {data.nextLesson ? <section className="hero-card mb-7 overflow-hidden rounded-3xl p-6 text-white sm:p-9"><div className="relative z-10 max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-100">Your next small step</p><h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">{data.nextLesson.title}</h2><p className="mt-2 text-sm leading-6 text-emerald-50">{data.nextLesson.objective}</p><div className="mt-5 flex flex-wrap items-center gap-3"><Link href={`/lesson/${data.nextLesson.id}`} className="button-light">Continue lesson <ArrowRight size={17} aria-hidden="true" /></Link><span className="text-sm text-emerald-100">Target {data.nextLesson.targetWpm} WPM · 95% accuracy</span></div></div><div className="hero-orbit" aria-hidden="true">⌨</div></section> : <EmptyState title="You completed the whole path!" body="Your next step is a short custom practice session. Choose a passage or revisit any lesson to keep your touch typing fresh." href="/practice" action="Start a practice session" />}
    <section aria-label="Your learning metrics" className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Metric label="Course progress" value={`${data.course.progressPercent}%`} note={`${data.course.completedLessons} of ${data.course.totalLessons} lessons`} icon={Target} />
      <Metric label="Practice streak" value={`${data.course.streak} ${data.course.streak === 1 ? "day" : "days"}`} note="One session at a time" icon={Flame} />
      <Metric label="Experience points" value={`${data.course.xp} XP`} note="Earned through accurate practice" icon={Sparkles} />
      <Metric label="Focus keys" value={data.weakKeys.length ? data.weakKeys.slice(0, 3).map((item) => item.key.toUpperCase()).join(" · ") : "Ready"} note={data.weakKeys.length ? "A little extra practice can help" : "Complete a drill to see key insights"} icon={KeyRound} />
    </section>
    <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
      <div className="panel p-6"><div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="section-title">Recent practice</h2><p className="mt-1 text-sm text-slate-500">A record of your steady work.</p></div><Link href="/course" className="text-sm font-semibold text-emerald-800 underline underline-offset-4">Course map</Link></div>
        {data.recentAttempts.length ? <ul className="divide-y divide-slate-100">{data.recentAttempts.slice(0, 5).map((item) => <li key={item.id} className="flex items-center justify-between gap-4 py-3"><div className="min-w-0"><p className="truncate text-sm font-semibold text-ink">{item.lesson?.title ?? "Independent practice"}</p><p className="mt-1 text-xs text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</p></div><div className="shrink-0 text-right"><p className="text-sm font-bold text-ink">{Math.round(item.wpm)} WPM</p><p className="text-xs text-slate-500">{Math.round(item.accuracy)}% accuracy</p></div></li>)}</ul> : <p className="rounded-xl bg-paper p-4 text-sm leading-6 text-slate-600">Your attempts will appear here after your first practice. Start with a short lesson and focus on comfortable, accurate movements.</p>}
      </div>
      <div className="panel p-6"><h2 className="section-title">Keys to revisit</h2><p className="mt-1 text-sm text-slate-500">Based on your own recent key accuracy.</p>
        {data.weakKeys.length ? <div className="mt-5 flex flex-wrap gap-2">{data.weakKeys.map((item) => <span key={item.key} className="key-chip">{item.key === "space" ? "Space" : item.key.toUpperCase()} <span>{Math.round(item.accuracy * 100)}%</span></span>)}</div> : <p className="mt-5 rounded-xl bg-paper p-4 text-sm leading-6 text-slate-600">After a few attempts, TypePath will suggest the keys that could use a little more practice.</p>}
        <Link href="/practice" className="button-secondary mt-6 w-full">Practice at your pace <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  </>;
}