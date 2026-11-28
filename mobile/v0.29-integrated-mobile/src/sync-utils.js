export function toRemoteActivity(row,userId) {
  return { id:row.id,user_id:userId,activity_type:row.type,payload:JSON.parse(row.payload),occurred_at:row.occurred_at };
}
export function toLocalActivity(row) {
  return { id:row.id,type:row.activity_type,payload:JSON.stringify(row.payload??{}),occurred_at:row.occurred_at };
}
export function pendingCount(rows) { return rows.filter(row=>!row.synced).length; }
