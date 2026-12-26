// Points, what you own, and your choices. Kept only on this device.
// Opening the app with ?play=name gives a playtester their own save, so practice runs never touch your real progress.
export const PLAYER = new URLSearchParams(globalThis.location?.search).get('play')?.replace(/[^a-z0-9-]/g, '').slice(0, 20);
export const KEY = PLAYER ? `neko-play-${PLAYER}` : 'neko-cafe-1';
const START = { points: 60, owned: ['matcha', 'dango', 'ginger', 'grey'], off: [], looks: {}, pace: {}, played: {}, words: {}, days: {}, read: {}, mode: 'full', show: 'both', goal: '', newest: '', partner: '', bond: {}, today: { day: '', did: {} }, left: {}, flags: [], venue: 'cafe', loved: [], hushed: [], chatty: 'some', voice: '', speed: 'natural', sound: true, misread: [] };

// words: { word: [meaning level, reading level, day meaning last rose, day reading last rose] }, levels 0 to 3
// bond: { customer: dishes served while studying }
// venue: which place is open. loved and hushed: café lines you hearted, and ones you closed for good.
// days: { '2026-12-25': [points, lessons] }, read: { topic: times its story was finished }
const num = (n) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);
const entries = (o, fix) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).map(([k, v]) => [k, fix(v)]).filter(([, v]) => v));
const isDay = (d) => (/^\d{4}-\d\d-\d\d$/.test(d) ? d : '');
const strings = (list) => list.filter((x) => typeof x === 'string');
/** Checks a save, from this phone or from a backup file, and keeps only what the app understands. */
export function readSave(text) {
  try {
    const raw = JSON.parse(text);
    if (raw && Number.isFinite(raw.points) && Array.isArray(raw.owned) && Array.isArray(raw.off)) {
      return {
        points: Math.max(0, Math.floor(raw.points)), owned: strings(raw.owned), off: strings(raw.off),
        looks: entries(raw.looks, num), pace: entries(raw.pace, (v) => Math.min(4, num(v))),
        played: entries(raw.played, num), read: entries(raw.read, num),
        words: entries(raw.words, (v) => Array.isArray(v) && [Math.min(3, num(v[0])), Math.min(3, num(v[1])), isDay(v[2]), isDay(v[3])]),
        days: Object.fromEntries(Object.entries(entries(raw.days, (v) => Array.isArray(v) && [num(v[0]), num(v[1])])).filter(([d]) => isDay(d))),
        mode: ['full', 'words', 'kanji'].includes(raw.mode) ? raw.mode : 'full', show: ['both', 'text', 'pictures'].includes(raw.show) ? raw.show : 'both',
        goal: typeof raw.goal === 'string' ? raw.goal : '', newest: typeof raw.newest === 'string' ? raw.newest : '', partner: typeof raw.partner === 'string' ? raw.partner : '', bond: entries(raw.bond, num),
        today: raw.today && isDay(raw.today.day) ? { day: raw.today.day, did: entries(raw.today.did, num) } : { day: '', did: {} },
        left: entries(raw.left, num), flags: Array.isArray(raw.flags) ? strings(raw.flags).slice(-100) : [],
        chatty: ['often', 'some', 'rare', 'never'].includes(raw.chatty) ? raw.chatty : 'some',
        voice: typeof raw.voice === 'string' ? raw.voice.slice(0, 200) : '', speed: raw.speed === 'slow' ? 'slow' : 'natural', sound: raw.sound !== false, misread: Array.isArray(raw.misread) ? strings(raw.misread).filter((w) => /^[\u3041-\u30FF\u3005\u4E00-\u9FFF()]{3,60}$/.test(w)).slice(-500) : [],
        venue: typeof raw.venue === 'string' ? raw.venue : 'cafe', loved: Array.isArray(raw.loved) ? strings(raw.loved).slice(-3000) : [], hushed: Array.isArray(raw.hushed) ? strings(raw.hushed).slice(-3000) : [],
      };
    }
  } catch { /* not a save */ }
  return null;
}
const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const state = readSave(stored()) || structuredClone(START);
const listeners = new Set();
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export let saving = true;
/** The checks page plays pretend lessons, which must never reach your real progress. */
export function neverSave() { saving = false; }
function save(change) {
  try { if (saving) localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep going without saving */ }
  listeners.forEach((fn) => fn(change));
}

