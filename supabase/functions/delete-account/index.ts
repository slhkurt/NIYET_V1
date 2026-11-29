import { createClient } from 'npm:@supabase/supabase-js@2';
Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'POST required' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return new Response(JSON.stringify({ error: 'Authentication required' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  const url = Deno.env.get('SUPABASE_URL');
  const publishableKeys = Deno.env.get('SUPABASE_PUBLISHABLE_KEYS');
  const secretKeys = Deno.env.get('SUPABASE_SECRET_KEYS');
  const anonKey = publishableKeys ? JSON.parse(publishableKeys)['default'] : Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = secretKeys ? JSON.parse(secretKeys)['default'] : Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !anonKey || !serviceKey) return new Response(JSON.stringify({ error: 'Server configuration missing' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  const token = authHeader.slice(7);
  const userClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: authHeader } } });
  const { data: { user }, error: authError } = await userClient.auth.getUser(token);
  if (authError || !user) return new Response(JSON.stringify({ error: 'Invalid user session' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  const adminClient = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  // Remove private uploaded voice recordings, character images and studio assets before deleting the auth user.
  const bucket = adminClient.storage.from('niyet-private');
  const { data: userFiles, error: listError } = await bucket.list(user.id, { limit: 1000, offset: 0 });
  if (listError) return new Response(JSON.stringify({ error: 'Private file cleanup failed' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  const filePaths = (userFiles || []).filter((file: { id?: string | null; name: string }) => file.id).map((file: { name: string }) => user.id + '/' + file.name);
  if (filePaths.length) {
    const { error: removeError } = await bucket.remove(filePaths);
    if (removeError) return new Response(JSON.stringify({ error: 'Private file cleanup failed' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
  const { error } = await adminClient.auth.admin.deleteUser(user.id);
  if (error) return new Response(JSON.stringify({ error: 'Account deletion failed' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  return new Response(JSON.stringify({ success: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
});
