import {test} from 'node:test';
import assert from 'node:assert/strict';
import {publishedMinisters} from '../src/data/event.js';
test('the homepage lists all nine artists with portraits', () => {
  const lineup = publishedMinisters();
  assert.equal(lineup.length, 9);
  assert.ok(lineup.every(minister => minister.image && minister.name));
});
test('public announcements require confirmation and explicit approval',()=>{const yes={status:'confirmed',publicationApproved:true};assert.deepEqual(publishedMinisters([yes,{status:'confirmed',publicationApproved:false},{status:'proposed',publicationApproved:true}]),[yes]);});
