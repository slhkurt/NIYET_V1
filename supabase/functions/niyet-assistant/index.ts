import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const text=(v:unknown,fallback="")=>String(v??fallback).trim();

Deno.serve(withSupabase({auth:"user"},async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
  if(req.method!=="POST")return json({error:"Method not allowed"},405);
  try{
    const body=await req.json();
    const task=text(body?.task,"question");
    if(!["question","suggest_zikr"].includes(task))return json({error:"Bu AI görevi NİYET uygulamasından kaldırıldı."},410);
    const apiKey=Deno.env.get("GEMINI_API_KEY");
    if(!apiKey)return json({error:"Gemini servisi etkin değil. Supabase Edge Function secrets bölümüne GEMINI_API_KEY eklenmelidir."},503);
    const prompt=body?.prompt||{};
    let input="";
    let instructions="";
    let maxOutputTokens=8192;
    if(task==="question"){
      input=text(body?.question);
      if(!input||input.length>12000)return json({error:"Soru 1–12.000 karakter arasında olmalıdır."},400);
      instructions="NİYET uygulamasının dikkatli, saygılı ve kapsayıcı dini bilgi asistanısın. Türkçe yanıt ver. Kur'an ayeti belirtirken sure ve ayet numarası ver; hadis kaynağından emin değilsen numara uydurma. Mezhep ve yorum farklılıklarını açıkça belirt, ihtilaflı konularda tek görüşü kesin hüküm gibi sunma. Fetva yerine geçmediğini, kişisel ve hassas meselelerde ehil uzmana danışılmasını gerektiğinde hatırlat. Güncel bilgi gerekiyorsa doğrulanamadığını açıkça söyle. Kaynak uydurma.";
    }else if(task==="suggest_zikr"){
      input="Ruh hâli: "+text(prompt.mood)+"\nGünün saati: "+text(prompt.timeOfDay);
      instructions="Saygılı dini içerik asistanısın. Ruh hâline uygun 3 zikir/dua öner. Her birinin Arapça metnini yalnızca doğruluğundan eminsen ver; Türkçe anlamını, güvenilir kaynak bilgisini ve kaynak kesin değilse bu durumu açıkça belirt. Sayı veya özel fazilet uydurma; önerileri bağlayıcı dini hüküm gibi sunma.";
    }else{
      return json({error:"Desteklenmeyen AI görevi."},400);
    }
    const model=Deno.env.get("NIYET_GEMINI_MODEL")||"gemini-2.5-flash";
    const upstream=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent",{
      method:"POST",headers:{"x-goog-api-key":apiKey,"Content-Type":"application/json"},
      body:JSON.stringify({systemInstruction:{parts:[{text:instructions}]},contents:[{role:"user",parts:[{text:input}]}],generationConfig:{maxOutputTokens,temperature:0.7},...(task==="question"?{tools:[{google_search:{}}]}:{})})
    });
    const result=await upstream.json().catch(()=>({}));
    if(!upstream.ok)return json({error:result?.error?.message||"Gemini sağlayıcısından yanıt alınamadı."},502);
    const candidate=result?.candidates?.[0];
    const answer=(candidate?.content?.parts||[]).map((p:any)=>p.text||"").join("\n").trim();
    if(!answer)return json({error:result?.promptFeedback?.blockReason?"İstek güvenlik filtresine takıldı.":"Gemini boş yanıt döndürdü."},502);
    const sources=(candidate?.groundingMetadata?.groundingChunks||[]).map((chunk:any)=>chunk.web).filter((web:any)=>web?.uri).map((web:any)=>({title:String(web.title||web.uri),url:String(web.uri)}));
    const uniqueSources=[...new Map(sources.map((source:any)=>[source.url,source])).values()];
    const finalAnswer=uniqueSources.length?answer+"\n\nKaynaklar:\n"+uniqueSources.map((source:any)=>"- "+source.title+": "+source.url).join("\n"):answer;
    return json({answer:finalAnswer,sources:uniqueSources,model,task,grounded:uniqueSources.length>0});
  }catch(error){
    return json({error:error instanceof Error?error.message:"İstek tamamlanamadı."},500);
  }
}));
