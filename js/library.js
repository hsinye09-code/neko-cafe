// All the Japanese in the app, for looking up meanings and for the checks page.
import { TOPICS } from '../data/topics.js';
import { learnFrom } from './glossary.js';

const storyTexts = (s) => [s.title, ...(s.paragraphs || s.verses.map((v) => v.text)), ...s.questions.flatMap((q) => [q.prompt, ...q.choices.map((c) => c.jp).filter(Boolean)]), ...(s.keep ? [s.keep[0]] : [])];
export const topicTexts = (t) => [...t.words.flatMap((w) => [w.text, w.easy?.text].filter(Boolean)), ...[...t.stories, t.easyStory].filter(Boolean).flatMap(storyTexts)];
learnFrom(() => ({ words: TOPICS.flatMap((t) => t.words), texts: TOPICS.flatMap(topicTexts) }));
