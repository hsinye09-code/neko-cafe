// Automatic saving. Copies your progress to one private GitHub repository of yours, and brings it back on a new phone.
// The key you paste is kept only on this device. It never goes into the saved copy, and it is sent only to api.github.com.
import { state, backup, restore, readSave, onChange, PLAYER } from './store.js';

export const REPO = 'neko-cafe-save';
const FILE = 'neko-cafe.json', API = 'https://api.github.com', KEEP = PLAYER ? `neko-sync-play-${PLAYER}` : 'neko-sync';
const QUIET = 20000; // waits for a pause, so a lesson makes one copy rather than twenty
const host = globalThis.location?.hostname || '';

/** What the settings page shows. */
export const sync = { owner: host.endsWith('.github.io') ? host.split('.')[0] : '', on: false, busy: false, at: 0, waiting: false, problem: '', clash: null };
let mine = { key: '', sha: '', at: 0, dirty: false };
try { mine = { ...mine, ...JSON.parse(localStorage.getItem(KEEP)) }; } catch { /* not set up yet */ }

const listeners = new Set();
export const watchSync = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
function tell(change = {}) { Object.assign(sync, change, { on: Boolean(mine.key), at: mine.at, waiting: mine.dirty }); listeners.forEach((fn) => fn()); }
function keep(change) { Object.assign(mine, change); try { localStorage.setItem(KEEP, JSON.stringify(mine)); } catch { /* this visit only */ } }

export const KEY_PAGE = () => `https://github.com/settings/personal-access-tokens/new?name=Cat+cafe+saving&description=Lets+the+cat+cafe+save+my+progress&target_name=${sync.owner}&expires_in=none&contents=write`;

const toBase64 = (text) => { let s = ''; for (const b of new TextEncoder().encode(text)) s += String.fromCharCode(b); return btoa(s); };
const fromBase64 = (code) => new TextDecoder().decode(Uint8Array.from(atob(code.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

async function ask(path, options = {}) {
  let r;
  try { r = await fetch(`${API}/repos/${sync.owner}/${REPO}${path}`, { cache: 'no-store', referrerPolicy: 'no-referrer', credentials: 'omit', ...options, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${mine.key}` } }); } catch { throw new Error('offline'); }
  if (r.status === 401) throw new Error('key');
  if (r.status === 403) throw new Error(options.method === 'PUT' ? 'access' : 'other');
  return r;
}
async function openRepo() {
  const r = await ask('');
  if (r.status === 404) throw new Error('access');
  if (!r.ok) throw new Error('other');
  if ((await r.json()).private !== true) throw new Error('public');
}
/** The saved copy, or null if there is none yet. */
async function fetchCopy() {
  const r = await ask(`/contents/${FILE}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('other');
  const { sha, content } = await r.json();
  return { sha, text: fromBase64(content || '') };
}
async function push(sha) {
  const text = backup();
  const r = await ask(`/contents/${FILE}`, { method: 'PUT', body: JSON.stringify({ message: 'Progress saved', content: toBase64(text), ...(sha && { sha }) }) });
  if (r.status === 404) throw new Error('access');
  if (!r.ok) throw new Error('other'); // someone else saved first: the next try looks again
  keep({ sha: (await r.json()).content.sha, at: Date.now(), dirty: backup() !== text });
}
let bringing = false;
function bring({ sha, text }) {
  bringing = true; const ok = restore(text); bringing = false;
  if (!ok) throw new Error('unreadable');
  keep({ sha, at: Date.now(), dirty: false });
}
const lessonsIn = (s) => Object.values(s.days).reduce((n, d) => n + d[1], 0);
const sum = (s) => ({ points: s.points, lessons: lessonsIn(s), words: Object.keys(s.words).length });

let timer, again = false;
/** Compares this phone with the saved copy and brings the older one up to date. */
export async function run() {
  if (!mine.key || !sync.owner || sync.clash) return;
  if (sync.busy) { again = true; return; }
  clearTimeout(timer); tell({ busy: true });
  let problem = '', clash = null;
  try {
    await openRepo();
    const copy = await fetchCopy();
    if (!copy) await push();
    else if (copy.sha === mine.sha) { if (mine.dirty) await push(copy.sha); else keep({ at: Date.now() }); } else {
      const theirs = readSave(copy.text);
      if (!theirs) throw new Error('unreadable');
      // Nothing studied here, or nothing new here: take the copy. If both moved on, you decide.
      if (lessonsIn(state) === 0 || (mine.sha && !mine.dirty)) bring(copy);
      else if (JSON.stringify(theirs) === JSON.stringify(readSave(backup()))) keep({ sha: copy.sha, at: Date.now(), dirty: false });
      else clash = { copy, mine: sum(state), theirs: sum(theirs) };
    }
  } catch (e) { problem = ['key', 'access', 'public', 'offline', 'unreadable'].includes(e.message) ? e.message : 'other'; }
  tell({ busy: false, problem, clash });
  if (again) { again = false; soon(); }
}
const soon = () => { clearTimeout(timer); timer = setTimeout(run, QUIET); };

/** Settles which version carries on when both have changed. */
export async function settle(which) {
  const { copy } = sync.clash;
  tell({ clash: null, busy: true });
  let problem = '';
  try { if (which === 'theirs') bring(copy); else await push(copy.sha); } catch (e) { problem = e.message; }
  tell({ busy: false, problem });
}
export async function connect(key) { keep({ key, sha: '', dirty: true }); await run(); if (['key', 'access', 'public'].includes(sync.problem)) { keep({ key: '' }); tell(); } }
export function disconnect() { clearTimeout(timer); keep({ key: '', sha: '' }); tell({ problem: '', clash: null }); }
export const saveNow = () => run();

export function startSaving() {
  tell();
  onChange(() => { if (bringing || !mine.key) return; if (!mine.dirty) { keep({ dirty: true }); tell(); } soon(); });
  addEventListener('online', () => run());
  // Leaving the app: copy straight away if something is waiting. Coming back: look for changes from elsewhere.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' ? mine.dirty : true) run(); });
  run();
}
