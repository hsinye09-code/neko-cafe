// Small surprises in the café. Each lasts a few seconds, gives nothing and asks for nothing: tap one to hear about it.
// Which ones can happen depends on your level and on the switches under Shop, Magic.
import { MAGIC } from '../data/shop.js';
import { state } from './store.js';
import { levelAt } from './level.js';

export const magicOn = (item) => levelAt().level >= item.level && !state.off.includes(item.id);
const spread = (n, make) => Array.from({ length: n }, (_, i) => make(i, ((i * 73 + 17) % 100) / 100, ((i * 41 + 29) % 100) / 100));
const ease = (p) => p * p * (3 - 2 * p);

// Each scene returns what to draw at a moment: { icon, x, y, size, tilt, alpha, front }. p runs from 0 to 1.
// The room spans about x -330 to 310 and y -150 (top of the walls) to 480 (front corner).
const SCENES = {
  'ev-petals': [12, (p, t) => spread(26, (i, a, b) => ({ icon: 'sakura', size: 13 + (i % 3) * 4, x: -380 + ((p * 1.5 + a) % 1.5) * 620, y: -110 + b * 440 + Math.sin(t * 2 + i) * 16 + p * 60, tilt: t * 1.4 + i, alpha: Math.min(1, p * 6, (1 - p) * 5) }))],
  'ev-slime': [14, (p, t) => { const x = 4.4 + Math.sin(p * Math.PI * 2) * 0.35, y = 1 + (p < 0.5 ? p * 2 : 2 - p * 2) * 7.6; return [{ icon: 'slime', floor: [x, y], size: 38, lift: Math.abs(Math.sin(t * 5)) * 16, squash: 1 + Math.sin(t * 10) * 0.08 }]; }],
  'ev-fireflies': [16, (p, t) => spread(18, (i, a, b) => ({ glow: '#F6F19A', size: 4 + (i % 3), x: -250 + a * 520 + Math.sin(t * 0.8 + i * 2) * 26, y: -60 + b * 420 + Math.cos(t * 0.7 + i) * 22, alpha: (0.45 + Math.sin(t * 2.4 + i * 1.7) * 0.45) * Math.min(1, p * 6, (1 - p) * 6) }))],
  'ev-stars': [9, (p) => spread(7, (i, a, b) => { const q = (p * 1.5 - i * 0.12) * 2.2; return q > 0 && q < 1 ? { icon: 'star', size: 24, x: 280 - a * 260 - q * 330, y: -210 + b * 60 + q * 170, tilt: q * 5, alpha: Math.sin(q * Math.PI), trail: [150, -77] } : null; }).filter(Boolean)],
  'ev-jellyfish': [18, (p, t) => spread(6, (i, a, b) => ({ icon: 'jellyfish', size: 40 + (i % 3) * 12, x: -230 + a * 440 + Math.sin(t * 0.6 + i) * 18, y: 420 - ease(p) * 640 + b * 260 + Math.sin(t * 1.8 + i) * 8, alpha: 0.85 }))],
  'ev-ghost': [15, (p, t) => [{ icon: 'ghost', size: 52, x: -330 + p * 660, y: 60 + Math.sin(t * 1.6) * 26 + p * 90, alpha: 0.82, tilt: Math.sin(t * 1.3) * 0.12 }]],
  'ev-whale': [20, (p, t) => [{ icon: 'whale', size: 190, x: 430 - p * 860, y: -150 + Math.sin(t * 0.9) * 16, alpha: 0.92, tilt: Math.sin(t * 0.9 + 1) * 0.05 }]],
  'ev-robot': [15, (p, t) => { const q = p < 0.45 ? p / 0.45 : p < 0.6 ? 1 : (1 - p) / 0.4; return [{ icon: 'robot', floor: [4.4, 0.8 + ease(q) * 5.6], size: 48, lift: Math.abs(Math.sin(t * 7)) * 3 }, ...(p < 0.6 ? [{ icon: 'box', floor: [4.4, 0.82 + ease(q) * 5.6], size: 24, lift: 46 + Math.abs(Math.sin(t * 7)) * 3 }] : [{ icon: 'box', floor: [4.4, 6.5], size: 24, lift: 0, alpha: (1 - p) / 0.4 }])]; }],
  'ev-dragon': [16, (p, t) => [{ icon: 'dragon', size: 170, x: -440 + p * 880, y: -120 + Math.sin(t * 1.2) * 34, tilt: Math.sin(t * 1.2 + 1) * 0.12, alpha: 0.95 }]],
};
export const EVENTS = MAGIC.filter((m) => SCENES[m.id]);

let lastSeen = '';
export class Surprises {
  constructor(first = 14) { this.wait = first; this.now = null; }
  /** Moves time on. Returns an event the moment it starts. */
  update(dt, calm) {
    if (this.now) { this.now.t += dt; if (this.now.t >= SCENES[this.now.item.id][0]) this.now = null; return null; }
    if (calm) return null; // no surprises for anyone who has asked their phone for less movement
    this.wait -= dt;
    if (this.wait > 0) return null;
    this.wait = 60 + Math.random() * 60;
    const can = EVENTS.filter(magicOn), others = can.filter((m) => m.id !== lastSeen);
    const item = (others.length ? others : can)[Math.floor(Math.random() * (others.length || can.length))];
    if (!item) return null;
    this.start(item);
    return item;
  }
  start(item) { lastSeen = item.id; this.now = { item, t: 0 }; }
  sprites() { if (!this.now) return []; const [length, scene] = SCENES[this.now.item.id]; return scene(this.now.t / length, this.now.t); }
}
