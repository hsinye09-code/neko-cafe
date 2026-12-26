// The meaning of any word in the app. Lessons explain a word once; everywhere else it is looked up here.
// Words are remembered with their reading, because 上(うえ) and 上(のぼ) are different words.
import { MEANINGS } from '../data/meanings.js';

let all;
const sources = [];
/** Lesson files hand over their text, which is only read if a meaning is ever needed. */
export function learnFrom(fn) { sources.push(fn); all = undefined; }

const GLOSSED = /\[([^\]|]+)\|([^\]]+)\]/g;
function build() {
  all = new Map();
  const add = (jp, en) => { if (/\(/.test(jp) && !all.has(jp)) all.set(jp, en); };
  for (const entry of MEANINGS.trim().split(/\s*[;\n]\s*/)) { const [jp, en] = entry.split(':'); if (en) add(jp.trim(), en.trim()); }
  const read = sources.map((fn) => fn());
  for (const { words = [] } of read) for (const w of words) add(w.jp.replace(/[[\]*]/g, ''), w.en);
  for (const { texts = [] } of read) for (const text of texts) for (const [, jp, en] of text.matchAll(GLOSSED)) add(jp, en);
}
/** jp includes the reading, as in 夜(よる). */
export function meaningOf(jp) {
  if (!all) build();
  return all.get(jp) || '';
}
