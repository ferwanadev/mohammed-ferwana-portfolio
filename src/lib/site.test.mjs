import assert from 'node:assert/strict';
import { test } from 'node:test';
import { englishPath, otherLang, pathFor, whatsappUrl } from './site.mjs';

test('paths for both languages', () => {
  assert.equal(pathFor('en'), '/');
  assert.equal(pathFor('ar'), '/ar');
  assert.equal(pathFor('en', 'sawn'), '/projects/sawn');
  assert.equal(pathFor('ar', 'sawn'), '/ar/projects/sawn');
});

test('the other language', () => {
  assert.equal(otherLang('en'), 'ar');
  assert.equal(otherLang('ar'), 'en');
});

test('the WhatsApp link encodes Arabic text and symbols', () => {
  const text = 'مرحبا & أهلا';
  assert.equal(whatsappUrl('123', text), `https://wa.me/123?text=${encodeURIComponent(text)}`);
});

test('an Arabic project page knows which English page shows the same project', () => {
  assert.equal(englishPath('sawn'), '/projects/insurflow');
  assert.equal(englishPath('teamline'), '/projects/teamline');
  // These have no case study on the English site, so there is nothing to point at.
  for (const slug of ['pced', 'talentvault', 'saios-academy', 'pal-store']) assert.equal(englishPath(slug), null, slug);
  assert.equal(englishPath('salla-coffee-demo'), null);
});
