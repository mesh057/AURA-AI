import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Globe2 } from "lucide-react";
import { articles, categories } from "@/lib/news";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import LiveNews from "@/components/LiveNews";

export default function Home(){
 const featured=articles.find(a=>a.featured)!;
 const rest=articles.filter(a=>a.id!==featured.id);
 return <main>
  <section className="container pt-6">
   <div className="panel p-5 md:p-6 flex flex-wrap items-center justify-between gap-4 border-blue-500/30">
    <div><p className="text-blue-300 text-xs font-semibold tracking-widest uppercase">AURA AI workspace</p><p className="muted text-sm mt-1">Ask, create, learn, code, and organize in the integrated intelligent workspace.</p></div>
    <Link href="/aura" className="button"><Sparkles size={17}/> Launch AURA AI <ArrowRight size={17}/></Link>
   </div>
  </section>
  <section className="container pt-12 pb-10">
   <div className="flex flex-wrap items-center gap-2 mb-6"><span className="pill border-blue-500/50 text-blue-300">THE DAILY TECHNOLOGY BRIEFING</span><span className="muted text-xs">Curious minds. Clear insights.</span></div>
   <div className="grid lg:grid-cols-[1.35fr_.65fr] gap-8 items-center">
    <div><p className="text-blue-400 text-sm font-semibold mb-4">TECHNOLOGY · INNOVATION · THE FUTURE</p><h1 className="text-5xl md:text-7xl font-black leading-[1.02] tracking-tight">Stay ahead of <span className="text-blue-400">what's next.</span></h1><p className="muted text-lg leading-8 mt-6 max-w-2xl">Your daily destination for technology news, AI breakthroughs, digital security and the ideas shaping tomorrow.</p><div className="flex flex-wrap gap-3 mt-8"><Link href="/search" className="button">Explore the latest <ArrowRight size={17}/></Link><Link href="/#ai-tools" className="button secondary"><Sparkles size={17}/> Explore AI tools</Link></div></div>
    <div className="panel p-3 rotate-1"><img src={featured.image} alt="" className="rounded-xl w-full h-64 object-cover"/><div className="p-3"><span className="text-xs text-blue-300">{featured.category}</span><h2 className="font-bold text-xl mt-2">{featured.title}</h2><p className="muted text-sm mt-2">{featured.excerpt}</p><Link className="text-blue-300 text-sm inline-block mt-4" href={`/article/${featured.id}`}>Read featured story →</Link></div></div>
   </div>
  </section>
  <section className="border-y border-slate-800 bg-[#0b1424] py-5"><div className="container flex items-center gap-3 overflow-x-auto"><span className="text-xs uppercase tracking-widest text-blue-300 whitespace-nowrap">Explore</span>{categories.map(c=><Link key={c} href={`/category/${encodeURIComponent(c)}`} className="pill whitespace-nowrap">{c}</Link>)}</div></section>
  <section className="container py-14"><div className="flex justify-between items-end mb-7"><div><p className="text-blue-400 text-xs tracking-widest uppercase">Fresh perspectives</p><h2 className="text-3xl font-bold mt-2">Latest stories</h2></div><Link href="/search" className="text-blue-300 text-sm">All stories →</Link></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{rest.map(a=><ArticleCard key={a.id} article={a}/>)}</div></section>
  <section id="ai-tools" className="container pb-14"><div className="panel p-7 md:p-10 grid md:grid-cols-[1fr_auto] gap-6 items-center"><div><div className="flex items-center gap-2 text-blue-300 text-sm"><Sparkles size={17}/> POWERED BY AI</div><h2 className="text-3xl font-bold mt-3">Understand the news, not just the headline.</h2><p className="muted mt-3 max-w-2xl leading-7">Use TechPulse AI to turn a long article into a clear summary and key takeaways. Ask what a development means in everyday language.</p></div><Link href="/ai" className="button">Try AI News Assistant <ArrowRight size={17}/></Link></div></section>
  <section className="container pb-14"><div className="grid md:grid-cols-3 gap-5"><div className="panel p-6"><TrendingUp className="text-blue-400"/><h3 className="font-bold text-xl mt-4">Trending technology</h3><p className="muted text-sm mt-2">Follow the topics readers are exploring across the digital world.</p></div><div className="panel p-6"><Globe2 className="text-blue-400"/><h3 className="font-bold text-xl mt-4">Africa in focus</h3><p className="muted text-sm mt-2">Discover startups, digital services and innovations across the continent.</p></div><div className="panel p-6"><Sparkles className="text-blue-400"/><h3 className="font-bold text-xl mt-4">Technology made clear</h3><p className="muted text-sm mt-2">Explore explainers that make complex subjects easier to understand.</p></div></div></section>
  <LiveNews/>
  <section id="newsletter" className="container pb-16"><div className="panel p-8 md:p-10"><h2 className="text-3xl font-bold">The pulse of tech, in your inbox.</h2><p className="muted mt-2 mb-6">Get a concise roundup of technology stories and ideas.</p><Newsletter/></div></section>
 </main>;
}
