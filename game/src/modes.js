// The four ways to hunt. A mode is only a bundle of numbers: how many
// differences hide, how long the clock runs (0 means no clock), how
// many hints are allowed, and how strongly finds feed the pot.

function defineMode(id, name, differences, seconds, hints, scoreScale, blurb) {
  return {
    id,
    name,
    differences,
    seconds,
    hints,
    scoreScale,
    blurb,
  };
}

export const MODES = [
  defineMode(
    "atlas", "ATLAS HUNT", 12, 180, 3, 1,
    "12 differences, 3 hints",
  ),
  defineMode(
    "blitz", "BLITZ 90", 10, 90, 1, 2,
    "10 differences in 90 seconds, double pot",
  ),
  defineMode(
    "expert", "EXPERT 18", 18, 240, 2, 3,
    "18 sneaky differences, triple pot",
  ),
  defineMode(
    "zen", "ZEN TEA", 8, 0, 9, 1,
    "8 differences, no clock, nine hints",
  ),
];

// Wrap any index, including negatives, onto a real mode.
export function modeByIndex(index) {
  const count = MODES.length;
  const wrapped = ((index % count) + count) % count;
  return MODES[wrapped];
}
