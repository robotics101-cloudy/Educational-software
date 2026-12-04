"use client";
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { calculateMetrics, fingerForKey, normalizeKey } from "@/lib/typing";

export type TypingDrill = { id?: string; title: string; text: string };
export type TypingLesson = { id: string; title: string; targetAccuracy: number; targetWpm: number; drills: TypingDrill[] };
type Settings = { sound: boolean; fingerHints: boolean; targetWpm: number };
const keyboardRows = ["1234567890", "qwertyuiop", "asdfghjkl;", "zxcvbnm,./"];
const fingerNames: Record<string, string> = { "left-pinky": "Left pinky", "left-ring": "Left ring finger", "left-middle": "Left middle finger", "left-index": "Left index finger", "right-index": "Right index finger", "right-middle": "Right middle finger", "right-ring": "Right ring finger", "right-pinky": "Right pinky", thumb: "A thumb" };
function baseKey(key: string) {
  const shifted: Record<string, string> = { "!": "1", "@": "2", "#": "3", "$": "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0", "_": "-", "+": "=", "{": "[", "}": "]", ":": ";", '"': "'", "<": ",", ">": ".", "?": "/" };
  return key === " " ? "space" : shifted[key] ?? key.toLowerCase();
}
function playTone() {
  if (typeof window === "undefined" || !window.AudioContext) return;
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = 220; gain.gain.setValueAtTime(0.035, audio.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.09);
  oscillator.connect(gain); gain.connect(audio.destination); oscillator.start(); oscillator.stop(audio.currentTime + 0.09);
  oscillator.onended = () => void audio.close();
}
function FingerKeyboard({ nextKey }: { nextKey?: string }) {
  const target = nextKey ? baseKey(nextKey) : "";
  const finger = nextKey ? fingerForKey(nextKey) : "";
  return <div className="overflow-x-auto rounded-xl bg-[#f5f7f5] p-3" aria-label="Virtual keyboard"><div className="mx-auto min-w-[19rem] max-w-xl space-y-1.5">
    {keyboardRows.map((row) => <div className="flex justify-center gap-1" key={row}>{row.split("").map((key) => <span key={key} className={`keyboard-key flex-1 ${target === key ? `keyboard-key-active finger-${finger}` : ""}`} aria-hidden="true">{key}</span>)}</div>)}
    <div className="flex justify-center"><span className={`keyboard-key mt-1 h-7 w-2/5 ${target === "space" ? "keyboard-key-active" : ""}`} aria-hidden="true">space</span></div>
  </div></div>;
}

