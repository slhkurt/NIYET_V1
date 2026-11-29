// A pure helper for documenting/testing the local conflict policy.
export function shouldApplyCloudRecord(localRecord) {
  return !localRecord || Boolean(localRecord.synced);
}
