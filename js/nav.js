// The bar fixed to the bottom of every main page. Lessons hide it so nothing gets tapped by accident.
import { h, art } from './dom.js';

const TABS = [
  ['cafe', 'Café', '<path d="M4 10h13v5.500a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3.500q-1.500 1.500 0 3M12.500 3.500q-1.500 1.500 0 3"/>'],
  ['study', 'Study', '<path d="M12 6.500C9.500 4.700 6.500 4.300 3.500 4.500V18c3-.2 6 .3 8.500 2 2.500-1.700 5.500-2.200 8.500-2V4.500c-3-.2-6 .2-8.500 2zM12 6.500V20"/>'],
  ['shop', 'Shop', '<path d="M5 8.500h14l1 12H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/>'],
  ['progress', 'Progress', '<path d="M4 20.500h16M6.500 17v-4M12 17V9M17.500 17V4.500"/>'],
];
let routes = {};
export const setRoutes = (r) => { routes = r; };

export function markTab(bar, current) {
  bar.querySelectorAll('button').forEach((b, i) => { if (TABS[i][0] === current) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}
export function tabBar(current) {
  const bar = h('nav', { class: 'tab-bar', 'aria-label': 'Main' }, TABS.map(([id, name, path]) => h('button', { type: 'button', onclick: () => routes[id]() },
    art(`<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`), h('span', {}, name))));
  markTab(bar, current);
  return bar;
}
