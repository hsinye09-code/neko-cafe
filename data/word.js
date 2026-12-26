// Helpers for writing vocabulary. Each word has a sentence with the word marked by *[...].
// w(word, meaning, sentence, translation, wrong readings, picture, other accepted readings)
const strip = (jp) => jp.replace(/\|[^\]]*\]/g, ']');

export function w(jp, en, text, english, wrong = '', icon, also) {
  return { jp, en, text: text.replace(/\*\[([^\]|]+)\]/, `*[$1|${en}]`), english, wrong: wrong ? wrong.split(',') : [], icon, also: also ? [also] : [] };
}

/** Words that already have a hand-written exercise. wrong lists believable but incorrect readings. */
export function from(lesson, wrong) {
  return lesson.filter((ex) => ex.word).map((ex) => {
    const jp = ex.key || strip(ex.word);
    const plain = jp.replace(/\([^)]*\)|[[\]]/g, '');
    const own = ex.type === 'reading' ? ex.choices.filter((c) => !c.right).map((c) => c.jp) : (wrong[plain] || '').split(',').filter(Boolean);
    return { jp, en: ex.short || ex.meaning, text: ex.text, english: ex.english, wrong: own, icon: ex.type === 'picture' ? ex.choices.find((c) => c.right).icon : undefined, also: [], made: ex };
  });
}

/** Adds an easier sentence to each word, used while a topic still feels hard. The highlighted word keeps the same form. */
export function gentle(words, easy) {
  for (const word of words) {
    const [text, english] = easy[word.jp.replace(/\([^)]*\)|[[\]]/g, '')] || [];
    if (text) word.easy = { text: text.replace(/\*\[([^\]|]+)\]/, `*[$1|${word.en}]`), english };
  }
  return words;
}
