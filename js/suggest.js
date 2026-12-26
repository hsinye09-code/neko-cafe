// Three topics picked for you, each with its reason. Leans away from anything you recently left half-way.
import { state } from './store.js';
import { met, mastered, due, progress } from './mastery.js';
import { hasUnread } from './stories.js';
import { GROUPS, TOPICS } from '../data/topics.js';

const played = (g) => g.topics.reduce((n, t) => n + (state.played[t.id] || 0), 0);
const groupOf = (t) => GROUPS.find((g) => g.topics.includes(t));
const waiting = (t) => t.words.filter((w) => met(w) && (!mastered(w) || due(w, 'meaning') || due(w, 'reading'))).length;
const best = (list, score) => list.map((t) => [score(t) + Math.random() * 0.8 - (state.left[t.id] || 0) * 3, t]).sort((a, b) => b[0] - a[0])[0]?.[1];
const plenty = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export function suggestions(except) {
  const picked = [], open = () => TOPICS.filter((t) => t !== except && !picked.some((p) => p.topic === t) && (state.left[t.id] || 0) < 2);
  const add = (topic, why) => { if (topic) picked.push({ topic, why }); };

  const review = best(open().filter((t) => waiting(t) >= 3), (t) => waiting(t) / 3 + (hasUnread(t) ? 1 : 0));
  if (review) add(review, `${plenty(waiting(review), 'word is', 'words are')} ready to come back`);

  const groups = [...GROUPS].sort((a, b) => played(b) - played(a)), top = groups[0];
  if (played(top)) add(best(open().filter((t) => top.topics.includes(t) && hasUnread(t)), (t) => -(state.played[t.id] || 0)), `A new story. You often choose ${top.name}`);

  // The trip to Kyushu gets a place about half the time.
  const trip = GROUPS.find((g) => g.name.includes('Kyushu'));
  if (trip && top !== trip && Math.random() < 0.5) add(best(open().filter((t) => trip.topics.includes(t) && hasUnread(t)), (t) => -(state.played[t.id] || 0)), 'For your Kyushu trip');

  // Something from a corner you have not explored much, but not always the same one.
  const quiet = groups.filter((g) => g !== top || !played(top)).filter((g) => played(g) === played(groups.at(-1)));
  const fresh = open().filter((t) => quiet.includes(groupOf(t)) && hasUnread(t));
  if (picked.length < 3) add(best(fresh, () => 0), 'Something different');
  while (picked.length < 3) { const more = best(open(), (t) => (hasUnread(t) ? 2 : 0) - (state.played[t.id] || 0)); if (!more) break; add(more, hasUnread(more) ? 'A story you have not read' : 'Good for a refresher'); }
  return picked;
}

/** One topic to go on to after a lesson: unread, near the one just done or like the ones you play most. */
export function nextStory(topic) {
  const list = GROUPS.flatMap((g) => g.topics.filter((t) => t !== topic).map((t) => {
    const near = g.topics.includes(topic) ? 2 : 0, taste = Math.min(1.5, played(g) * 0.5);
    const change = t.stories[0].verses && !played(g) ? -0.8 : 0; // a Bible passage right after a game is a big jump, so only now and then
    return [(hasUnread(t) ? 0 : -5) + near + taste + change - (state.left[t.id] || 0) * 2 + Math.random() * 1.2, t];
  }));
  return list.sort((a, b) => b[0] - a[0])[0][1];
}
export const groupProgress = (g) => progress(g.topics.flatMap((t) => t.words));
