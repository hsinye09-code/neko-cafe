// Reads Japanese aloud with the device's own voice. Only on-device voices are used, so text is never sent anywhere.
import { h } from './dom.js';
import { kana } from './text.js';

const synth = globalThis.speechSynthesis;
const voice = () => synth?.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja') && v.localService);
synth?.getVoices();

export function stopSpeaking() { synth?.cancel(); }

/** A speaker button, or nothing if this device has no Japanese voice. */
export function speakButton(src) {
  if (!voice()) return null;
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9q2.500 3 0 6M18 6.500q5 5.500 0 11');
  icon.append(path);
  return h('button', {
    class: 'speak', type: 'button', 'aria-label': 'Read aloud',
    onclick: () => {
      synth.cancel();
      const say = new SpeechSynthesisUtterance(kana(src).replace(/／/g, ' '));
      say.voice = voice(); say.lang = 'ja-JP'; say.rate = 0.9;
      synth.speak(say);
    },
  }, icon);
}
