import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "TypePath — Find your typing rhythm", template: "%s · TypePath" },
  description: "A calm, step-by-step touch typing course for building accuracy, confidence, and speed.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}