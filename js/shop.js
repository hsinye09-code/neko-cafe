// The shop: spend points on dishes, customers and the café, and switch things on or off.
import { h, art } from './dom.js';
import { japanese } from './text.js';
import { icon } from './icons.js';
import { portrait } from './bean.js';
import { FURNITURE } from './room.js';
import { state, owns, active, buy, toggle, lookOf, changeOutfit, setChoice, moveTo } from './store.js';
import { GUESTS, CAFE, MAGIC } from '../data/shop.js';
import { VENUES } from '../data/venues.js';
import { here, has, dishesAt } from './place.js';
import { homesOf, localsOf } from '../data/homes.js';
import { shopfront } from './looks.js';
import { levelAt } from './level.js';
import { KEEPS, hasKeep, SHELF } from './stories.js';

const TABS = [
  { id: 'places', name: 'Places', items: VENUES, about: 'Each place has its own room, menu and staff. Your customers and decorations come too.' },
  { id: 'dishes', name: 'Menu', get items() { return dishesAt(here()); }, min: 'Keep at least one dish on the menu.' },
  { id: 'guests', name: 'Customers', items: GUESTS, min: 'Keep at least one kind of customer.' },
  { id: 'cafe', name: 'Café', items: CAFE },
  { id: 'magic', name: 'Magic', items: MAGIC, about: 'Free surprises that drop by now and then. More arrive as your café level goes up.' },
  { id: 'keeps', name: 'Keepsakes', items: KEEPS },
];
const line = 'stroke="#4B3A40" stroke-width="2.4" stroke-linejoin="round"';
const SPECIAL = {
  lantern: `<g transform="translate(0 -46) scale(1.7)"><path d="M0-22V-14M-5-14H5M-5 16H5" stroke="#4B3A40" stroke-width="3.5"/><ellipse cy="1" rx="15" ry="16" fill="#EF7B6E" ${line}/><path d="M-14-4Q0 0 14-4M-14 6Q0 10 14 6" stroke="#4B3A40" stroke-width="1.200" fill="none" opacity=".5"/></g>`,
  carpet: `<path d="M-46-34L8-66L46-42L-8-8Z" fill="#D9574B" ${line}/><path d="M-36-34L8-59L36-42L-8-16Z" fill="none" stroke="#F2C94F" stroke-width="3"/>`,
  star: `<g transform="translate(0 -46) scale(2.4)">${FURNITURE.star}</g>`,
  table: `<g transform="translate(0 -32) scale(1.3)">${FURNITURE.table}</g>`,
};
/** The picture of anything in the shop, as markup. */
export const thumb = (item) => VENUES.includes(item) ? shopfront(item) : item.icon ? icon(item.icon)
  : lookOf(item) ? portrait(lookOf(item))
    : `<svg class="thumb" viewBox="-50 -100 100 112" aria-hidden="true">${SPECIAL[item.art] || FURNITURE[item.art]}</svg>`;

export const coin = () => art('<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#F2B73F" stroke="#8A5A12" stroke-width="2"/><g fill="#8A5A12"><ellipse cx="12" cy="15" rx="4" ry="3.200"/><circle cx="7" cy="11" r="1.700"/><circle cx="10.200" cy="8" r="1.800"/><circle cx="13.800" cy="8" r="1.800"/><circle cx="17" cy="11" r="1.700"/></g></svg>');

let tab = 'dishes';
export const openTab = (id) => { tab = id; };

/** The shop, as a panel that sits over the café and above the navigation bar. */
/** Who feels at home where, by the short name in brackets if there is one. */
const short = (item) => item.en.match(/\((.+)\)/)?.[1] || item.en;
const locals = (place) => { const who = localsOf(place).map((id) => short(GUESTS.find((g) => g.id === id))); return who.length > 0 && h('small', { class: 'at-home' }, `At home here: ${who.join(', ')}`); };
const homes = (guest) => { const where = homesOf(guest).map((id) => short(VENUES.find((v) => v.id === id))); return where.length > 0 && h('small', { class: 'at-home' }, `At home in ${where.join(' and ')}`); };

