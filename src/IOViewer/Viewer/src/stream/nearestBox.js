import { Vector3 } from 'three';

// The nearest of `items` whose `box` the ray meets within `inRange(point)`, as { item, point }, or null. From inside a box the
// ray meets its far side: that is no surface, so `point` is null, yet what lies behind it does not count as nearest either.
export function nearestBox(ray, items, inRange = () => true) {
  const point = new Vector3(), closest = new Vector3();
  let best = Infinity, item = null;
  for (const candidate of items) {
    if (!ray.intersectBox(candidate.box, point) || !inRange(point)) continue;
    const distance = point.distanceToSquared(ray.origin);
    if (distance >= best) continue;
    best = distance;
    item = candidate;
    closest.copy(point);
  }
  return item && { item, point: item.box.containsPoint(ray.origin) ? null : closest };
}
