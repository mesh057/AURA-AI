import { articles, categories } from "@/lib/news";
import ArticleCard from "@/components/ArticleCard";
import { notFound } from "next/navigation";

export function generateStaticParams(){return categories.map(c=>({slug:encodeURIComponent(c)}));}
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const category=decodeURIComponent(slug);
 if(!categories.includes(category)) notFound();
 const list=articles.filter(a=>a.category===category);
 return <main className="container py-12"><p className="text-blue-300 text-sm uppercase tracking-widest">Topic</p><h1 className="text-4xl font-black mt-2">{category}</h1><p className="muted mt-3 mb-8">The latest stories and explainers in {category.toLowerCase()}.</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(a=><ArticleCard key={a.id} article={a}/>)}</div>{!list.length&&<p className="muted">New stories in this category will appear here.</p>}</main>;
}