import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: cors });
const ADMIN_EMAIL = "salih.kurt.1511@gmail.com";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Oturum gerekli." }, 401);
    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const authClient = createClient(url, anonKey, { auth: { persistSession: false } });
    const { data: userData, error: authError } = await authClient.auth.getUser(token);
    if (authError || userData.user?.email?.toLowerCase() !== ADMIN_EMAIL) return json({ error: "Bu panel için yetkiniz yok." }, 403);
    const db = createClient(url, serviceKey, { auth: { persistSession: false } });

    if (req.method === "GET") {
      const [accounts, assignments, apps] = await Promise.all([
        db.from("app_account_pool").select("*").order("account_no"),
        db.from("app_account_assignments").select("*").order("app_slug").order("account_no"),
        db.from("app_registry").select("app_slug,display_name,package_id,enabled").eq("enabled", true).order("display_name"),
      ]);
      const failure = accounts.error || assignments.error || apps.error;
      if (failure) return json({ error: failure.message }, 500);
      return json({ accounts: accounts.data, assignments: assignments.data, apps: apps.data });
    }

    if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
    const body = await req.json();
    if (body.action === "sync_supabase_auth_links") {
      const { data: accounts, error: accountsError } = await db.from("app_account_pool")
        .select("account_no,email,supabase_auth_user_id,is_placeholder")
        .eq("is_placeholder", false);
      if (accountsError) return json({ error: accountsError.message }, 500);
      const { data: userPage, error: usersError } = await db.auth.admin.listUsers({ page: 1, perPage: 1000 });
      if (usersError) return json({ error: usersError.message }, 500);
      const usersByEmail = new Map((userPage.users || [])
        .filter((user) => user.email)
        .map((user) => [user.email.toLowerCase(), user.id]));
      let linked = 0;
      let unchanged = 0;
      let missing = 0;
      for (const account of accounts || []) {
        const userId = account.email ? usersByEmail.get(account.email.toLowerCase()) : null;
        if (!userId) {
          missing++;
          continue;
        }
        if (account.supabase_auth_user_id === userId) {
          unchanged++;
          continue;
        }
        const { error } = await db.from("app_account_pool")
          .update({ supabase_auth_user_id: userId, updated_at: new Date().toISOString() })
          .eq("account_no", account.account_no);
        if (error) return json({ error: error.message }, 400);
        linked++;
      }
      return json({ ok: true, linked, unchanged, missing });
    }

    if (body.action === "save_account") {
      const accountNo = Number(body.account_no);
      const email = String(body.email || "").trim().toLowerCase();
      if (!Number.isInteger(accountNo) || accountNo < 1 || accountNo > 12) return json({ error: "Hesap numarası 1–12 arasında olmalı." }, 400);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Geçerli bir e-posta adresi girin." }, 400);
      const allowed = ["unknown","not_created","created","verified","invalid"];
      const mailbox = allowed.includes(body.mailbox_status) ? body.mailbox_status : "unknown";
      const google = allowed.includes(body.google_account_status) ? body.google_account_status : "unknown";
      const now = new Date().toISOString();
      const { data: previous, error: lookupError } = await db.from("app_account_pool")
        .select("mailbox_created_at,mailbox_verified_at,google_account_verified_at")
        .eq("account_no", accountNo).single();
      if (lookupError) return json({ error: lookupError.message }, 404);
      const placeholder = /^app\.account\d{2}@gmail\.com$/i.test(email);
      const status = mailbox === "verified" && google === "verified" ? "verified" :
        [mailbox, google].some(v => ["created","verified"].includes(v)) ? "created" : "pending";
      const { error } = await db.from("app_account_pool").update({
        email, email_provider: String(body.email_provider || "").trim() || null,
        mailbox_status: mailbox,
        mailbox_created_at: ["created","verified"].includes(mailbox) ? (previous.mailbox_created_at || now) : null,
        mailbox_verified_at: mailbox === "verified" ? (previous.mailbox_verified_at || now) : null,
        google_account_status: google,
        google_account_verified_at: google === "verified" ? (previous.google_account_verified_at || now) : null,
        is_placeholder: placeholder, status, updated_at: now,
      }).eq("account_no", accountNo);
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    if (body.action === "save_enrollment") {
      const appSlug = String(body.app_slug || "");
      const accountNo = Number(body.account_no);
      const allowed = ["pending","invited","joined","active","completed","removed","not_required"];
      const status = String(body.status || "pending");
      if (!Number.isInteger(accountNo) || accountNo < 1 || accountNo > 12 || !allowed.includes(status)) return json({ error: "Geçersiz katılım bilgisi." }, 400);
      let joinedAt: string | null = null;
      if (body.joined_at) {
        const parsed = new Date(body.joined_at);
        if (Number.isNaN(parsed.getTime())) return json({ error: "Katılım tarihi geçersiz." }, 400);
        joinedAt = parsed.toISOString();
      }
      if (["joined","active","completed"].includes(status) && !joinedAt) {
        const { data: current } = await db.from("app_account_assignments").select("external_enrollment_joined_at").eq("app_slug", appSlug).eq("account_no", accountNo).maybeSingle();
        joinedAt = current?.external_enrollment_joined_at || null;
        if (!joinedAt) return json({ error: "Gerçek Play katılım tarihi gerekli." }, 400);
      }
      const { error } = await db.from("app_account_assignments").update({
        external_enrollment_status: status,
        external_enrollment_joined_at: ["removed","pending","invited","not_required"].includes(status) ? null : joinedAt,
        notes: String(body.notes || "").trim() || null,
      }).eq("app_slug", appSlug).eq("account_no", accountNo);
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }
    return json({ error: "Desteklenmeyen işlem." }, 400);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Beklenmeyen sunucu hatası." }, 500);
  }
});
