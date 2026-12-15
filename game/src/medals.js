// 96 medals: 12 categories in 8 tiers each, all earned by real counters.
const CATEGORIES = [
  ["Eagle Eye", "finds", [10, 50, 150, 400, 900, 1800, 3200, 5000]],
  ["Streak Keeper", "bestStreak", [3, 5, 7, 9, 12, 15, 18, 24]],
  ["Pot Banker", "banked", [100000, 500000, 1500000, 4000000, 9000000, 18000000, 32000000, 50000000]],
  ["Scene Clearer", "scenesCleared", [1, 5, 15, 35, 60, 85, 105, 120]],
  ["No-Hint Hero", "noHintClears", [1, 3, 8, 18, 35, 55, 80, 110]],
  ["Blitz Runner", "blitzClears", [1, 3, 8, 18, 35, 55, 80, 110]],
  ["Expert Tamer", "expertClears", [1, 3, 8, 18, 35, 55, 80, 110]],
  ["Perfect Panel", "perfectScenes", [1, 3, 8, 18, 35, 55, 80, 110]],
  ["Cat Spotter", "catFinds", [2, 10, 30, 70, 140, 240, 380, 560]],
  ["Colour Catcher", "colourFinds", [2, 10, 30, 70, 140, 240, 380, 560]],
  ["Vanish Hunter", "vanishFinds", [2, 10, 30, 70, 140, 240, 380, 560]],
  ["Atlas Walker", "familiesVisited", [1, 3, 5, 7, 9, 10, 11, 12]],
];
const TIER_NAMES = ["Bronze", "Silver", "Gold", "Ruby", "Sapphire", "Emerald", "Diamond", "Twin Crown"];
export const MEDALS = [];
for (const [category, counter, thresholds] of CATEGORIES) {
  thresholds.forEach((threshold, tier) => {
    MEDALS.push({
      name: category + " " + TIER_NAMES[tier],
      category, counter, threshold, tier: TIER_NAMES[tier],
    });
  });
}
export function medalsEarned(counters) {
  return MEDALS.filter((medal) => (counters[medal.counter] || 0) >= medal.threshold);
}
export function nextMedal(counters) {
  const locked = MEDALS.filter((medal) => (counters[medal.counter] || 0) < medal.threshold);
  locked.sort((a, b) => (a.threshold - (counters[a.counter] || 0)) - (b.threshold - (counters[b.counter] || 0)));
  return locked[0] || null;
}
