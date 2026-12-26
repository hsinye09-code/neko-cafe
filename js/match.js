// Matching games: tap a word, then its meaning (or its reading). Two rounds of five, or four when a topic is hard.
import { h, art } from './dom.js';
import { japanese, plain, kana } from './text.js';
import { icon } from './icons.js';
import { face } from './bean.js';
import { show, lessonHeader } from './frame.js';
import { hasKanji, pick, score } from './mastery.js';
import { shuffled } from './plan.js';
import { keepCompany, MATCH_POINTS } from './company.js';
import { trayStrip } from './tray.js';


/** A customer's order or new friendship line, shown over the heading without stopping the game. */
function news(strip, reply) {
  document.querySelector('.news')?.remove();
  const card = h('div', { class: `news${reply.told ? ' told' : ''}`, role: 'status' }, art(face(reply.look)),
    h('div', {}, reply.told && h('b', {}, '♥ You are closer friends now'), japanese(reply.jp, { tappable: false, cls: 'show-rt' }), reply.told && h('small', {}, reply.en)), art(icon(reply.served.icon)));
  card.addEventListener('click', () => card.remove());
  strip.append(card);
  setTimeout(() => card.remove(), reply.told ? 5000 : 2200);
}

/** kind: 'words' matches meanings, 'kanji' matches readings. pictures: 'both' | 'text' | 'pictures'. */
export function matchGame(topic, kind, pictures, { easy, onClose, onDone }) {
  const ROUND = easy ? 4 : 5; // pairs on screen at once
  const skill = kind === 'kanji' ? 'reading' : 'meaning';
  const words = pick(kind === 'kanji' ? topic.words.filter(hasKanji) : topic.words, ROUND * 2, [skill], easy);
  const rounds = [words.slice(0, ROUND), words.slice(ROUND)];
  const results = [], company = keepCompany(MATCH_POINTS), strip = trayStrip(company);

  const meaning = (w) => {
    const picture = w.icon && pictures !== 'text';
    return [picture && art(icon(w.icon)), (!picture || pictures === 'both') && h('span', {}, w.en)];
  };
  const play = (at) => {
    let held = null, left = rounds[at].length;
    const missed = new Set();
    const tile = (word, side, ...inside) => {
      const b = h('button', { class: `tile ${side}`, type: 'button', 'aria-pressed': 'false', 'aria-label': side === 'answer' && kind === 'words' ? word.en : undefined }, ...inside);
      b.addEventListener('click', () => tap({ b, word, side }));
      return b;
    };
    const let_go = () => { held?.b.setAttribute('aria-pressed', 'false'); held = null; };
    const tap = (now) => {
      if (now.b.classList.contains('matched')) return;
      if (!held || held.side === now.side) {
        const same = held?.b === now.b;
        let_go();
        if (!same) { held = now; now.b.setAttribute('aria-pressed', 'true'); }
        return;
      }
      const pair = [held.b, now.b], asked = held.side === 'word' ? held.word : now.word;
      if (held.word === now.word) {
        let_go();
        pair.forEach((b) => { b.classList.add('matched'); b.setAttribute('aria-disabled', 'true'); });
        const right = !missed.has(asked);
        score(asked, skill, { right });
        results.push({ word: asked.jp, meaning: asked.en, right, skill });
        const reply = company.answer({ right: true, hinted: !right });
        strip.react(reply);
        if (reply.served && left > 1) news(strip.el, reply);
        const reads = kana(asked.jp);
        status.replaceChildren(h('b', { lang: 'ja' }, plain(asked.jp)), ` ${reads === plain(asked.jp) ? '' : `(${reads}) `}${asked.en}`);
        left -= 1;
        if (!left) {
          board.classList.add('cleared');
          // Leave the finished board up long enough to read the last pair.
          board.after(h('p', { class: 'board-cheer' }, art(face({ ...reply.look, eyes: 'happy' })), h('span', {}, reply.told && h('small', {}, '♥ You are closer friends now'), japanese(reply.jp, { tappable: false, cls: 'show-rt' }), reply.told && h('small', {}, reply.en))));
          setTimeout(() => { if (board.isConnected) { if (at + 1 < rounds.length) play(at + 1); else onDone(results, company); } }, reply.told ? 3600 : 2200);
        }
      } else {
        missed.add(asked);
        let_go();
        pair.forEach((b) => { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); });
        setTimeout(() => pair.forEach((b) => b.classList.remove('nope')), 500);
        status.textContent = 'Not a pair. Try again.';
      }
    };
    const status = h('p', { class: 'match-status', role: 'status' });
    const wordSide = shuffled(rounds[at]).map((w) => tile(w, 'word', kind === 'kanji' ? h('span', { lang: 'ja', class: 'jp' }, plain(w.jp)) : japanese(w.jp, { tappable: false })));
    const answerSide = shuffled(rounds[at]).map((w) => tile(w, 'answer', ...(kind === 'kanji' ? [h('span', { lang: 'ja', class: 'jp' }, kana(w.jp))] : meaning(w))));
    const board = h('div', { class: `board of-${kind}` }, wordSide.flatMap((b, i) => [b, answerSide[i]]));
    show(h('div', { class: 'lesson match' }, lessonHeader(at, rounds.length, () => onClose(results.length), kind === 'words'), strip.el,
      h('h1', { class: 'prompt' }, kind === 'kanji' ? 'Match each word with its reading' : 'Match each word with its meaning'), board, status));
  };
  play(0);
}
