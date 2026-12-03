"use client";
import { useRouter } from "next/navigation";
export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (response.ok) { router.push("/"); router.refresh(); }
  }
  return <button type="button" onClick={logout} className="text-sm font-semibold text-slate-600 underline underline-offset-4">Sign out</button>;
}