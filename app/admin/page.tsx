import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { articles, categories } from "@/lib/news";
import { LayoutDashboard, FileText, Tags, Rss, ShieldCheck } from "lucide-react";

export default async function AdminPage(){
 let ctx; try {ctx=await requireAdmin();} catch {redirect("/login");}
 const {supabase,user}=ctx;
 const {count:articleCount}=await supabase.from("articles").select("*",{count:"exact",head:true});
 const {count:userCount}=await supabase.from("profiles").select("*",{count:"exact",head:true});
 const {count:newsletterCount}=await supabase.from("newsletter_subscribers").select("*",{count:"exact",head:true});
 return <main className="container py-12"><p className="text-blue-300 text-sm uppercase tracking-widest">Management</p><h1 className="text-4xl font-black mt-2">TechPulse Admin</h1><div className="panel border-emerald-500/40 bg-emerald-500/5 p-4 mt-6 flex gap-3"><ShieldCheck className="text-emerald-300 shrink-0"/><p className="text-sm text-emerald-100">Signed in as an administrator. Server-side role checks protect this dashboard and its article API.</p></div><div className="grid sm:grid-cols-3 gap-4 mt-8">{[{label:"Published / stored articles",value:articleCount??0,icon:FileText},{label:"Registered profiles",value:userCount??0,icon:Tags},{label:"Newsletter subscribers",value:newsletterCount??0,icon:Rss}].map(x=><div className="panel p-5" key={x.label}><x.icon className="text-blue-300"/><p className="muted text-sm mt-4">{x.label}</p><p className="text-3xl font-bold mt-1">{x.value}</p></div>)}</div><div className="panel p-6 mt-6"><div className="flex items-center gap-2 font-bold"><LayoutDashboard/> Content management</div><p className="muted text-sm mt-3">Use the secured API at <code>/api/admin/articles</code> to create, update, list and delete articles. Connect an admin editor UI to this endpoint for a full publishing workflow.</p><div className="mt-4 flex flex-wrap gap-3"><Link className="button secondary" href="/api/admin/articles">View articles API</Link><Link className="button secondary" href="/search">View public articles</Link></div></div></main>;
}