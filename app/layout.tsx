import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "TechPulse — Technology. Innovation. The Future.",
  description: "Technology news, AI explainers, cybersecurity, gadgets and African innovation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<footer className="border-t border-slate-800 mt-20 py-10"><div className="container flex flex-col md:flex-row justify-between gap-4 text-sm muted"><span>© {new Date().getFullYear()} TechPulse. Technology. Innovation. The Future.</span><span>Independent technology news and explainers.</span></div></footer></body></html>;
}