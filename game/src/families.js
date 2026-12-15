// The 12 scene families. Each family in 10 variants gives 120 scenes.
export const VARIANT_NAMES = [
  "Dawn Bell", "Market Rush", "Tea Time", "Rain Parade", "Golden Hour",
  "Lantern Dusk", "Festival Eve", "Quiet Sunday", "Storm Watch", "Grand Finale",
];
export const FAMILIES = [
  { name: "Market Morning", landmark: "the Clock Stall", sky: "#ffd98a", sky2: "#ff9e7a", ground: "#7ec850", hill: "#4da35a",
    kinds: ["house", "cat", "lamp", "flower", "umbrella", "cake", "bird", "cloud", "sun", "apple"],
    colours: ["#e63946", "#f4a261", "#2a9d8f", "#4361ee", "#ff70a6", "#ffd166", "#06d6a0", "#9b5de5"] },
  { name: "Harbour Bells", landmark: "the Bell Buoy", sky: "#aee7ff", sky2: "#5ec8e6", ground: "#1d7fa8", hill: "#14607f",
    kinds: ["boat", "fish", "bird", "cloud", "sun", "lamp", "house", "star", "cat", "flower"],
    colours: ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#ff8c42", "#ffffff", "#073b4c", "#f15bb5"] },
  { name: "Orchard Parade", landmark: "the Apple Arch", sky: "#c8f4c0", sky2: "#8fe388", ground: "#5cb85c", hill: "#3d8b4f",
    kinds: ["tree", "apple", "cat", "bird", "flower", "house", "cloud", "sun", "hat", "cake"],
    colours: ["#d90429", "#ffb703", "#fb8500", "#2a9d8f", "#ef476f", "#8338ec", "#ff70a6", "#3a86ff"] },
  { name: "Night Bakery", landmark: "the Moon Oven", sky: "#2b2a6b", sky2: "#5a3d99", ground: "#4a2c6d", hill: "#37204f",
    kinds: ["house", "cake", "moon", "star", "cat", "lamp", "cloud", "book", "flower", "clock"],
    colours: ["#ffd166", "#ff8fab", "#c77dff", "#90e0ef", "#ffb703", "#ff70a6", "#e0aaff", "#ffffff"] },
  { name: "Rainy Rooftops", landmark: "the Puddle Tower", sky: "#b8d8ea", sky2: "#7fb3d5", ground: "#5d8aa8", hill: "#40657f",
    kinds: ["house", "umbrella", "cat", "cloud", "lamp", "bird", "flower", "clock", "book", "hat"],
    colours: ["#e63946", "#ffd166", "#06d6a0", "#4361ee", "#ff70a6", "#f4a261", "#ffffff", "#9b5de5"] },
  { name: "Desert Caravan", landmark: "the Singing Dune", sky: "#ffe3a3", sky2: "#ffb56b", ground: "#e9b872", hill: "#c98a4b",
    kinds: ["tent", "sun", "cat", "bird", "lamp", "flower", "hat", "cloud", "star", "apple"],
    colours: ["#c1121f", "#f77f00", "#fcbf49", "#003049", "#2a9d8f", "#9b2226", "#ee9b00", "#ffffff"] },
  { name: "Snow Post Office", landmark: "the Stamp Chimney", sky: "#dff3ff", sky2: "#a8d8f0", ground: "#ffffff", hill: "#cfe8f7",
    kinds: ["house", "tree", "cat", "lamp", "star", "cloud", "bird", "book", "hat", "clock"],
    colours: ["#e63946", "#1d3557", "#457b9d", "#ffb703", "#2a9d8f", "#ff70a6", "#8338ec", "#f4a261"] },
  { name: "Jungle Tram", landmark: "the Leaf Station", sky: "#b7f0c8", sky2: "#5ec98a", ground: "#2e7d4f", hill: "#1f5c39",
    kinds: ["tram", "tree", "bird", "flower", "cat", "sun", "cloud", "apple", "hat", "fish"],
    colours: ["#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#ff8c42", "#f15bb5", "#ffffff", "#9b5de5"] },
  { name: "Circus Lane", landmark: "the Big Top Gate", sky: "#ffd6f2", sky2: "#ff9ed2", ground: "#8e5ea2", hill: "#6d4480",
    kinds: ["tent", "balloon", "cat", "star", "lamp", "cake", "hat", "bird", "flower", "clock"],
    colours: ["#e63946", "#ffd166", "#06d6a0", "#4361ee", "#ff70a6", "#f77f00", "#ffffff", "#8338ec"] },
  { name: "Lighthouse Cove", landmark: "the Keeper's Lamp", sky: "#ffe8c2", sky2: "#ffb59e", ground: "#2a9d8f", hill: "#1f7a6d",
    kinds: ["lighthouse", "boat", "fish", "bird", "cloud", "sun", "house", "star", "cat", "flower"],
    colours: ["#e63946", "#ffffff", "#ffd166", "#118ab2", "#ff8c42", "#06d6a0", "#073b4c", "#f15bb5"] },
  { name: "Autumn Library", landmark: "the Reading Oak", sky: "#ffd9a0", sky2: "#ff9e6b", ground: "#b5651d", hill: "#8a4b16",
    kinds: ["tree", "book", "house", "cat", "lamp", "owl", "flower", "cloud", "clock", "apple"],
    colours: ["#d90429", "#f77f00", "#fcbf49", "#606c38", "#9b2226", "#4361ee", "#ff70a6", "#ffffff"] },
  { name: "Balloon Fair", landmark: "the Ribbon Arch", sky: "#c2e9ff", sky2: "#8ec9ff", ground: "#7ec850", hill: "#57a047",
    kinds: ["balloon", "house", "cat", "cloud", "sun", "bird", "flower", "cake", "tent", "star"],
    colours: ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#ff8c42", "#f15bb5", "#8338ec", "#e63946"] },
];
export const SCENE_COUNT = FAMILIES.length * VARIANT_NAMES.length;
export function sceneName(sceneIndex) {
  const family = FAMILIES[Math.floor(sceneIndex / VARIANT_NAMES.length) % FAMILIES.length];
  const variant = VARIANT_NAMES[sceneIndex % VARIANT_NAMES.length];
  return family.name + " - " + variant;
}
export function familyOf(sceneIndex) {
  return FAMILIES[Math.floor(sceneIndex / VARIANT_NAMES.length) % FAMILIES.length];
}
