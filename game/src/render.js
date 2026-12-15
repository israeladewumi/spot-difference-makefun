// Panel renderer: two near-identical pictures, markers on every find.
// V2 backdrop is deliberately quiet: a pale sky, two soft hills and one
// ground band. No bunting, no speckles, nothing competing with the objects
// the player is comparing.
import { drawObject } from "./objects.js";
import { panelRects, drawTopBar, drawBottomBar, drawTimerBar, INK, PAPER, ACCENT, TEAL } from "./hud.js";
import { drawCatalog } from "./catalog.js";

function drawBackdrop(ctx, family, rect) {
  const horizon = rect.y + rect.h * 0.72;
  const gradient = ctx.createLinearGradient(0, rect.y, 0, horizon);
  gradient.addColorStop(0, family.sky);
  gradient.addColorStop(1, family.sky2);
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  // Two soft hills sitting on the horizon.
  ctx.fillStyle = family.hill;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.w * 0.22, horizon + 6, rect.w * 0.34, 52, 0, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.w * 0.8, horizon + 6, rect.w * 0.3, 42, 0, Math.PI, 0);
  ctx.fill();
  ctx.globalAlpha = 1;
  // One ground band for the bottom row to stand on.
  ctx.fillStyle = family.ground;
  ctx.fillRect(rect.x, horizon, rect.w, rect.y + rect.h - horizon);
  ctx.strokeStyle = "rgba(46,42,38,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rect.x, horizon);
  ctx.lineTo(rect.x + rect.w, horizon);
  ctx.stroke();
}
function drawMarkers(ctx, game, rect, now) {
  game.scene.differences.forEach((difference, index) => {
    if (!difference.found) return;
    const x = rect.x + difference.x * rect.w;
    const y = rect.y + difference.y * rect.h;
    const radius = Math.max(30, difference.radius * rect.w);
    ctx.strokeStyle = "#fffaf0";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 7);
    ctx.stroke();
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 7);
    ctx.stroke();
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.arc(x + radius * 0.82, y - radius * 0.82, 14, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#fffaf0";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#fffaf0";
    ctx.font = "900 15px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(index + 1), x + radius * 0.82, y - radius * 0.82 + 5);
  });
  if (game.hintMark) {
    const x = rect.x + game.hintMark.x * rect.w;
    const y = rect.y + game.hintMark.y * rect.h;
    const pulse = 40 + Math.sin(now / 180) * 7;
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(x, y, pulse, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.textAlign = "left";
}
function drawPanel(ctx, game, rect, objects, now) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 16);
  ctx.clip();
  drawBackdrop(ctx, game.scene.family, rect);
  const sorted = objects.filter((object) => !object.hidden)
    .slice().sort((a, b) => a.y - b.y);
  for (const object of sorted) drawObject(ctx, object, rect.x, rect.y, rect.w, rect.h);
  drawMarkers(ctx, game, rect, now);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 16);
  ctx.stroke();
  // Small label chip, tucked into the top-left corner clear of row one.
  ctx.font = "900 15px Arial, sans-serif";
  const chipW = ctx.measureText(rect.label).width + 30;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(rect.x + 12, rect.y + 10, chipW, 30, 15);
  ctx.fill();
  ctx.fillStyle = "#fffaf0";
  ctx.fillText(rect.label, rect.x + 27, rect.y + 31);
}
export function drawGame(ctx, game, now) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 1280, 720);
  drawTopBar(ctx, game);
  drawTimerBar(ctx, game);
  if (game.view === "catalog") {
    drawCatalog(ctx, game);
  } else {
    const rects = panelRects();
    drawPanel(ctx, game, rects[0], game.scene.objects, now);
    drawPanel(ctx, game, rects[1], game.scene.twin, now);
    if (game.wrongMark && now - game.wrongMark.at < 1400) {
      const rect = rects[game.wrongMark.panel];
      const x = rect.x + game.wrongMark.x * rect.w;
      const y = rect.y + game.wrongMark.y * rect.h;
      ctx.strokeStyle = ACCENT;
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18); ctx.stroke();
    }
    if (game.cleared) {
      ctx.fillStyle = "rgba(46,42,38,0.88)";
      ctx.beginPath();
      ctx.roundRect(390, 300, 500, 110, 24);
      ctx.fill();
      ctx.fillStyle = "#fffaf0";
      ctx.font = "900 42px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("SCENE CLEARED!", 640, 352);
      ctx.font = "700 20px Arial, sans-serif";
      ctx.fillText("Press ENTER for scene " + (game.sceneIndex + 2) + " of 120", 640, 388);
      ctx.textAlign = "left";
    }
  }
  drawBottomBar(ctx, game);
}
