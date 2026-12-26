// A compact way to write lessons. One word per line:
//   word ; meaning ; sentence with *[target] ; translation ; three wrong readings ; picture
// Words outside brackets may carry their reading directly, as in 夜(よる). Anything harder gets [word|meaning].
import { w } from './word.js';

const JP = /[ぁ-んァ-ン一-龯]/;
export const pack = (text) => text.trim().split('\n').map((row) => {
  const [jp, en, sentence, english, wrong, icon, also] = row.split(';').map((x) => x.trim());
  return w(`[${jp}]`, en, sentence, english, wrong, icon || undefined, also);
});

/** ask: [question, right answer, wrong, wrong, wrong, explanation]. keep: [Japanese, English, picture] left behind in the café. */
export const ask = ([prompt, right, a, b, c, english]) => ({ prompt, english, choices: [right, a, b, c].map((x, i) => ({ [JP.test(x) ? 'jp' : 'en']: x, right: i === 0 })) });
export const tale = (art, title, paragraphs, questions, keep) => ({ type: 'story', art, title, paragraphs, questions: questions.map(ask), keep });
/** A Bible passage. Verses are [reference, exact text, plain English meaning]. */
export const passage = (art, title, verses, questions, keep) => ({ type: 'story', art, title, verses: verses.map(([ref, text, english]) => ({ ref, text, english })), questions: questions.map(ask), keep });
