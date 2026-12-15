// Four real modes: they change difference count, clock, hints and scoring.
export const MODES = [
  { id: "atlas", name: "ATLAS HUNT", differences: 12, seconds: 180, hints: 3,
    scoreScale: 1, blurb: "12 differences, 3 hints" },
  { id: "blitz", name: "BLITZ 90", differences: 10, seconds: 90, hints: 1,
    scoreScale: 2, blurb: "10 differences in 90 seconds, double pot" },
  { id: "expert", name: "EXPERT 18", differences: 18, seconds: 240, hints: 2,
    scoreScale: 3, blurb: "18 sneaky differences, triple pot" },
  { id: "zen", name: "ZEN TEA", differences: 8, seconds: 0, hints: 9,
    scoreScale: 1, blurb: "8 differences, no clock, nine hints" },
];
export function modeByIndex(index) {
  return MODES[((index % MODES.length) + MODES.length) % MODES.length];
}
