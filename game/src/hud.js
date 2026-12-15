// Heads-up display: score, pot, streak, remaining counter and the one rule.
// V2: cream paper, deep ink, one coral accent. Three calm columns up top
// (where you are / how many are left / what it is worth), the one rule as a
// single banner below the panels, and nothing shouting in pink.
import { formatScore, scoreMathLine } from "./scoring.js";
import { remainingCount } from "./scenes.js";
import { medalCount } from "./state.js";
import { SCENE_COUNT } from "./families.js";

export const INK = "#2e2a26";
export const PAPER = "#f7ecd7";
export const ACCENT = "#c75146";
export const TEAL = "#2e7d6b";
export const ONE_RULE = "EVERY FIND GROWS THE POT - BANK IT, OR ONE WRONG CLICK HALVES IT";

export function panelRects() {
  return [
    { x: 20, y: 100, w: 608, h: 484, label: "THE ORIGINAL" },
    { x: 652, y: 100, w: 608, h: 484, label: "THE LIAR" },
  ];
}
export function buttonRects() {
  return {
    atlas: { x: 828, y: 646, w: 128, h: 54, label: "ATLAS [A]" },
    bank: { x: 968, y: 646, w: 140, h: 54, label: "BANK [B]" },
    hint: { x: 1120, y: 646, w: 140, h: 54, label: "HINT [H]" },
  };
}
function pill(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
}
export function drawTopBar(ctx, game) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 1280, 92);
  // Left column: where you are.
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = "900 36px Georgia, serif";
  ctx.fillText("TWIN TOWN", 24, 40);
  ctx.font = "700 17px Arial, sans-serif";
  ctx.fillText("Scene " + (game.sceneIndex + 1) + " of " + SCENE_COUNT +
    "  ·  " + game.scene.title, 24, 66);
  ctx.fillStyle = ACCENT;
  ctx.font = "900 14px Arial, sans-serif";
  ctx.fillText(game.mode.name + "  ·  " + game.mode.blurb.toUpperCase(), 24, 86);
  // Centre column: how many lies are still hiding. The biggest thing on
  // the screen after the pictures themselves.
  const left = remainingCount(game.scene);
  const total = game.scene.differences.length;
  pill(ctx, 512, 8, 256, 54, left <= 3 ? ACCENT : TEAL);
  ctx.fillStyle = "#fffaf0";
  ctx.textAlign = "center";
  ctx.font = "900 38px Arial, sans-serif";
  ctx.fillText(left + " LEFT", 640, 48);
  ctx.fillStyle = INK;
  ctx.font = "800 15px Arial, sans-serif";
  ctx.fillText((total - left) + " of " + total + " differences found", 640, 84);
  // Right column: what the hunt is worth.
  ctx.textAlign = "right";
  ctx.fillStyle = INK;
  ctx.font = "900 29px Arial, sans-serif";
  ctx.fillText("SCORE " + formatScore(game.score), 1256, 38);
  ctx.fillStyle = ACCENT;
  ctx.font = "900 23px Arial, sans-serif";
  ctx.fillText("UNBANKED POT +" + formatScore(game.pot), 1256, 66);
  ctx.fillStyle = INK;
  ctx.font = "800 16px Arial, sans-serif";
  const clock = game.mode.seconds === 0 ? "NO CLOCK" :
    Math.floor(game.secondsLeft / 60) + ":" +
    String(Math.floor(game.secondsLeft % 60)).padStart(2, "0");
  ctx.fillText("STREAK x" + (1 + Math.min(7, game.streak)) +
    "   TIME " + clock + "   MEDALS " + medalCount(game) + "/96", 1256, 88);
  ctx.textAlign = "left";
}
export function drawBottomBar(ctx, game) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 592, 1280, 128);
  pill(ctx, 20, 594, 1240, 38, ACCENT);
  ctx.fillStyle = "#fffaf0";
  ctx.textAlign = "center";
  ctx.font = "900 21px Arial, sans-serif";
  ctx.fillText(ONE_RULE, 640, 620);
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = "900 21px Arial, sans-serif";
  ctx.fillText(scoreMathLine(game.streak, game.mode.scoreScale, game.secondsLeft), 24, 664);
  ctx.font = "600 17px Arial, sans-serif";
  const message = game.message.length > 88 ? game.message.slice(0, 88) : game.message;
  ctx.fillText(message, 24, 690);
  ctx.fillStyle = "#8a7a5f";
  ctx.font = "600 14px Arial, sans-serif";
  ctx.fillText("Click either picture  ·  B bank  ·  H hint  ·  A atlas  ·  N next scene  ·  1-4 modes  ·  M mute", 24, 712);
  const buttons = buttonRects();
  for (const key of Object.keys(buttons)) {
    const button = buttons[key];
    const label = key === "hint" ? "HINT x" + game.hintsLeft + " [H]" : button.label;
    if (key === "atlas") {
      pill(ctx, button.x, button.y, button.w, button.h, "#fffaf0");
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(button.x, button.y, button.w, button.h, button.h / 2);
      ctx.stroke();
      ctx.fillStyle = INK;
    } else {
      pill(ctx, button.x, button.y, button.w, button.h, key === "bank" ? TEAL : INK);
      ctx.fillStyle = "#fffaf0";
    }
    ctx.textAlign = "center";
    ctx.font = "900 18px Arial, sans-serif";
    ctx.fillText(label, button.x + button.w / 2, button.y + 34);
  }
  ctx.textAlign = "left";
}
export function drawTimerBar(ctx, game) {
  if (game.mode.seconds === 0) return;
  const fraction = Math.max(0, game.secondsLeft / game.mode.seconds);
  ctx.fillStyle = "#e3d3ae";
  ctx.fillRect(20, 93, 1240, 5);
  ctx.fillStyle = fraction < 0.25 ? ACCENT : TEAL;
  ctx.fillRect(20, 93, 1240 * fraction, 5);
}
