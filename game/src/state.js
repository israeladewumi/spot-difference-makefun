// Game state and the rules that move it: find, mistake, hint, bank, clear.
import { buildScene, remainingCount } from "./scenes.js";
import { modeByIndex } from "./modes.js";
import { potAfterFind, potAfterMistake, clearBonus } from "./scoring.js";
import { medalsEarned } from "./medals.js";

export function freshCounters() {
  return {
    finds: 0, bestStreak: 0, banked: 0, scenesCleared: 0, noHintClears: 0,
    blitzClears: 0, expertClears: 0, perfectScenes: 0, catFinds: 0,
    colourFinds: 0, vanishFinds: 0, familiesVisited: 1,
  };
}
export function createGame(sceneIndex, modeIndex, counters) {
  const mode = modeByIndex(modeIndex);
  const scene = buildScene(sceneIndex, mode.differences);
  return {
    sceneIndex, modeIndex, mode, scene,
    score: 0, pot: 0, streak: 0, mistakes: 0,
    hintsLeft: mode.hints, hintsUsed: 0,
    secondsLeft: mode.seconds, elapsed: 0,
    message: "Click a difference in either picture. Bank the pot before greed costs you half.",
    lastFind: null, wrongMark: null, hintMark: null,
    cleared: false, counters: counters || freshCounters(),
    visitedFamilies: new Set([Math.floor(sceneIndex / 10)]),
    view: "play",
  };
}
export function clickPanel(game, panel, fractionX, fractionY) {
  if (game.cleared) return "cleared";
  const hit = game.scene.differences.find((difference) => {
    if (difference.found) return false;
    const dx = difference.x - fractionX;
    const dy = (difference.y - fractionY) * 1.35;
    return Math.hypot(dx, dy) < difference.radius + 0.012;
  });
  if (!hit) {
    game.mistakes += 1;
    game.streak = 0;
    game.pot = potAfterMistake(game.pot);
    game.wrongMark = { panel, x: fractionX, y: fractionY, at: performance.now() };
    game.message = "Wrong spot. The pot is halved. " + remainingCount(game.scene) + " still hiding.";
    return "wrong";
  }
  hit.found = true;
  game.streak += 1;
  game.counters.finds += 1;
  game.counters.bestStreak = Math.max(game.counters.bestStreak, game.streak);
  const object = game.scene.objects[hit.objectId];
  if (object.kind === "cat") game.counters.catFinds += 1;
  if (hit.type === "colour") game.counters.colourFinds += 1;
  if (hit.type === "vanish") game.counters.vanishFinds += 1;
  game.pot = potAfterFind(game.pot, game.streak, game.mode.scoreScale, game.secondsLeft);
  game.lastFind = { ...hit, at: performance.now() };
  game.hintMark = null;
  const left = remainingCount(game.scene);
  game.message = "Found: " + hit.label + ". " + left + (left === 1 ? " difference remains." : " differences remain.");
  if (left === 0) finishScene(game);
  return "found";
}
export function useHint(game) {
  if (game.hintsLeft <= 0 || game.cleared) {
    game.message = "No hints left. Trust your eyes.";
    return false;
  }
  const hidden = game.scene.differences.find((difference) => !difference.found);
  if (!hidden) return false;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.streak = 0;
  game.pot = potAfterMistake(game.pot);
  game.hintMark = { x: hidden.x, y: hidden.y, at: performance.now() };
  game.message = "Hint ring shown. It cost half the pot and your streak.";
  return true;
}
export function bankPot(game) {
  if (game.pot <= 0) {
    game.message = "The pot is empty. Find something first, then bank it.";
    return 0;
  }
  const banked = game.pot;
  game.score += banked;
  game.counters.banked += banked;
  game.pot = 0;
  game.streak = 0;
  game.message = "Banked. Safe money, fresh streak. The liar still hides " + remainingCount(game.scene) + ".";
  return banked;
}
export function finishScene(game) {
  game.cleared = true;
  const bonus = clearBonus(game.secondsLeft, game.mistakes, game.mode.scoreScale);
  game.score += game.pot + bonus;
  game.counters.banked += game.pot;
  game.pot = 0;
  game.counters.scenesCleared += 1;
  if (game.hintsUsed === 0) game.counters.noHintClears += 1;
  if (game.mode.id === "blitz") game.counters.blitzClears += 1;
  if (game.mode.id === "expert") game.counters.expertClears += 1;
  if (game.mistakes === 0) game.counters.perfectScenes += 1;
  game.message = "Scene cleared. Press ENTER for the next picture in the atlas.";
}
export function medalCount(game) {
  return medalsEarned(game.counters).length;
}
export function tickClock(game, deltaSeconds) {
  game.elapsed += deltaSeconds;
  if (game.mode.seconds > 0 && !game.cleared) {
    game.secondsLeft = Math.max(0, game.secondsLeft - deltaSeconds);
    if (game.secondsLeft === 0 && remainingCount(game.scene) > 0) {
      game.pot = potAfterMistake(game.pot);
      game.secondsLeft = 30;
      game.message = "Time bit you: pot halved, 30 seconds back on the clock.";
    }
  }
}
