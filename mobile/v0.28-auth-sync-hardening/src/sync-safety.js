/** Prevent cloud pulls from overwriting unsynced local edits. */
export const PULL_UPSERT_SQL = `INSERT INTO activity_events(id,type,payload,occurred_at,synced) VALUES(?,?,?,?,1) ON CONFLICT(id) DO UPDATE SET type=excluded.type,payload=excluded.payload,occurred_at=excluded.occurred_at,synced=1 WHERE activity_events.synced=1`;
export function filterRemoteToCurrentUser(rows,userId){return (rows??[]).filter(r=>r.user_id===userId);}
