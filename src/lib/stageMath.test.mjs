import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SCENES, cardPose, ease, sceneAt, scrollForScene } from './stageMath.mjs';

test('scrollForScene lands exactly on each scene with the curtain open', () => {
  assert.equal(SCENES, 6);
  for (let i = 0; i < SCENES; i += 1) {
    const { scene, exit } = sceneAt(scrollForScene(i));
    assert.equal(scene, i);
    assert.equal(exit, 0);
  }
});

test('the scene never goes backwards and stays in range', () => {
  let last = 0;
  for (let p = 0; p <= 1.0001; p += 0.005) {
    const { scene, exit } = sceneAt(p);
    assert.ok(scene >= last && scene <= SCENES - 1);
    assert.ok(exit >= 0 && exit <= 1);
    last = scene;
  }
  assert.equal(sceneAt(1).exit, 1);
});

test('the front card is visible in its own scene and gone two scenes later', () => {
  const size = { width: 1440, height: 900, stacked: false };
  assert.equal(cardPose({ index: 1, scene: 2, ...size }).visible, true);
  assert.equal(cardPose({ index: 1, scene: 4, ...size }).visible, false);
});

test('only finite numbers reach the page', () => {
  for (const stacked of [true, false]) {
    for (let scene = 0; scene <= 5; scene += 0.25) {
      for (let index = 0; index < 4; index += 1) {
        const pose = cardPose({ index, scene, width: 390, height: 844, stacked });
        for (const key of ['x', 'y', 'z', 'rotateY']) assert.ok(Number.isFinite(pose[key]), key);
      }
    }
  }
});

test('easing covers the same distance in the same time at 60 and 15 frames a second', () => {
  const left = (frames) => (1 - ease(1 / frames, 9)) ** frames;
  assert.ok(Math.abs(left(60) - left(15)) < 1e-9);
  assert.ok(left(60) < 0.001);
});

test('a scene rests for a short stretch of scroll, then moves', () => {
  assert.equal(sceneAt(0.27 / 5.95).scene, 0);
  assert.ok(sceneAt(0.3 / 5.95).scene > 0);
});
