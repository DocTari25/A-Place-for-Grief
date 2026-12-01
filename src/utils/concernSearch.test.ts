import test from 'node:test';
import assert from 'node:assert/strict';
import {ALL_CONCERNS, GRIEF_CATEGORIES, referralFor} from '../data/griefConcerns';
import {EDUCATION_TOPICS} from '../data/educationTopics';
import {
  buildCarePlanTextExport,
  EMPTY_CARE_PLAN,
  filterConcerns,
  formatResultSummary,
  parseStoredCarePlan,
  setReflectionInPlan,
  toggleConcernInPlan,
  toggleTopicInPlan,
} from './concernSearch';

test('preserves all 14 categories, 27 grief concerns, and 8 education topics', () => {
  assert.equal(GRIEF_CATEGORIES.length, 14);
  assert.equal(ALL_CONCERNS.length, 27);
  assert.equal(EDUCATION_TOPICS.length, 8);
});

test('filterConcerns matches keywords, titles, and action plans accurately', () => {
  const sleepResult = filterConcerns(GRIEF_CATEGORIES, 'sleep');
  assert.ok(sleepResult.totalConcerns >= 1);
  assert.ok(
    sleepResult.categories.some((cat) =>
      cat.items.some((item) => item.title === 'Sleep disruption and fatigue'),
    ),
  );

  const safetyResult = filterConcerns(GRIEF_CATEGORIES, '988');
  assert.equal(safetyResult.totalConcerns, 1);
  assert.equal(
    safetyResult.categories[0].items[0].title,
    'Thoughts of suicide or inability to stay safe',
  );

  const emptyResult = filterConcerns(GRIEF_CATEGORIES, 'zzzz-nonexistent-query');
  assert.equal(emptyResult.totalConcerns, 0);
  assert.equal(emptyResult.totalCategories, 0);
});

test('filterConcerns respects quick category filter groups', () => {
  const safetyOnly = filterConcerns(GRIEF_CATEGORIES, '', 'safety');
  assert.equal(safetyOnly.totalCategories, 2);
  assert.equal(safetyOnly.totalConcerns, 4);

  const combined = filterConcerns(GRIEF_CATEGORIES, 'suicide', 'safety');
  assert.equal(combined.totalConcerns, 2);
});

test('formatResultSummary handles singular and plural grammar', () => {
  assert.equal(formatResultSummary(1, 1), '1 concern across 1 category');
  assert.equal(formatResultSummary(27, 14), '27 concerns across 14 categories');
});

test('referralFor preserves specialized referral text for safety and medical concerns', () => {
  const suicideReferral = referralFor('Thoughts of suicide or inability to stay safe');
  assert.match(suicideReferral, /call or text 988/);

  const brainFogReferral = referralFor('Brain fog and difficult decisions');
  assert.match(brainFogReferral, /sudden, severe, or worsening confusion/);
});

test('care plan state toggles and storage parsing behave deterministically', () => {
  let plan = toggleConcernInPlan(EMPTY_CARE_PLAN, 'overwhelming-sadness');
  assert.deepEqual(plan.savedConcernIds, ['overwhelming-sadness']);

  plan = toggleTopicInPlan(plan, 'models');
  assert.deepEqual(plan.savedTopicIds, ['models']);

  plan = setReflectionInPlan(plan, 'overwhelming-sadness', 'Call my sister tonight.');
  assert.equal(plan.reflections['overwhelming-sadness'], 'Call my sister tonight.');

  const serialized = JSON.stringify(plan);
  const restored = parseStoredCarePlan(serialized);
  assert.deepEqual(restored, plan);

  const invalid = parseStoredCarePlan('{bad json');
  assert.deepEqual(invalid, EMPTY_CARE_PLAN);

  const exported = buildCarePlanTextExport(plan, ALL_CONCERNS, {
    models: 'Models and Tasks of Grief',
  });
  assert.match(exported, /Overwhelming sadness/);
  assert.match(exported, /Call my sister tonight\./);
  assert.match(exported, /Models and Tasks of Grief/);
});
