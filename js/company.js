// One of your customers keeps you company through a lesson. Every third right answer brings them a dish.
import { state, active, lookOf, serveDish } from './store.js';
import { GUESTS } from '../data/shop.js';
import { menuHere } from './place.js';
import { REACTIONS, OWN } from '../data/reactions.js';
import { STEPS, BONDS } from '../data/bonds.js';

const any = (list) => list[Math.floor(Math.random() * list.length)];
export const PER_DISH = 3;
export const POINTS = { right: 10, hinted: 7, wrong: 3, fixed: 5, dare: 5, dish: 5, finish: 20, perfect: 30 };
export const MATCH_POINTS = { right: 3, wrong: 0, hinted: 1, dish: 5, finish: 10, perfect: 10 }; // quicker, and partly elimination
/** Friendship with a customer: hearts so far, dishes until the next one, and everything they have told you. */
export function bondWith(id) {
  const had = state.bond[id] || 0, hearts = STEPS.filter((s) => had >= s).length;
  return { hearts, of: STEPS.length, left: hearts < STEPS.length ? STEPS[hearts] - had : 0, told: (BONDS[id] || []).slice(0, hearts) };
}

let last; // so a different customer sits with you next time
const heard = []; // lines used recently, so nobody repeats themselves or each other

export function keepCompany(rates = POINTS) {
  const guests = GUESTS.filter((g) => active(g.id)), others = guests.filter((g) => g.id !== last);
  // Whoever you chose. Otherwise someone you have just invited comes first.
  const guest = guests.find((g) => g.id === state.partner) || guests.find((g) => g.id === state.newest && g.id !== last) || any(others.length ? others : guests);
  last = guest.id;
  /** A line in their own voice more often than not, and never one heard recently, whoever said it. */
  const line = (kind) => {
    const fresh = (list = []) => list.filter((l) => !heard.includes(l[0]));
    const own = fresh(OWN[guest.id]?.[kind]), shared = fresh(REACTIONS[kind]);
    const [jp, en] = any(own.length && (Math.random() < 0.65 || !shared.length) ? own : shared.length ? shared : REACTIONS[kind]);
    heard.push(jp);
    if (heard.length > 14) heard.shift();
    return { jp, en };
  };
  const dish = (not) => { const menu = menuHere(), others = menu.filter((d) => d !== not); return any(others.length ? others : menu); };
  const tray = { filled: 0, served: 0, points: 0, dish: dish(), told: null, extra: 0 };
  const serve = () => {
    const served = tray.dish, had = serveDish(guest.id), step = STEPS.indexOf(had);
    tray.filled = 0; tray.served += 1; tray.dish = dish(served); tray.points += rates.dish;
    if (step >= 0 && BONDS[guest.id]) tray.told = BONDS[guest.id][step];
    return { served, told: step >= 0 && BONDS[guest.id]?.[step] };
  };

  /** Takes an answer, returns how the customer responds and what it earned. */
  const answer = ({ right, hinted, again, dare }) => {
    const kind = !right ? 'wrong' : again && !hinted ? 'fixed' : hinted ? 'hinted' : 'right', before = tray.points;
    tray.points += (again ? (right ? rates.fixed : 0) : rates[kind]) + (dare && right && !hinted ? rates.dare : 0);
    if (right) tray.filled += 1;
    const { served, told } = tray.filled === PER_DISH ? serve() : {};
    const said = told ? { jp: told[0], en: told[1] } : line(served ? 'served' : kind);
    return { kind, served, told, gained: tray.points - before, ...said, look: { ...lookOf(guest), eyes: right ? 'happy' : 'open' } };
  };
  /** At the end, a part-filled order is finished on the house. */
  const finish = () => { if (tray.filled) { serve(); tray.extra = rates.dish; } };
  return { guest, tray, answer, finish, rates };
}
