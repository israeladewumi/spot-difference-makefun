// Seeded randomness so every one of the 120 scenes is stable and replayable.
export function makeRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}
export function pickFrom(random, list) {
  return list[Math.floor(random() * list.length) % list.length];
}
export function shuffleWith(random, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const held = copy[i];
    copy[i] = copy[j];
    copy[j] = held;
  }
  return copy;
}
export function rangeBetween(random, low, high) {
  return low + random() * (high - low);
}
