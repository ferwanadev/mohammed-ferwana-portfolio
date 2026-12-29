import assert from 'node:assert/strict';
import { test } from 'node:test';
import { otherLang, pathFor, whatsappUrl } from './site.mjs';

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
