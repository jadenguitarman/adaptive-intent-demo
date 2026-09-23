import type { Metadata } from "next";
import "./globals.css";
import { SignalDockPageView } from "../components/SignalDockPageView";

export const metadata: Metadata = {
  title: "Adaptive Intent, made visible",
  description: "A synthetic, inspectable companion demo for explaining site-specific query meaning.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SignalDockPageView />{children}</body></html>;
}
