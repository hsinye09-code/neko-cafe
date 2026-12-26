// The strip at the top of a lesson: who you are studying with, their order, and the points so far.
import { h, art } from './dom.js';
import { face } from './bean.js';
import { icon } from './icons.js';
import { lookOf } from './store.js';
import { coin } from './shop.js';
import { PER_DISH, bondWith } from './company.js';
import { japanese } from './text.js';
import { speakHere } from './voice.js';
import { answerSound } from './sound.js';

/** Friendship hearts, filled and empty. */
export function hearts(guest) {
  const { hearts: n, of } = bondWith(guest.id);
  return h('span', { class: 'hearts', role: 'img', 'aria-label': `Friendship ${n} of ${of}` }, h('b', {}, '♥'.repeat(n)), '♥'.repeat(of - n));
}

/** The customer beside a speech bubble. Everything in the bubble is theirs; nothing about the question goes in it. */
export function catSays(reply, { tappable = true, cls = '' } = {}) {
  return h('div', { class: `cat-says${reply.told ? ' told' : ''} ${cls}` },
    h('div', { class: 'guest' }, art(face(reply.look)), reply.served && art(icon(reply.served.icon))),
    h('div', { class: 'bubble' }, reply.told && h('small', { class: 'served-note' }, '♥ You are closer friends now'),
      h('p', {}, japanese(reply.jp, { tappable, cls: 'show-rt' }), speakHere(reply.jp, 'Read what they said aloud')),
      reply.told ? h('small', {}, reply.en) : reply.served && h('small', { class: 'served-note' }, 'Order served! +5')));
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
    answerSound({ served, kind });
    draw(served, kind !== 'wrong');
    const now = hearts(guest); love.replaceWith(now); love = now;
    if (!gained) return;
    points.textContent = String(tray.points);
    purse.append(h('span', { class: 'plus', 'aria-hidden': 'true' }, `+${gained}`));
  };
  return { el, react };
}
