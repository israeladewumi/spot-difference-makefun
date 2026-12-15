// Scene builder: one honest picture, then a lying twin with planted lies.
// V2 layout: four roomy rows of six or seven big objects (26 per panel)
// instead of five crowded rows, so every object reads at a glance and no
// lie hides behind a neighbour. Lies are only planted in forms that are
// actually visible on that kind of object: a symmetric cake never merely
// "turns around", and a house never loses a pattern it never had.
import { makeRandom, pickFrom, shuffleWith, rangeBetween } from "./random.js";
import { familyOf, sceneName } from "./families.js";

export const DIFFERENCE_TYPES = [
  "colour", "vanish", "face", "flip", "grow", "pattern", "shrink", "swap",
];
// Kinds whose drawing changes visibly when mirrored.
const FLIPPABLE = new Set(["bird", "boat", "fish", "umbrella", "apple", "balloon", "clock"]);
// Kinds whose drawing shows a pattern that can appear or disappear.
const PATTERNED = new Set(["tree", "cat", "owl", "bird", "fish", "umbrella", "hat", "balloon", "book"]);

const ROWS = [
  { y: 0.185, count: 6, scale: 0.92 },
  { y: 0.42, count: 7, scale: 1.08 },
  { y: 0.66, count: 6, scale: 1.16 },
  { y: 0.885, count: 7, scale: 1.04 },
];

function visibleTypes(kind) {
  return DIFFERENCE_TYPES.filter((type) => {
    if (type === "flip") return FLIPPABLE.has(kind);
    if (type === "pattern") return PATTERNED.has(kind);
    return true;
  });
}

export function buildScene(sceneIndex, differenceCount) {
  const family = familyOf(sceneIndex);
  const random = makeRandom(7919 * (sceneIndex + 3) + differenceCount * 131);
  const objects = [];
  ROWS.forEach((row) => {
    for (let i = 0; i < row.count; i++) {
      const kind = pickFrom(random, family.kinds);
      objects.push({
        id: objects.length,
        kind,
        x: (i + 0.5) / row.count + rangeBetween(random, -0.012, 0.012),
        y: row.y + rangeBetween(random, -0.016, 0.016),
        s: row.scale * rangeBetween(random, 0.92, 1.08),
        colour: pickFrom(random, family.colours),
        face: Math.floor(random() * 3),
        flip: random() < 0.3,
        pattern: random() < 0.4,
      });
    }
  });
  // Spread the lies: first pass keeps them well apart across the panel,
  // later passes relax only as far as an 18-lie Expert scene forces.
  const candidates = shuffleWith(random, objects.slice());
  const chosen = [];
  for (const [gapX, gapY] of [[0.17, 0.22], [0.13, 0.18], [0, 0]]) {
    for (const candidate of candidates) {
      if (chosen.length >= differenceCount) break;
      if (chosen.includes(candidate)) continue;
      const tooClose = chosen.some((other) =>
        Math.abs(other.x - candidate.x) < gapX && Math.abs(other.y - candidate.y) < gapY);
      if (!tooClose) chosen.push(candidate);
    }
  }
  const twin = objects.map((object) => ({ ...object }));
  const differences = chosen.map((object, index) => {
    // Rotate through the 8 lie types, skipping any this object cannot show.
    const allowed = visibleTypes(object.kind);
    let type = DIFFERENCE_TYPES[index % DIFFERENCE_TYPES.length];
    if (!allowed.includes(type)) {
      type = allowed[index % allowed.length];
    }
    const target = twin[object.id];
    if (type === "colour") {
      const others = family.colours.filter((colour) => colour !== object.colour);
      target.colour = pickFrom(random, others);
    } else if (type === "vanish") target.hidden = true;
    else if (type === "face") target.face = (object.face + 1) % 4;
    else if (type === "flip") target.flip = !object.flip;
    else if (type === "grow") target.s = object.s * 1.34;
    else if (type === "shrink") target.s = object.s * 0.6;
    else if (type === "pattern") target.pattern = !object.pattern;
    else if (type === "swap") {
      const others = family.kinds.filter((kind) => kind !== object.kind);
      target.kind = pickFrom(random, others);
    }
    return {
      id: index, objectId: object.id, type,
      x: object.x, y: object.y, radius: 0.048 * object.s + 0.016,
      label: differenceLabel(type, object.kind),
      found: false,
    };
  });
  return {
    sceneIndex, family, title: sceneName(sceneIndex),
    objects, twin, differences,
  };
}
export function differenceLabel(type, kind) {
  const labels = {
    colour: "the " + kind + " changed colour",
    vanish: "the " + kind + " vanished",
    face: "the " + kind + " changed its face",
    flip: "the " + kind + " turned around",
    grow: "the " + kind + " grew",
    shrink: "the " + kind + " shrank",
    pattern: "the " + kind + " lost its pattern",
    swap: "the " + kind + " became something else",
  };
  return labels[type] || "something changed";
}
export function remainingCount(scene) {
  return scene.differences.filter((difference) => !difference.found).length;
}
