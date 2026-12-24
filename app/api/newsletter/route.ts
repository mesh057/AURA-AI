import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req:Request){
 try{
  const {email,topics=[]}=await req.json();
  if(typeof email!=="string"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return NextResponse.json({error:"Please provide a valid email address."},{status:400});
  const supabase=createAdminClient();
  const {error}=await supabase.from("newsletter_subscribers").upsert({email:email.toLowerCase(),topics:Array.isArray(topics)?topics.slice(0,10):[],status:"active"},{onConflict:"email"});
  if(error)throw error;
  return NextResponse.json({ok:true,message:"Subscription saved successfully."});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to subscribe. Check server configuration."},{status:500});}
}