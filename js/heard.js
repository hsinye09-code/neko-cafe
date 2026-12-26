// Which café lines may come up now, so the same one does not keep coming back.
// Closed: never again. Hearted: after a rest. Anything else: once a day at most.
import { state, KEY, PLAYER, saving } from './store.js';

const REST = 45 * 60e3, DAY = 20 * 3600e3;
const PLACE = PLAYER ? `${KEY}-heard` : 'neko-heard';
/** Minutes between cards that come up by themselves, counted across visits. Tapping always works. */
export const PACES = { often: 3, some: 10, rare: 30, never: Infinity };
let when = {};
try { when = JSON.parse(localStorage.getItem(PLACE)) || {}; } catch { /* nothing heard yet */ }

/** A short name for a line, made from its words. */
export function lineId(text) {
  let n = 2166136261;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619) >>> 0;
  return n.toString(36);
}
export const chatId = (chat) => lineId(chat.lines.map((l) => l.text).join('|'));
export const hushed = (id) => state.hushed.includes(id);
export const lastHeard = (id) => when[id] || 0;
export const mayShow = (id, now = Date.now()) => !hushed(id) && now - lastHeard(id) > (state.loved.includes(id) ? REST : DAY);
/** Is it time for the café to speak up by itself? */
export const maySpeak = (now = Date.now()) => now - (when.spoke || 0) >= PACES[state.chatty] * 60e3;
export function noteHeard(id, now = Date.now()) {
  when[id] = now; when.spoke = now;
  for (const k of Object.keys(when)) if (now - when[k] > 2 * DAY) delete when[k];
  if (saving) try { localStorage.setItem(PLACE, JSON.stringify(when)); } catch { /* only for this visit, then */ }
}
/** For the checks page: start with fresh ears. */
export function forgetHeard() { when = {}; }
