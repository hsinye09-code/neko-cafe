// Which place is open, and what is on its menu.
import { state, owns, active } from './store.js';
import { VENUES } from '../data/venues.js';
import { DISHES } from '../data/shop.js';

export const has = (venue) => venue.price === 0 || owns(venue.id);
export const here = () => VENUES.find((v) => v.id === state.venue && has(v)) || VENUES[0];
export const dishesAt = (venue) => DISHES.filter((d) => (d.at || 'cafe') === venue.id);
export function menuHere() { const all = dishesAt(here()), on = all.filter((d) => active(d.id)); return on.length ? on : all.slice(0, 1); }
