// The strip at the top of a lesson: who you are studying with, their order, and the points so far.
import { h, art } from './dom.js';
import { face } from './bean.js';
import { icon } from './icons.js';
import { lookOf } from './store.js';
import { coin } from './shop.js';
import { PER_DISH, bondWith } from './company.js';

/** Friendship hearts, filled and empty. */
export function hearts(guest) {
  const { hearts: n, of } = bondWith(guest.id);
  return h('span', { class: 'hearts', role: 'img', 'aria-label': `Friendship ${n} of ${of}` }, h('b', {}, '♥'.repeat(n)), '♥'.repeat(of - n));
}

export function trayStrip({ guest, tray }) {
  const pieces = h('div', { class: 'order' }), points = h('b', {}, String(tray.points));
  const purse = h('div', { class: 'so-far', 'aria-label': 'Points this lesson' }, coin(), points);
  const el = h('div', { class: 'tray' }, art(face(lookOf(guest))), pieces, purse);
  let love = hearts(guest);
  pieces.before(love);
  const draw = (full, fresh) => {
    const n = full ? PER_DISH : tray.filled;
    pieces.setAttribute('role', 'img');
    pieces.setAttribute('aria-label', `${n} of ${PER_DISH} towards their order`);
    pieces.replaceChildren(...Array.from({ length: PER_DISH }, (_, i) => h('span', { class: `piece${i < n ? ' in' : ''}${fresh && i === n - 1 ? ' fresh' : ''}` })), art(icon((full || tray.dish).icon)));
    pieces.classList.toggle('ready', Boolean(full));
  };
  draw();
  /** Show what an answer did. */
  const react = ({ gained, served, kind }) => {
    draw(served, kind !== 'wrong');
    const now = hearts(guest); love.replaceWith(now); love = now;
    if (!gained) return;
    points.textContent = String(tray.points);
    purse.append(h('span', { class: 'plus', 'aria-hidden': 'true' }, `+${gained}`));
  };
  return { el, react };
}
