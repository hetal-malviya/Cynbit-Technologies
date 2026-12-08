const test = require('node:test');
const assert = require('node:assert');
const jobs = require('../data/jobs.json');
const { filterJobs } = require('../lib/filter');

test('no filters returns all 20 roles', () => assert.equal(filterJobs(jobs).length, 20));
test('type filter', () => assert.equal(filterJobs(jobs, { type: 'Internship' }).length, 12));
test('search ignores case and word order', () =>
  assert.equal(filterJobs(jobs, { q: 'STACK full' }).length, 2));
test('filters combine', () =>
  assert.equal(filterJobs(jobs, { q: 'backend', type: 'Internship' }).length, 1));
test('no match gives empty list', () => assert.equal(filterJobs(jobs, { q: 'zzz' }).length, 0));
