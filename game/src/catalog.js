// The atlas and medal wall: 120 scenes, 96 medals, 4 modes on one screen.
import { FAMILIES, VARIANT_NAMES, SCENE_COUNT } from "./families.js";
import { MEDALS, medalsEarned, nextMedal } from "./medals.js";
import { MODES } from "./modes.js";
import { drawObject } from "./objects.js";

export function drawCatalog(ctx, game) {
  ctx.fillStyle = "#fff6e5";
  ctx.beginPath();
  ctx.roundRect(24, 128, 1232, 444, 18);
  ctx.fill();
  ctx.fillStyle = "#2b1836";
  ctx.font = "900 30px Georgia, serif";
  ctx.fillText("THE TWIN TOWN ATLAS", 48, 168);
  ctx.font = "800 18px Arial, sans-serif";
  ctx.fillStyle = "#e63946";
  ctx.fillText(SCENE_COUNT + " scenes = 12 families x 10 variants  -  " +
    game.counters.scenesCleared + " cleared  -  landmark: " + game.scene.family.landmark, 48, 196);
  FAMILIES.forEach((family, index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 48 + col * 196;
    const y = 212 + row * 104;
    const gradient = ctx.createLinearGradient(0, y, 0, y + 92);
    gradient.addColorStop(0, family.sky);
    gradient.addColorStop(1, family.ground);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.roundRect(x, y, 184, 92, 12);
    ctx.fill();
    ctx.strokeStyle = index === Math.floor(game.sceneIndex / 10) ? "#e63946" : "rgba(43,24,54,0.35)";
    ctx.lineWidth = index === Math.floor(game.sceneIndex / 10) ? 4 : 2;
    ctx.stroke();
    family.kinds.slice(0, 3).forEach((kind, kindIndex) => {
      drawObject(ctx, {
        kind, x: 0.22 + kindIndex * 0.28, y: 0.4, s: 2.1,
        colour: family.colours[kindIndex % family.colours.length],
        face: kindIndex % 3, flip: false, pattern: kindIndex === 1,
      }, x, y, 184, 92);
    });
    ctx.fillStyle = "#2b1836";
    ctx.font = "900 15px Arial, sans-serif";
    ctx.fillText((index + 1) + ". " + family.name, x + 10, y + 78);
    ctx.font = "700 12px Arial, sans-serif";
    ctx.fillText("10 variants - scenes " + (index * 10 + 1) + "-" + (index * 10 + 10), x + 10, y + 92 - 2);
  });
  // Medal wall: every one of the 96 medals as a dot, lit when earned.
  const wallX = 852;
  ctx.fillStyle = "#2b1836";
  ctx.font = "900 24px Georgia, serif";
  ctx.fillText("MEDAL WALL " + medalsEarned(game.counters).length + "/96", wallX, 168);
  const earned = new Set(medalsEarned(game.counters).map((medal) => medal.name));
  const tierColours = ["#cd7f32", "#c0c0c0", "#ffd166", "#e63946", "#4361ee", "#06d6a0", "#aee7ff", "#ff70a6"];
  MEDALS.forEach((medal, index) => {
    const col = index % 12;
    const row = Math.floor(index / 12);
    const x = wallX + 16 + col * 31;
    const y = 196 + row * 31;
    ctx.fillStyle = earned.has(medal.name) ? tierColours[index % 8] : "#ddd3c8";
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "rgba(43,24,54,0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#2b1836";
    ctx.font = "900 11px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(earned.has(medal.name) ? "★" : "·", x, y + 4);
  });
  ctx.textAlign = "left";
  const upcoming = nextMedal(game.counters);
  ctx.fillStyle = "#2b1836";
  ctx.font = "800 15px Arial, sans-serif";
  if (upcoming) ctx.fillText("Next medal: " + upcoming.name, wallX, 462);
  ctx.font = "600 13px Arial, sans-serif";
  ctx.fillText("12 categories x 8 tiers: Eagle Eye, Streak Keeper,", wallX, 486);
  ctx.fillText("Pot Banker, Cat Spotter, Vanish Hunter and more.", wallX, 506);
  MODES.forEach((mode, index) => {
    const x = 48 + index * 196;
    ctx.fillStyle = index === game.modeIndex ? "#e63946" : "#2b1836";
    ctx.beginPath();
    ctx.roundRect(x, 528, 184, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 14px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(mode.name + " - " + mode.differences + " DIFFS", x + 92, 550);
  });
  ctx.textAlign = "left";
  ctx.fillStyle = "#2b1836";
  ctx.font = "800 14px Arial, sans-serif";
  ctx.fillText("Variants: Dawn Bell, Market Rush, Tea Time,", wallX, 532);
  ctx.fillText("Rain Parade, Golden Hour and 5 more", wallX, 550);
  ctx.fillText("Press A to return to the hunt", wallX, 568);
}
