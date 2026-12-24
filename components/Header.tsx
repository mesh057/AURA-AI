import Link from "next/link";
import { Zap, Search, Menu } from "lucide-react";
import { categories } from "@/lib/news";

export default function Header() {
  return <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#080e1b]/95 backdrop-blur">
    <div className="container h-16 flex items-center justify-between gap-5">
      <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-xl"><span className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center"><Zap size={21}/></span>TECH<span className="text-blue-400">PULSE</span></Link>
      <nav className="hidden lg:flex items-center gap-5 text-sm text-slate-300">
        <Link href="/">Home</Link><Link href="/category/Artificial%20Intelligence">AI</Link><Link href="/category/Cybersecurity">Cybersecurity</Link><Link href="/category/Software%20%26%20Programming">Software</Link><Link href="/category/African%20Technology">Africa Tech</Link><Link href="/admin">Admin</Link>
      </nav>
      <div className="flex items-center gap-3"><Link href="/search" aria-label="Search"><Search size={19}/></Link><Link className="button text-sm py-2" href="/#newsletter">Subscribe</Link><span className="lg:hidden"><Menu/></span></div>
    </div>
    <div className="hidden md:flex container gap-2 pb-3 overflow-x-auto">{categories.map(c=><Link key={c} href={`/category/${encodeURIComponent(c)}`} className="pill whitespace-nowrap hover:border-blue-400">{c}</Link>)}</div>
  </header>;
}