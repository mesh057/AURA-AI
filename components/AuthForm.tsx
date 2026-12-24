"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [name,setName]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const router=useRouter();
  const params=useSearchParams();
  async function submit(e:React.FormEvent){
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase=createClient();
      if(mode==="signup"){
        const {data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name},emailRedirectTo:`${window.location.origin}/auth/callback`}});
        if(error) throw error;
        setMessage(data.session ? "Account created. You are signed in." : "Account created. Check your email to confirm your address.");
        if(data.session) router.push("/account");
      } else {
        const {error}=await supabase.auth.signInWithPassword({email,password});
        if(error) throw error;
        router.push(params.get("next")||"/account");
        router.refresh();
      }
    } catch(err){setMessage(err instanceof Error?err.message:"Authentication failed.");}
    finally{setBusy(false);}
  }
  return <form onSubmit={submit} className="panel p-6 space-y-4">
    {mode==="signup"&&<label className="block text-sm">Full name<input className="input mt-2" value={name} onChange={e=>setName(e.target.value)} required minLength={2}/></label>}
    <label className="block text-sm">Email address<input className="input mt-2" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
    <label className="block text-sm">Password<input className="input mt-2" type="password" autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/></label>
    <button className="button w-full" disabled={busy}>{busy?"Please wait…":mode==="login"?"Sign in":"Create account"}</button>
    {message&&<p className="text-sm muted" role="status">{message}</p>}
    <p className="text-sm muted">{mode==="login"?"New to TechPulse? ":"Already registered? "}<Link className="text-blue-300" href={mode==="login"?"/signup":"/login"}>{mode==="login"?"Create an account":"Sign in"}</Link></p>
    {mode==="login"&&<Link href="/forgot-password" className="text-sm text-blue-300">Forgot your password?</Link>}
  </form>;
}