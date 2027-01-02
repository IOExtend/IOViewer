import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Ray, Vector3 } from 'three';
import { nearestBox } from '../../src/stream/nearestBox.js';

const item = (from, to) => ({ box: new Box3(new Vector3(-5, from, -5), new Vector3(5, to, 5)) });
const ray = new Ray(new Vector3(0, 0, 0), new Vector3(0, 1, 0));

test('nearestBox gives the nearest face in front, whatever the order', () => {
  const [near, far] = [item(10, 20), item(60, 70)];
  for (const items of [[near, far], [far, near]]) {
    const hit = nearestBox(ray, items);
    assert.equal(hit.item, near);
    assert.deepEqual(hit.point.toArray(), [0, 10, 0]);
  }
  assert.equal(nearestBox(ray, [item(-20, -10)]), null);
  assert.equal(nearestBox(ray, [near, far], (p) => p.y > 30).item, far);
});

test('nearestBox: the box around the eye has no surface, and hides what lies behind it but not what is in it', () => {
  const [around, inside, behind] = [item(-10, 6), item(2, 3), item(60, 70)];
  for (const items of [[around, behind], [behind, around]]) {
    assert.deepEqual(nearestBox(ray, items), { item: around, point: null });
  }
  assert.equal(nearestBox(ray, [around, inside, behind]).point.y, 2);
});
