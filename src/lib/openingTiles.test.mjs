import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openingTiles } from '../components/stage/openingTiles.mjs';

test('the opening has 17 pieces inside the 1600x900 picture, the round star first', () => {
  assert.equal(openingTiles.length, 17);
  assert.equal(openingTiles[0].radius, '50%');
  for (const { place: [x, y, w, h], from, delay } of openingTiles) {
    assert.ok(x > 0 && y > 0 && w > 0 && h > 0 && x + w < 1600 && y + h < 900, `${x},${y},${w},${h}`);
    assert.equal(from.length, 3);
    assert.ok(delay >= 0);
  }
});
