// The page frame shared by lessons and matching games.
import { h, art } from './dom.js';
import { hideTip } from './text.js';
import { stopSpeaking } from './voice.js';

const app = document.getElementById('app');
export function show(...nodes) {
  hideTip(); stopSpeaking();
  app?.replaceChildren(...nodes);
  scrollTo(0, 0);
}
export const PAW = '<svg viewBox="0 0 24 22" aria-hidden="true"><ellipse cx="12" cy="15" rx="6" ry="5"/><ellipse cx="4" cy="9.500" rx="2.500" ry="3.200"/><ellipse cx="9" cy="4.500" rx="2.500" ry="3.400"/><ellipse cx="15" cy="4.500" rx="2.500" ry="3.400"/><ellipse cx="20" cy="9.500" rx="2.500" ry="3.200"/></svg>';

function furiganaButton() {
  const furi = h('button', {
    class: 'furi', type: 'button', lang: 'ja', 'aria-label': 'Show all furigana', 'aria-pressed': String(document.body.classList.contains('furigana')),
    onclick: () => { furi.setAttribute('aria-pressed', String(document.body.classList.toggle('furigana'))); hideTip(); },
  }, 'ふりがな');
  return furi;
}

export function lessonHeader(at, steps, onClose, furigana = true) {
  return h('header', {},
    h('button', { class: 'close', type: 'button', 'aria-label': 'Stop and go back', onclick: onClose }, '×'),
    h('div', { class: 'paws', role: 'img', 'aria-label': `Step ${at + 1} of ${steps}` },
      Array.from({ length: steps }, (_, i) => { const p = art(PAW); p.setAttribute('class', i < at ? 'done' : i === at ? 'now' : ''); return p; })),
    furigana ? furiganaButton() : h('span', { class: 'furi-gap' }));
}

/** A progress bar with its percentage always written beside it. met adds a paler stretch for words you have started. */
export const bar = (percent, label, met = 0) => {
  const el = art(`<svg class="meter" viewBox="0 0 100 8" preserveAspectRatio="none" role="img"><rect class="track" width="100" height="8"/><rect class="met" width="${met}" height="8"/><rect class="fill" width="${percent}" height="8"/></svg>`);
  el.setAttribute('aria-label', label);
  return el;
};
