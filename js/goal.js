// What you are saving for. You choose it in the shop; until then it is the next customer on the shop's list.
import { h, art } from './dom.js';
import { japanese } from './text.js';
import { bar } from './frame.js';
import { state, owns, buy } from './store.js';
import { coin, thumb } from './shop.js';
import { levelAt } from './level.js';
import { DISHES, GUESTS, CAFE } from '../data/shop.js';
import { VENUES } from '../data/venues.js';

const reachable = (i) => !(i.level > levelAt().level) && (!i.at || owns(i.at)); // dishes wait until their place is open
const nextIn = (list) => list.find((i) => !owns(i.id) && reachable(i));
export function goalItem() {
  const chosen = [...GUESTS, ...DISHES, ...CAFE, ...VENUES].find((i) => i.id === state.goal);
  return chosen && !owns(chosen.id) ? chosen : nextIn(GUESTS) || nextIn([...DISHES, ...CAFE, ...VENUES]);
}

/** Shown when a lesson ends: how close you are, or a button to have it now. */
export function goalCard({ lesson, onVisit }) {
  if (!goalItem()) return null;
  const box = h('section', { class: 'goal' });
  const draw = () => {
    const item = goalItem();
    if (!item) { box.remove(); return; }
    const guest = GUESTS.includes(item), left = item.price - state.points;
    const name = h('p', { class: 'goal-name' }, japanese(item.jp, { tappable: false, cls: 'show-rt' }), h('span', {}, item.en));
    if (left <= 0) {
      box.replaceChildren(art(thumb(item)), h('div', {}, name,
        h('button', { class: 'goal-get', type: 'button', onclick: () => { if (buy(item)) got(item, guest); } }, guest ? 'Invite' : VENUES.includes(item) ? 'Open' : 'Add', coin(), String(item.price))));
      return;
    }
    const lessons = Math.ceil(left / Math.max(lesson, 40));
    box.replaceChildren(art(thumb(item)), h('div', {}, name, bar(Math.floor((state.points / item.price) * 100), `${state.points} of ${item.price} points`),
      h('small', {}, `${left} more points, ${left <= 20 ? "almost there" : lessons === 1 ? "about one lesson" : `about ${lessons} lessons`}`)));
  };
  const got = (item, guest) => {
    const next = goalItem(), left = next && next.price - state.points;
    box.classList.add('got');
    box.replaceChildren(art(thumb(item)), h('div', {},
      h('p', { class: 'goal-name' }, h('b', {}, guest ? 'On the way to your café!' : VENUES.includes(item) ? 'Your new place is open!' : 'Added to your café!')),
      next && h('small', {}, left > 0 ? `Next: ${next.en}, ${left} more points` : `You can also afford: ${next.en}`),
      h('button', { class: 'goal-see', type: 'button', onclick: onVisit }, 'Go and see')));
  };
  draw();
  return box;
}
