// Score in the millions. Finds feed an unbanked pot; banking locks it in.
// A wrong click or a hint halves the pot, so greed has a real price.
export function findValue(streak, modeScale, secondsLeft) {
  const base = 12000;
  const streakBonus = streak * 4500;
  const hurryBonus = Math.max(0, Math.min(90, secondsLeft)) * 120;
  return (base + streakBonus + hurryBonus) * modeScale;
}
export function streakMultiplier(streak) {
  return 1 + Math.min(11, streak);
}
export function potAfterFind(pot, streak, modeScale, secondsLeft) {
  return pot + findValue(streak, modeScale, secondsLeft) * streakMultiplier(streak);
}
export function potAfterMistake(pot) {
  return Math.floor(pot / 2);
}
export function clearBonus(secondsLeft, mistakes, modeScale) {
  const timeBonus = Math.max(0, secondsLeft) * 9000;
  const cleanBonus = mistakes === 0 ? 250000 : 0;
  return (timeBonus + cleanBonus) * modeScale;
}
export function formatScore(value) {
  return Math.round(value).toLocaleString("en-GB");
}
export function scoreMathLine(streak, modeScale, secondsLeft) {
  const value = findValue(streak, modeScale, secondsLeft);
  const multiplier = streakMultiplier(streak);
  return formatScore(value) + " x STREAK " + multiplier + " = +" + formatScore(value * multiplier) + " TO THE POT";
}
