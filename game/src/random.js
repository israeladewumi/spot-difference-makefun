// Deterministic randomness: the same seed always builds the same scene,
// so all 120 pictures are stable, replayable and identical for everyone.
//
// A xorshift generator is plenty here. It is fast, has no state worth
// saving, and its output sequence is part of the game's content, so the
// shift amounts must never change or every scene would reshuffle.
export function makeRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function nextValue() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

// One entry from a list, chosen by the generator.
export function pickFrom(random, list) {
  const index = Math.floor(random() * list.length) % list.length;
  return list[index];
}

// A shuffled copy; the caller's list is left in its original order.
// Fisher-Yates from the end keeps every ordering equally likely.
export function shuffleWith(random, list) {
  const shuffled = list.slice();
  for (let index = shuffled.length - 1; index > 0; index--) {
    const partner = Math.floor(random() * (index + 1));
    const held = shuffled[index];
    shuffled[index] = shuffled[partner];
    shuffled[partner] = held;
  }
  return shuffled;
}

// A value in [low, high), for jittering positions and sizes.
export function rangeBetween(random, low, high) {
  return low + random() * (high - low);
}
