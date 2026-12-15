// The 12 scene families. Each family in 10 variants gives 120 scenes.
// V2 palette: calm paper tones per family. Pale sky, one deeper ground band,
// and a short list of muted-but-distinct object colours, so a colour lie is
// readable at a glance and no panel shouts over the hunt.
export const VARIANT_NAMES = [
  "Dawn Bell", "Market Rush", "Tea Time", "Rain Parade", "Golden Hour",
  "Lantern Dusk", "Festival Eve", "Quiet Sunday", "Storm Watch", "Grand Finale",
];
export const FAMILIES = [
  { name: "Market Morning", landmark: "the Clock Stall",
    sky: "#fbeed3", sky2: "#f6ddae", ground: "#b9d69a", hill: "#93bd74",
    kinds: ["house", "cat", "lamp", "flower", "umbrella", "cake", "bird", "cloud", "sun", "apple"],
    colours: ["#c75146", "#e0a458", "#4e8d7c", "#5b7fb4", "#d98cb3", "#7a9e43"] },
  { name: "Harbour Bells", landmark: "the Bell Buoy",
    sky: "#e3f0f2", sky2: "#bcdce4", ground: "#7fb3c4", hill: "#5d97ab",
    kinds: ["boat", "fish", "bird", "cloud", "sun", "lamp", "house", "star", "cat", "flower"],
    colours: ["#c75146", "#e9c46a", "#4e8d7c", "#3d6e9e", "#e07a5f", "#f2ede4"] },
  { name: "Orchard Parade", landmark: "the Apple Arch",
    sky: "#eef3da", sky2: "#d9e8b8", ground: "#a8c686", hill: "#84ab5e",
    kinds: ["tree", "apple", "cat", "bird", "flower", "house", "cloud", "sun", "hat", "cake"],
    colours: ["#bc4749", "#e9c46a", "#e07a5f", "#4e8d7c", "#d98cb3", "#5b7fb4"] },
  { name: "Night Bakery", landmark: "the Moon Oven",
    sky: "#3a3f66", sky2: "#565b8c", ground: "#4c4468", hill: "#3d3657",
    kinds: ["house", "cake", "moon", "star", "cat", "lamp", "cloud", "book", "flower", "clock"],
    colours: ["#e9c46a", "#e8a2b8", "#a58fd6", "#9fc9dd", "#e0a458", "#f2ede4"] },
  { name: "Rainy Rooftops", landmark: "the Puddle Tower",
    sky: "#e6edf2", sky2: "#c3d5e2", ground: "#9db8c6", hill: "#7c9cae",
    kinds: ["house", "umbrella", "cat", "cloud", "lamp", "bird", "flower", "clock", "book", "hat"],
    colours: ["#c75146", "#e9c46a", "#4e8d7c", "#5b7fb4", "#d98cb3", "#e0a458"] },
  { name: "Desert Caravan", landmark: "the Singing Dune",
    sky: "#fbf0d7", sky2: "#f3dcae", ground: "#e3c188", hill: "#cfa15f",
    kinds: ["tent", "sun", "cat", "bird", "lamp", "flower", "hat", "cloud", "star", "apple"],
    colours: ["#b54434", "#e07a5f", "#e9c46a", "#3d5a73", "#4e8d7c", "#f2ede4"] },
  { name: "Snow Post Office", landmark: "the Stamp Chimney",
    sky: "#eef4f8", sky2: "#d7e8f2", ground: "#f7fafc", hill: "#dbe9f2",
    kinds: ["house", "tree", "cat", "lamp", "star", "cloud", "bird", "book", "hat", "clock"],
    colours: ["#c75146", "#3d5a73", "#7ba7bc", "#e9c46a", "#4e8d7c", "#d98cb3"] },
  { name: "Jungle Tram", landmark: "the Leaf Station",
    sky: "#e8f2dc", sky2: "#c4e2b2", ground: "#8fbc7a", hill: "#6da05a",
    kinds: ["tram", "tree", "bird", "flower", "cat", "sun", "cloud", "apple", "hat", "fish"],
    colours: ["#e9c46a", "#d9707e", "#4e8d7c", "#3d6e9e", "#e07a5f", "#f2ede4"] },
  { name: "Circus Lane", landmark: "the Big Top Gate",
    sky: "#fdf0e2", sky2: "#f6ddc4", ground: "#c4b299", hill: "#a89277",
    kinds: ["tent", "balloon", "cat", "star", "lamp", "cake", "hat", "bird", "flower", "clock"],
    colours: ["#c75146", "#e9c46a", "#4e8d7c", "#5b7fb4", "#d98cb3", "#e07a5f"] },
  { name: "Lighthouse Cove", landmark: "the Keeper's Lamp",
    sky: "#fbeedc", sky2: "#f3d9bd", ground: "#93c2b4", hill: "#6fa894",
    kinds: ["lighthouse", "boat", "fish", "bird", "cloud", "sun", "house", "star", "cat", "flower"],
    colours: ["#c75146", "#f2ede4", "#e9c46a", "#3d6e9e", "#e07a5f", "#4e8d7c"] },
  { name: "Autumn Library", landmark: "the Reading Oak",
    sky: "#f8ecd8", sky2: "#eed3ac", ground: "#cfa06b", hill: "#b07f47",
    kinds: ["tree", "book", "house", "cat", "lamp", "owl", "flower", "cloud", "clock", "apple"],
    colours: ["#b54434", "#e07a5f", "#e9c46a", "#6b7f4e", "#8c4a56", "#5b7fb4"] },
  { name: "Balloon Fair", landmark: "the Ribbon Arch",
    sky: "#e8f1f6", sky2: "#c9e0ee", ground: "#b3d29b", hill: "#8db874",
    kinds: ["balloon", "house", "cat", "cloud", "sun", "bird", "flower", "cake", "tent", "star"],
    colours: ["#d9707e", "#e9c46a", "#4e8d7c", "#5b7fb4", "#e07a5f", "#a58fd6"] },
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
