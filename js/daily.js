// Three small requests a day. They change each morning, and nothing is lost if you leave them.
import { state, dayKey, setChoice, gift } from './store.js';

export const REWARD = 15;
const REQUESTS = [
  { id: 'lesson', of: 1, jp: '今日(きょう)の一回(いっかい)', en: 'Finish any lesson or game' },
  { id: 'story', of: 1, jp: '本(ほん)の時間(じかん)', en: 'Read a story to the end' },
  { id: 'match', of: 1, jp: '仲間(なかま)[探(さが)し]', en: 'Play a matching game' },
  { id: 'dish', of: 3, jp: '注文(ちゅうもん)、三(さん)[皿(さら)]', en: 'Serve 3 dishes while studying' },
  { id: 'fresh', of: 3, jp: '新(あたら)しい言葉(ことば)', en: 'Meet 3 new words' },
  { id: 'reading', of: 4, jp: '漢字(かんじ)の達人(たつじん)', en: 'Get 4 kanji readings right' },
  { id: 'meaning', of: 5, jp: '意味(いみ)の名人(めいじん)', en: 'Get 5 meanings right' },
  { id: 'fixed', of: 1, jp: '[七転(ななころ)び八起(やお)き]', en: 'Put right a word you missed' },
];
const pickFor = (day) => {
  let seed = [...day].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const next = () => { seed = (seed * 1103515245 + 12345) >>> 0; return seed / 2 ** 32; };
  const rest = REQUESTS.slice(1).map((r) => [next(), r]).sort((a, b) => a[0] - b[0]).slice(0, 2).map((x) => x[1]);
  return [REQUESTS[0], ...rest]; // the first is always the easiest
};
const today = () => (state.today.day === dayKey() ? state.today : { day: dayKey(), did: {} });

export const requests = () => { const { did } = today(); return pickFor(dayKey()).map((r) => ({ ...r, did: Math.min(r.of, did[r.id] || 0), done: (did[r.id] || 0) >= r.of })); };

/** Count what a finished lesson did. Returns the requests it completed; their points are already added. */
export function countToday(did) {
  const before = requests(), now = today(), sum = { ...now.did };
  for (const [k, n] of Object.entries(did)) if (n) sum[k] = (sum[k] || 0) + n;
  setChoice('today', { day: now.day, did: sum });
  const done = requests().filter((r, i) => r.done && !before[i].done);
  if (done.length) gift(done.length * REWARD);
  return done;
}
