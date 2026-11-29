import * as SQLite from 'expo-sqlite';
export const db=SQLite.openDatabaseSync('niyet.db');
export function initDb(){db.execSync(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS activity_events(id TEXT PRIMARY KEY,type TEXT NOT NULL,payload TEXT NOT NULL,occurred_at TEXT NOT NULL,synced INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS preferences(key TEXT PRIMARY KEY,value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS prayers(day TEXT NOT NULL,prayer TEXT NOT NULL,done INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(day,prayer));
CREATE TABLE IF NOT EXISTS dhikr(id INTEGER PRIMARY KEY CHECK(id=1),count INTEGER NOT NULL,target INTEGER NOT NULL,label TEXT NOT NULL);
INSERT OR IGNORE INTO dhikr(id,count,target,label) VALUES(1,0,33,'Subhanallah');
CREATE TABLE IF NOT EXISTS quran_progress(id INTEGER PRIMARY KEY CHECK(id=1),surah TEXT NOT NULL,ayah INTEGER NOT NULL,notes TEXT NOT NULL);
INSERT OR IGNORE INTO quran_progress(id,surah,ayah,notes) VALUES(1,'',0,'');
`);}
function uuid(){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&0x3|0x8)).toString(16);});}
export function prayerStreakStats(){const days=db.getAllSync('SELECT day,COUNT(*) AS completed FROM prayers WHERE done=1 GROUP BY day ORDER BY day DESC').filter(x=>Number(x.completed)>=5).map(x=>x.day);const today=new Date();const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const set=new Set(days);let current=0;const cursor=new Date(today);if(!set.has(key(cursor)))cursor.setDate(cursor.getDate()-1);while(set.has(key(cursor))){current++;cursor.setDate(cursor.getDate()-1);}let longest=0,run=0,prev=null;for(const day of [...days].sort()){const d=new Date(day+'T12:00:00');if(prev){const diff=Math.round((d-prev)/86400000);run=diff===1?run+1:1;}else run=1;longest=Math.max(longest,run);prev=d;}return {current,longest,completedDays:days.length};}
export function monthlyPrayerStats(month=localMonthKey()){
function localMonthKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}return db.getAllSync('SELECT day,COUNT(*) AS completed FROM prayers WHERE done=1 AND day LIKE ? GROUP BY day ORDER BY day',[month+'-%']);}
export function weeklyPrayerStats(){const start=new Date();start.setDate(start.getDate()-6);const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return db.getAllSync('SELECT day,COUNT(*) as completed FROM prayers WHERE done=1 AND day>=? AND day<=? GROUP BY day ORDER BY day',[key(start),key(new Date())]);}
export function touchCloudState(){setPref('cloud_state_updated_at',new Date().toISOString());}
export function exportCloudState(){return {dhikr:dhikr(),quran:quranProgress(),prayers:db.getAllSync('SELECT day,prayer,done FROM prayers'),tasks:db.getAllSync('SELECT id,title,detail,minutes,done,day FROM plan_tasks')}}
export function applyCloudState(state){if(!state||typeof state!=='object')return;db.withTransactionSync(()=>{if(state.dhikr)db.runSync('UPDATE dhikr SET count=?,target=?,label=? WHERE id=1',[Number(state.dhikr.count)||0,Math.max(1,Number(state.dhikr.target)||33),String(state.dhikr.label||'Subhanallah')]);if(state.quran)db.runSync('UPDATE quran_progress SET surah=?,ayah=?,notes=? WHERE id=1',[String(state.quran.surah||''),Number(state.quran.ayah)||0,String(state.quran.notes||'')]);if(Array.isArray(state.prayers)){db.runSync('DELETE FROM prayers');for(const p of state.prayers)db.runSync('INSERT OR REPLACE INTO prayers(day,prayer,done) VALUES(?,?,?)',[p.day,p.prayer,p.done?1:0]);}if(Array.isArray(state.tasks)){db.runSync('DELETE FROM plan_tasks');for(const t of state.tasks)db.runSync('INSERT INTO plan_tasks(id,title,detail,minutes,done,day) VALUES(?,?,?,?,?,?)',[Number(t.id),String(t.title||''),String(t.detail||''),Math.max(1,Math.min(180,Number(t.minutes)||5)),t.done?1:0,String(t.day||'')]);}});}
export function log(type,payload={}){touchCloudState();const id=uuid();db.runSync('INSERT INTO activity_events VALUES(?,?,?,?,0)',id,type,JSON.stringify(payload),new Date().toISOString());}
export function events(){return db.getAllSync('SELECT * FROM activity_events ORDER BY occurred_at DESC');}
export function getPrayers(day=new Date().toISOString().slice(0,10)){return db.getAllSync('SELECT prayer,done FROM prayers WHERE day=?',[day]);}
export function togglePrayer(prayer,day=new Date().toISOString().slice(0,10)){touchCloudState();const r=db.getFirstSync('SELECT done FROM prayers WHERE day=? AND prayer=?',[day,prayer]);const next=r?.done?0:1;db.runSync('INSERT INTO prayers(day,prayer,done) VALUES(?,?,?) ON CONFLICT(day,prayer) DO UPDATE SET done=excluded.done',[day,prayer,next]);if(next)log('prayer_completed',{prayer,day});}
export function dhikr(){return db.getFirstSync('SELECT count,target,label FROM dhikr WHERE id=1');}
export function addDhikr(){touchCloudState();db.runSync('UPDATE dhikr SET count=count+1 WHERE id=1');const d=dhikr();log('dhikr_count',{count:d.count,label:d.label});return d;}
export function resetDhikr(label,target){touchCloudState();db.runSync('UPDATE dhikr SET count=0,target=?,label=? WHERE id=1',[target,label]);}
export function quranProgress(){return db.getFirstSync('SELECT surah,ayah,notes FROM quran_progress WHERE id=1');}
export function saveQuran(surah,ayah,notes=''){touchCloudState();db.runSync('UPDATE quran_progress SET surah=?,ayah=?,notes=? WHERE id=1',[surah,Number(ayah)||0,notes]);log('quran_bookmark',{surah,ayah:Number(ayah)||0});}
export function setPref(k,v){db.runSync('INSERT INTO preferences(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',[k,JSON.stringify(v)]);}
export function getPref(k,f=null){const r=db.getFirstSync('SELECT value FROM preferences WHERE key=?',[k]);return r?JSON.parse(r.value):f;}
export function pending(){return db.getAllSync('SELECT * FROM activity_events WHERE synced=0');}
export function markSynced(ids){if(!ids.length)return;db.runSync('UPDATE activity_events SET synced=1 WHERE id IN ('+ids.map(()=>'?').join(',')+')',ids);}
export function mergeCloud(rows){for(const r of rows)db.runSync(`INSERT INTO activity_events(id,type,payload,occurred_at,synced) VALUES(?,?,?,?,1) ON CONFLICT(id) DO UPDATE SET type=excluded.type,payload=excluded.payload,occurred_at=excluded.occurred_at,synced=1 WHERE activity_events.synced=1`,r.id,r.type,JSON.stringify(r.payload??{}),r.occurred_at);}
