// Small sounds for right and wrong answers, made on the phone, so there are no sound files to store.
import { state } from './store.js';

/** Each note: pitch in Hz, when it starts, how long it rings, how loud. */
export const SOUNDS = {
  right: [[784, 0, .3, .16], [1175, .09, .45, .16]],
  wrong: [[392, 0, .28, .13], [330, .13, .42, .11]],
  served: [[784, 0, .25, .14], [988, .08, .25, .14], [1175, .16, .3, .14], [1568, .24, .6, .14]],
};
let ctx = null;

function ready() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return null;
  // "Ambient" asks the iPhone to follow the silent switch and leave your music playing.
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* older iPhones follow the switch anyway */ }
  ctx ||= new Audio();
  return ctx;
}

/** Play one of SOUNDS. Never gets in the way of the lesson: no sound is fine, an error is not. */
export async function play(name) {
  if (!state.sound || !SOUNDS[name]) return;
  try {
    const audio = ready();
    if (!audio) return;
    // iPhones put sound to sleep after a call or a locked screen, so wake it on each answer.
    const asked = performance.now();
    if (audio.state !== 'running') await audio.resume();
    if (performance.now() - asked > 400) return; // woke up too late to belong to this answer
    const now = audio.currentTime + .01;
    for (const [pitch, at, ring, loud] of SOUNDS[name]) {
      // A main tone with a quieter one an octave up, like a small bell.
      for (const [times, share] of [[1, 1], [2, .25]]) {
        const tone = audio.createOscillator(), volume = audio.createGain();
        tone.type = 'sine'; tone.frequency.value = pitch * times;
        volume.gain.setValueAtTime(0.0001, now + at);
        volume.gain.exponentialRampToValueAtTime(loud * share, now + at + .012);
        volume.gain.exponentialRampToValueAtTime(0.0001, now + at + ring);
        tone.connect(volume).connect(audio.destination);
        tone.start(now + at); tone.stop(now + at + ring + .02);
      }
    }
  } catch { /* no sound this time */ }
}
/** The sound for how an answer went. */
export const answerSound = (reply) => play(reply.kind === 'wrong' ? 'wrong' : reply.served ? 'served' : 'right');
