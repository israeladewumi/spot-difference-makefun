// Scene builder: one honest picture, then a lying twin with planted differences.
import { makeRandom, pickFrom, shuffleWith, rangeBetween } from "./random.js";
import { familyOf, sceneName } from "./families.js";

export const DIFFERENCE_TYPES = [
  "colour", "vanish", "face", "flip", "grow", "pattern", "shrink", "swap",
];
const ROWS = [
  { y: 0.14, scale: 0.72 }, { y: 0.32, scale: 0.88 },
  { y: 0.52, scale: 1.0 }, { y: 0.72, scale: 1.08 }, { y: 0.9, scale: 0.95 },
];
export function buildScene(sceneIndex, differenceCount) {
  const family = familyOf(sceneIndex);
  const random = makeRandom(7919 * (sceneIndex + 3) + differenceCount * 131);
  const objects = [];
  ROWS.forEach((row, rowIndex) => {
    const perRow = rowIndex % 2 ? 8 : 9;
    for (let i = 0; i < perRow; i++) {
      const kind = pickFrom(random, family.kinds);
      objects.push({
        id: objects.length,
        kind,
        x: (i + 0.5) / perRow + rangeBetween(random, -0.018, 0.018),
        y: row.y + rangeBetween(random, -0.025, 0.025),
        s: row.scale * rangeBetween(random, 0.78, 1.05),
        colour: pickFrom(random, family.colours),
        face: Math.floor(random() * 3),
        flip: random() < 0.3,
        pattern: random() < 0.35,
      });
    }
  });
  // A landmark always stands centre-back so each scene has a hero to study.
  objects.push({
    id: objects.length, kind: family.kinds[0], x: 0.5, y: 0.44, s: 1.3,
    colour: family.colours[0], face: 0, flip: false, pattern: true, landmark: true,
  });
  const candidates = shuffleWith(random, objects.filter((o) => !o.landmark));
  const chosen = [];
  for (const candidate of candidates) {
    if (chosen.length >= differenceCount) break;
    const tooClose = chosen.some((other) =>
      Math.abs(other.x - candidate.x) < 0.09 && Math.abs(other.y - candidate.y) < 0.13);
    if (!tooClose) chosen.push(candidate);
  }
  for (const candidate of candidates) {
    if (chosen.length >= differenceCount) break;
    if (!chosen.includes(candidate)) chosen.push(candidate);
  }
  const twin = objects.map((object) => ({ ...object }));
  const differences = chosen.map((object, index) => {
    const type = DIFFERENCE_TYPES[index % DIFFERENCE_TYPES.length];
    const target = twin[object.id];
    if (type === "colour") {
      const others = family.colours.filter((colour) => colour !== object.colour);
      target.colour = pickFrom(random, others);
    } else if (type === "vanish") target.hidden = true;
    else if (type === "face") target.face = (object.face + 1) % 4;
    else if (type === "flip") target.flip = !object.flip;
    else if (type === "grow") target.s = object.s * 1.45;
    else if (type === "shrink") target.s = object.s * 0.58;
    else if (type === "pattern") target.pattern = !object.pattern;
    else if (type === "swap") {
      const others = family.kinds.filter((kind) => kind !== object.kind);
      target.kind = pickFrom(random, others);
    }
    return {
      id: index, objectId: object.id, type,
      x: object.x, y: object.y, radius: 0.052 * object.s + 0.018,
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
