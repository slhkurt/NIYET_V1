import assert from 'node:assert/strict';
import {tabs} from '../src/navigation.js';
assert.deepEqual(tabs.map(t=>t.id),['home','prayer','quran','dhikr','profile']);
assert.equal(tabs.length,5);
console.log('v0.30 navigation tests PASS');
