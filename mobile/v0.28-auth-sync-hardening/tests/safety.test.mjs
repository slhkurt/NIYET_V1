import assert from 'node:assert/strict';
import { PULL_UPSERT_SQL, filterRemoteToCurrentUser } from '../src/sync-safety.js';
assert.match(PULL_UPSERT_SQL,/WHERE activity_events\.synced=1/);
assert.deepEqual(filterRemoteToCurrentUser([{user_id:'a',id:1},{user_id:'b',id:2}],'a'),[{user_id:'a',id:1}]);
console.log('v0.28 safety checks PASS');
