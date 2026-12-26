// The exercises in a full lesson. Each fills a stage (what you read) and a dock (what you tap).
import { h, art } from './dom.js';
import { japanese, kana, plain, hideTip } from './text.js';
import { toHiragana } from './romaji.js';
import { icon } from './icons.js';
import { catSays } from './tray.js';
import { state, noteRead, flag } from './store.js';
import { shuffled, SKILL } from './plan.js';
import { CREDIT } from '../data/topics/bible.js';
import { storyArt } from './story-art.js';
import { speakButton, speakHere, sentences } from './voice.js';

const PROMPT = {
  picture: 'Which picture shows the highlighted word?', meaning: 'What does the highlighted word mean here?',
  reading: 'How do you read the highlighted word?', typing: 'Type the reading of the highlighted word', gap: 'Which word fits the gap?',
};
/** A small button to note that something in the Japanese looks wrong. The list is under Progress, Settings. */
function report(what) {
  const b = h('button', { class: 'quiet report', type: 'button', onclick: () => { flag(what); b.replaceWith(h('p', { class: 'reported', role: 'status' }, 'Noted. You will find it under Progress, Settings.')); } }, 'Something wrong here?');
  return b;
}
/** A paragraph with a speaker at its end. Returns it with its sentences, so a whole story can be read in order. */
function aloud(src) {
  const parts = sentences(src).map((s) => [s, japanese(s, { cls: 'said' })]);
  return { parts, p: h('p', {}, parts.map(([, el]) => el), speakHere(parts, 'Read this part aloud')) };
}
/** Answer panel shown under the choices. */
function feedback({ about, right, word, meaning, english, hinted, speak, onNext, last, reply, chance }) {
  const next = h('button', { class: 'primary', type: 'button', onclick: onNext }, last ? 'Finish' : 'Continue');
  const panel = h('section', { class: `feedback ${right ? 'right' : 'wrong'}`, 'aria-live': 'polite' },
    catSays(reply),
    h('div', { class: 'outcome' },
      h('p', { class: 'verdict' }, right ? '✓ Right' : '✗ Not quite'),
      word && h('p', { class: 'answer-word' }, japanese(word, { tappable: false, cls: 'show-rt' }), h('span', {}, meaning)),
      english && h('p', { class: 'english' }, english),
      chance && h('p', { class: 'english' }, 'You get a second chance at this one before the story.'),
      hinted && right && h('p', { class: 'english' }, 'You used a hint, so this word will come back sooner.'),
      speak && h('div', { class: 'listen' }, speakButton(word, { label: 'Word' }), speakButton(speak, { label: 'Sentence' }))),
    next, report(about));
  setTimeout(() => { next.focus({ preventScroll: true }); panel.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, 60);
  return panel;
}

/** Buttons for a tap-the-answer question. Marks the result, then calls onPick once. */
function choiceGrid(list, onPick) {
  const choices = shuffled(list);
  const wide = choices.some((c) => c.en || (c.jp && kana(c.jp).length > 8));
  const grid = h('div', { class: `choices ${choices[0].icon ? 'pictures' : wide ? 'wide' : 'pairs'}` });
  const buttons = choices.map((c, i) => {
    const label = c.label || c.jp;
    const b = h('button', { class: 'choice', type: 'button', 'aria-label': c.icon ? `Picture ${i + 1}` : undefined },
      c.icon && art(icon(c.icon)),
      c.icon
        ? h('span', { class: 'caption' }, japanese(label, { tappable: false, cls: 'show-rt' }), h('small', {}, c.note))
        : c.jp ? japanese(c.jp, { tappable: false }) : c.en,
      !c.icon && c.note && h('small', { class: 'note' }, c.note));
    b.addEventListener('click', () => {
      if (grid.dataset.answered) return;
      grid.dataset.answered = 'yes';
      buttons.forEach((other, j) => {
        other.setAttribute('aria-disabled', 'true');
        if (choices[j].icon) other.removeAttribute('aria-label');
        if (choices[j].right) other.classList.add('is-right');
      });
      if (!c.right) b.classList.add('is-wrong');
      onPick(Boolean(c.right));
    });
    return b;
  });
  grid.append(...buttons);
  return grid;
}

function question(ex, ctx) {
  const testsReading = ex.type === 'reading' || ex.type === 'typing';
  let hinted = false;
  const text = japanese(ex.text, {
    tag: 'p', cls: 'sentence',
    blank: ex.type === 'gap',
    targetGloss: testsReading,
    onHint: () => { if (testsReading && !text.dataset.answered) hinted = true; },
  });
  if (testsReading) text.classList.add('hide-target');
  if (ex.again) ctx.stage.append(h('p', { class: 'again-note' }, 'Second chance, worth +5'));
  ctx.stage.append(h('h1', { class: 'prompt' }, PROMPT[ex.type]));
  if (ex.picture) ctx.stage.append(h('div', { class: 'picture' }, art(icon(ex.picture))));
  ctx.stage.append(text);
  const hides = testsReading || ex.type === 'gap'; // hearing it would give the answer away
  if (!hides) text.append(speakHere(ex.text) || '');
  if (ex.ref) ctx.stage.append(h('p', { class: 'ref', lang: 'ja' }, ex.ref));

  const finish = (right) => {
    hideTip();
    text.dataset.answered = 'yes';
    text.classList.remove('hide-target');
    if (ex.type === 'gap') {
      const filled = japanese(ex.text, { tag: 'p', cls: 'sentence' });
      text.replaceWith(filled);
      filled.querySelector('.target').classList.add('open');
      filled.append(speakHere(ex.text) || '');
    } else text.querySelector('.target').classList.add('open');
    if (testsReading) text.append(speakHere(ex.text) || '');
    const reply = ctx.record({ about: ex.about, skill: SKILL[ex.type], word: ex.word, meaning: ex.meaning, right, hinted });
    ctx.dock.append(feedback({ ...ex, about: `${plain(ex.word)} (${kana(ex.word)}): ${plain(ex.text)}`, reply, chance: !right && !ex.again, right, hinted, speak: ex.text, onNext: ctx.next, last: ctx.last }));
  };
  return finish;
}

const withSpeaker = (el, src) => { el.append(speakHere(src) || ''); return el; };

/** Shows a word before it is asked about. Nothing is scored. */
function meet(ex, ctx) {
  ctx.stage.append(h('h1', { class: 'prompt' }, ex.seen ? 'Let\u2019s look at this one again' : 'Here is a new word'),
    h('div', { class: 'meet' }, ex.picture && art(icon(ex.picture)),
      japanese(ex.word, { tappable: false, cls: 'show-rt meet-word' }), h('p', { class: 'meet-meaning' }, ex.meaning), speakButton(ex.word, { name: 'Read this word aloud' })),
    withSpeaker(japanese(ex.text, { tag: 'p', cls: 'sentence' }), ex.text), h('p', { class: 'english' }, ex.english));
  if (ex.ref) ctx.stage.append(h('p', { class: 'ref', lang: 'ja' }, ex.ref));
  ctx.dock.append(h('button', { class: 'primary', type: 'button', onclick: ctx.next }, 'Got it, next'));
}

function tapQuestion(ex, ctx) {
  const finish = question(ex, ctx);
  const dare = ctx.dare && h('button', { class: 'quiet', type: 'button', onclick: ctx.dare }, 'I know this! Type it for +5');
  ctx.dock.append(choiceGrid(ex.choices, (right) => { if (dare) dare.remove(); finish(right); }));
  if (dare) ctx.dock.append(dare);
}

function typing(ex, ctx) {
  const finish = question(ex, ctx);
  const input = h('input', {
    class: 'kana-input', type: 'text', lang: 'ja', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off',
    spellcheck: 'false', enterkeyhint: 'done', placeholder: 'ひらがな / romaji', 'aria-label': 'Reading in hiragana or romaji',
  });
  const note = h('p', { class: 'input-note', role: 'status' }, 'Romaji turns into hiragana as you type.');
  const check = h('button', { class: 'primary', type: 'submit', disabled: true }, 'Check');
  const target = ctx.stage.querySelector('.sentence .target');
  const hint = h('button', { class: 'quiet', type: 'button', onclick: () => { if (ctx.undare) return; if (!target.classList.contains('open')) target.click(); hint.remove(); input.focus(); } }, 'Not sure? Show me the reading');
  if (ctx.undare) { hint.textContent = 'Back to the choices'; hint.addEventListener('click', ctx.undare, { capture: true }); }
  const form = h('form', { class: 'typing' }, input, note, check, hint);

  const convert = () => {
    const done = toHiragana(input.value);
    if (done !== input.value) input.value = done;
    check.disabled = !input.value.trim();
  };
  // Leave Japanese keyboards alone until they finish composing.
  input.addEventListener('input', (e) => { if (e.isComposing) check.disabled = !input.value.trim(); else convert(); });
  input.addEventListener('compositionend', convert);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const given = toHiragana(input.value.trim(), true);
    if (!given || input.readOnly) return;
    if (/[^ぁ-んー]/.test(given)) { note.textContent = 'Please type the reading in hiragana, not kanji.'; return; }
    input.value = given;
    input.readOnly = true;
    input.blur();
    const right = given === ex.answer || Boolean(ex.also?.includes(given));
    input.classList.add(right ? 'is-right' : 'is-wrong');
    note.remove(); check.remove(); hint.remove();
    finish(right);
  });
  ctx.dock.append(form);
  if (ctx.undare) input.focus(); // they asked to type
}

