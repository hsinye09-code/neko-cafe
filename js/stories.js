// Each topic has one or more stories. You get the next one you have not read, and each leaves a keepsake in the café.
import { state } from './store.js';
import { TOPICS } from '../data/topics.js';
import { KEEPSAKES } from '../data/keepsakes.js';

export const storyKey = (topic, i) => (i ? `${topic.id}-${i + 1}` : topic.id);
const readCount = (topic, i) => state.read[storyKey(topic, i)] || 0;

/** The story read least often, earliest first. A gentler telling is used where there is one. */
export function storyFor(topic, easy) {
  let at = 0;
  topic.stories.forEach((_, i) => { if (readCount(topic, i) < readCount(topic, at)) at = i; });
  const story = (easy && at === 0 && topic.easyStory) || topic.stories[at];
  return { ...story, topic: topic.id, key: storyKey(topic, at) };
}
export const hasUnread = (topic) => topic.stories.some((_, i) => !readCount(topic, i));

/** Everything a story can leave behind, in the order of the topic list. */
export const KEEPS = TOPICS.flatMap((topic) => topic.stories.map((story, i) => {
  const key = storyKey(topic, i), [jp, en, icon] = story.keep || KEEPSAKES[key] || [];
  return { id: `keep-${key}`, key, jp, en, icon, title: story.title, topic: topic.name };
}));
export const hasKeep = (keep) => Boolean(state.read[keep.key]);
export const SHELF = 8; // how many fit on the café shelves
/** The ones on show: switched on, newest story first. */
export function shelf() {
  const order = Object.keys(state.read);
  return KEEPS.filter((k) => hasKeep(k) && !state.off.includes(k.id)).sort((a, b) => order.indexOf(b.key) - order.indexOf(a.key)).slice(0, SHELF);
}
