// The page after a lesson: what you earned, what it brings closer, and an easy next step or an easy stop.
import { h, art } from './dom.js';
import { japanese } from './text.js';
import { requestCard } from './today.js';
import { countToday } from './daily.js';
import { levelAt, LEVEL_GIFT } from './level.js';
import { nextStory } from './suggest.js';
import { storyFor, KEEPS } from './stories.js';
import { icon } from './icons.js';
import { portrait } from './bean.js';
import { show, bar } from './frame.js';
import { tabBar } from './nav.js';
import { state, finishLesson, lookOf, gift } from './store.js';
import { coin } from './shop.js';
import { goalCard } from './goal.js';
import { met, progress } from './mastery.js';
import { PACES, EASY, paceOf, settle, nudge } from './pace.js';
import { bondWith } from './company.js';
import { hearts } from './tray.js';
import { TOPICS } from '../data/topics.js';
import { DISHES, CAFE, MAGIC } from '../data/shop.js';
import { VENUES } from '../data/venues.js';

/** A word asked about twice is listed once, by its weaker answer. */
function oncePerWord(results) {
  const rank = (r) => (!r.right ? 0 : r.hinted ? 1 : 2), seen = new Map();
  for (const r of results) if (!seen.has(r.word) || rank(r) < rank(seen.get(r.word))) seen.set(r.word, r);
  return [...seen.values()];
}

/** What the next lesson will be like, and a way to disagree. */
function nextTime(topic, { before, after }) {
  const box = h('section', { class: 'next-time' });
  const draw = (now, note) => box.replaceChildren(
    h('p', {}, h('b', {}, `Next ${topic.name} lesson: ${PACES[now].name}`)), h('p', {}, note), h('p', {}, PACES[now].about),
    h('div', { class: 'chips', role: 'group', 'aria-label': 'How did that feel?' }, h('span', {}, 'How did that feel?'),
      [['Too hard', -1], ['Too easy', 1]].map(([name, by]) => h('button', {
        type: 'button', onclick: () => { const to = nudge(topic, after, by); draw(to, to === after ? `This is already the ${by < 0 ? 'gentlest' : 'hardest'} level.` : by < 0 ? 'Made gentler.' : 'Made harder.'); box.querySelector('button').focus({ preventScroll: true }); },
      }, name))));
  draw(after, after < before ? 'A step gentler, because that one was tough. The words you missed come first.' : after > before ? 'A step up, because that went well.' : 'Staying at the level you just did.');
  return box;
}

