import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CULTURAL_ACTIVITIES,
  HISTORY_MILESTONES,
  filterActivitiesByCategory,
  searchActivities,
} from '../data/culturaData.ts';

test('CULTURAL_ACTIVITIES contains complete information for every activity', () => {
  assert.ok(CULTURAL_ACTIVITIES.length >= 6);
  for (const act of CULTURAL_ACTIVITIES) {
    assert.ok(act.title.length > 3);
    assert.ok(act.schedule.length > 3);
    assert.ok(act.shortDesc.length > 10);
    assert.ok(act.details.length >= 2);
  }
});

test('filterActivitiesByCategory returns all or filters by exact category', () => {
  const all = filterActivitiesByCategory(CULTURAL_ACTIVITIES, 'Todas');
  assert.equal(all.length, CULTURAL_ACTIVITIES.length);

  const info = filterActivitiesByCategory(CULTURAL_ACTIVITIES, 'Informática');
  assert.equal(info.length, 2);
  assert.ok(info.every((a) => a.category === 'Informática'));
});

test('searchActivities finds activities by keyword', () => {
  const piano = searchActivities(CULTURAL_ACTIVITIES, 'piano');
  assert.equal(piano.length, 1);
  assert.equal(piano[0].id, 'act-musica-piano');
});

test('HISTORY_MILESTONES contains key historical chapters of Casa de la Cultura', () => {
  assert.equal(HISTORY_MILESTONES.length, 4);
  assert.ok(HISTORY_MILESTONES.some((m) => m.year === '1993'));
});
