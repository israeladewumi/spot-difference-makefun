// Panel renderer: two near-identical pictures, markers on every find.
import { drawObject } from "./objects.js";
import { panelRects, drawTopBar, drawBottomBar, drawTimerBar } from "./hud.js";
import { drawCatalog } from "./catalog.js";

function drawBackdrop(ctx, family, rect) {
  const gradient = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.h);
  gradient.addColorStop(0, family.sky);
  gradient.addColorStop(0.62, family.sky2);
  gradient.addColorStop(0.63, family.hill);
  gradient.addColorStop(0.8, family.ground);
  gradient.addColorStop(1, family.ground);
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.fillStyle = "rgba(255,255,255,0.20)";
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(rect.x + 60 + i * 84, rect.y + 292 + (i % 2) * 22, 76, 34, 0, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(43,24,54,0.16)";
  for (let i = 0; i < 26; i++) {
    const px = rect.x + ((i * 173) % rect.w);
    const py = rect.y + rect.h - 18 - ((i * 61) % 74);
    ctx.beginPath();
    ctx.ellipse(px, py, 15, 5, 0, 0, 7);
    ctx.fill();
  }
  // Bunting across the top of every scene: festive, and a place to hide a change.
  ctx.strokeStyle = "rgba(43,24,54,0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rect.x + 8, rect.y + 34);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, rect.y + 66, rect.x + rect.w - 8, rect.y + 34);
  ctx.stroke();
  const flagColours = ["#e63946", "#ffd166", "#06d6a0", "#4361ee", "#ff70a6"];
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const fx = rect.x + 16 + t * (rect.w - 32);
    const fy = rect.y + 36 + Math.sin(t * Math.PI) * 24;
    ctx.fillStyle = flagColours[i % flagColours.length];
    ctx.beginPath();
    ctx.moveTo(fx - 13, fy);
    ctx.lineTo(fx + 13, fy);
    ctx.lineTo(fx, fy + 26);
    ctx.closePath();
    ctx.fill();
  }
}
function drawMarkers(ctx, game, rect, now) {
  game.scene.differences.forEach((difference, index) => {
    if (!difference.found) return;
    const x = rect.x + difference.x * rect.w;
    const y = rect.y + difference.y * rect.h;
    const radius = Math.max(26, difference.radius * rect.w);
    ctx.strokeStyle = "#06d6a0";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 7);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, radius + 5, 0, 7);
    ctx.stroke();
    ctx.fillStyle = "#06d6a0";
    ctx.beginPath();
    ctx.arc(x + radius * 0.78, y - radius * 0.78, 15, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 16px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(index + 1), x + radius * 0.78, y - radius * 0.78 + 6);
  });
  if (game.hintMark) {
    const x = rect.x + game.hintMark.x * rect.w;
    const y = rect.y + game.hintMark.y * rect.h;
    const pulse = 34 + Math.sin(now / 180) * 8;
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 6;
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
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 18);
  ctx.clip();
  drawBackdrop(ctx, game.scene.family, rect);
  const sorted = objects.filter((object) => !object.hidden)
    .slice().sort((a, b) => a.y - b.y);
  for (const object of sorted) drawObject(ctx, object, rect.x, rect.y, rect.w, rect.h);
  drawMarkers(ctx, game, rect, now);
  ctx.restore();
  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 18);
  ctx.stroke();
  ctx.fillStyle = "#2b1836";
  ctx.beginPath();
  ctx.roundRect(rect.x + 14, rect.y + 10, rect.label.length * 11 + 28, 34, 17);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 17px Arial, sans-serif";
  ctx.fillText(rect.label, rect.x + 28, rect.y + 33);
}
export function drawGame(ctx, game, now) {
  ctx.fillStyle = "#2b1836";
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
      ctx.strokeStyle = "#e63946";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18); ctx.stroke();
    }
    if (game.cleared) {
      ctx.fillStyle = "rgba(43,24,54,0.82)";
      ctx.beginPath();
      ctx.roundRect(390, 300, 500, 110, 24);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.font = "900 42px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("SCENE CLEARED!", 640, 352);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 20px Arial, sans-serif";
      ctx.fillText("Press ENTER for scene " + (game.sceneIndex + 2) + " of 120", 640, 388);
      ctx.textAlign = "left";
    }
  }
  drawBottomBar(ctx, game);
}
