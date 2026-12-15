// Tiny synthesised sounds: a pop per find, a coin arpeggio when banking.
let audioContext = null;
let muted = false;
export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() {
  return muted;
}
function tone(frequency, delay, length, type) {
  if (muted) return;
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type || "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.12, audioContext.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + delay + length);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(audioContext.currentTime + delay);
    oscillator.stop(audioContext.currentTime + delay + length);
  } catch (error) {
    // Sound is a garnish; a silent browser still plays the whole game.
  }
}
export function playFind(streak) {
  tone(620 + streak * 60, 0, 0.16, "triangle");
  tone(930 + streak * 60, 0.07, 0.2, "triangle");
}
export function playMistake() {
  tone(180, 0, 0.22, "sawtooth");
}
export function playBank() {
  [660, 880, 1100, 1320].forEach((note, index) => tone(note, index * 0.07, 0.22, "triangle"));
}
export function playClear() {
  [523, 659, 784, 1046, 1318].forEach((note, index) => tone(note, index * 0.09, 0.3, "triangle"));
}
