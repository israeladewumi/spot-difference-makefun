// Finds feed an unbanked pot; banking locks it in. A wrong click or a
// hint halves the pot, so greed has a real price. V2 keeps the numbers
// honest-sized: a strong scene is worth thousands, not millions, and the
// arithmetic on screen stays easy to check in your head.
export function findValue(streak, modeScale, secondsLeft) {
  const base = 70;
  const streakBonus = streak * 18;
  const hurryBonus = Math.max(0, Math.min(90, secondsLeft));
  return (base + streakBonus + hurryBonus) * modeScale;
}
export function streakMultiplier(streak) {
  return 1 + Math.min(7, streak);
}
export function potAfterFind(pot, streak, modeScale, secondsLeft) {
  return pot + findValue(streak, modeScale, secondsLeft) * streakMultiplier(streak);
}
export function potAfterMistake(pot) {
  return Math.floor(pot / 2);
}
export function clearBonus(secondsLeft, mistakes, modeScale) {
  const timeBonus = Math.max(0, secondsLeft) * 12;
  const cleanBonus = mistakes === 0 ? 1500 : 0;
  return (timeBonus + cleanBonus) * modeScale;
}
export function formatScore(value) {
  return Math.round(value).toLocaleString("en-GB");
}
export function scoreMathLine(streak, modeScale, secondsLeft) {
  const value = findValue(streak, modeScale, secondsLeft);
  const multiplier = streakMultiplier(streak);
  return "NEXT FIND: " + formatScore(value) + " x STREAK " + multiplier +
    " = +" + formatScore(value * multiplier) + " TO THE POT";
}
