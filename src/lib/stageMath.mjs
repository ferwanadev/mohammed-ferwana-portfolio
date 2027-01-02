// Pure math for the stage. Nothing here touches the page, so it can be tested.
// Scenes: 0 opening, 1 to 4 the large projects, 5 the small projects.
export const SCENES = 6;
/** Share of each scene's scroll in which nothing moves. */
export const REST = 0.28;
/** How fast the picture follows the scroll. See ease(). */
export const FOLLOW = 15;

const LAST = SCENES - 1;
const STEPS = 5.95;
const CLOSE_START = 5.42;
const CLOSE_END = 5.9;

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const span = (value, from, to) => clamp((value - from) / (to - from));
export const mix = (from, to, amount) => from + (to - from) * amount;
/** Share of the remaining distance to cover in `seconds`. The same speed at any frame rate. */
export const ease = (seconds, speed) => 1 - Math.exp(-seconds * speed);
export const smooth = (t) => t * t * (3 - 2 * t);

/**
 * Scroll progress (0 to 1) to the current scene. Each scene rests, then moves on.
 * `exit` closes the curtain at the end: 0 is open, 1 is closed.
 */
export function sceneAt(progress) {
  const raw = clamp(progress) * STEPS;
  const base = Math.floor(raw);
  return {
    scene: Math.min(LAST, base + smooth(span(raw - base, REST, 1))),
    exit: smooth(span(raw, CLOSE_START, CLOSE_END)),
  };
}

/** The scroll progress where a scene is at rest. */
export function scrollForScene(scene) {
  return (scene + 0.2) / STEPS;
}

/**
 * Where a large project screen stands, in pixels and degrees from the centre of
 * the stage. Written for a right-to-left page; the caller mirrors it for English.
 */
export function cardPose({ index, scene, width, height, stacked }) {
  const opening = clamp(1 - scene);
  const offset = index - (scene - 1);
  const baseX = stacked ? 0 : -width * 0.15;
  const baseY = stacked ? -height * 0.2 : height * 0.015;

  const fan = {
    x: (stacked ? width * 0.02 : -width * 0.125) - (index - 0.4) * width * (stacked ? 0.09 : 0.088),
    y: baseY + (stacked ? 6 : 18) - index * (stacked ? 10 : 12),
    z: -230 - index * 190,
    rotateY: stacked ? 26 : 34,
    rotateZ: 0,
  };
  const front =
    offset >= 0
      ? {
          x: baseX - offset * width * 0.1,
          // On phones the next screen must rise further to stay hidden behind this one.
          y: baseY - offset * (stacked ? height * 0.05 : 12),
          z: -offset * 360,
          rotateY: 13 + Math.min(1, offset) * 22,
          rotateZ: 0,
        }
      : {
          x: baseX + offset * width * 1.2,
          y: baseY + offset * 20,
          z: -offset * 320,
          rotateY: 13 + offset * 62,
          rotateZ: offset * 4,
        };

  const pose = { offset, opening, visible: offset > -0.98 && (offset < 1.9 || opening > 0.02) };
  for (const key of ['x', 'y', 'z', 'rotateY', 'rotateZ']) pose[key] = mix(front[key], fan[key], opening);
  return pose;
}
