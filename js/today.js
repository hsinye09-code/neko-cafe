// The café's three small requests for today.
import { h } from './dom.js';
import { japanese } from './text.js';
import { bar } from './frame.js';
import { coin } from './shop.js';
import { requests, REWARD } from './daily.js';

export function requestCard(justDone = []) {
  const list = requests(), left = list.filter((r) => !r.done).length;
  return h('section', { class: 'requests' },
    h('h2', {}, left ? 'Today\u2019s requests' : 'All of today\u2019s requests are done'),
    h('ul', {}, list.map((r) => h('li', { class: `${r.done ? 'done' : ''}${justDone.some((d) => d.id === r.id) ? ' fresh' : ''}` },
      h('div', {}, japanese(r.jp, { cls: 'show-rt' }), h('span', {}, r.en)),
      r.done ? h('span', { class: 'tick' }, '✓', h('span', { class: 'visually-hidden' }, 'Done')) : r.of > 1 ? h('div', { class: 'so-far-today' }, h('small', {}, `${r.did} of ${r.of}`), bar((r.did / r.of) * 100, `${r.did} of ${r.of}`)) : h('span', { class: 'reward' }, coin(), `+${REWARD}`)))));
}
