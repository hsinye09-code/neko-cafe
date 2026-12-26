// Japanese text with tap-to-reveal furigana and meanings.
//
// Lesson markup:  [抹茶(まっちゃ)|matcha]を[飲(の)んだ|drank]。
//   [...]   one tappable word, with its meaning after the |
//   (...)   the reading of the kanji just before it
//   *[...]  the word a question is about
import { h } from './dom.js';
import { meaningOf } from './glossary.js';
import { state, noteMisread } from './store.js';

const TOKEN = /(\*?)\[([^\]|]+)(?:\|([^\]]*))?\]|([^[*]+)/g;
const PART = /([\u4E00-\u9FFF々]+)\(([ぁ-んー]+)\)|([^()\u4E00-\u9FFF々]+|[\u4E00-\u9FFF々]+)/g;

// Outside brackets, a word written as 夜(よる) is shorthand for [夜(よる)].
const BARE = /(\[[^\]]*\])|([\u4E00-\u9FFF々]+\([ぁ-んー]+\))/g;
const tidy = (src) => src.replace(BARE, (_, whole, bare) => whole || `[${bare}]`);

export function parse(src) {
  return [...tidy(src).matchAll(TOKEN)].map((m) => {
    if (m[4]) return { plain: m[4] };
    const parts = [...m[2].matchAll(PART)].map((p) => (p[1] ? { base: p[1], rt: p[2] } : { base: p[3] }));
    return { target: m[1] === '*', gloss: m[3] || '', parts };
  });
}

/** Problems in lesson text, such as kanji with no reading. Used by the checks page. */
export function problems(src) {
  const out = [];
  for (const t of parse(src)) {
    if (t.plain) { if (/[\u4E00-\u9FFF[\]()|]/.test(t.plain)) out.push(`untagged: ${t.plain}`); continue; }
    for (const p of t.parts) if (!p.rt && /[\u4E00-\u9FFF]/.test(p.base)) out.push(`no reading: ${p.base}`);
  }
  return out;
}

export const plain = (src) => parse(src).map((t) => t.plain ?? t.parts.map((p) => p.base).join('')).join('');
/** Every kanji followed by its reading, with nothing else marked: 主(しゅ)は. */
export const marked = (src) => parse(src).map((t) => t.plain ?? t.parts.map((p) => (p.rt ? `${p.base}(${p.rt})` : p.base)).join('')).join('');
export const kana = (src) => parse(src).map((t) => t.plain ?? t.parts.map((p) => p.rt || p.base).join('')).join('');

const tip = h('div', { class: 'tip', role: 'status' });
export function hideTip() { tip.remove(); document.querySelectorAll('.word.glossed').forEach((w) => w.classList.remove('glossed')); }

/** Where something can be read aloud, a word can be put right if the voice says it differently from its furigana. */
function misreadButton(written) {
  if (!written.includes('(') || !document.querySelector('.speak:not([hidden])')) return null;
  const says = () => `The voice now gets ${kana(`[${written}]`)}`;
  if (state.misread.includes(written)) return h('small', {}, says());
  const b = h('button', { type: 'button', onclick: (e) => { e.stopPropagation(); noteMisread(written); b.replaceWith(h('small', { role: 'status' }, says())); } }, 'Voice says it differently?');
  return b;
}

function showTip(word, gloss, written) {
  hideTip();
  word.classList.add('glossed');
  tip.replaceChildren(...[gloss, misreadButton(written)].filter(Boolean));
  document.body.append(tip);
  const lines = word.getClientRects();
  const box = lines[lines.length - 1];
  const half = tip.offsetWidth / 2;
  const x = Math.min(Math.max(box.left + box.width / 2, half + 10), innerWidth - half - 10);
  tip.style.left = `${x - half}px`;
  tip.style.top = `${box.bottom + 6}px`;
}

const ruby = (parts) => parts.map((p) => p.rt
  ? h('span', { class: 'rb' }, p.base, h('span', { class: 'rt', 'aria-hidden': 'true' }, p.rt))
  : p.base);

/**
 * Render marked-up Japanese.
 * onHint runs the first time the target word's reading or meaning is revealed.
 */
export function japanese(src, { tappable = true, onHint, targetGloss = true, blank, tag = 'span', cls = '' } = {}) {
  const root = h(tag, { class: `jp ${cls}`, lang: 'ja' });
  for (const t of parse(src)) {
    if (t.plain) { t.plain.split('／').forEach((s, i) => root.append(...(i ? [document.createElement('br'), s] : [s]))); continue; }
    if (t.target && blank) { root.append(h('span', { class: 'blank', 'aria-label': 'blank' }, '\u3000\u3000\u3000')); continue; }
    if (!tappable) { root.append(h('span', { class: 'word still' }, ruby(t.parts))); continue; }

    const written = t.parts.map((p) => (p.rt ? `${p.base}(${p.rt})` : p.base)).join('');
    const gloss = t.gloss || meaningOf(written);
    const hasKanji = t.parts.some((p) => p.rt);
    const word = h('span', { class: `word${t.target ? ' target' : ''}`, tabindex: '0', role: 'button' }, ruby(t.parts));
    const tap = () => {
      const all = document.body.classList.contains('furigana') && !(t.target && word.closest('.hide-target'));
      const shown = !hasKanji || all || word.classList.contains('open');
      if (word.classList.contains('glossed')) { hideTip(); word.classList.remove('open'); return; }
      if (t.target && onHint) onHint();
      if (!shown) { hideTip(); word.classList.add('open'); }
      // The word being asked about takes a second tap for its meaning. Any other word shows both at once.
      if (gloss && (shown || !t.target) && (!t.target || targetGloss || root.dataset.answered)) showTip(word, gloss, written);
      word.setAttribute('aria-label', t.parts.map((p) => p.rt || p.base).join(''));
    };
    word.addEventListener('click', (e) => { e.stopPropagation(); tap(); });
    word.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); tap(); } });
    root.append(word);
  }
  return root;
}