/** Cherry petals for a perfect round. */
const petals = () => art(`<svg class="petals" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<ellipse class="p${i % 4}" cx="${(i * 37 + 5) % 100}" cy="-4" rx="1.700" ry="1" fill="${i % 3 ? '#F29CA8' : '#FFDC85'}"/>`).join('')}</svg>`);

const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Something from the story, now on the shelf by the café door. */
function keepsake(first) {
  const key = first.find((r) => r.story)?.key, keep = key && state.read[key] === 1 && KEEPS.find((k) => k.key === key);
  return keep && h('section', { class: 'found' }, art(icon(keep.icon)), h('div', {}, h('small', {}, 'Left behind by the story'), h('p', {}, japanese(keep.jp, { cls: 'show-rt' })), h('span', {}, `${keep.en}. It is on the shelf in your café.`)));
}

/** Going up a level: what it brings. */
function levelUp(before, now) {
  if (now.level === before.level) return null;
  const fresh = [...DISHES, ...CAFE, ...MAGIC, ...VENUES].filter((i) => i.level > before.level && i.level <= now.level);
  return h('section', { class: 'level-up' }, h('p', {}, h('b', {}, `Your café is now level ${now.level}!`)), h('p', {}, japanese(now.jp, { cls: 'show-rt' }), h('span', {}, ` ${now.en}`)),
    h('p', { class: 'gift' }, coin(), `+${LEVEL_GIFT * (now.level - before.level)} as a present`),
    fresh.length > 0 && h('div', { class: 'unlocked' }, h('small', {}, 'New in the shop'), h('ul', {}, fresh.map((i) => h('li', {}, i.icon && art(icon(i.icon)), i.en)))));
}

/** knew: how many of the topic's words you had met before. company: who studied with you. */
export function finishPage({ topic, results, knew, kind, pace, company, onStart, onCafe }) {
  const full = kind === 'full', first = results.filter((r) => !r.retry);
  const words = oncePerWord(first.filter((r) => r.word)), tale = first.filter((r) => r.story);
  const perfect = results.every((r) => r.right && !r.hinted), { tray, rates, guest } = company;
  const earned = tray.points + rates.finish + (perfect ? rates.perfect : 0);
  const paces = settle(topic, first, kind, pace);
  const was = levelAt();
  finishLesson(topic.id, earned);

  const now = progress(topic.words), fresh = topic.words.filter(met).length - knew;
  const fixed = results.filter((r) => r.retry && r.right).length, clean = words.filter((r) => r.right && !r.hinted).length;
  const right = (skill) => first.filter((r) => r.right && !r.hinted && r.skill === skill).length;
  const granted = countToday({ lesson: 1, story: tale.length ? 1 : 0, match: full ? 0 : 1, dish: tray.served, fresh, reading: right('reading'), meaning: right('meaning'), fixed });
  let reached = levelAt(), paid = was.level;
  while (reached.level > paid) { gift(LEVEL_GIFT * (reached.level - paid)); paid = reached.level; reached = levelAt(); } // a present can itself tip you over
  const wins = [
    fresh > 0 && `${count(fresh, 'new word')} met`,
    fixed > 0 && `${count(fixed, 'missed word')} put right`,
    clean > 0 && `${clean} of ${words.length} words right first time`,
    tale.length > 0 && tale.every((r) => r.right) && 'You understood the whole story',
  ].filter(Boolean).slice(0, 4);

  const other = nextStory(topic), story = storyFor(other, paceOf(other, TOPICS) <= EASY);
  const again = paces.after < paces.before ? ['Same words again', kind] : full ? ['Quick game, 1 min', 'words'] : ['Same topic again', kind];
  const onward = h('button', { class: 'primary next-story', type: 'button', onclick: () => onStart(other, kind) },
    h('span', {}, `Next: ${other.name}`), full && h('small', {}, story.verses ? 'Bible passage: ' : 'Story: ', japanese(story.title, { tappable: false, cls: 'show-rt' })));
  const bond = bondWith(guest.id);
  const friend = h('section', { class: 'friend' }, h('p', {}, h('b', {}, guest.en), hearts(guest)),
    tray.told ? h('p', { class: 'told' }, japanese(tray.told[0], { cls: 'show-rt' }), h('span', { class: 'english' }, tray.told[1]))
      : bond.left > 0 && h('small', {}, `${count(bond.left, 'more dish', 'more dishes')} until they tell you something new. Three right answers make a dish.`));
  const label = (r) => (!r.right ? 'Practise again' : r.hinted ? 'Right, with a hint' : 'Got it');

  show(h('div', { class: `summary${perfect ? ' perfect' : ''}` }, perfect && petals(),
    h('div', { class: 'cheer' }, art(portrait({ ...lookOf(guest), eyes: 'happy' })), h('div', {}, h('h1', {}, perfect ? japanese('[満点(まんてん)|full marks]！', { cls: 'show-rt' }) : japanese('ごちそうさま！')),
    h('p', { class: 'earned' }, coin(), `+${earned} points`),
      h('p', { class: 'served-total' }, `${tray.points - tray.extra} from answers${tray.extra ? `, ${tray.extra} for the last order` : ''}, ${rates.finish} for finishing${perfect ? `, ${rates.perfect} for a perfect round` : ''}`))),
    levelUp(was, reached), keepsake(first),
    friend,
    goalCard({ lesson: earned, onVisit: onCafe }),
    h('div', { class: 'onward' }, onward, h('div', { class: 'either' }, h('button', { class: 'second', type: 'button', onclick: () => onStart(topic, again[1]) }, again[0]), h('button', { class: 'second', type: 'button', onclick: onCafe }, 'Enough for now'))),
    requestCard(granted),
    h('section', { class: 'topic-result' }, bar(now.percent, `${now.percent}% learned`, (now.met / now.total) * 100),
      h('small', {}, `${now.met} of ${now.total} ${topic.name} words met${now.mastered ? `, ${now.mastered} mastered` : ''}`),
      h('ul', { class: 'wins' }, wins.map((w) => h('li', {}, w)))),
    h('ul', { class: 'words' }, words.map((r) =>
      h('li', { class: !r.right ? 'again' : r.hinted ? 'hint' : 'ok' },
        japanese(r.word, { tappable: false, cls: 'show-rt' }), h('span', { class: 'en' }, r.meaning), h('span', { class: 'state' }, label(r))))),
    nextTime(topic, paces)), tabBar());
}
