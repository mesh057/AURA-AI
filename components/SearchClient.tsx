"use client";
import { useMemo,useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/news";
export default function SearchClient({articles}:{articles:Article[]}){
 const [q,setQ]=useState("");
 const filtered=useMemo(()=>articles.filter(a=>(a.title+" "+a.excerpt+" "+a.category).toLowerCase().includes(q.toLowerCase())),[q,articles]);
 return <><input className="input max-w-2xl mb-8" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search AI, cybersecurity, gadgets..."/><p className="muted text-sm mb-5">{filtered.length} result(s)</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{filtered.map(a=><ArticleCard key={a.id} article={a}/>)}</div>{!filtered.length&&<p className="muted">No stories found. Try another search.</p>}</>;
}