import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...cors, "Content-Type": "application/json" }
});
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const authorization = req.headers.get("Authorization") || "";
  if (!supabaseUrl || !anonKey || !authorization.startsWith("Bearer ")) {
    return json({ error: "Geçerli kullanıcı oturumu gerekli." }, 401);
  }
  const supabase = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } }
  });
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return json({ error: "Kullanıcı oturumu doğrulanamadı." }, 401);
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return json({
    error: "Yapay zekâ servisi henüz etkinleştirilmedi. Supabase Edge Function secrets bölümüne OPENAI_API_KEY eklenmelidir."
  }, 503);
  try {
    const body = await req.json();
    const question = String(body?.question || "").trim();
    if (!question || question.length > 2000) {
      return json({ error: "Soru 1–2000 karakter arasında olmalıdır." }, 400);
    }
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: Deno.env.get("NIYET_AI_MODEL") || "gpt-4.1-mini",
        instructions: [
          "Sen NİYET uygulamasının dikkatli dini bilgi asistanısın. Türkçe yanıt ver.",
          "Kur'an ayeti veya hadis kaynağı veriyorsan sure/ayet veya güvenilir kaynak bilgisini belirt; emin olmadığın kaynak numarası uydurma.",
          "Mezhep farklılıklarını ve yorumları kesin hüküm gibi sunma. Fetva veya kişisel dini hüküm yerine geçmediğini belirt.",
          "Sağlık, hukuk veya kriz konularında ilgili uzman desteğinin yerini almadığını söyle.",
          "Emin olmadığında açıkça belirt ve saygılı, dengeli yanıt ver."
        ].join(" "),
        input: question,
        max_output_tokens: 700
      })
    });
    const result = await upstream.json();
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
});
