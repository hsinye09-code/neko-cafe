// The study page: choose how to practise, then choose a topic.
import { h, art } from './dom.js';
import { icon } from './icons.js';
import { show, bar } from './frame.js';
import { tabBar } from './nav.js';
import { state, setChoice } from './store.js';
import { progress } from './mastery.js';
import { PACES, paceOf } from './pace.js';
import { suggestions, groupProgress } from './suggest.js';
import { requestCard } from './today.js';
import { hasUnread } from './stories.js';
import { face } from './bean.js';
import { hearts } from './tray.js';
import { active, lookOf } from './store.js';
import { GUESTS } from '../data/shop.js';
import { GROUPS, TOPICS } from '../data/topics.js';

const MODES = [
  ['full', 'Full lesson', 'Words in sentences, then a short story or Bible passage. Each lesson adjusts to how the last one went.'],
  ['words', 'Match words', 'Pair words with their meanings.'],
  ['kanji', 'Match kanji', 'Pair kanji words with their readings.'],
];
const SHOWN = [['both', 'Both'], ['pictures', 'Pictures'], ['text', 'Words']];

export function choices(cls, label, options, current, onPick) {
  const buttons = options.map(([id, name]) => h('button', {
    type: 'button', 'aria-pressed': String(id === current),
    onclick: () => { buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === id))); onPick(id); },
  }, name));
  return h('div', { class: cls, role: 'group', 'aria-label': label }, buttons);
}

/** Choose which customer keeps you company. Dishes served while you study bring the two of you closer. */
function partners() {
  const here = GUESTS.filter((g) => active(g.id)), chosen = here.some((g) => g.id === state.partner) ? state.partner : '';
  const pick = (id, name, ...inside) => {
    const b = h('button', { type: 'button', 'aria-pressed': String(id === chosen), 'aria-label': name, onclick: () => { setChoice('partner', id); buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); } }, ...inside);
    return b;
  };
  const buttons = [pick('', 'Anyone', h('span', { class: 'anyone' }, '？'), h('small', {}, 'Anyone')), ...here.map((g) => pick(g.id, g.en, art(face(lookOf(g))), hearts(g)))];
  return h('div', { class: 'partners', role: 'group', 'aria-label': 'Study with' }, buttons);
}

let place = 0, picks;
const open = new Set(); // groups you have unfolded, remembered while the app is open
export function studyPage({ keepPlace, onStart }) {
  if (!keepPlace || !picks) picks = suggestions();
  const start = (t) => { place = scrollY; onStart(t); };
  const about = h('p', { class: 'mode-about' });
  const shown = h('div', { class: 'shown' }, h('span', {}, 'Show meanings as'),
    choices('chips', 'Show meanings as', SHOWN, state.show, (id) => { setChoice('show', id); describe(); }));
  const describe = () => {
    const mode = MODES.find((m) => m[0] === state.mode);
    about.textContent = mode[2] + (state.mode === 'words' && state.show === 'pictures' ? ' Words without a picture show text.' : '');
    shown.hidden = state.mode !== 'words';
  };
  const row = (t, why) => {
    const p = progress(t.words);
    return h('li', {}, h('button', { type: 'button', onclick: () => start(t) }, art(icon(t.icon)),
      h('span', { class: 'topic-name' }, h('b', {}, t.name), bar(p.percent, `${p.percent}% learned`, (p.met / p.total) * 100),
        h('small', {}, p.met ? `${p.met} of ${p.total} words met${p.mastered ? `, ${p.mastered} mastered` : ''}` : `${p.total} new words`), h('small', { class: 'pace' }, why || `Next: ${PACES[paceOf(t, TOPICS)].name}${hasUnread(t) ? '' : '. Stories read'}`)),
      h('span', { class: 'percent' }, `${p.percent}%`)));
  };
  const group = (g) => {
    const p = groupProgress(g), list = h('ul', { class: 'topic-list', hidden: !open.has(g.name) }, open.has(g.name) ? g.topics.map((t) => row(t)) : []);
    const head = h('button', { class: 'group-head', type: 'button', 'aria-expanded': String(open.has(g.name)), onclick: () => {
      const on = !open.has(g.name); if (on) { open.add(g.name); list.replaceChildren(...g.topics.map((t) => row(t))); } else open.delete(g.name);
      list.hidden = !on; head.setAttribute('aria-expanded', String(on));
    } }, h('span', { class: 'group-name' }, h('b', {}, g.name), h('small', {}, `${g.topics.length} topics, ${p.percent}% learned`)), h('span', { class: 'group-icons', 'aria-hidden': 'true' }, g.topics.slice(0, 4).map((t) => art(icon(t.icon)))), h('span', { class: 'chevron', 'aria-hidden': 'true' }, '›'));
    return h('section', { class: 'topic-group' }, h('h2', {}, head), list);
  };
  describe();
  show(h('div', { class: 'page study' },
    h('header', {}, h('h1', {}, 'What are you in the mood for?')),
    choices('lengths', 'How to practise', MODES, state.mode, (id) => { setChoice('mode', id); describe(); }), about, shown,
    h('h2', { class: 'with' }, 'Study with'), partners(),
    h('h2', { class: 'with' }, 'Picked for you'), h('ul', { class: 'topic-list picks' }, picks.map(({ topic, why }) => row(topic, why))),
    h('h2', { class: 'with' }, 'All topics'), GROUPS.map(group),
    requestCard()), tabBar('study'));
  if (keepPlace) scrollTo(0, place);
}
