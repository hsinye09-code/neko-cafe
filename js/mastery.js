// How well you know each word. Meaning and reading each climb from 0 to 3.
// The last step only counts on a later day, so 100% means it has stuck.
import { state, setWord, dayKey } from './store.js';
import { plain } from './text.js';

export const TOP = 3;
const M = 0, R = 1;
export const keyOf = (word) => (word.key ||= plain(word.jp));
export const hasKanji = (word) => word.jp.includes('(');
const levels = (word) => state.words[keyOf(word)] || [0, 0, '', ''];
export const level = (word, skill) => levels(word)[skill === 'reading' ? R : M];

/** Can this skill still go up today? */
export function canGrow(word, skill) {
  const s = skill === 'reading' ? R : M, now = levels(word);
  return now[s] < TOP - 1 || (now[s] === TOP - 1 && now[s + 2] !== dayKey());
}

const REVIEW_AFTER = 14; // days before a mastered word comes back for a check
export function due(word, skill) {
  const s = skill === 'reading' ? R : M, now = levels(word);
  return now[s] === TOP && (Date.now() - Date.parse(now[s + 2])) / 864e5 >= REVIEW_AFTER;
}

/** knew: right without help the first time you ever saw it, so it starts a step higher. */
export function score(word, skill, { right, hinted, knew }) {
  const s = skill === 'reading' ? R : M, next = [...levels(word)];
  if (!right) next[s] = Math.max(0, next[s] - 1);
  else if (!hinted && canGrow(word, skill)) { next[s] = Math.max(next[s] + 1, knew ? TOP - 1 : 0); next[s + 2] = dayKey(); }
  else if (!hinted && next[s] === TOP) next[s + 2] = dayKey(); // still remembered: start the wait again
  setWord(keyOf(word), next);
}

/** Practised at least once, whether or not it went well. */
export const met = (word) => Boolean(state.words[keyOf(word)]);
const most = (word) => (hasKanji(word) ? 2 : 1) * TOP;
const sum = (word) => level(word, 'meaning') + (hasKanji(word) ? level(word, 'reading') : 0);
export const mastered = (word) => sum(word) === most(word);

export function progress(words) {
  const got = words.reduce((n, w) => n + sum(w), 0), all = words.reduce((n, w) => n + most(w), 0);
  return { percent: Math.floor((got / all) * 100), mastered: words.filter(mastered).length, started: words.filter((w) => sum(w) > 0).length, met: words.filter(met).length, total: words.length };
}

export const total = (word, skills) => skills.reduce((n, s) => n + level(word, s), 0);
/** The words most worth practising: ones that can still grow today or are due a check, weakest first, with a little shuffle. familiarFirst puts words you have already met ahead of new ones. */
export function pick(words, count, skills, familiarFirst = false) {
  return words.map((w) => [skills.some((s) => canGrow(w, s) || due(w, s)) ? 0 : 100, total(w, skills) + (familiarFirst && !met(w) ? 3 : 0) + Math.random() * 1.5, w])
    .sort((a, b) => a[0] + a[1] - b[0] - b[1]).slice(0, count).map((x) => x[2]);
}
