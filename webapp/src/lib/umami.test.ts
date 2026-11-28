import assert from 'node:assert/strict';
import test from 'node:test';
import { publicPagePath } from './umami.ts';

const url = (path: string) => new URL(path, 'https://lisbon.literarymap.org');

test('tracks public sections without search text, identifiers, or coordinates', () => {
  assert.equal(publicPagePath(url('/?q=private')), '/');
  assert.equal(publicPagePath(url('/#/map?author=123&point=456&lat=38.72')), '/map');
  assert.equal(publicPagePath(url('/#/authors/person-id?q=private')), '/authors');
  assert.equal(publicPagePath(url('/#/authors?q=another-search')), '/authors');
  assert.equal(publicPagePath(url('/#/routes')), '/routes');
  assert.equal(publicPagePath(url('/#/about')), '/about');
});

test('skips admin, authentication, and unknown paths', () => {
  assert.equal(publicPagePath(url('/admin#/authors')), null);
  assert.equal(publicPagePath(url('/#/admin')), null);
  assert.equal(publicPagePath(url('/#/login?token=private')), null);
  assert.equal(publicPagePath(url('/#/authors-private')), null);
});
