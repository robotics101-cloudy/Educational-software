import Link from "next/link";
import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding-form";
import { getCurrentUser } from "@/lib/auth";
export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/signup");
  if (user.onboarding) redirect("/dashboard");
  return <main className="min-h-screen bg-paper px-5 py-10 sm:py-16"><div className="mx-auto max-w-2xl"><Link href="/" className="mb-9 inline-flex items-center gap-2.5 text-ink"><span className="brand-mark">t.</span><span className="font-display text-xl font-extrabold">typepath</span></Link><div className="panel p-6 sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">A path that fits you</p><h1 className="mt-2 font-display text-3xl font-extrabold text-ink">Let's find your starting point.</h1><p className="mb-7 mt-3 leading-7 text-slate-600">There is no test and no wrong answer. We will use your experience to make the first lesson feel comfortable.</p><OnboardingForm /></div></div></main>;
}