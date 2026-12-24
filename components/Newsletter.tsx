'use client';
import { useState } from "react";
export default function Newsletter(){
 const [email,setEmail]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const r=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});const data=await r.json();if(!r.ok)throw new Error(data.error||"Subscription failed.");setMessage(data.message||"Subscription saved.");setEmail("");}catch(e){setMessage(e instanceof Error?e.message:"Unable to subscribe.");}finally{setBusy(false);}}
 return <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3"><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" required/><button className="button" disabled={busy}>{busy?"Submitting…":"Subscribe"}</button>{message&&<p className="text-xs muted sm:basis-full" role="status">{message}</p>}</form>;
}