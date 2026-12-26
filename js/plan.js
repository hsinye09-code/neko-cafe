// Builds a full lesson to suit your pace: words you missed before, some new ones, then the story.
import { hasKanji, level, canGrow, met, total, mastered, due } from './mastery.js';
import { parse } from './text.js';
import { PACES, EASY, paceOf } from './pace.js';
import { TOPICS } from '../data/topics.js';
import { storyFor } from './stories.js';

export const shuffled = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
export const SKILL = { picture: 'meaning', meaning: 'meaning', gap: 'meaning', reading: 'reading', typing: 'reading' };

const target = (text) => { const t = parse(text).find((x) => x.target); return t.parts.map((p) => p.rt || p.base).join(''); };

export function exercise(word, type, topic, easy = false) {
  if (word.made?.type === type) return { ...word.made, about: word };
  const said = (easy && word.easy) || word; // the sentence the word appears in
  const ex = { type, about: word, word: word.jp, meaning: word.en, text: said.text, english: said.english, ref: word.ref, picture: type === 'picture' ? undefined : word.icon };
  if (type === 'picture') {
    const used = new Set([word.icon]);
    const others = [...shuffled(topic.words), ...shuffled(TOPICS.flatMap((t) => t.words))]
      .filter((w) => w.icon && w.jp !== word.jp && !used.has(w.icon) && used.add(w.icon)).slice(0, 3);
    ex.choices = [word, ...others].map((w) => ({ icon: w.icon, label: w.jp, note: w.en, right: w === word }));
  } else if (type === 'meaning') {
    ex.picture = undefined; // the picture would give the meaning away
    ex.choices = [{ en: word.en, right: true }, ...shuffled(topic.words.filter((w) => w !== word)).slice(0, 3).map((w) => ({ en: w.en }))];
  } else if (type === 'reading') {
    ex.choices = [{ jp: target(said.text), right: true }, ...word.wrong.map((jp) => ({ jp }))];
  } else if (type === 'typing') {
    ex.answer = target(said.text); ex.also = word.also;
  }
  return ex;
}

/** A missed word comes back as a different kind of question where possible, and always tappable. Typing it is an optional extra. */
export function secondTry(ex, topic) {
  const word = ex.about, easy = word.easy && ex.text !== word.easy.text;
  const other = SKILL[ex.type] === 'reading' ? 'reading' : ex.type !== 'picture' && word.icon ? 'picture' : 'meaning';
  const next = { ...exercise(word, other, topic, easy), again: true };
  // Without another sentence, show the word alone rather than the same screen twice.
  if (next.text === ex.text && other === ex.type) next.text = ex.text.match(/\*\[[^\]]*\]/)[0];
  return next;
}

/** Words for one lesson: the ones you are still learning, weakest first, with room kept for a few new ones. */
export function chooseWords(topic, pace) {
  const { size, fresh, keep } = PACES[pace], both = ['meaning', 'reading'];
  const rank = (w) => total(w, both) + (both.some((s) => (s === 'meaning' || hasKanji(w)) && canGrow(w, s)) ? 0 : 10); // done for today: later
  const weak = shuffled(topic.words.filter((w) => met(w) && (!mastered(w) || both.some((s) => due(w, s)))))
    .sort((a, b) => rank(a) - rank(b));
  const unseen = shuffled(topic.words.filter((w) => !met(w)));
  if (pace <= EASY) unseen.sort((a, b) => Boolean(b.easy) - Boolean(a.easy) || Boolean(b.icon) - Boolean(a.icon)); // things you can picture are easier to start with
  unseen.sort((a, b) => a.part - b.part); // finish one part of a topic before opening the next
  const review = weak.slice(0, size - Math.min(keep, unseen.length));
  const chosen = [...review, ...unseen.slice(0, Math.min(fresh, size - review.length))];
  // Little left to learn here: finish with whatever you met longest ago or know least well.
  const rest = [...weak, ...shuffled(topic.words.filter(mastered)), ...(pace > EASY ? unseen : [])].filter((w) => !chosen.includes(w));
  return [...chosen, ...rest].slice(0, size);
}

const typesFor = (word, skill, pace) => (skill === 'reading'
  ? pace <= EASY || !met(word) ? ['reading'] : ['reading', 'typing'] // never type a word you have not seen
  : ['meaning', word.icon && 'picture', word.made?.type === 'gap' && 'gap'].filter(Boolean));

/** Shuffles so that the same kind of question rarely comes twice running, and typing does not come first. */
function mixed(list) {
  const cost = (l) => l.reduce((n, x, i) => n + (x.type === l[i - 1]?.type ? 3 : 0) + (x.type === l[i - 1]?.type && x.type === l[i - 2]?.type ? 20 : 0) + (x.type === 'typing' && i < 2 ? 2 : 0), 0);
  return Array.from({ length: 40 }, () => shuffled(list)).sort((a, b) => cost(a) - cost(b))[0];
}

export function buildLesson(topic, pace = paceOf(topic, TOPICS)) {
  const easy = pace <= EASY, words = chooseWords(topic, pace);
  const story = storyFor(topic, easy);
  const beginner = pace === 1;
  const used = {}, skills = { meaning: 0, reading: 0 }, LIMIT = pace === 1 ? 4 : 3;
  const ask = (word, only) => {
    const open = (only ? [only] : ['meaning', 'reading']).filter((s) => s === 'meaning' || hasKanji(word));
    open.sort((a, b) => canGrow(word, b) - canGrow(word, a) || level(word, a) - level(word, b) || skills[a] - skills[b]);
    // Aim at the weaker skill, unless that would mean too many of the same kind of exercise.
    const skill = open.find((s) => typesFor(word, s, pace).some((t) => (used[t] || 0) < LIMIT)) || open[0];
    const types = typesFor(word, skill, pace);
    types.sort((a, b) => (used[a] || 0) - (used[b] || 0) || (b === word.made?.type) - (a === word.made?.type));
    if (pace === 4 && skill === 'reading' && types.length > 1 && (used.typing || 0) < LIMIT) types.sort((a, b) => (b === 'typing') - (a === 'typing'));
    used[types[0]] = (used[types[0]] || 0) + 1; skills[skill] += 1;
    const ex = exercise(word, types[0], topic, easy);
    if (pace === 1 && ex.choices) { const wrong = ex.choices.filter((c) => !c.right).slice(0, 2); ex.choices = [ex.choices.find((c) => c.right), ...wrong]; }
    return ex;
  };
  if (!easy) return [...mixed(words.map((w) => ask(w))), story];
  // Gentler lessons show a word before asking about it, two at a time. First steps then asks for the readings too.
  const meet = (w) => (pace === 1 || total(w, ['meaning', 'reading']) === 0) && { type: 'meet', about: w, seen: met(w), word: w.jp, meaning: w.en, picture: w.icon, ref: w.ref, ...(w.easy || { text: w.text, english: w.english }) };
  const steps = [];
  let readings = []; // first steps: a word's reading comes a little after its meaning
  for (let i = 0; i < words.length; i += 2) {
    const two = words.slice(i, i + 2), asked = shuffled(two).map((w) => ask(w, beginner ? 'meaning' : undefined));
    steps.push(meet(two[0]), readings[0], two[1] && meet(two[1]), asked[0], readings[1], asked[1]);
    readings = beginner ? two.filter(hasKanji).map((w) => ask(w, 'reading')) : [];
  }
  return [...steps, ...readings, story].filter(Boolean);
}
