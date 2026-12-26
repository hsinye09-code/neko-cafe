// Reads Japanese aloud with the device's own voice. Only on-device voices are used, so text is never sent anywhere.
// The voice is given kanji, not kana: it needs them to know which word it is saying and where the pitch falls.
import { h, art } from './dom.js';
import { marked } from './text.js';
import { state } from './store.js';
import { AS_KANA, INSTEAD } from '../data/spoken.js';

const synth = globalThis.speechSynthesis;
export const SPEEDS = { natural: 1, slow: 0.75 };

/* ---------- What is said ---------- */

const READING = /([\u4E00-\u9FFF々]+)\(([ぁ-んー]+)\)/g;
const inKana = (w) => [w, w.replace(READING, '$2')];
const SWAPS = [...INSTEAD, ...AS_KANA.map(inKana)];
/** The text as the voice should get it: kanji, with kana only for the few words it would misread. */
export function spoken(src) {
  let text = marked(src);
  for (const [from, to] of [...state.misread.map(inKana), ...SWAPS]) if (text.includes(from)) text = text.replace(new RegExp(`(^|[^\u4E00-\u9FFF々])${from.replace(/[()]/g, '\\$&')}`, 'g'), (_, before) => before + to);
  return text.replace(READING, '$1').replace(/([、。！？」])?／/g, (_, stop) => stop || '、');
}
/** Splits text into sentences, keeping a quotation together with the "he said" that follows it. */
export function sentences(src) {
  const out = [];
  let from = 0;
  for (const m of src.matchAll(/\[[^\]]*\]|[。！？]+([」』）]*)/g)) {
    if (m[0][0] === '[') continue;
    const to = m.index + m[0].length;
    if (m[1] && /^[ぁ-ん、]/.test(src.slice(to))) continue;
    out.push(src.slice(from, to)); from = to;
  }
  if (from < src.length) out.push(src.slice(from));
  return out;
}

/* ---------- Who says it ---------- */

const NOVELTY = /eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i; // robotic voices that some iPhones list first
export const score = (v) => { const id = `${v.name} ${v.voiceURI}`; return NOVELTY.test(id) ? 0 : /premium|プレミアム/i.test(id) ? 4 : /enhanced|拡張/i.test(id) ? 3 : /compact/i.test(id) ? 1 : 2; };
/** This device's own Japanese voices, most natural first. */
export const voices = () => (synth?.getVoices() || []).filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja') && v.localService).sort((a, b) => score(b) - score(a));
const voice = () => { const all = voices(); return all.find((v) => v.voiceURI === state.voice) || all[0]; };
const listeners = new Set();
/** Some devices only list their voices after a moment. */
export const onVoices = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
synth?.addEventListener?.('voiceschanged', () => { if (voice()) document.querySelectorAll('.speak[hidden]').forEach((b) => { b.hidden = false; }); listeners.forEach((fn) => fn()); });
synth?.getVoices();

/* ---------- Saying it ---------- */

let now = null; // { button, queue }: the queue is kept so that Safari does not drop it half-way
function quiet() { now?.button.setAttribute('aria-pressed', 'false'); document.querySelectorAll('.being-read').forEach((el) => el.classList.remove('being-read')); now = null; }
export function stopSpeaking() { quiet(); if (synth?.speaking || synth?.pending) synth.cancel(); }

/** parts: [text, element to light up while it is read][] */
function read(button, parts) {
  const again = now?.button === button;
  stopSpeaking();
  const by = voice();
  if (again || !by) return; // a second tap stops
  const run = { button };
  run.queue = parts.map(([src, el], i) => {
    const say = new SpeechSynthesisUtterance(spoken(src));
    say.voice = by; say.lang = 'ja-JP'; say.rate = SPEEDS[state.speed];
    say.onstart = () => { if (now === run) el?.classList.add('being-read'); };
    say.onend = () => { el?.classList.remove('being-read'); if (now === run && i === parts.length - 1) quiet(); };
    say.onerror = () => { el?.classList.remove('being-read'); if (now === run) stopSpeaking(); };
    return say;
  });
  now = run;
  button.setAttribute('aria-pressed', 'true');
  run.queue.forEach((say) => synth.speak(say));
}

const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9q2.500 3 0 6M18 6.500q5 5.500 0 11"/></svg>';
/** A speaker button. what: the text, or a list of [text, element] to read in turn. It stays hidden if this device has no Japanese voice. */
export function speakButton(what, { label = '', name = 'Read aloud', cls = '' } = {}) {
  if (!synth) return null;
  const parts = typeof what === 'string' ? [[what]] : what;
  const b = h('button', { class: `speak ${label ? 'named' : ''} ${cls}`, type: 'button', 'aria-label': label ? `${name}: ${label}` : name, 'aria-pressed': 'false', onclick: (e) => { e.stopPropagation(); read(b, parts); } }, art(SPEAKER), label);
  b.hidden = !voice();
  return b;
}
/** The small one that sits at the end of a sentence. */
export const speakHere = (what, name = 'Read this sentence aloud') => speakButton(what, { cls: 'inline', name });
