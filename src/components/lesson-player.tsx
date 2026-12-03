"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lightbulb, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { PageHeading } from "./app-shell";
import { TypingLesson, TypingSession } from "./typing-session";
type Lesson = TypingLesson & { objective: string; teachingCopy: string; fingerGuidance: string; type: string; unit: { title: string } };

export function LessonPlayer({ lessonId }: { lessonId: string }) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  useEffect(() => {
    fetch(`/api/lesson/${lessonId}`).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "This lesson could not be loaded.");
      setLesson(data);
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "This lesson could not be loaded."));
  }, [lessonId]);
  if (error) return <div className="panel mx-auto max-w-xl p-7 text-center"><h1 className="font-display text-2xl font-bold text-ink">This lesson is not available yet.</h1><p className="mt-3 text-sm leading-6 text-slate-600">{error}</p><Link href="/course" className="button-primary mt-5">Return to the course map</Link></div>;
  if (!lesson) return <div className="h-52 animate-pulse rounded-2xl bg-emerald-50" aria-label="Loading lesson" />;
  if (started) return <TypingSession lesson={lesson} onExit={() => setStarted(false)} />;
  return <>
    <Link href="/course" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600"><ArrowLeft size={16} />Course map</Link>
    <PageHeading eyebrow={`${lesson.unit.title} · ${lesson.type}`} title={lesson.title} description={lesson.objective} />
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="panel p-6 sm:p-8"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-emerald-900"><Lightbulb size={21} /></div><h2 className="section-title">A useful idea</h2><p className="mt-3 text-base leading-7 text-slate-700">{lesson.teachingCopy}</p><div className="mt-6 rounded-xl border border-emerald-100 bg-[#f4f9f5] p-4"><p className="text-xs font-bold uppercase text-emerald-900">Finger placement</p><p className="mt-2 text-sm leading-6 text-slate-700">{lesson.fingerGuidance}</p></div><div className="mt-5 flex items-center gap-2 text-sm text-slate-600"><Target size={17} className="text-emerald-800" />Aim for {lesson.targetAccuracy}% accuracy · Lesson target {lesson.targetWpm} WPM</div></article>
      <aside className="panel p-6"><h2 className="section-title">Today’s practice</h2><p className="mt-1 text-sm leading-6 text-slate-600">Three short drills move from a gentle warm-up to a more complete challenge.</p><ol className="mt-5 space-y-3">{lesson.drills.map((drill, index) => <li key={drill.id ?? index} className="flex items-start gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-emerald-900">{index + 1}</span><span><span className="block text-sm font-semibold text-ink">{drill.title}</span><span className="mt-1 block text-xs text-slate-500">{drill.text.length} characters</span></span></li>)}</ol><button type="button" className="button-primary mt-7 w-full" onClick={() => setStarted(true)}>Start lesson <ArrowRight size={17} /></button></aside>
    </div>
  </>;
}