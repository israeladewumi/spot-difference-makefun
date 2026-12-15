// Twin Town entry point: staging for screenshots, then the live hunt.
import { createGame, clickPanel, useHint, bankPot, tickClock } from "./state.js";
import { drawGame } from "./render.js";
import { canvasPoint, panelAt, buttonAt, keyAction } from "./input.js";
import { playFind, playMistake, playBank, playClear, toggleMute } from "./audio.js";
import { SCENE_COUNT } from "./families.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const params = new URLSearchParams(location.search);

function seasonedCounters(scale) {
  return {
    finds: 1800 * scale, bestStreak: 12, banked: 62000 * scale,
    scenesCleared: Math.min(119, 85 * scale), noHintClears: 35 * scale,
    blitzClears: 35 * scale, expertClears: 18 * scale, perfectScenes: 18 * scale,
    catFinds: 390 * scale, colourFinds: 140 * scale, vanishFinds: 70 * scale,
    familiesVisited: scale > 1 ? 12 : 10,
  };
}
function markFound(game, count) {
  // Spread the found markers across the whole panel, the way a real hunt
  // leaves them, instead of clustering them in one corner.
  const sorted = game.scene.differences.slice()
    .sort((a, b) => (a.y * 1.6 + a.x) - (b.y * 1.6 + b.x));
  const step = sorted.length / count;
  for (let i = 0; i < count; i++) {
    sorted[Math.min(sorted.length - 1, Math.floor(i * step))].found = true;
  }
}
function stageShot(shot) {
  let game;
  if (shot === "2") {
    game = createGame(33, 1, seasonedCounters(1));
    game.score = 31940; game.pot = 4860; game.streak = 4;
    game.secondsLeft = 37; game.hintsLeft = 1;
    markFound(game, 6);
    game.message = "Blitz at the Night Bakery: 4 still hiding, pot doubled, clock biting.";
  } else if (shot === "3") {
    game = createGame(86, 0, seasonedCounters(1));
    game.score = 48260; game.pot = 6480; game.streak = 6;
    game.secondsLeft = 102;
    markFound(game, 5);
    game.view = "catalog";
    game.message = "The atlas: 120 scenes, 96 medals, 4 modes. Press A to hunt.";
  } else if (shot === "4") {
    game = createGame(117, 2, seasonedCounters(2));
    game.score = 148260; game.pot = 36840; game.streak = 9;
    game.secondsLeft = 74; game.hintsLeft = 2;
    markFound(game, 15);
    game.message = "Expert finale at the Balloon Fair: 3 left, triple pot, bank or gamble?";
  } else {
    game = createGame(86, 0, seasonedCounters(1));
    game.score = 48260; game.pot = 6480; game.streak = 6;
    game.secondsLeft = 102;
    markFound(game, 5);
    game.message = "Five found at Circus Lane, seven still lying to you. Bank the pot or push the streak?";
  }
  return game;
}
let game = params.has("shot") ? stageShot(params.get("shot")) : createGame(0, 0);
let lastFrame = performance.now();

function announce() {
  status.textContent = game.message;
}
function restart(sceneIndex, modeIndex) {
  const counters = game.counters;
  const score = game.score;
  game = createGame(((sceneIndex % SCENE_COUNT) + SCENE_COUNT) % SCENE_COUNT, modeIndex, counters);
  game.score = score;
  game.visitedFamilies.add(Math.floor(game.sceneIndex / 10));
  game.counters.familiesVisited = Math.max(game.counters.familiesVisited, game.visitedFamilies.size);
  announce();
}
function act(action) {
  if (!action) return;
  if (action === "bank") { if (bankPot(game) > 0) playBank(); }
  else if (action === "hint") { if (useHint(game)) playMistake(); }
  else if (action === "atlas") game.view = game.view === "catalog" ? "play" : "catalog";
  else if (action === "next") restart(game.sceneIndex + 1, game.modeIndex);
  else if (action === "previous") restart(game.sceneIndex - 1, game.modeIndex);
  else if (action === "mute") game.message = toggleMute() ? "Muted." : "Sound on.";
  else if (action.startsWith("mode")) restart(game.sceneIndex, Number(action.slice(4)));
  announce();
}
canvas.addEventListener("pointerdown", (event) => {
  const point = canvasPoint(canvas, event);
  const button = buttonAt(point);
  if (button) { act(button); return; }
  if (game.view === "catalog") { game.view = "play"; return; }
  const hit = panelAt(point);
  if (!hit) return;
  const result = clickPanel(game, hit.panel, hit.fractionX, hit.fractionY);
  if (result === "found") playFind(game.streak);
  if (result === "wrong") playMistake();
  if (game.cleared) playClear();
  announce();
});
window.addEventListener("keydown", (event) => {
  act(keyAction(event.key));
});
function frame(now) {
  const delta = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!params.has("shot")) tickClock(game, delta);
  drawGame(ctx, game, now);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);
