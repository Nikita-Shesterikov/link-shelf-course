import test from 'node:test';
import assert from 'node:assert/strict';
import { searchBookmarks } from './search.mjs';

const names = ['Docker', 'Git', 'Docker Compose'];
const bookmarks = Object.freeze(names.map(title => Object.freeze({ title })));
const find = query => searchBookmarks(bookmarks, query).map(row => row.title);

test('finds both Docker titles after a trailing space', () => {
  assert.deepEqual(find('ock '), ['Docker', 'Docker Compose']);
});

test('ignores uppercase and spaces around a fragment', () => {
  assert.deepEqual(find(' OCK '), ['Docker', 'Docker Compose']);
});

test('matches a fragment in the middle of a title', () => {
  assert.deepEqual(find('omp'), ['Docker Compose']);
});

test('returns the original order for an empty or whitespace-only query', () => {
  assert.deepEqual(find(''), names);
  assert.deepEqual(find('   '), names);
});

test('returns an empty list for an unmatched query', () => {
  assert.deepEqual(find('missing'), []);
});