export const owns = (id) => state.owned.includes(id);
export const active = (id) => owns(id) && !state.off.includes(id);
export function buy(item) {
  if (owns(item.id) || state.points < item.price) return false;
  state.points -= item.price;
  state.owned.push(item.id);
  if (lookOf(item)) state.newest = item.id;
  if (item.brings) { state.owned.push(...item.brings.filter((id) => !owns(id))); state.venue = item.id; } // a new place opens with its first dishes, and you move in
  save({ bought: item.id, ...(item.brings && { moved: item.id }) });
  return true;
}
export function toggle(id) {
  state.off = state.off.includes(id) ? state.off.filter((x) => x !== id) : [...state.off, id];
  save({ toggled: id });
}
export function moveTo(venue) { state.venue = venue; save({ moved: venue }); }
/** Heart a café line, or take the heart back. Returns whether it is hearted now. */
export function love(id) {
  const on = !state.loved.includes(id);
  state.loved = on ? [...state.loved, id] : state.loved.filter((x) => x !== id);
  save({ loved: id });
  return on;
}
/** Close a café line for good, or let it come back. */
export function hush(id, on = true) {
  state.hushed = on ? [...new Set([...state.hushed, id])] : state.hushed.filter((x) => x !== id);
  if (on) state.loved = state.loved.filter((x) => x !== id);
  save({ hushed: id });
}
export function unhushAll() { state.hushed = []; save({ hushed: '' }); }
/** Which outfit a customer is wearing. Most have only one. */
export const lookOf = (item) => item.looks ? item.looks[state.looks[item.id] || 0] || item.looks[0] : item.look;
export function changeOutfit(item) {
  state.looks[item.id] = ((state.looks[item.id] || 0) + 1) % item.looks.length;
  save({ dressed: item.id });
}
export function setChoice(name, value) { state[name] = value; save({ [name]: value }); }

/** Today, or any date, as 2026-12-25 in the phone's own time zone. */
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** A finished lesson: points go in the purse and in the daily log. */
export function finishLesson(topic, points) {
  const day = state.days[dayKey()] ||= [0, 0];
  day[0] += points; day[1] += 1;
  state.points += points;
  state.played[topic] = (state.played[topic] || 0) + 1;
  delete state.left[topic];
  save({ points });
}
/** Points from daily requests and going up a level. They count for the day, like lesson points. */
export function gift(points) { (state.days[dayKey()] ||= [0, 0])[0] += points; state.points += points; save({ points }); }
/** Left a lesson part-way. Finishing one in the same topic clears it. */
export function noteLeft(topic) { state.left[topic] = (state.left[topic] || 0) + 1; save({ left: topic }); }
export function flag(text) { if (!state.flags.includes(text)) state.flags = [...state.flags, text].slice(-100); save({ flag: text }); }
/** A word the phone's voice reads wrongly, such as 灯籠(とうろう). It gets the kana from now on. */
export function noteMisread(word) { if (!state.misread.includes(word)) setChoice('misread', [...state.misread, word]); flag(`Voice misreads ${word}`); }
export function clearFlags() { state.flags = []; save({ flags: [] }); }
/** Everything as text, for the automatic copy. */
export const backup = () => JSON.stringify({ app: 'neko-cafe', ...state });
export function restore(text) {
  const next = readSave(text);
  if (!next) return false;
  Object.assign(state, next); save({ restored: true });
  return true;
}
/** One more dish for a customer. Returns how many they have had from you. */
export function serveDish(id) { state.bond[id] = (state.bond[id] || 0) + 1; save({ bond: id }); return state.bond[id]; }
export function setPace(topic, pace) { state.pace[topic] = pace; save({ pace: topic }); }
export function noteRead(key) { state.read[key] = (state.read[key] || 0) + 1; save({ read: key }); }
export function setWord(key, value) { state.words[key] = value; save({ word: key }); }
