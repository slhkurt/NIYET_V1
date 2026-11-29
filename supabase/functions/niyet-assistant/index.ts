import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const text=(v:unknown,fallback="")=>String(v??fallback).trim();

Deno.serve(withSupabase({auth:"user"},async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
  if(req.method!=="POST")return json({error:"Method not allowed"},405);
  const apiKey=Deno.env.get("GEMINI_API_KEY");
  if(!apiKey)return json({error:"Gemini servisi etkin değil. Supabase Edge Function secrets bölümüne GEMINI_API_KEY eklenmelidir."},503);
  try{
    const body=await req.json();
    const task=text(body?.task,"question");
    if(!["question","suggest_zikr"].includes(task))return json({error:"Bu AI görevi NİYET uygulamasından kaldırıldı."},410);
    const prompt=body?.prompt||{};
    let input="";
    let instructions="";
    let maxOutputTokens=8192;
    if(task==="question"){
      input=text(body?.question);
      if(!input||input.length>12000)return json({error:"Soru 1–12.000 karakter arasında olmalıdır."},400);
      instructions="NİYET uygulamasının dikkatli, saygılı ve kapsayıcı dini bilgi asistanısın. Türkçe yanıt ver. Kur'an ayeti belirtirken sure ve ayet numarası ver; hadis kaynağından emin değilsen numara uydurma. Mezhep ve yorum farklılıklarını açıkça belirt, ihtilaflı konularda tek görüşü kesin hüküm gibi sunma. Fetva yerine geçmediğini, kişisel ve hassas meselelerde ehil uzmana danışılmasını gerektiğinde hatırlat. Güncel bilgi gerekiyorsa doğrulanamadığını açıkça söyle. Kaynak uydurma.";
    }else if(task==="lyrics"){
      input=["Şarkı fikri: "+text(prompt.theme,"Umut ve yeniden başlamak"),"Duygu/ruh hâli: "+text(prompt.mood,"İçten ve güçlü"),"Anahtar kelimeler: "+text(prompt.keywords),"Şarkı yapısı: "+text(prompt.structure,"Kıta, nakarat, köprü ve çıkış"),"Kafiye/ritim/uzunluk/ton: "+text(prompt.constraints),"Şarkı tarzı: "+text(prompt.songStyle,"Özgün modern Türkçe")].join("\n");
      instructions="NİYET Söz Asistanısın. Tamamen özgün Türkçe şarkı sözleri üret. İstenen uzunluğu ve yapıyı izle; kullanıcı belirli uzunluk istemediyse tam bir şarkı yaz. Kıta (verse), nakarat (chorus), köprü (bridge), çıkış (outro) başlıkları kullan. Kafiye, ritim, akış ve anlam bütünlüğüne dikkat et. Sonunda 2-3 uygun müzik tarzı önerisi ekle. Mevcut sanatçıları taklit etme, telifli sözleri kullanma.";
    }else if(task==="edit_lyrics"){
      input=["Mevcut sözler:\n"+text(prompt.lyrics),"İstenen düzenleme: "+text(prompt.instructions),"Kilitli bölümler (aynen koru): "+text(prompt.lockedSections)].join("\n\n");
      instructions="Profesyonel Türkçe şarkı editörüsün. Kilitli olarak belirtilen bölümleri hiçbir şekilde değiştirme. Diğer bölümleri istenen yönde düzenle; anlam, ölçü, kafiye ve akışı iyileştir. Yalnızca düzenlenmiş tam sözleri ve kısa değişiklik notlarını ver. Mevcut telifli şarkı sözlerini taklit etme.";
    }else if(task==="song_package"){
      input=["Şarkı sözleri:\n"+text(prompt.lyrics),"Duygu: "+text(prompt.mood),"Anahtar kelimeler: "+text(prompt.keywords),"Müzik tarzı: "+text(prompt.songStyle),"Vokal modu: "+text(prompt.vocalMode),"Ses tercihi: "+text(prompt.voiceChoice),"Vokal/enstrümantal dengesi (0-100): "+text(prompt.vocalBalance)].join("\n\n");
      instructions="Müzik prodüktörü ve klip yönetmeni gibi çalış. Verilen şarkı sözlerini değiştirmeden analiz et. Sözlerle uyumlu 3 müzik tarzı alternatifi, tempo/BPM aralığı, enstrüman/vokal yaklaşımı ve klip konsepti üret. Klip için 6-10 sahnelik storyboard, her sahne için süre, kamera, ışık, renk ve video üretim promptu ver. Sözlerden doğrudan alıntı yapma; sahne akışını tematik olarak eşleştir.";
    }else if(task==="clip"){
      input=["Şarkı teması: "+text(prompt.theme),"Şarkı sözleri:\n"+text(prompt.lyrics),"Şarkı tarzı: "+text(prompt.songStyle),"Görsel fikir: "+text(prompt.visual),"Klip tarzı: "+text(prompt.clipStyle,"Sinematik"),"Karakter: "+text(prompt.character,"Rastgele / karakter profili yok"),"Format: "+text(prompt.format,"9:16 dikey"),"Hareket/tempo: "+text(prompt.motion,"Şarkı temposuna uyumlu")].join("\n\n");
      instructions="NİYET Klip Asistanısın. Türkçe olarak şarkıya uyumlu 8 sahnelik düzenlenebilir storyboard yaz. Her sahne için şarkı bölümü, süre, görsel aksiyon, kamera hareketi, ışık/renk, geçiş ve bağımsız video üretim promptu ver. Karakter tutarlılığı ve istenen en-boy oranını koru. Logo, altyazı ve rastgele yazı üretme. Kullanıcı rastgele karakter seçtiyse belirgin tek bir karaktere bağlı kalma. Mevcut filmleri, klipleri veya yaşayan sanatçıların ayırt edici tarzlarını taklit etme.";
    }else if(task==="style_suggest"){
      input="Şarkı sözleri:\n"+text(prompt.lyrics)+"\nDuygu: "+text(prompt.mood);
      instructions="Şarkı sözlerine göre 5 farklı özgün müzik tarzı öner. Her biri için tür, BPM aralığı, enstrümanlar, vokal karakteri ve neden uyduğunu kısa yaz. Türkçe yanıt ver.";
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
