import { h, art } from './dom.js';
import { Restaurant } from './restaurant.js';
import { shopPanel, coin, openTab } from './shop.js';
import { here } from './place.js';
import { icon } from './icons.js';
import { japanese } from './text.js';
import { startSaving } from './sync.js';
import { state, onChange, noteLeft } from './store.js';
import { levelAt } from './level.js';
import { settingsPage } from './settings.js';
import { keepOffline } from './offline.js';
import { chatCard } from './chat-card.js';
import { hideTip } from './text.js';
import { RENDER } from './exercises.js';
import { show, lessonHeader } from './frame.js';
import { tabBar, markTab, setRoutes } from './nav.js';
import { buildLesson, secondTry, exercise } from './plan.js';
import { matchGame } from './match.js';
import { progress as progressOf, score, met } from './mastery.js';
import { EASY, paceOf } from './pace.js';
import { TOPICS } from '../data/topics.js';
import { studyPage } from './study.js';
import { statsPage } from './stats.js';
import { finishPage } from './finish.js';
import { keepCompany } from './company.js';
import './library.js';
import { trayStrip } from './tray.js';

/* ---------- Café ---------- */

let stopWatching;
/** The café, with or without the shop open over it. Already there? Then the customers carry on undisturbed. */
function home(shop = false) {
  if (document.querySelector('.home')) { setShop(shop); return; }
  const canvas = h('canvas', { class: 'cafe', role: 'img', 'aria-label': 'Your cat café, with customers eating, a chef cooking and a waiter serving' });
  const count = h('span', {}, String(state.points));
  stopWatching?.();
  const badge = h('span', { class: 'level-badge' });
  const sign = h('button', { class: 'place-chip', type: 'button', onclick: () => { openTab('places'); setShop(false); setShop(true); } });
  const fill = () => {
    const place = here();
    if (sign.dataset.place !== place.id) { sign.dataset.place = place.id; sign.setAttribute('aria-label', `${place.en}. Change place`); sign.replaceChildren(art(icon(place.icon)), japanese(place.jp, { tappable: false })); } const now = levelAt(); count.textContent = String(state.points); badge.replaceChildren(h('small', {}, 'Level'), h('b', {}, String(now.level))); };
  fill();
  stopWatching = onChange(fill);
  const page = h('div', { class: 'home' }, canvas,
    h('div', { class: 'purse floating' }, coin(), count, badge),
    sign,
    tabBar('cafe'));
  show(page);
  new Restaurant(canvas, { onChat: chatCard(page) });
  setShop(shop);
}

function setShop(open) {
  const page = document.querySelector('.home'), panel = page.querySelector('.shop');
  if (!open) panel?.remove();
  else if (!panel) page.append(shopPanel({ onClose: () => { setShop(false); page.querySelector('.tab-bar button').focus(); } }));
  hideTip();
  markTab(page.querySelector('.tab-bar'), open ? 'shop' : 'cafe');
}

/* ---------- Study ---------- */

function study(keepPlace = false) { studyPage({ keepPlace, onStart: begin }); }
// Leaving a lesson puts you back where you were in the topic list.
const backToTopics = () => study(true);

function begin(topic, kind = state.mode) {
  const pace = paceOf(topic, TOPICS), easy = pace <= EASY;
  const knew = progressOf(topic.words).met;
  const onDone = (results, company) => { company.finish(); finishPage({ topic, results, knew, kind, pace, company, onStart: begin, onCafe: () => home() }); };
  if (kind === 'full') lesson(topic, pace, onDone);
  else matchGame(topic, kind, state.show, { easy, onClose: (at) => { if (at) noteLeft(topic.id); backToTopics(); }, onDone });
}

/** Gentle lessons start with furigana showing. Your own setting comes back afterwards. */
function withFurigana() {
  const had = document.body.classList.contains('furigana');
  document.body.classList.add('furigana');
  return () => document.body.classList.toggle('furigana', had);
}

function lesson(topic, pace, onDone) {
  const list = buildLesson(topic, pace), results = [], company = keepCompany();
  const restore = pace <= EASY ? withFurigana() : () => {};
  let at = 0;
  // Leaving part-way is fine. It just means this topic is suggested a little less for a while.
  const leave = () => { if (at) noteLeft(topic.id); restore(); backToTopics(); };
  const step = () => {
    const ex = list[at];
    const strip = trayStrip(company), stage = h('div', { class: 'stage' }), dock = h('div', { class: 'dock' });
    show(h('div', { class: `lesson ex-${ex.type}` }, lessonHeader(at, list.length, leave), strip.el, stage, dock));
    stage.addEventListener('scroll', hideTip, { passive: true });
    RENDER[ex.type](ex, {
      // Swap a pick-the-reading question for typing it, if you feel like showing off.
      dare: ex.type === 'reading' && pace > EASY && (() => { list[at] = { ...exercise(ex.about, 'typing', topic), again: ex.again, dare: ex }; step(); }),
      undare: ex.dare && (() => { list[at] = ex.dare; step(); }),
      stage, dock, last: at === list.length - 1,
      record: (r) => {
        const again = Boolean(ex.again); // a second try earns a little, but does not change how well you know the word
        if (r.about && !again) score(r.about, r.skill, { ...r, knew: pace > EASY && !met(r.about) });
        results.push(again ? { ...r, retry: true } : r);
        if (r.about && !r.right && !again) list.splice(list.length - 1, 0, secondTry(ex, topic));
        const reply = company.answer({ ...r, again, dare: ex.dare });
        strip.react(reply);
        return reply;
      },
      next: () => { at += 1; if (at < list.length) step(); else { restore(); onDone(results, company); } },
    });
  };
  step();
}

document.addEventListener('click', hideTip);
addEventListener('resize', hideTip);
const progress = () => statsPage({ onSettings: () => settingsPage({ onBack: progress }) });
setRoutes({ cafe: () => home(), study: () => study(), shop: () => home(true), progress });
home();
keepOffline();
startSaving();
