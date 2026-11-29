import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...cors, "Content-Type": "application/json" } });
  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const auth = req.headers.get("Authorization") || "";
  if (!url || !anon || !auth.startsWith("Bearer ")) return new Response(JSON.stringify({ error: "Oturum gerekli." }), { status: 401, headers: { ...cors, "Content-Type": "application/json" } });
  const client = createClient(url, anon, { global: { headers: { Authorization: auth } } });
  const { data: { user }, error: authError } = await client.auth.getUser();
  if (authError || !user) return new Response(JSON.stringify({ error: "Geçerli kullanıcı oturumu bulunamadı." }), { status: 401, headers: { ...cors, "Content-Type": "application/json" } });
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return new Response(JSON.stringify({ error: "Yapay zekâ servisi henüz yapılandırılmadı. OPENAI_API_KEY sunucu sırrı eklenmelidir." }), { status: 503, headers: { ...cors, "Content-Type": "application/json" } });
  try {
    const body = await req.json();
    const question = String(body.question || "").trim();
    if (!question || question.length > 2000) return new Response(JSON.stringify({ error: "Soru 1–2000 karakter arasında olmalıdır." }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: Deno.env.get("NIYET_AI_MODEL") || "gpt-4.1-mini",
        instructions: "Sen NİYET uygulamasının dikkatli dini bilgi asistanısın. Türkçe yanıt ver. Kur'an ayeti veya hadis kaynağı veriyorsan sure/ayet veya güvenilir kaynak bilgisini açıkça belirt; emin olmadığın kaynak numarası uydurma. Mezhep farklılıklarını ve yorumları kesin hüküm gibi sunma. Fetva, sağlık, hukuk veya kişisel kriz konularında yetkin dinî/uzman danışmanın yerini almadığını belirt. Sorunun cevabını bilmiyorsan bunu açıkça söyle. Saygılı ve dengeli ol.",
        input: question,
        max_output_tokens: 700
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result?.error?.message || "Yapay zekâ sağlayıcısından yanıt alınamadı.");
    const answer = (result.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n").trim();
    if (!answer) throw new Error("Yanıt boş döndü.");
    return new Response(JSON.stringify({ answer }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message || "İstek tamamlanamadı." }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
