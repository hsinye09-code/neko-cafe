// Your progress: points for each day of a week, and a calendar of the days you studied.
import { h, art } from './dom.js';
import { show, bar, PAW } from './frame.js';
import { japanese } from './text.js';
import { levelAt } from './level.js';
import { groupProgress } from './suggest.js';
import { KEEPS, hasKeep } from './stories.js';
import { tabBar } from './nav.js';
import { state, dayKey } from './store.js';
import { progress } from './mastery.js';
import { sync } from './sync.js';
import { GROUPS, TOPICS } from '../data/topics.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const monday = (d) => plus(d, -((d.getDay() + 6) % 7));
const short = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const long = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const log = (d) => state.days[dayKey(d)] || [0, 0];
const count = (n, thing) => `${n} ${thing}${n === 1 ? '' : 's'}`;
const describe = (d) => { const [p, l] = log(d); return l ? `${long(d)}: ${count(p, 'point')} from ${count(l, 'lesson')}` : `${long(d)}: no lessons`; };

function pager(label, onBack, onNext, atEnd, thing) {
  return h('div', { class: 'pager' },
    h('button', { type: 'button', 'aria-label': `Previous ${thing}`, onclick: onBack }, '‹'), h('b', {}, label),
    h('button', { type: 'button', 'aria-label': `Next ${thing}`, disabled: atEnd, onclick: onNext }, '›'));
}

/** A round number just above the biggest day, so the scale stays readable. */
const ceiling = (n) => [50, 100, 200, 300, 400, 500, 600, 800, 1000, 1500, 2000, 3000, 5000].find((x) => x >= n) || Math.ceil(n / 1000) * 1000;

function week(box, start) {
  const today = new Date(), days = DAYS.map((_, i) => plus(start, i));
  const top = ceiling(Math.max(...days.map((d) => log(d)[0])));
  const note = h('p', { class: 'day-note', role: 'status' });
  const W = 340, H = 168, L = 38, B = 142, T = 20, step = (W - L) / 7, y = (n) => B - (n / top) * (B - T);
  const svg = art(`<svg class="chart" viewBox="0 0 ${W} ${H}" role="group" aria-label="Points for each day">
    ${[0, top / 2, top].map((n) => `<path class="grid${n ? '' : ' base'}" d="M${L} ${y(n)}H${W}"/><text class="axis" x="${L - 7}" y="${y(n) + 4}" text-anchor="end">${n}</text>`).join('')}
    ${days.map((d, i) => {
      const [p] = log(d), x = L + step * i + step / 2, t = y(p), r = Math.min(4, B - t);
      return `<g class="day" data-i="${i}" tabindex="0" role="button" aria-label="${describe(d)}"><rect class="hit" x="${L + step * i}" y="0" width="${step}" height="${H}"/>
        ${p ? `<path class="column" d="M${x - 11} ${B}V${t + r}Q${x - 11} ${t} ${x - 11 + r} ${t}H${x + 11 - r}Q${x + 11} ${t} ${x + 11} ${t + r}V${B}Z"/><text class="value" x="${x}" y="${t - 6}" text-anchor="middle">${p}</text>` : ''}
        <text class="axis${dayKey(d) === dayKey(today) ? ' today' : ''}" x="${x}" y="${B + 19}" text-anchor="middle">${DAYS[i]}</text></g>`;
    }).join('')}</svg>`);
  const groups = [...svg.querySelectorAll('.day')];
  const select = (i) => { groups.forEach((g, j) => g.classList.toggle('chosen', i === j)); note.textContent = describe(days[i]); };
  groups.forEach((g, i) => {
    g.addEventListener('click', () => select(i));
    g.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') select(i); });
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); } });
  });
  const now = monday(today), sum = days.reduce((n, d) => n + log(d)[0], 0), here = dayKey(start) === dayKey(now);
  box.replaceChildren(h('h2', {}, 'Points each day'),
    pager(here ? 'This week' : `${short(start)} – ${short(days[6])}`, () => week(box, plus(start, -7)), () => week(box, plus(start, 7)), here, 'week'),
    svg, note);
  if (here) select((today.getDay() + 6) % 7); else note.textContent = `${count(sum, 'point')} that week`;
}

