import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AccountPage(){
 let ctx; try {ctx=await requireUser();} catch {redirect("/login");}
 const {supabase,user}=ctx;
 const {data:profile}=await supabase.from("profiles").select("full_name,role").eq("id",user.id).maybeSingle();
 const {data:bookmarks}=await supabase.from("bookmarks").select("article_id,created_at").eq("user_id",user.id).order("created_at",{ascending:false}).limit(50);
 return <main className="container py-12"><p className="text-blue-300 text-sm uppercase tracking-widest">Your workspace</p><h1 className="text-4xl font-black mt-2">Welcome, {profile?.full_name||user.email}</h1><p className="muted mt-3">Manage your TechPulse reading experience.</p><div className="grid md:grid-cols-2 gap-5 mt-8"><section className="panel p-6"><h2 className="font-bold text-xl">Account details</h2><p className="muted mt-3 text-sm">Email: {user.email}</p><p className="muted mt-2 text-sm">Role: {profile?.role||"reader"}</p><form action="/auth/signout" method="post" className="mt-5"><button className="button secondary">Sign out</button></form></section><section className="panel p-6"><h2 className="font-bold text-xl">Saved articles</h2><p className="text-3xl font-bold mt-3">{bookmarks?.length||0}</p><p className="muted text-sm mt-1">Bookmarks saved to your account.</p><p className="muted text-xs mt-4">Article IDs are stored here; connect published article records to display titles.</p><Link href="/search" className="text-blue-300 text-sm inline-block mt-4">Discover articles →</Link></section></div></main>;
}