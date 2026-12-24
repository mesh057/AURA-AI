'use client';
import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";

export default function BookmarkButton({ id }: { id: string }) {
  const [saved,setSaved] = useState(false);
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);
  useEffect(()=>{
    let active=true;
    fetch("/api/bookmarks").then(async r=>r.ok?r.json():null).then(data=>{
      if(active&&data?.bookmarks)setSaved(data.bookmarks.some((x:{article_id:string})=>x.article_id===id));
    }).catch(()=>{});
    return ()=>{active=false;};
  },[id]);
  async function toggle(){
    setBusy(true);setMessage("");
    try{
      const response=await fetch("/api/bookmarks",{method:saved?"DELETE":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({articleId:id})});
      const data=await response.json();
      if(!response.ok)throw new Error(response.status===401?"Sign in to save articles.":data.error||"Unable to update bookmark.");
      setSaved(!saved);
    }catch(e){setMessage(e instanceof Error?e.message:"Unable to update bookmark.");}
    finally{setBusy(false);}
  }
  return <span className="inline-flex flex-col gap-1"><button onClick={toggle} disabled={busy} className="button secondary text-sm"><Bookmark size={16} fill={saved?"currentColor":"none"}/>{busy?"Saving…":saved?"Saved":"Save article"}</button>{message&&<small className="text-amber-300">{message}</small>}</span>;
}