import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projects } from '../data/work.mjs';
import { en } from '../data/content/en.mjs';
import { ar } from '../data/content/ar.mjs';

const both = [en, ar];

function keyPaths(value, prefix = '') {
  if (value === null || typeof value !== 'object') return [prefix];
  return Object.keys(value)
    .sort()
    .flatMap((key) => keyPaths(value[key], `${prefix}.${key}`));
}

function strings(value) {
  if (typeof value === 'string') return [value];
  if (value === null || typeof value !== 'object') return [];
  return Object.values(value).flatMap(strings);
}

test('both languages have the same keys', () => {
  assert.deepEqual(keyPaths(en), keyPaths(ar));
});

test('every project has text in both languages, in stage order', () => {
  assert.deepEqual(
    projects.map((project) => project.slug),
    ['saios-academy', 'sawn', 'teamline', 'pced', 'talentvault', 'pal-store', 'salla-coffee-demo'],
  );
  for (const { slug } of projects) {
    for (const content of both) assert.ok(content.projects[slug].line, slug);
  }
});

test('Arabic text leaves out Gaza, training and GPA', () => {
  assert.doesNotMatch(JSON.stringify(ar), /غزة|تدريب|المعدل|GPA/);
});

test('visible English text leaves out Gaza and GPA', () => {
  assert.doesNotMatch(JSON.stringify(en), /Gaza|GPA/);
});

test('the test count always carries its date', () => {
  let found = 0;
  for (const content of both) {
    for (const line of strings(content)) {
      if (!/1[,٬]?248/.test(line)) continue;
      found += 1;
      assert.match(line, /11 Nov 2026|11 نوفمبر 2026/);
    }
  }
  assert.equal(found, 2);
});

test('Sawn is labelled as demo data and the Salla store as a sample', () => {
  for (const content of both) {
    assert.ok(content.projects.sawn.note);
    assert.ok(content.projects['salla-coffee-demo'].note);
    assert.match(content.projects['salla-coffee-demo'].line, /sample|نموذج/);
  }
});

test('the four large projects have a line for the stage', () => {
  for (const { slug } of projects.filter((project) => project.size === 'large')) {
    for (const content of both) assert.ok(content.projects[slug].stageLine, slug);
  }
  assert.match(ar.projects.sawn.stageLine, /بيانات تجريبية/);
  assert.match(en.projects.sawn.stageLine, /sample data/);
});
