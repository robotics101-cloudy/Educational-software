"use client";
import { useEffect, useState } from "react";
import { LogOut, Save, SlidersHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeading } from "./app-shell";
type Settings = { theme: "light" | "dark" | "system"; sound: boolean; fingerHints: boolean; targetWpm: number };
const initial: Settings = { theme: "light", sound: true, fingerHints: true, targetWpm: 40 };
function applyTheme(theme: Settings["theme"]) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
export function SettingsForm() {
  const [settings, setSettings] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  useEffect(() => {
    fetch("/api/settings").then(async (response) => {
      if (!response.ok) throw new Error("Settings could not be loaded.");
      const data = await response.json();
      if (data) { setSettings(data); applyTheme(data.theme); }
    }).catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Settings could not be loaded."));
  }, []);
  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    const next = { ...settings, [key]: value }; setSettings(next); setSaved(false);
    if (key === "theme" && (value === "light" || value === "dark" || value === "system")) applyTheme(value);
  }
  async function save() {
    setBusy(true); setError(""); setSaved(false);
    try {
      const response = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Settings could not be saved.");
      setSaved(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Settings could not be saved."); }
    finally { setBusy(false); }
  }
  async function logout() {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("You could not be signed out. Please try again.");
      router.push("/"); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "You could not be signed out."); }
  }
  return <>
    <PageHeading eyebrow="Make it yours" title="Your settings" description="Choose the cues and practice goals that help you feel comfortable." />
    <div className="grid max-w-3xl gap-5"><section className="settings-card p-6 sm:p-8"><h2 className="section-title flex items-center gap-2"><SlidersHorizontal size={18} />Practice preferences</h2>
      <div className="mt-6 space-y-6"><label className="form-label">Theme<select className="form-input" value={settings.theme} onChange={(event) => update("theme", event.target.value as Settings["theme"])}><option value="light">Light</option><option value="dark">Dark</option><option value="system">Match my device</option></select></label>
        <label className="setting-toggle"><span><span className="block font-semibold text-ink">Sound cues</span><span className="mt-1 block text-sm text-slate-600">A soft cue when a key is mistyped.</span></span><input type="checkbox" checked={settings.sound} onChange={(event) => update("sound", event.target.checked)} /></label>
        <label className="setting-toggle"><span><span className="block font-semibold text-ink">Finger hints</span><span className="mt-1 block text-sm text-slate-600">Show the recommended finger for the next key.</span></span><input type="checkbox" checked={settings.fingerHints} onChange={(event) => update("fingerHints", event.target.checked)} /></label>
        <label className="form-label">Personal speed goal<span className="mt-1 block text-sm font-normal text-slate-600">Your private practice target; the course keeps its own lesson goals.</span><span className="mt-3 flex items-center gap-4"><input className="w-full accent-emerald-800" type="range" min="20" max="120" step="5" value={settings.targetWpm} onChange={(event) => update("targetWpm", Number(event.target.value))} aria-label="Personal speed goal" /><strong className="min-w-20 rounded-lg bg-mint px-3 py-2 text-center text-ink">{settings.targetWpm} WPM</strong></span></label>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}{saved && <p role="status" className="mt-4 text-sm font-semibold text-emerald-900">Your settings have been saved.</p>}<button type="button" onClick={save} disabled={busy} className="button-primary mt-6 w-full sm:w-auto"><Save size={16} />{busy ? "Saving…" : "Save preferences"}</button>
    </section><section className="settings-card flex flex-wrap items-center justify-between gap-4 p-6"><div><h2 className="font-semibold text-ink">Ready to take a break?</h2><p className="mt-1 text-sm text-slate-600">Your progress is saved automatically with every attempt.</p></div><button type="button" className="button-secondary" onClick={logout}><LogOut size={16} />Sign out</button></section></div>
  </>;
}