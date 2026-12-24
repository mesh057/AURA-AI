import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(){
 try{const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});const {data,error}=await supabase.from("bookmarks").select("article_id,created_at").eq("user_id",user.id).order("created_at",{ascending:false});if(error)throw error;return NextResponse.json({bookmarks:data});}
 catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to load bookmarks."},{status:500});}
}
export async function POST(req:Request){
 try{const {articleId}=await req.json();if(typeof articleId!=="string"||articleId.length>120)return NextResponse.json({error:"Invalid article ID."},{status:400});const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});const {error}=await supabase.from("bookmarks").upsert({user_id:user.id,article_id:articleId},{onConflict:"user_id,article_id"});if(error)throw error;return NextResponse.json({ok:true});}
 catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to save bookmark."},{status:500});}
}
export async function DELETE(req:Request){
 try{const {articleId}=await req.json();const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});const {error}=await supabase.from("bookmarks").delete().eq("user_id",user.id).eq("article_id",articleId);if(error)throw error;return NextResponse.json({ok:true});}
 catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to remove bookmark."},{status:500});}
}