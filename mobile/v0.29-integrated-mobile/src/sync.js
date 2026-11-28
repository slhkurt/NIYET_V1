import { supabase } from './supabase';
import { listPending, markActivitiesSynced, upsertPulledActivities } from './local-db';
import { toRemoteActivity, toLocalActivity } from './sync-utils';
export async function syncActivity() {
  if (!supabase) throw new Error('Supabase ayarları eksik. .env dosyasını yapılandırın.');
  const { data:{user}, error:userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!user) return { status:'signed_out', uploaded:0, downloaded:0 };
  const pending=listPending();
  if (pending.length) {
    const { error }=await supabase.from('niyet_activity_events').upsert(pending.map(row=>toRemoteActivity(row,user.id)),{onConflict:'id'});
    if (error) throw error;
    markActivitiesSynced(pending.map(row=>row.id));
  }
  const { data:remote, error:pullError }=await supabase.from('niyet_activity_events')
    .select('id,activity_type,payload,occurred_at').eq('user_id',user.id)
    .order('occurred_at',{ascending:false}).limit(500);
  if (pullError) throw pullError;
  const mapped=(remote??[]).map(toLocalActivity);
  upsertPulledActivities(mapped);
  return { status:'synced',uploaded:pending.length,downloaded:mapped.length };
}