function month(box, first) {
  const today = new Date(), size = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: size }, (_, i) => plus(first, i));
  const note = h('p', { class: 'day-note', role: 'status' });
  const studied = days.filter((d) => log(d)[1]).length;
  note.textContent = studied ? `You studied on ${count(studied, 'day')} this month.` : 'A paw print will mark each day you finish a lesson.';
  const cells = days.map((d) => {
    const done = log(d)[1] > 0, isToday = dayKey(d) === dayKey(today);
    return h('button', {
      type: 'button', class: `date${done ? ' done' : ''}${isToday ? ' today' : ''}`, disabled: d > today, 'aria-label': describe(d),
      onclick: (e) => { cells.forEach((c) => c.classList.remove('chosen')); e.currentTarget.classList.add('chosen'); note.textContent = describe(d); },
    }, done && art(PAW), h('span', {}, String(d.getDate())));
  });
  const here = first.getFullYear() === today.getFullYear() && first.getMonth() === today.getMonth();
  const move = (n) => month(box, new Date(first.getFullYear(), first.getMonth() + n, 1));
  box.replaceChildren(h('h2', {}, 'Lesson calendar'),
    pager(first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }), () => move(-1), () => move(1), here, 'month'),
    h('div', { class: 'calendar' }, DAYS.map((d) => h('span', { class: 'weekday' }, d)), Array.from({ length: (first.getDay() + 6) % 7 }, () => h('span', {})), cells), note);
}

/** Shown until automatic saving is on, or if it needs attention. */
function savingHint(onSettings) {
  const lessons = Object.values(state.days).reduce((n, d) => n + d[1], 0), trouble = sync.clash || ['key', 'access', 'public', 'unreadable'].includes(sync.problem);
  if (!sync.owner || (sync.on ? !trouble : !lessons)) return null;
  return h('section', { class: 'card hint' }, h('p', {}, sync.on ? 'Automatic saving needs a quick look.' : 'Your progress is only on this phone. Turn on automatic saving so it can never get lost.'), h('button', { class: 'second', type: 'button', onclick: onSettings }, sync.on ? 'Have a look' : 'Set it up'));
}

export function statsPage({ onSettings }) {
  const today = new Date(), [points, lessons] = log(today);
  const words = [...new Map(TOPICS.flatMap((t) => t.words).map((w) => [w.jp, w])).values()], p = progress(words);
  const chart = h('section', { class: 'card' }), calendar = h('section', { class: 'card' });
  const now = levelAt(), found = KEEPS.filter(hasKeep).length;
  week(chart, monday(today));
  month(calendar, new Date(today.getFullYear(), today.getMonth(), 1));
  show(h('div', { class: 'page stats' },
    h('header', {}, h('h1', {}, 'Your progress'), h('button', { class: 'back', type: 'button', onclick: onSettings }, 'Settings')),
    savingHint(onSettings),
    h('section', { class: 'card level' }, h('div', { class: 'level-badge big' }, h('small', {}, 'Level'), h('b', {}, String(now.level))),
      h('div', {}, h('p', { class: 'level-title' }, japanese(now.jp, { cls: 'show-rt' })), h('p', {}, now.en), bar(now.percent, `${now.percent}% of the way to the next level`), h('small', {}, `${now.left} points to level ${now.level + 1}`))),
    h('section', { class: 'card totals' },
      h('p', { class: 'today-points' }, h('b', {}, String(points)), ` point${points === 1 ? '' : 's'} today`),
      h('p', {}, `${count(lessons, 'lesson')} finished today`),
      h('p', {}, `${count(p.met, "word")} met so far${p.mastered ? `, ${p.mastered} mastered` : ""}`)),
    chart, calendar,
    h('section', { class: 'card groups' }, h('h2', {}, 'What you have learned'),
      GROUPS.map((g) => { const x = groupProgress(g); return h('div', { class: 'group-row' }, h('span', {}, g.name), h('b', {}, `${x.percent}%`), bar(x.percent, `${g.name}: ${x.percent}% learned`, (x.met / x.total) * 100)); }),
      h('p', {}, `${count(found, 'story keepsake')} collected, out of ${KEEPS.length}`))), tabBar('progress'));
}
