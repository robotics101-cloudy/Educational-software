"use client";
import Link from "next/link";
import { Check, LockKeyhole, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { PageHeading } from "./app-shell";

type Lesson = { id: string; order: number; title: string; type: string; targetWpm: number; targetAccuracy: number; progress: { completed: boolean; bestAccuracy: number; bestWpm: number }[] };
type CourseData = { units: { id: string; order: number; title: string; description: string; lessons: Lesson[] }[] };

export function CourseMap() {
  const [course, setCourse] = useState<CourseData | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/course").then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Course map could not be loaded.");
      setCourse(data);
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Course map could not be loaded."));
  }, []);
  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{error}</p>;
  if (!course) return <div className="h-60 animate-pulse rounded-2xl bg-emerald-50" aria-label="Loading course map" />;
  let canStart = true;
  const units = course.units.map((unit) => ({ ...unit, lessons: unit.lessons.map((lesson) => {
    const completed = Boolean(lesson.progress[0]?.completed);
    const available = canStart || completed;
    if (!completed) canStart = false;
    return { ...lesson, completed, available };
  }) }));
  const count = units.flatMap((unit) => unit.lessons).filter((lesson) => lesson.completed).length;
  return <>
    <PageHeading eyebrow="TypePath Foundations" title="Your course map" description="Every lesson builds on the last. Take it one small, steady step at a time." />
    <div className="mb-7 panel p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold text-ink">{count} of 30 lessons completed</p><p className="mt-1 text-sm text-slate-500">The next lesson unlocks when you reach its accuracy target.</p></div><div className="progress-track w-full sm:max-w-xs" role="progressbar" aria-label="Course progress" aria-valuenow={count} aria-valuemin={0} aria-valuemax={30}><span style={{ width: `${count / 30 * 100}%` }} /></div></div></div>
    <div className="space-y-5">{units.map((unit) => {
      const done = unit.lessons.every((lesson) => lesson.completed);
      const active = unit.lessons.some((lesson) => lesson.available);
      return <section key={unit.id} className="unit-card"><div className="flex items-start gap-4"><span className={`unit-number ${done ? "unit-number-done" : ""}`}>{done ? <Check size={18} aria-label="Complete" /> : String(unit.order).padStart(2, "0")}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="font-display text-lg font-bold text-ink">{unit.title}</h2>{active && !done && <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-bold uppercase text-emerald-900">In progress</span>}</div><p className="mt-1 text-sm leading-6 text-slate-600">{unit.description}</p><ul className="mt-4 space-y-2">{unit.lessons.map((lesson) => <li key={lesson.id}>{lesson.available ? <Link href={`/lesson/${lesson.id}`} className={`lesson-row ${lesson.completed ? "lesson-complete" : ""}`}><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-emerald-800 shadow-sm">{lesson.completed ? <Check size={16} /> : <Play size={14} />}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-ink">{lesson.title}</span><span className="mt-0.5 block text-xs capitalize text-slate-500">{lesson.type} · {lesson.targetWpm} WPM target · {lesson.targetAccuracy}% accuracy</span></span>{lesson.completed && <Sparkles size={16} className="text-emerald-800" aria-label="Completed" />}</Link> : <div className="lesson-row lesson-locked" aria-label={`${lesson.title}, locked`}><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"><LockKeyhole size={15} /></span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-slate-500">{lesson.title}</span><span className="mt-0.5 block text-xs text-slate-400">Complete the previous lesson to unlock</span></span></div>}</li>)}</ul></div></div></section>;
    })}</div>
  </>;
}