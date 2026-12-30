/**
 * The pieces of the SAIOS screen that fly together in the opening.
 * `place` is where a piece sits in the 1600x900 picture, `from` is where it comes
 * from, `turn` is how far it starts rotated and `delay` is when it sets off.
 */
const SOFT_CORNER = 'soft';
const PILL = '99px';

const piece = (place, radius, from, turn, delay) => ({ place, radius, from, turn, delay });

export const openingTiles = [
  // The star lands first, and everything else follows it.
  piece([259, 220, 373, 373], '50%', [240, -60, 620], -50, 80),
  piece([955, 140, 475, 132], SOFT_CORNER, [-520, -420, 700], 50, 300),
  piece([1010, 274, 420, 92], SOFT_CORNER, [-900, 40, 500], -45, 370),
  piece([960, 367, 470, 118], SOFT_CORNER, [-620, 480, 600], 40, 440),
  piece([588, 24, 596, 53], PILL, [-300, -620, 500], 35, 520),
  piece([1375, 25, 190, 55], SOFT_CORNER, [120, -560, 700], -40, 570),
  piece([41, 28, 122, 46], PILL, [-700, -360, 700], 50, 620),
  piece([252, 25, 136, 52], PILL, [-420, -520, 400], -50, 660),
  piece([462, 115, 132, 39], PILL, [60, -460, 500], 40, 690),
  piece([288, 128, 84, 38], PILL, [-260, -420, 600], -40, 725),
  piece([193, 199, 80, 39], PILL, [-560, -160, 500], 50, 760),
  piece([183, 443, 107, 38], PILL, [-620, 220, 600], -40, 795),
  piece([614, 464, 96, 38], PILL, [180, 420, 500], 40, 830),
  piece([614, 234, 75, 38], PILL, [260, -260, 700], -50, 865),
  piece([765, 492, 665, 78], SOFT_CORNER, [-300, 620, 500], 30, 820),
  piece([1056, 604, 152, 54], PILL, [-160, 560, 700], -40, 900),
  piece([1225, 604, 193, 54], PILL, [80, 640, 800], 45, 960),
];
