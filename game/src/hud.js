// Heads-up display: score, pot, streak, remaining counter and the one rule.
import { formatScore, scoreMathLine } from "./scoring.js";
import { remainingCount } from "./scenes.js";
import { medalCount } from "./state.js";
import { SCENE_COUNT } from "./families.js";

export const ONE_RULE = "ONE RULE: EVERY FIND GROWS THE POT - BANK IT, OR ONE WRONG CLICK HALVES IT";
export function panelRects() {
  return [
    { x: 24, y: 128, w: 600, h: 444, label: "THE ORIGINAL" },
    { x: 656, y: 128, w: 600, h: 444, label: "THE LIAR - SPOT WHAT CHANGED" },
  ];
}
export function buttonRects() {
  return {
    bank: { x: 952, y: 640, w: 140, h: 52, label: "BANK [B]" },
    hint: { x: 1104, y: 640, w: 140, h: 52, label: "HINT [H]" },
    atlas: { x: 800, y: 640, w: 140, h: 52, label: "ATLAS [A]" },
  };
}
function pill(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
}
export function drawTopBar(ctx, game) {
  ctx.fillStyle = "#2b1836";
  ctx.fillRect(0, 0, 1280, 118);
  ctx.fillStyle = "#ffd166";
  ctx.font = "900 44px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("TWIN TOWN", 24, 52);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 19px Arial, sans-serif";
  ctx.fillText("Scene " + (game.sceneIndex + 1) + " of " + SCENE_COUNT + "  -  " + game.scene.title, 24, 84);
  ctx.fillStyle = "#ff9ed2";
  ctx.font = "800 17px Arial, sans-serif";
  ctx.fillText(game.mode.name + "  -  " + game.mode.blurb, 24, 108);
  const left = remainingCount(game.scene);
  pill(ctx, 512, 14, 256, 62, left <= 3 ? "#e63946" : "#06d6a0");
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "900 40px Arial, sans-serif";
  ctx.fillText(left + " LEFT", 640, 58);
  ctx.font = "800 16px Arial, sans-serif";
  const total = game.scene.differences.length;
  ctx.fillText((total - left) + " of " + total + " differences found", 640, 98);
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = game.scene.differences[i].found ? "#06d6a0" : "#5a4a6b";
    ctx.beginPath();
    ctx.arc(640 - (total - 1) * 11 + i * 22, 110, 7, 0, 7);
    ctx.fill();
  }
  ctx.textAlign = "right";
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 30px Arial, sans-serif";
  ctx.fillText("SCORE " + formatScore(game.score), 1256, 42);
  ctx.fillStyle = "#ffd166";
  ctx.font = "900 25px Arial, sans-serif";
  ctx.fillText("UNBANKED POT +" + formatScore(game.pot), 1256, 74);
  ctx.fillStyle = "#aee7ff";
  ctx.font = "800 18px Arial, sans-serif";
  const clock = game.mode.seconds === 0 ? "NO CLOCK" :
    Math.floor(game.secondsLeft / 60) + ":" + String(Math.floor(game.secondsLeft % 60)).padStart(2, "0");
  ctx.fillText("STREAK x" + (1 + Math.min(11, game.streak)) + "   TIME " + clock +
    "   MEDALS " + medalCount(game) + "/96   HINTS " + game.hintsLeft, 1256, 102);
  ctx.textAlign = "left";
}
export function drawBottomBar(ctx, game) {
  ctx.fillStyle = "#2b1836";
  ctx.fillRect(0, 582, 1280, 138);
  pill(ctx, 24, 592, 1232, 38, "#e63946");
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "900 21px Arial, sans-serif";
  ctx.fillText(ONE_RULE, 640, 618);
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd166";
  ctx.font = "900 20px Arial, sans-serif";
  ctx.fillText(scoreMathLine(game.streak, game.mode.scoreScale, game.secondsLeft), 24, 660);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 17px Arial, sans-serif";
  const message = game.message.length > 92 ? game.message.slice(0, 92) : game.message;
  ctx.fillText(message, 24, 688);
  ctx.fillStyle = "#cdbfe0";
  ctx.font = "600 14px Arial, sans-serif";
  ctx.fillText("Click either picture  -  B bank  -  H hint  -  A atlas  -  N next scene  -  1-4 modes  -  M mute", 24, 712);
  const buttons = buttonRects();
  for (const key of Object.keys(buttons)) {
    const button = buttons[key];
    const label = key === "hint" ? "HINT x" + game.hintsLeft + " [H]" : button.label;
    pill(ctx, button.x, button.y, button.w, button.h, key === "bank" ? "#06d6a0" : "#4361ee");
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 19px Arial, sans-serif";
    ctx.fillText(label, button.x + button.w / 2, button.y + 34);
  }
  ctx.textAlign = "left";
}
export function drawTimerBar(ctx, game) {
  if (game.mode.seconds === 0) return;
  const fraction = Math.max(0, game.secondsLeft / game.mode.seconds);
  ctx.fillStyle = "#5a4a6b";
  ctx.fillRect(24, 118, 1232, 7);
  ctx.fillStyle = fraction < 0.25 ? "#e63946" : "#ffd166";
  ctx.fillRect(24, 118, 1232 * fraction, 7);
}
