import { articles } from "@/lib/news";
import { notFound } from "next/navigation";
import Link from "next/link";
import BookmarkButton from "@/components/BookmarkButton";
import { Sparkles } from "lucide-react";

export function generateStaticParams(){return articles.map(a=>({id:a.id}));}
export default async function ArticlePage({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const a=articles.find(x=>x.id===id); if(!a) notFound();
 return <main className="container py-12 max-w-4xl"><Link href={`/category/${encodeURIComponent(a.category)}`} className="text-blue-300 text-sm">{a.category}</Link><h1 className="text-4xl md:text-5xl font-black leading-tight mt-4">{a.title}</h1><p className="muted mt-5">{a.author} · {a.date} · {a.readTime}</p><div className="flex gap-3 mt-6"><BookmarkButton id={a.id}/><Link href={`/ai?article=${a.id}`} className="button secondary text-sm"><Sparkles size={16}/> Summarize with AI</Link></div><img src={a.image} alt="" className="w-full max-h-[480px] object-cover rounded-2xl mt-8"/><article className="prose prose-invert prose-lg max-w-none mt-10"><p className="text-xl muted">{a.excerpt}</p><p>{a.content}</p></article><div className="panel p-5 mt-10"><p className="text-sm muted">Article source: {a.source}. This starter includes original demonstration content. Replace it with properly licensed editorial material before publication.</p></div></main>;
}