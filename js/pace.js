// How demanding the next lesson in a topic should be, from 1 (first steps) to 4 (stretch).
// Every finished lesson moves it, and you can nudge it yourself on the finish page.
import { state, setPace } from './store.js';
import { keyOf, level } from './mastery.js';

export const PACES = {
  1: { name: 'First steps', size: 4, fresh: 3, keep: 0, about: 'Up to four words, each shown to you before any question. Furigana on.' },
  2: { name: 'Gentle', size: 5, fresh: 3, keep: 1, about: 'Up to five words. Unfamiliar ones are shown to you first. Furigana on.' },
  3: { name: 'Steady', size: 6, fresh: 5, keep: 2, about: 'Six words with full sentences. You type a reading or two yourself.' },
  4: { name: 'Stretch', size: 7, fresh: 6, keep: 3, about: 'Seven words with full sentences. Now and then you type the reading of a word you have met.' },
};
export const EASY = 2; // this pace and below get extra help
const clamp = (n) => Math.max(1, Math.min(4, n));

/** Steps up or down for a share of right answers. Around 60 to 85% right is where practice works best. */
export const shift = (share) => (share >= 0.85 ? 1 : share < 0.35 ? -2 : share < 0.6 ? -1 : 0);

/** The share you got right first time. An answer after a hint counts half. */
export const shareOf = (results) => results.reduce((n, r) => n + (r.right ? (r.hinted ? 0.5 : 1) : 0), 0) / (results.length || 1);

// Lessons finished before the app kept a pace: judge by the words practised in them.
function fromWords(topic) {
  const met = topic.words.filter((w) => state.words[keyOf(w)]);
  if (!met.length || !state.played[topic.id]) return 0;
  return clamp(3 + shift(met.filter((w) => level(w, 'meaning') + level(w, 'reading') > 0).length / met.length));
}

/** A new topic starts from how the others are going, leaning towards Steady while there is little to go on. */
export function paceOf(topic, topics = []) {
  const own = state.pace[topic.id] || fromWords(topic);
  if (own) return own;
  const known = topics.map((t) => state.pace[t.id] || fromWords(t)).filter(Boolean);
  return clamp(Math.round((3 + known.reduce((a, b) => a + b, 0)) / (known.length + 1)));
}

/** Call once when a lesson or matching game ends, with the pace it was built for. Returns that pace and the next one. */
export function settle(topic, results, kind, before) {
  let move = shift(shareOf(results));
  // Matching can be done partly by elimination, so it counts for less.
  if (kind !== 'full') move = move < 0 ? -1 : move > 0 && before <= EASY ? 1 : 0;
  const after = clamp(before + move);
  setPace(topic.id, after);
  return { before, after };
}
export function nudge(topic, from, by) { const to = clamp(from + by); setPace(topic.id, to); return to; }
