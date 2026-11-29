import {supabase} from './supabase';
import {db,pending,markSynced,mergeCloud,exportCloudState,applyCloudState,getPref,setPref} from './database';
function makeUuid(){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&0x3|0x8)).toString(16);});}
function normalizePendingIds(){for(const row of pending()){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(row.id)){db.runSync('UPDATE activity_events SET id=? WHERE id=?',[makeUuid(),row.id]);}}}
export async function sync(){
 if(!supabase)throw Error('Supabase ayarları eksik. .env dosyasını düzenleyin.');
 const {data:{user},error:authError}=await supabase.auth.getUser();if(authError)throw authError;if(!user)throw Error('Önce giriş yapmalısınız.');
 normalizePendingIds();const p=pending();
 if(p.length){const rows=p.map(x=>({id:x.id,user_id:user.id,activity_type:x.type,payload:JSON.parse(x.payload),occurred_at:x.occurred_at}));const {error}=await supabase.from('niyet_activity_events').upsert(rows,{onConflict:'id'});if(error)throw error;markSynced(p.map(x=>x.id));}
 const {data,error}=await supabase.from('niyet_activity_events').select('id,activity_type,payload,occurred_at').eq('user_id',user.id).order('occurred_at',{ascending:false}).limit(500);if(error)throw error;mergeCloud((data||[]).map(x=>({id:x.id,type:x.activity_type,payload:x.payload,occurred_at:x.occurred_at})));
 const localState=exportCloudState(),localTs=getPref('cloud_state_updated_at',null);
 const {data:remote,error:stateError}=await supabase.from('niyet_user_state').select('state,updated_at').eq('user_id',user.id).maybeSingle();if(stateError)throw stateError;
 let stateAction='uploaded';
 if(remote&&(!localTs||new Date(remote.updated_at).getTime()>=new Date(localTs).getTime())){applyCloudState(remote.state);setPref('cloud_state_updated_at',remote.updated_at);stateAction='downloaded';}
 else {const ts=localTs||new Date().toISOString();const {error:upError}=await supabase.from('niyet_user_state').upsert({user_id:user.id,state:localState,updated_at:ts},{onConflict:'user_id'});if(upError)throw upError;setPref('cloud_state_updated_at',ts);}
 return {sent:p.length,received:(data||[]).length,state:stateAction};
}