export function TypingSession({ lesson, practiceText, onExit }: { lesson?: TypingLesson; practiceText?: string; onExit: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLDivElement>(null);
  const drills = useMemo(() => lesson?.drills ?? [{ title: "Your practice passage", text: practiceText ?? "" }], [lesson, practiceText]);
  const [settings, setSettings] = useState<Settings>({ sound: true, fingerHints: true, targetWpm: 40 });
  const [drillIndex, setDrillIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [correctByKey, setCorrectByKey] = useState<Record<string, number>>({});
  const [errorsByKey, setErrorsByKey] = useState<Record<string, number>>({});
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const drill = drills[drillIndex];
  const done = typed.length >= drill.text.length;
  const correctCount = Object.values(correctByKey).reduce((a, b) => a + b, 0);
  const errorCount = Object.values(errorsByKey).reduce((a, b) => a + b, 0);
  const metrics = calculateMetrics(correctCount, errorCount, seconds);
  const nextKey = drill.text[typed.length];

  useEffect(() => {
    fetch("/api/settings").then(async (response) => {
      if (!response.ok) return;
      const data = await response.json();
      if (!data) return;
      setSettings({ sound: data.sound, fingerHints: data.fingerHints, targetWpm: data.targetWpm });
      const dark = data.theme === "dark" || (data.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    }).catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!started || paused || saving) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, paused, saving]);
  useEffect(() => { if (started && !paused && !saving) inputRef.current?.focus(); }, [started, paused, drillIndex, saving]);

  function count(setter: React.Dispatch<React.SetStateAction<Record<string, number>>>, key: string, delta = 1) {
    const normalized = normalizeKey(key);
    setter((previous) => {
      const value = (previous[normalized] ?? 0) + delta;
      if (value <= 0) { const result = { ...previous }; delete result[normalized]; return result; }
      return { ...previous, [normalized]: value };
    });
  }
  function mistake(key: string) { count(setErrorsByKey, key); if (settings.sound) playTone(); }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !started || paused || saving || done) return;
    if (event.ctrlKey || event.metaKey || event.altKey || event.key === "Tab" || event.key === "Escape") return;
    if (event.key === "Backspace") {
      event.preventDefault();
      const index = typed.length - 1;
      if (index >= 0) {
        const expected = drill.text[index];
        if (typed[index] === expected) count(setCorrectByKey, expected, -1);
        setTyped((value) => value.slice(0, -1)); mistake(expected);
      } else mistake("backspace");
      return;
    }
    if (event.key.length !== 1) return;
    event.preventDefault();
    const expected = drill.text[typed.length];
    if (event.key === expected) count(setCorrectByKey, expected);
    else mistake(expected ?? event.key);
    setTyped((value) => value + event.key);
  }
  function restart() {
    setDrillIndex(0); setTyped(""); setCorrectByKey({}); setErrorsByKey({}); setSeconds(0); setPaused(false); setStarted(true); setErrorMessage("");
  }
  async function saveAttempt(finished: boolean) {
    setSaving(true); setErrorMessage("");
    try {
      const response = await fetch("/api/attempt", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...(lesson ? { lessonId: lesson.id } : {}), correctByKey, errorsByKey, durationSec: seconds, finished }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Your attempt could not be saved.");
      router.push(`/results/${result.attemptId}`);
    } catch (cause) {
      setErrorMessage(cause instanceof Error ? cause.message : "Your attempt could not be saved."); setSaving(false);
    }
  }
  function nextDrill() {
    if (drillIndex === drills.length - 1) { void saveAttempt(true); return; }
    setDrillIndex((value) => value + 1); setTyped("");
  }

  return <section className="mx-auto max-w-4xl" aria-label={lesson ? `${lesson.title} typing lesson` : "Independent typing practice"}>
    <div className="mb-5 flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-800">{lesson ? `Drill ${drillIndex + 1} of ${drills.length}` : "Independent practice"}</p><h2 className="mt-1 font-display text-2xl font-extrabold text-ink">{drill.title}</h2></div><button type="button" className="button-secondary !py-2" onClick={onExit}>Exit session</button></div>
    <div className="grid gap-3 sm:grid-cols-4">{[["Time", `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`], ["Speed", `${metrics.wpm} WPM`], ["Accuracy", `${metrics.accuracy}%`], ["Errors", String(metrics.errors)]].map(([label, value]) => <div key={label} className="session-stat"><span>{label}</span><strong>{value}</strong></div>)}</div>
    <div className="mt-4 panel p-4 sm:p-7"><p className="mb-4 flex flex-wrap justify-between gap-2 text-sm text-slate-600"><span>Type the highlighted text below. Your hands can stay right here.</span><span className="text-xs text-slate-500">Personal goal {settings.targetWpm} WPM{lesson ? ` · lesson goal ${lesson.targetWpm} WPM` : ""}</span></p>
      <div ref={inputRef} className={`typing-area ${!started || paused ? "typing-area-inactive" : ""}`} role="textbox" aria-label="Typing practice area" aria-multiline="true" tabIndex={0} onKeyDown={onKeyDown}>
        {drill.text.split("").map((char, index) => {
          const state = index < typed.length ? (typed[index] === char ? "typing-char-correct" : "typing-char-wrong") : index === typed.length ? "typing-char-current" : "";
          return <span aria-hidden="true" className={`typing-char ${state}`} key={`${index}-${char}`}>{char === " " ? "\u00a0" : char}</span>;
        })}
      </div>
      <p className="sr-only" aria-live="polite">{done ? "Drill complete." : `${typed.length} of ${drill.text.length} characters typed.`}</p>
      {!started ? <button type="button" className="button-primary mt-5" onClick={() => setStarted(true)}><Play size={16} aria-hidden="true" />Start typing</button> : <div className="mt-5 flex flex-wrap items-center gap-2">
        {paused ? <button type="button" className="button-primary" onClick={() => setPaused(false)}><Play size={16} aria-hidden="true" />Resume</button> : <button type="button" className="button-secondary" onClick={() => setPaused(true)}><Pause size={16} aria-hidden="true" />Pause</button>}
        <button type="button" className="button-secondary" onClick={restart}><RotateCcw size={16} aria-hidden="true" />Restart</button>
        {done ? <button type="button" className="button-primary sm:ml-auto" onClick={nextDrill} disabled={saving}>{saving ? "Saving…" : drillIndex === drills.length - 1 ? lesson ? "Finish lesson" : "Save practice" : "Next drill"} <ArrowRight size={16} aria-hidden="true" /></button> : <button type="button" className="ml-auto text-sm font-semibold text-slate-600 underline" onClick={() => void saveAttempt(false)} disabled={saving}>{saving ? "Saving…" : "Finish early"}</button>}
      </div>}
      {paused && <p role="status" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">Paused. Your timer is stopped. Resume when you feel ready.</p>}
      {done && drillIndex === drills.length - 1 && metrics.accuracy < (lesson?.targetAccuracy ?? 95) && <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">Your accuracy is below the {lesson?.targetAccuracy ?? 95}% lesson target. Finish to review your result, or restart for another try.</p>}
      {errorMessage && <p role="alert" className="mt-3 text-sm text-red-800">{errorMessage}</p>}
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto]"><FingerKeyboard nextKey={nextKey} /><div className="flex min-w-48 flex-col justify-center rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs font-bold uppercase text-slate-500">Next key</p><p className="mt-1 text-2xl font-extrabold text-ink">{nextKey === " " ? "Space" : nextKey ?? "—"}</p>{settings.fingerHints && nextKey && <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><span className={`finger-dot finger-${fingerForKey(nextKey)}`}>●</span>{fingerNames[fingerForKey(nextKey)]}</p>}{settings.sound ? <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><Volume2 size={13} />Sound cues on</p> : <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><VolumeX size={13} />Sound cues off</p>}</div></div>
    <p className="mt-3 text-xs leading-5 text-slate-500">Backspace counts as an error so your accuracy reflects the whole attempt. You can pause, restart, or finish early at any time.</p>
  </section>;
}