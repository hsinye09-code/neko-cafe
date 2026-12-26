// Café level, from every point you have ever earned by studying. Spending points never lowers it.
import { state } from './store.js';

const TITLES = [
  ['見習(みなら)い店員(てんいん)', 'Trainee'], ['一人前(いちにんまえ)の店員(てんいん)', 'Full member of staff'], ['お茶(ちゃ)の達人(たつじん)', 'Tea expert'],
  ['看板(かんばん)店員(てんいん)', 'Star of the café'], ['副(ふく)店長(てんちょう)', 'Assistant manager'], ['店長(てんちょう)', 'Manager'],
  ['名物(めいぶつ)店長(てんちょう)', 'Famous manager'], ['町(まち)の人気者(にんきもの)', 'Talk of the town'], ['猫(ねこ)の王様(おうさま)の友達(ともだち)', 'Friend of the cat king'],
  ['伝説(でんせつ)の店長(てんちょう)', 'Legendary manager'],
];
/** Points needed to reach a level: 0, 120, 300, 540, 840… */
export const needed = (level) => 30 * (level - 1) * (level + 2);
export const earned = () => Object.values(state.days).reduce((n, [points]) => n + points, 0);
export function levelAt(points = earned()) {
  let level = 1;
  while (points >= needed(level + 1)) level += 1;
  const from = needed(level), to = needed(level + 1), [jp, en] = TITLES[Math.min(level, TITLES.length) - 1];
  return { level, jp: `[${jp}]`.replace(/^\[(.*)\]$/, '$1'), en, percent: Math.floor(((points - from) / (to - from)) * 100), left: to - points };
}
export const LEVEL_GIFT = 30; // points given each time you go up
