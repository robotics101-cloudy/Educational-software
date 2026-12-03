import Link from "next/link";
import { BookOpen, ChartNoAxesColumn, House, Keyboard, Settings } from "lucide-react";
import { LogoutButton } from "./logout-button";

const links = [
  { href: "/dashboard", label: "Home", icon: House },
  { href: "/course", label: "Course", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Keyboard },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children, name }: { children: React.ReactNode; name: string }) {
  return <div className="min-h-screen bg-paper text-slate-800">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
        <Link href="/dashboard" className="flex items-center gap-2.5 text-ink"><span className="brand-mark">t.</span><span className="font-display text-xl font-extrabold">typepath</span></Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className="nav-link" aria-label={label}><Icon size={17} aria-hidden="true" /><span className="hidden sm:inline">{label}</span></Link>)}
        </nav>
        <div className="hidden items-center gap-3 text-right sm:flex"><div><p className="text-xs text-slate-500">Learning as</p><p className="max-w-32 truncate text-sm font-semibold text-ink">{name}</p></div><LogoutButton /></div>
      </div>
    </header>
    <main id="main-content" className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
    <footer className="mx-auto max-w-7xl px-5 pb-8 text-center text-xs text-slate-500">Small steps. Steady hands. A skill for life.</footer>
  </div>;
}

export function PageHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return <div className="mb-8">{eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">{eyebrow}</p>}<h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">{description}</p>}</div>;
}

export function EmptyState({ title, body, href, action }: { title: string; body: string; href: string; action: string }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><ChartNoAxesColumn className="mx-auto mb-3 text-emerald-800" size={28} aria-hidden="true" /><h2 className="font-display text-lg font-bold text-ink">{title}</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{body}</p><Link href={href} className="button-primary mt-5 inline-flex">{action}</Link></div>;
}