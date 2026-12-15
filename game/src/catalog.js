// The atlas and medal wall: 120 scenes, 96 medals, 4 modes on one screen.
// V2: twelve large family cards with their names on a cream strip, and the
// medal wall grouped by category, one labelled row of eight tiers each,
// instead of an anonymous field of dots.
import { FAMILIES, SCENE_COUNT } from "./families.js";
import { MEDALS, medalsEarned, nextMedal } from "./medals.js";
import { MODES } from "./modes.js";
import { drawObject } from "./objects.js";
import { INK, ACCENT, TEAL } from "./hud.js";

const TIER_COLOURS = [
  "#b07f47", "#b9b3a4", "#e0b84f", "#c75146",
  "#5b7fb4", "#4e8d7c", "#9fc9dd", "#d98cb3",
];

export function drawCatalog(ctx, game) {
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.roundRect(20, 100, 1240, 484, 16);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Left: the twelve families.
  ctx.fillStyle = INK;
  ctx.font = "900 30px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("THE TWIN TOWN ATLAS", 48, 144);
  ctx.font = "800 17px Arial, sans-serif";
  ctx.fillStyle = ACCENT;
  ctx.fillText(SCENE_COUNT + " scenes = 12 families x 10 variants  ·  " +
    game.counters.scenesCleared + " cleared", 48, 170);

  FAMILIES.forEach((family, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 48 + col * 260;
    const y = 184 + row * 82;
    const w = 248;
    const h = 72;
    const gradient = ctx.createLinearGradient(0, y, 0, y + h);
    gradient.addColorStop(0, family.sky);
    gradient.addColorStop(0.68, family.sky2);
    gradient.addColorStop(0.69, family.ground);
    gradient.addColorStop(1, family.ground);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    const isCurrent = index === Math.floor(game.sceneIndex / 10);
    ctx.strokeStyle = isCurrent ? ACCENT : "rgba(46,42,38,0.35)";
    ctx.lineWidth = isCurrent ? 4 : 2;
    ctx.stroke();
    // Two residents per card: enough to recognise the family, no crowd.
    family.kinds.slice(0, 2).forEach((kind, kindIndex) => {
      drawObject(ctx, {
        kind, x: 0.16 + kindIndex * 0.24, y: 0.36, s: 1.3,
        colour: family.colours[kindIndex % family.colours.length],
        face: kindIndex % 3, flip: false, pattern: kindIndex === 1,
      }, x, y, w, h);
    });
    // Name strip along the bottom, always on cream, always readable.
    ctx.fillStyle = "rgba(255,250,240,0.94)";
    ctx.beginPath();
    ctx.roundRect(x + 2, y + h - 27, w - 4, 25, 8);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = "900 16px Arial, sans-serif";
    ctx.fillText((index + 1) + ". " + family.name, x + 10, y + h - 9);
    ctx.font = "700 13px Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText((index * 10 + 1) + "-" + (index * 10 + 10), x + w - 10, y + h - 9);
    ctx.textAlign = "left";
  });

  // Modes row under the cards.
  MODES.forEach((mode, index) => {
    const x = 48 + index * 196;
    ctx.fillStyle = index === game.modeIndex ? ACCENT : INK;
    ctx.beginPath();
    ctx.roundRect(x, 518, 184, 40, 20);
    ctx.fill();
    ctx.fillStyle = "#fffaf0";
    ctx.font = "900 15px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(mode.name + " · " + mode.differences, x + 92, 544);
  });
  ctx.textAlign = "left";

  // Right: the medal wall, one labelled row per category.
  const wallX = 844;
  const earned = new Set(medalsEarned(game.counters).map((medal) => medal.name));
  ctx.fillStyle = INK;
  ctx.font = "900 26px Georgia, serif";
  ctx.fillText("MEDAL WALL " + earned.size + "/96", wallX, 144);
  ctx.font = "800 15px Arial, sans-serif";
  ctx.fillStyle = ACCENT;
  ctx.fillText("12 categories x 8 tiers, Bronze to Twin Crown", wallX, 170);

  const categories = [...new Set(MEDALS.map((medal) => medal.category))];
  categories.forEach((category, row) => {
    const y = 196 + row * 30;
    ctx.fillStyle = INK;
    ctx.font = "800 14px Arial, sans-serif";
    ctx.fillText(category, wallX, y + 5);
    MEDALS.filter((medal) => medal.category === category)
      .forEach((medal, tier) => {
        const x = wallX + 138 + tier * 33;
        const isEarned = earned.has(medal.name);
        ctx.fillStyle = isEarned ? TIER_COLOURS[tier] : "#ece1c8";
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, 7);
        ctx.fill();
        ctx.strokeStyle = "rgba(46,42,38,0.45)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (isEarned) {
          ctx.fillStyle = "#fffaf0";
          ctx.font = "900 12px Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("★", x, y + 4);
          ctx.textAlign = "left";
        }
      });
  });

  const upcoming = nextMedal(game.counters);
  ctx.fillStyle = TEAL;
  ctx.font = "900 16px Arial, sans-serif";
  if (upcoming) ctx.fillText("Next medal: " + upcoming.name, wallX, 566);
}
