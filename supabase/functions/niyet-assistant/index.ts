import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...cors, "Content-Type": "application/json" }
});

Deno.serve(
  withSupabase({ auth: "user" }, async (req: Request) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) return json({
      error: "Yapay zekâ servisi henüz etkinleştirilmedi. Supabase Edge Function secrets bölümüne OPENAI_API_KEY eklenmelidir."
    }, 503);

    try {
      const body = await req.json();
      const task = String(body?.task || "question");
      let input = "";
      let instructions = "";
      let maxTokens = 700;
      if (task === "question") {
        input = String(body?.question || "").trim();
        if (!input || input.length > 2000) return json({ error: "Soru 1–2000 karakter arasında olmalıdır." }, 400);
        instructions = [
          "Sen NİYET uygulamasının dikkatli dini bilgi asistanısın. Türkçe yanıt ver.",
          "Kur'an ayeti veya hadis kaynağı veriyorsan sure/ayet veya güvenilir kaynak bilgisini belirt; emin olmadığın kaynak numarası uydurma.",
          "Mezhep farklılıklarını ve yorumları kesin hüküm gibi sunma. Fetva veya kişisel dini hüküm yerine geçmediğini belirt.",
          "Sağlık, hukuk veya kriz konularında ilgili uzman desteğinin yerini almadığını söyle.",
          "Emin olmadığında açıkça belirt ve saygılı, dengeli yanıt ver."
        ].join(" ");
      } else if (task === "lyrics") {
        const prompt = body?.prompt || {};
        input = "Şarkı konusu: " + String(prompt.theme || "umut ve yeniden başlamak").slice(0, 500) + "\nDuygu ve tarz: " + String(prompt.mood || "duygusal, modern").slice(0, 200);
        instructions = "Sen NİYET Stüdyo için özgün Türkçe şarkı sözleri yazan bir söz yazarısın. Türkçe, doğal ve anlamlı yaz. Çıktıyı başlık, 1. kıta, nakarat, 2. kıta, köprü ve son nakarat bölümleriyle düzenle. Mevcut sanatçıları taklit etme, telifli şarkı sözlerini kullanma veya yeniden üretme. Dini içerikte saygılı ol ve ayet/hadis uydurma.";
        maxTokens = 1100;
      } else if (task === "clip") {
        const prompt = body?.prompt || {};
        input = "Tema: " + String(prompt.theme || "umut ve yeniden başlamak").slice(0, 500) + "\nGörsel fikir: " + String(prompt.visual || "yağmur sonrası şehir").slice(0, 500) + "\nDuygu: " + String(prompt.mood || "sinematik").slice(0, 200);
        instructions = "Sen NİYET Stüdyo için özgün müzik klibi yönetmeni ve storyboard yazarı gibi davran. Türkçe olarak 6 sahnelik, dikey 9:16 video için tutarlı bir storyboard ve her sahneye üretim promptu yaz. Kamera hareketi, ışık, renk, mekân ve sahne sürelerini belirt. Yazı, logo ve dudak senkronu isteme. Mevcut klipleri veya sanatçıların ayırt edici tarzlarını taklit etme.";
        maxTokens = 1100;
      } else {
        return json({ error: "Desteklenmeyen görev." }, 400);
      }

      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: Deno.env.get("NIYET_AI_MODEL") || "gpt-5.4-mini",
          instructions,
          input,
          reasoning: { effort: "none" },
          max_output_tokens: maxTokens,
          store: false
        })
      });

      const result = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        return json({ error: result?.error?.message || "Yapay zekâ sağlayıcısından yanıt alınamadı." }, 502);
      }

      const answer = (result.output || [])
        .flatMap((item: any) => item.content || [])
        .filter((item: any) => item.type === "output_text")
        .map((item: any) => item.text)
        .join("\n").trim();

      if (!answer) return json({ error: "Yapay zekâ yanıtı boş döndü." }, 502);
      return json({ answer });
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : "İstek tamamlanamadı." }, 500);
    }
  })
);
