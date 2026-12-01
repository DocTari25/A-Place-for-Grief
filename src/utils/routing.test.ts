import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPath, getPageTitle, parseRoute} from './routing';

test('parseRoute resolves home, section pages, and individual education topic pages', () => {
  assert.deepEqual(parseRoute('/'), {page: 'home', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/learn'), {page: 'learn', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/learn/models'), {page: 'learn', topicId: 'models'});
  assert.deepEqual(parseRoute('/learn/brain/'), {page: 'learn', topicId: 'brain'});
  assert.deepEqual(parseRoute('/learn/unknown-topic'), {
    page: 'learn',
    topicId: 'understanding',
  });
  assert.deepEqual(parseRoute('/concerns'), {page: 'concerns', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/grounding'), {page: 'grounding', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/safety'), {page: 'safety', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/care-plan'), {page: 'care-plan', topicId: 'understanding'});
  assert.deepEqual(parseRoute('/nonexistent'), {page: 'home', topicId: 'understanding'});
});

test('buildPath and getPageTitle generate consistent URLs and document titles', () => {
  assert.equal(buildPath('home'), '/');
  assert.equal(buildPath('learn', 'coping'), '/learn/coping');
  assert.equal(buildPath('concerns'), '/concerns');
  assert.equal(buildPath('grounding'), '/grounding');
  assert.equal(buildPath('safety'), '/safety');
  assert.equal(buildPath('care-plan'), '/care-plan');

  assert.match(getPageTitle({page: 'learn', topicId: 'models'}), /Models and Tasks of Grief/);
  assert.match(getPageTitle({page: 'safety', topicId: 'understanding'}), /Immediate safety support/);
});
