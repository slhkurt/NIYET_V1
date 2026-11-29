import assert from 'node:assert/strict';
import { toRemoteActivity, toLocalActivity } from '../src/sync-utils.js';
const local={id:'id-1',type:'dhikr',payload:'{"count":33}',occurred_at:'2026-11-29T01:00:00Z',synced:0};
assert.deepEqual(toRemoteActivity(local,'user-1'),{id:'id-1',user_id:'user-1',activity_type:'dhikr',payload:{count:33},occurred_at:local.occurred_at});
assert.deepEqual(toLocalActivity({id:'id-1',activity_type:'dhikr',payload:{count:33},occurred_at:local.occurred_at}),{id:'id-1',type:'dhikr',payload:'{"count":33}',occurred_at:local.occurred_at,synced:1});
console.log('v0.27 sync mapping tests PASS');