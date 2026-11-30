import { createClient } from 'npm:@supabase/supabase-js@2';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'POST required' }, 405);

  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return json({ error: 'Authentication required' }, 401);
  }

  const url = Deno.env.get('SUPABASE_URL');
  const publishableKeys = Deno.env.get('SUPABASE_PUBLISHABLE_KEYS');
  const secretKeys = Deno.env.get('SUPABASE_SECRET_KEYS');
  const anonKey = publishableKeys
    ? JSON.parse(publishableKeys)['default']
    : Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = secretKeys
    ? JSON.parse(secretKeys)['default']
    : Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!url || !anonKey || !serviceKey) {
    return json({ error: 'Server configuration missing' }, 500);
  }

  const token = authHeader.slice(7);
  const userClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: authHeader } },
  });

  const { data: { user }, error: authError } = await userClient.auth.getUser(token);
  if (authError || !user) return json({ error: 'Invalid user session' }, 401);

  const adminClient = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const bucket = adminClient.storage.from('niyet-private');

  // Recursively enumerate every file in the user's private folder, including
  // nested directories and pages beyond the first 1,000 storage entries.
  const collectFiles = async (prefix: string, depth = 0): Promise<string[]> => {
    if (depth > 12) throw new Error('Private storage folder nesting is too deep');

    const paths: string[] = [];
    let offset = 0;

    while (true) {
      const { data, error } = await bucket.list(prefix, {
        limit: 1000,
        offset,
        sortBy: { column: 'name', order: 'asc' },
      });

      if (error) throw error;

      const entries = data || [];
      for (const entry of entries) {
        if (entry.id) {
          paths.push(prefix + '/' + entry.name);
        } else if (entry.name && entry.name !== '.' && entry.name !== '..') {
          paths.push(...await collectFiles(prefix + '/' + entry.name, depth + 1));
        }
      }

      if (entries.length < 1000) break;
      offset += entries.length;
    }

    return paths;
  };

  try {
    const filePaths = await collectFiles(user.id);

    // Storage remove accepts batches; keep each request below the API limit.
    for (let i = 0; i < filePaths.length; i += 1000) {
      const { error } = await bucket.remove(filePaths.slice(i, i + 1000));
      if (error) {
        return json({ error: 'Private file cleanup failed' }, 500);
      }
    }
  } catch (_error) {
    return json({ error: 'Private file cleanup failed' }, 500);
  }

  // Foreign keys to auth.users are configured with ON DELETE CASCADE.
  const { error: deleteError } = await adminClient.auth.admin.deleteUser(user.id);
  if (deleteError) return json({ error: 'Account deletion failed' }, 500);

  return json({ success: true });
});
