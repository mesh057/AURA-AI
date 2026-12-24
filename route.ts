import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function adminClient(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)return {response:NextResponse.json({error:"Authentication required."},{status:401})};
 const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
 if(profile?.role!=="admin")return {response:NextResponse.json({error:"Administrator access required."},{status:403})};
 return {supabase,user};
}
export async function GET(){
 const auth=await adminClient();if("response" in auth)return auth.response;
 const {data,error}=await auth.supabase.from("articles").select("*").order("published_at",{ascending:false}).limit(200);
 if(error)return NextResponse.json({error:error.message},{status:500});
 return NextResponse.json({articles:data});
}
export async function POST(req:Request){
 const auth=await adminClient();if("response" in auth)return auth.response;
 const body=await req.json();
 const required=["title","slug","excerpt","content","category"];
 if(required.some(k=>typeof body[k]!=="string"||!body[k].trim()))return NextResponse.json({error:"Title, slug, excerpt, content and category are required."},{status:400});
 const {data,error}=await auth.supabase.from("articles").insert({title:body.title,slug:body.slug,excerpt:body.excerpt,content:body.content,category:body.category,image_url:body.image_url||null,status:body.status==="published"?"published":"draft",author_id:auth.user.id,published_at:body.status==="published"?new Date().toISOString():null}).select().single();
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({article:data},{status:201});
}
export async function PATCH(req:Request){
 const auth=await adminClient();if("response" in auth)return auth.response;
 const body=await req.json();if(typeof body.id!=="string")return NextResponse.json({error:"Article ID is required."},{status:400});
 const allowed=["title","slug","excerpt","content","category","image_url","status"];
 const update:Record<string,unknown>={updated_at:new Date().toISOString()};
 for(const key of allowed)if(body[key]!==undefined)update[key]=body[key];
 if(update.status==="published")update.published_at=new Date().toISOString();
 const {data,error}=await auth.supabase.from("articles").update(update).eq("id",body.id).select().single();
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({article:data});
}
export async function DELETE(req:Request){
 const auth=await adminClient();if("response" in auth)return auth.response;
 const {id}=await req.json();if(typeof id!=="string")return NextResponse.json({error:"Article ID is required."},{status:400});
 const {error}=await auth.supabase.from("articles").delete().eq("id",id);
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({ok:true});
}