import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabaseSync('niyet.db');
export function initDb() {
  db.execSync(`PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS activity_events (
      id TEXT PRIMARY PRIMARY KEY, type TEXT NOT NULL, payload TEXT NOT NULL,
      occurred_at TEXT NOT NULL, synced INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS preferences (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS profile (key TEXT PRIMARY KEY, value TEXT NOT NULL);`);
}
export function addActivity(type, payload = {}) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
  db.runSync('INSERT INTO activity_events(id,type,payload,occurred_at,synced) VALUES(?,?,?,?,0)', id, type, JSON.stringify(payload), new Date().toISOString());
  return id;
}
export function listActivities() { return db.getAllSync('SELECT * FROM activity_events ORDER BY occurred_at DESC'); }
export function listPending() { return db.getAllSync('SELECT * FROM activity_events WHERE synced=0 ORDER BY occurred_at'); }
export function markActivitiesSynced(ids) { if (!ids?.length) return; db.runSync(`UPDATE activity_events SET synced=1 WHERE id IN (${ids.map(()=>'?').join(',')})`, ...ids); }
// Conflict policy: insert cloud records, or update only local rows already synced.
// Unsynced local work is protected.
export function upsertPulledActivities(rows) {
  for (const row of rows) db.runSync(`INSERT INTO activity_events(id,type,payload,occurred_at,synced)
    VALUES(?,?,?,?,1) ON CONFLICT(id) DO UPDATE SET
    type=excluded.type,payload=excluded.payload,occurred_at=excluded.occurred_at,synced=1
    WHERE activity_events.synced=1`, row.id, row.type, row.payload, row.occurred_at);
}
export function setPreference(key,value) {
  db.runSync('INSERT INTO preferences(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',key,JSON.stringify(value));
}
export function getPreference(key,fallback=null) {
  const row=db.getFirstSync('SELECT value FROM preferences WHERE key=?',key);
  return row?JSON.parse(row.value):fallback;
}
