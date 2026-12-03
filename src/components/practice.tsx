"use client";
import { ArrowRight, Dice5, PenLine } from "lucide-react";
import { useState } from "react";
import { PageHeading } from "./app-shell";
import { TypingSession } from "./typing-session";

const passages = [
  "A quiet mind and a steady hand make room for a new skill to grow.",
  "The morning light found its way across the room, one gentle line at a time.",
  "Good practice is not about rushing. It is about showing up with care, noticing what feels easier, and beginning again when needed.",
  "We learn by trying, pausing, and trying once more. Each small step helps a new path feel familiar.",
];
export function Practice() {
  const [text, setText] = useState("");
  const [activeText, setActiveText] = useState("");
  const [error, setError] = useState("");
  function generate() { setText(passages[Math.floor(Math.random() * passages.length)]); setError(""); }
  function begin() {
    const trimmed = text.trim();
    if (trimmed.length < 10) { setError("Enter at least 10 characters, or choose a generated passage."); return; }
    if (trimmed.length > 1000) { setError("Keep your practice text under 1,000 characters for a focused session."); return; }
    setActiveText(trimmed); setError("");
  }
  if (activeText) return <TypingSession practiceText={activeText} onExit={() => setActiveText("")} />;
  return <>
    <PageHeading eyebrow="Your own practice" title="Practice your way." description="Choose a short passage or bring text of your own. This is a low-pressure space to try what you have learned." />
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"><section className="panel p-6 sm:p-8"><label htmlFor="practice-text" className="form-label">Your practice text<span className="mt-1 block text-sm font-normal text-slate-600">Anything you type here stays in this session. Up to 1,000 characters.</span></label><textarea id="practice-text" rows={7} maxLength={1000} value={text} onChange={(event) => setText(event.target.value)} placeholder="Write or paste a passage you'd like to practice…" className="form-input mt-4 resize-y leading-7" /><div className="mt-2 flex justify-between text-xs text-slate-500"><span>At least 10 characters</span><span>{text.length} / 1,000</span></div>{error && <p className="mt-3 text-sm text-red-800" role="alert">{error}</p>}<button type="button" className="button-primary mt-5 w-full sm:w-auto" onClick={begin}>Start practice <ArrowRight size={16} /></button></section>
      <aside className="panel p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-emerald-900"><Dice5 size={21} /></span><h2 className="mt-4 font-display text-lg font-bold text-ink">Need a prompt?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Get a short passage with familiar words and punctuation.</p><button type="button" onClick={generate} className="button-secondary mt-5 w-full"><PenLine size={16} />Give me a passage</button>{text && <p className="mt-4 rounded-lg bg-paper p-3 text-sm italic leading-6 text-slate-600">{text}</p>}</aside>
    </div>
  </>;
}