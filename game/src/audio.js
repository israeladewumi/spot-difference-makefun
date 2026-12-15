// Small synthesised feedback sounds, no audio files needed.
//
// A find pops higher as the streak climbs, a mistake buzzes low, and
// banking and clearing play short rising arpeggios. Everything is
// wrapped so a browser without WebAudio simply stays silent.
let context = null;
let silenced = false;

export function toggleMute() {
  silenced = !silenced;
  return silenced;
}

export function isMuted() {
  return silenced;
}

// One enveloped oscillator note, scheduled delay seconds from now.
function note(frequency, delay, length, wave) {
  if (silenced) return;
  try {
    if (!context) {
      const Constructor = window.AudioContext || window.webkitAudioContext;
      context = new Constructor();
    }
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = wave || "sine";
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0.12, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(volume).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + length);
  } catch (error) {
    // Silence is an acceptable soundtrack; never break the hunt for it.
  }
}

// A run of notes spaced evenly, used for the two celebrations.
function arpeggio(notes, spacing, length) {
  notes.forEach((frequency, index) => {
    note(frequency, index * spacing, length, "triangle");
  });
}

export function playFind(streak) {
  const lift = streak * 60;
  note(620 + lift, 0, 0.16, "triangle");
  note(930 + lift, 0.07, 0.2, "triangle");
}

export function playMistake() {
  note(180, 0, 0.22, "sawtooth");
}

export function playBank() {
  arpeggio([660, 880, 1100, 1320], 0.07, 0.22);
}

export function playClear() {
  arpeggio([523, 659, 784, 1046, 1318], 0.09, 0.3);
}
