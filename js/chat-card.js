// The card under the café that shows what customers are saying, with furigana and meanings.
// Heart it and it may come back. Close it and it never does. Leave it alone and it fades by itself.
import { h, art } from './dom.js';
import { japanese, hideTip } from './text.js';
import { face } from './bean.js';
import { icon } from './icons.js';
import { speakHere } from './voice.js';
import { lookOf, state, love, hush } from './store.js';

const LINGER = 15000, UNDO = 6000;
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C3 14.500 2.500 9.500 4 6.800C6 3.500 10 4 12 7.500C14 4 18 3.500 20 6.800C21.500 9.500 21 14.500 12 20.500Z"/></svg>';

/** Returns the function the café calls for each line: (chat, cats, line number). Called with nothing, it puts the card away. */
export function chatCard(page) {
  let card, lines, timer, undo;
  const away = () => { clearTimeout(timer); hideTip(); card?.remove(); card = null; };
  const linger = (ms = LINGER) => { clearTimeout(timer); timer = setTimeout(away, ms); };
  const closeForGood = (id) => {
    away();
    if (!id) return;
    hush(id);
    undo?.remove();
    undo = h('div', { class: 'undo', role: 'status' }, h('span', {}, 'You won’t see that one again.'),
      h('button', { type: 'button', onclick: () => { hush(id, false); undo.remove(); } }, 'Undo'));
    page.append(undo);
    const mine = undo; setTimeout(() => mine.remove(), UNDO);
  };
  const open = (chat) => {
    away(); undo?.remove();
    lines = h('div', { class: 'chat-lines', 'aria-live': 'polite' });
    const meaning = h('button', {
      class: 'chat-meaning', type: 'button', 'aria-pressed': 'false',
      onclick: () => { const on = card.classList.toggle('with-meaning'); meaning.setAttribute('aria-pressed', String(on)); meaning.textContent = on ? 'Hide English' : 'Show English'; },
    }, 'Show English');
    const heart = chat.id && h('button', {
      class: 'heart', type: 'button', 'aria-label': 'Love this one, it may come back', 'aria-pressed': String(state.loved.includes(chat.id)),
      onclick: () => heart.setAttribute('aria-pressed', String(love(chat.id))),
    }, art(HEART));
    card = h('section', { class: 'chat', 'aria-label': 'Someone speaking' }, lines,
      h('div', { class: 'chat-foot' }, meaning, h('div', { class: 'chat-choice' }, heart,
        h('button', { class: 'close', type: 'button', 'aria-label': chat.id ? 'Close, and do not show this one again' : 'Close', onclick: () => closeForGood(chat.id) }, '×'))));
    card.addEventListener('pointerdown', () => { if (card.finished) linger(LINGER * 2); }); // reading it: leave it up longer
    page.append(card);
  };
  return (chat, cats, at) => {
    if (!page.isConnected) return;
    if (!chat) { away(); return; }
    if (at === 0) open(chat);
    if (!card) return; // closed part-way through
    const line = chat.lines[at], who = cats[line.who];
    lines.append(h('div', { class: `chat-line from-${line.who}` }, art(who.icon ? icon(who.icon) : face(lookOf(who))),
      h('div', {}, japanese(line.text, { cls: 'show-rt' }), speakHere(line.text), h('p', { class: 'english' }, line.english))));
    if (at === chat.lines.length - 1) { card.finished = true; linger(); } else clearTimeout(timer);
  };
}