/** Bible verses, always shown whole and unchanged, with the meaning a tap away. */
function verses(list, texts) {
  const box = h('div', { class: 'verses' }, list.map((v, i) => h('div', { class: 'verse' },
    h('span', { class: 'ref', lang: 'ja' }, v.ref), texts[i].p, h('p', { class: 'meaning' }, v.english))));
  const button = h('button', {
    class: 'reveal', type: 'button', 'aria-pressed': 'false',
    onclick: () => { const on = box.classList.toggle('with-meaning'); button.setAttribute('aria-pressed', String(on)); button.textContent = on ? 'Hide the English meaning' : 'Show the English meaning'; },
  }, 'Show the English meaning');
  return [button, box, h('p', { class: 'credit' }, CREDIT)];
}

function story(ex, ctx) {
  const texts = (ex.paragraphs || ex.verses.map((v) => v.text)).map(aloud);
  const body = h('article', { class: 'story' },
    art(storyArt(ex.art)),
    h('div', { class: 'story-head' }, japanese(ex.title, { tag: 'h1', cls: 'story-title' }), speakButton(texts.flatMap((t) => t.parts), { name: ex.verses ? 'Read the whole passage aloud' : 'Read the whole story aloud' })),
    ex.verses ? verses(ex.verses, texts) : texts.map((t) => t.p));
  ctx.stage.append(body);

  let at = 0;
  const ask = () => {
    hideTip();
    const q = ex.questions[at];
    ctx.dock.replaceChildren(
      h('p', { class: 'count' }, `Question ${at + 1} of ${ex.questions.length}`),
      withSpeaker(japanese(q.prompt, { tag: 'p', cls: 'story-question' }), q.prompt),
      choiceGrid(q.choices, (right) => {
        const reply = ctx.record({ story: true, right, key: ex.key });
        const lastQ = at === ex.questions.length - 1;
        ctx.dock.append(feedback({
          about: `${plain(ex.title)}: ${plain(q.prompt)}`, reply, right, english: q.english, last: lastQ && ctx.last,
          onNext: () => { if (lastQ) { noteRead(ex.key); ctx.next(); } else { at += 1; ask(); } },
        }));
      }));
    ctx.dock.scrollTop = 0;
  };
  ctx.dock.append(h('button', { class: 'primary', type: 'button', onclick: ask }, "I've read it, ask me questions"));
  if (state.read[ex.key]) ctx.dock.append(h('button', { class: 'quiet', type: 'button', onclick: ctx.next }, 'Skip, I know this one'));
}

export const RENDER = { meet, picture: tapQuestion, meaning: tapQuestion, reading: tapQuestion, gap: tapQuestion, typing, story };
