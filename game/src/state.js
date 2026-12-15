// The rules of a hunt, kept apart from drawing and input.
//
// One pot carries the tension: every find grows it, a wrong click or a
// hint halves it, and banking moves it into the safe score. This module
// owns that pot, the streak, the clock and the lifetime counters the
// medal cabinet reads. Each exported function returns a small verdict
// word or number so the caller can pick a sound without re-deriving it.
import { buildScene, remainingCount } from "./scenes.js";
import { modeByIndex } from "./modes.js";
import { potAfterFind, potAfterMistake, clearBonus } from "./scoring.js";
import { medalsEarned } from "./medals.js";

// Lifetime tallies, one field per medal family. A fresh set starts with
// one family visited because the opening scene already counts.
export function freshCounters() {
  const counters = {};
  const fields = [
    "finds", "bestStreak", "banked", "scenesCleared", "noHintClears",
    "blitzClears", "expertClears", "perfectScenes", "catFinds",
    "colourFinds", "vanishFinds",
  ];
  for (const field of fields) counters[field] = 0;
  counters.familiesVisited = 1;
  return counters;
}

// Start a hunt: pick the mode's clock, hints and difference count, build
// the twin pictures, and carry the lifetime counters across scenes.
export function createGame(sceneIndex, modeIndex, counters) {
  const mode = modeByIndex(modeIndex);
  const game = {
    sceneIndex,
    modeIndex,
    mode,
    scene: buildScene(sceneIndex, mode.differences),
    score: 0,
    pot: 0,
    streak: 0,
    mistakes: 0,
    hintsLeft: mode.hints,
    hintsUsed: 0,
    secondsLeft: mode.seconds,
    elapsed: 0,
    message:
      "Click a difference in either picture. " +
      "Bank the pot before greed costs you half.",
    lastFind: null,
    wrongMark: null,
    hintMark: null,
    cleared: false,
    counters: counters || freshCounters(),
    visitedFamilies: new Set([Math.floor(sceneIndex / 10)]),
    view: "play",
  };
  return game;
}

// A click lands if it falls inside a still-hidden difference's ring.
// The vertical distance is stretched a little because panels are wider
// than they are tall, which keeps the target feeling round on screen.
function differenceAt(game, fractionX, fractionY) {
  for (const difference of game.scene.differences) {
    if (difference.found) continue;
    const across = difference.x - fractionX;
    const down = (difference.y - fractionY) * 1.35;
    if (Math.hypot(across, down) < difference.radius + 0.012) {
      return difference;
    }
  }
  return null;
}

// The penalty shared by wrong clicks, hints and an empty clock:
// the streak dies and the pot is cut in half.
function applyPenalty(game) {
  game.streak = 0;
  game.pot = potAfterMistake(game.pot);
}

function registerMiss(game, panel, fractionX, fractionY) {
  game.mistakes += 1;
  applyPenalty(game);
  game.wrongMark = { panel, x: fractionX, y: fractionY, at: performance.now() };
  game.message =
    "Wrong spot. The pot is halved. " +
    remainingCount(game.scene) + " still hiding.";
  return "wrong";
}

function registerFind(game, difference) {
  difference.found = true;
  game.streak += 1;
  const tallies = game.counters;
  tallies.finds += 1;
  if (game.streak > tallies.bestStreak) tallies.bestStreak = game.streak;
  const resident = game.scene.objects[difference.objectId];
  if (resident.kind === "cat") tallies.catFinds += 1;
  if (difference.type === "colour") tallies.colourFinds += 1;
  if (difference.type === "vanish") tallies.vanishFinds += 1;
  game.pot = potAfterFind(
    game.pot, game.streak, game.mode.scoreScale, game.secondsLeft,
  );
  game.lastFind = { ...difference, at: performance.now() };
  game.hintMark = null;
  const left = remainingCount(game.scene);
  const noun = left === 1 ? " difference remains." : " differences remain.";
  game.message = "Found: " + difference.label + ". " + left + noun;
  if (left === 0) finishScene(game);
  return "found";
}

// Resolve one panel click into "found", "wrong" or "cleared".
export function clickPanel(game, panel, fractionX, fractionY) {
  if (game.cleared) return "cleared";
  const difference = differenceAt(game, fractionX, fractionY);
  if (!difference) return registerMiss(game, panel, fractionX, fractionY);
  return registerFind(game, difference);
}

// A hint rings the first still-hidden difference, at the usual price.
export function useHint(game) {
  if (game.hintsLeft <= 0 || game.cleared) {
    game.message = "No hints left. Trust your eyes.";
    return false;
  }
  const hidden = game.scene.differences.find((entry) => !entry.found);
  if (!hidden) return false;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  applyPenalty(game);
  game.hintMark = { x: hidden.x, y: hidden.y, at: performance.now() };
  game.message = "Hint ring shown. It cost half the pot and your streak.";
  return true;
}

// Move the pot into the safe score. Banking also resets the streak, so
// the next find starts a fresh climb rather than riding the old one.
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
  game.message =
    "Banked. Safe money, fresh streak. The liar still hides " +
    remainingCount(game.scene) + ".";
  return banked;
}

// Close a scene: the pot and the clear bonus join the score, and the
// lifetime counters record how the clear was earned.
export function finishScene(game) {
  game.cleared = true;
  const bonus = clearBonus(game.secondsLeft, game.mistakes, game.mode.scoreScale);
  game.score += game.pot + bonus;
  game.counters.banked += game.pot;
  game.pot = 0;
  const tallies = game.counters;
  tallies.scenesCleared += 1;
  if (game.hintsUsed === 0) tallies.noHintClears += 1;
  if (game.mode.id === "blitz") tallies.blitzClears += 1;
  if (game.mode.id === "expert") tallies.expertClears += 1;
  if (game.mistakes === 0) tallies.perfectScenes += 1;
  game.message = "Scene cleared. Press ENTER for the next picture in the atlas.";
}

export function medalCount(game) {
  return medalsEarned(game.counters).length;
}

// Advance the clock. Running out of time is not game over: the pot is
// halved and half a minute goes back on, so a hunt always finishes.
// Modes with no clock (seconds 0) never take the penalty.
export function tickClock(game, deltaSeconds) {
  game.elapsed += deltaSeconds;
  if (game.mode.seconds <= 0 || game.cleared) return;
  game.secondsLeft = Math.max(0, game.secondsLeft - deltaSeconds);
  const expired = game.secondsLeft === 0 && remainingCount(game.scene) > 0;
  if (!expired) return;
  game.pot = potAfterMistake(game.pot);
  game.secondsLeft = 30;
  game.message = "Time bit you: pot halved, 30 seconds back on the clock.";
}