export function shopPanel({ onClose }) {
  const panel = h('section', { class: 'shop', 'aria-label': 'Shop', onkeydown: (e) => { if (e.key === 'Escape') onClose(); } });
  const note = h('p', { class: 'shop-note', role: 'status' });
  const say = (text) => { note.textContent = text; };

  /** Magic and keepsakes are never bought: you have them once you reach a level or finish a story. */
  const freebie = (item, group) => {
    const keep = group.id === 'keeps', have = keep || levelAt().level >= item.level, on = have && !state.off.includes(item.id);
    return h('li', { class: have ? (on ? 'have' : 'have off') : 'want', 'data-id': item.id }, art(icon(item.icon)),
      h('div', { class: 'item-name' }, japanese(item.jp, { tappable: false, cls: 'show-rt' }), h('span', {}, item.en), keep && h('small', {}, `From a story in ${item.topic}`)),
      have ? h('button', { class: 'switch', type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': `Show ${item.en}`, onclick: () => { toggle(item.id); draw(item.id); } }, h('span', {}, on ? 'On' : 'Off')) : h('span', { class: 'at-level' }, `Level ${item.level}`));
  };

  /** A place to open: buy it, or go there. */
  const placeCard = (item) => {
    const short = item.price - state.points, now = here() === item, mine = has(item), locked = !mine && item.level > levelAt().level;
    const go = (label, act, extra) => h('button', { class: mine ? 'price go' : 'price', type: 'button', onclick: act, ...extra }, label, !mine && String(item.price));
    const action = now ? h('span', { class: 'at-level' }, 'You are here') : locked ? h('span', { class: 'at-level' }, `Level ${item.level}`)
      : mine ? go('Go', () => { moveTo(item.id); onClose(); }, { 'aria-label': `Go to ${item.en}` })
        : go(coin(), () => { if (buy(item)) onClose(); else say(`You need ${short} more points. Finish a lesson to earn them.`); }, { 'aria-disabled': String(short > 0), 'aria-label': `Open ${item.en} for ${item.price} points` });
    const saving = !mine && !locked && short > 0 && h('button', { class: 'outfit wish', type: 'button', 'aria-pressed': String(state.goal === item.id), onclick: () => { setChoice('goal', item.id); say(`Saving up for: ${item.en}`); draw(item.id, '.wish'); } }, state.goal === item.id ? 'Saving for this' : 'Save up for this');
    return h('li', { class: mine ? 'have' : 'want', 'data-id': item.id }, art(shopfront(item)),
      h('div', { class: 'item-name' }, japanese(item.jp, { tappable: false, cls: 'show-rt' }), h('span', {}, item.en), h('small', {}, item.about), locals(item.id), saving), action);
  };

  const card = (item, group) => {
    if (group.id === 'places') return placeCard(item);
    if (group.id === 'magic' || group.id === 'keeps') return freebie(item, group);
    const have = owns(item.id), on = active(item.id), short = item.price - state.points;
    const name = japanese(item.jp, { tappable: false, cls: 'show-rt' });
    const locked = !have && item.level > levelAt().level;
    let action;
    if (locked) action = h('span', { class: 'at-level' }, `Level ${item.level}`);
    else if (have) {
      action = h('button', {
        class: 'switch', type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': `Show ${item.en}`,
        onclick: () => {
          if (on && group.min && group.items.filter((x) => active(x.id)).length === 1) { say(group.min); return; }
          toggle(item.id); say(''); draw(item.id);
        },
      }, h('span', {}, on ? 'On' : 'Off'));
    } else {
      action = h('button', {
        class: 'price', type: 'button', 'aria-disabled': String(short > 0), 'aria-label': `Add ${item.en} for ${item.price} points`,
        onclick: () => {
          if (!buy(item)) { say(`You need ${short} more points. Finish a lesson to earn them.`); return; }
          say(group.id === 'guests' ? `${item.en} is on the way.` : `${item.en} added.`); draw(item.id);
        },
      }, coin(), String(item.price));
    }
    const saving = !have && !locked && short > 0 && h('button', { class: 'outfit wish', type: 'button', 'aria-pressed': String(state.goal === item.id), onclick: () => { setChoice('goal', item.id); say(`Saving up for: ${item.en}`); draw(item.id, '.wish'); } },
      state.goal === item.id ? 'Saving for this' : 'Save up for this');
    const outfit = item.looks && h('button', { class: 'outfit', type: 'button', 'aria-label': `Change outfit for ${item.en}`, onclick: () => { changeOutfit(item); draw(item.id, '.outfit'); } },
      `Swap outfit (${item.looks.indexOf(lookOf(item)) + 1} of ${item.looks.length})`);
    return h('li', { class: have ? (on ? 'have' : 'have off') : 'want', 'data-id': item.id }, art(thumb(item)), h('div', { class: 'item-name' }, name, h('span', {}, item.en), group.id === 'guests' && homes(item.id), outfit, saving), action);
  };

  const draw = (focusId, part = '.price, .switch') => {
    const group = TABS.find((t) => t.id === tab);
    const scroll = panel.querySelector('.items')?.scrollTop || 0;
    const items = group.id === 'keeps' ? group.items.filter(hasKeep) : group.items, now = levelAt();
    const about = group.id === 'keeps' ? (items.length ? `${items.length} of ${KEEPS.length} found. The newest ${SHELF} that are switched on stand on the shelves by the door.` : 'Finish a story and something from it will turn up on the shelves by the door.')
      : group.id === 'dishes' && here().id !== 'cafe' ? `On the menu at: ${here().en}.` : group.about || (items.some((i) => i.level > now.level) ? `Your café is level ${now.level}. Some things arrive at higher levels.` : '');
    panel.replaceChildren(
      h('header', {},
        h('h2', {}, 'Shop'),
        h('button', { class: 'close', type: 'button', 'aria-label': 'Close shop', onclick: onClose }, '×')),
      h('div', { class: 'tabs', role: 'tablist' }, TABS.map((t) => h('button', {
        type: 'button', role: 'tab', 'aria-selected': String(t.id === tab), onclick: () => { tab = t.id; say(''); draw(); panel.querySelector('.items').scrollTop = 0; },
      }, t.name))),
      note, about && h('p', { class: 'shop-about' }, about),
      h('ul', { class: 'items' }, items.map((i) => card(i, group))));
    panel.querySelector('.items').scrollTop = scroll;
    if (focusId) panel.querySelector(`[data-id="${focusId}"] :is(${part})`)?.focus({ preventScroll: true });
  };
  draw();
  return panel;
}
