// The living café: customers come in and sit, a waiter takes the order, the chef cooks it,
// the waiter serves it, and the customer eats and leaves happy. Drawn on one canvas.
import { P, WALL, COUNTER_H, ROOM_X, ROOM_Y, HW, HH, roomBackground, FURNITURE, OVERLAYS, SILHOUETTE, shelfSpot, WALL_SLOPE } from './room.js';
import { Surprises, magicOn } from './events.js';
import { corner, falling } from './season.js';
import { shelf } from './stories.js';
import { bean } from './bean.js';
import { ICONS } from './icons.js';
import { LINE } from './line.js';
import { DISHES, GUESTS, CAFE, MAGIC } from '../data/shop.js';
import { CHATS } from '../data/chats.js';
import { bondWith } from './company.js';
import { state, active, onChange, lookOf } from './store.js';
import { here, menuHere } from './place.js';
import { lookOfPlace, BELT_PIECES } from './looks.js';
import { lineId, chatId, mayShow, maySpeak, hushed, lastHeard, noteHeard } from './heard.js';
import { VENUES } from '../data/venues.js';
import { homeLine } from '../data/homes.js';

const CAT = 0.72, STUFF = 0.82;  // cat and furniture size compared with the drawings
const VIEW_W = 460;              // scene units across the screen
const FONT = '"Hiragino Maru Gothic ProN","BIZ UDPGothic","Yu Gothic UI",Meiryo,sans-serif';
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/* ---------- Pictures: each drawing is turned into a bitmap once, then reused ---------- */

const bitmaps = new Map();
let pixelScale = 2;

function bitmap(key, inner, [x, y, w, h]) {
  let b = bitmaps.get(key);
  if (b) return b;
  b = { ready: false, x, y, w, h };
  bitmaps.set(key, b);
  const pw = Math.ceil(w * pixelScale), ph = Math.ceil(h * pixelScale);
  const img = new Image();
  img.onload = () => {
    b.canvas = document.createElement('canvas');
    b.canvas.width = pw; b.canvas.height = ph;
    b.canvas.getContext('2d').drawImage(img, 0, 0, pw, ph);
    b.ready = true;
  };
  img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}" viewBox="${x} ${y} ${w} ${h}">${typeof inner === 'function' ? inner() : inner}</svg>`)}`;
  return b;
}
/** Customers visit their own nation more often. */
const atHome = (type) => Boolean(homeLine(type.id, venue));
const lookKey = (look) => `cat ${look.fur} ${look.outfit} `;
const catPic = (look, view, step, eyes) => bitmap(
  `cat ${look.fur} ${look.outfit} ${view} ${step} ${eyes}`, () => bean({ ...look, view, step, eyes }), [-54, -96, 108, 106]);
const dishPic = (dish) => bitmap(`dish ${dish.icon}`, ICONS[dish.icon], [-4, -2, 108, 100]);
/** Any vocabulary picture, with its base at 0,0. */
const iconPic = (name) => bitmap(`icon ${name}`, `<g transform="translate(-50 -94)">${ICONS[name]}</g>`, [-54, -98, 108, 104]);
let venue = 'cafe', look = lookOfPlace(venue); // the place on show
const furniture = (name, box = [-50, -110, 100, 130]) => bitmap(`furn ${venue} ${name}`, look.furniture[name] || FURNITURE[name], box);
const beltPiece = (i) => bitmap(`furn belt ${i}`, BELT_PIECES[i].art, [-110, 90, 340, 260]);
/** Where a plate is on the belt: s runs once round from 0 to 1. */
function onBelt(b, s) {
  const w = b.x1 - b.x0, d = b.y1 - b.y0, round = 2 * (w + d);
  let at = (((s % 1) + 1) % 1) * round;
  if (at < w) return { x: b.x0 + at, y: b.y1 }; at -= w;
  if (at < d) return { x: b.x1, y: b.y1 - at }; at -= d;
  if (at < w) return { x: b.x1 - at, y: b.y0 }; at -= w;
  return { x: b.x0, y: b.y0 + at };
}
/** Friends can chat across a table, or side by side at a counter or belt. */
const beside = (a, b) => (a.table ? a.table === b.table : Boolean(a.row) && a.row === b.row && Math.abs(a.place - b.place) === 1);
const open = (seat) => !seat.table?.id || active(seat.table.id);

/* ---------- Floor plan ---------- */

const DOOR = { x: 4.5, y: 0.35 };
const PASS_X = 3.05, PASS_YS = [2, 3, 4, 5, 6];
const CHEF_X = 1.75, WAITER_X = 3.95;
const STATIONS = [1.9, 3.9, 5.9];
const DECOR = [
  { id: 'xmas', art: 'xmas', x: 2.75, y: 0.75 }, { id: 'sakura', art: 'sakura', x: 1.45, y: 0.7 },
  { id: 'fish', art: 'fish', x: 7.6, y: 0.65 }, { id: 'lucky', art: 'lucky', x: PASS_X, y: 6.02, z: COUNTER_H },
  ...CAFE.filter((i) => i.spot).map((i) => ({ id: i.id, icon: i.icon, art: i.art, ...i.spot })),
];
const CORNER = { x: 8.45, y: 0.65 };     // the seasonal corner, by the right-hand wall
const SEASON = MAGIC.find((m) => m.id === 'season'), WEATHER = MAGIC.find((m) => m.id === 'weather');
const ROAMERS = [{ id: 'slime', x: 6.8, y: 1.2, size: 36, speed: 0.55 }, { id: 'seelie', x: 2.4, y: 7.4, size: 40, speed: 0.8, floats: 46 }];
const STOPS = [{ x: 2.2, y: 8.6 }, { x: 4.4, y: 7.6 }, { x: 4.4, y: 1.6 }, { x: 8.4, y: 6 }, { x: 7.2, y: 9.2 }, { x: 7.6, y: 1.6 }, { x: 4.4, y: 4.6 }];

const CELL = 0.5, COLS = ROOM_X / CELL, ROWS = ROOM_Y / CELL;
const LINE_TIME = 3.4;                 // seconds each line of a chat is on show
const REGULARS = ['ginger', 'grey'];     // there can be several of these; everyone else is one of a kind
const CHATTY = ['ready', 'ordering', 'waiting', 'eating'];
const cellOf = (p) => [Math.min(COLS - 1, Math.max(0, Math.floor(p.x / CELL))), Math.min(ROWS - 1, Math.max(0, Math.floor(p.y / CELL)))];

export class Restaurant {
  constructor(canvas, { onChat } = {}) {
    this.onChat = onChat;
    this.chat = null;
    this.nextChat = 20;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.time = 0;
    this.pan = 0;
    this.guests = []; this.orders = []; this.pass = []; this.floats = [];
    this.surprises = new Surprises();
    this.nextGuest = 0.4;
    this.fresh = { guests: [], dishes: [] };
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.unsubscribe = onChange((change) => {
      if (GUESTS.some((g) => g.id === change.bought)) { this.fresh.guests.push(change.bought); this.nextGuest = Math.min(this.nextGuest, 0.6); }
      if (DISHES.some((d) => d.id === change.bought)) this.fresh.dishes.push(change.bought);
      if (change.dressed) this.guests.forEach((g) => { g.look = lookOf(g.type); });
      if ('moved' in change || 'restored' in change) this.enter(change.bought); else if (['bought', 'toggled', 'dressed'].some((k) => k in change)) this.syncOwned();
    });
    this.roamers = ROAMERS.map((r) => ({ ...r }));
    this.enter();
    this.bindPointer();
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas);
    this.resize();
    this.last = performance.now();
    const loop = (now) => {
      if (!canvas.isConnected) { this.destroy(); return; }
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - this.last) / 1000);
      if (now - this.last < 14) return;
      this.last = now;
      this.update(dt);
      this.draw();
    };
    requestAnimationFrame(loop);
  }

  destroy() { this.observer.disconnect(); this.unsubscribe(); }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.scale = r.width / VIEW_W;
    this.ratio = Math.min(3, devicePixelRatio || 1);
    this.canvas.width = Math.round(r.width * this.ratio);
    this.canvas.height = Math.round(r.height * this.ratio);
    this.viewH = r.height / this.scale;
    // Centre the room between the points and the navigation bar.
    const roomH = WALL + (ROOM_X + ROOM_Y) * HH + 14;
    this.originY = Math.max(52, 52 + (this.viewH - 52 - 8 - roomH) / 2) + WALL;
    this.maxPan = ((ROOM_X + ROOM_Y) * HW + 40 - VIEW_W) / 2;
    const wanted = Math.min(3, this.scale * this.ratio);
    if (Math.abs(wanted - pixelScale) > 0.05) { pixelScale = wanted; bitmaps.clear(); this.warm(); }
    this.draw();
  }

  /** Opens the current place: its room, seats and staff. first is set when it has just been unlocked. */
  enter(first) {
    venue = here().id; look = lookOfPlace(venue); this.plan = look.plan;
    for (const key of bitmaps.keys()) if (/^(room|furn) /.test(key)) bitmaps.delete(key);
    this.guests = []; this.orders = []; this.pass = []; this.waiters = []; this.seats = null; this.chat = null; this.broom = null;
    this.belt = this.plan.belt ? Array.from({ length: this.plan.belt.slots }, () => ({ dish: null, order: null })) : null;
    this.round = 0;
    this.chef = { kind: 'chef', look: { fur: 'calico', outfit: look.chef }, x: CHEF_X, y: 3.9, task: null, seed: 1, lines: look.lines };
    this.onChat?.(null);
    this.syncOwned();
    if (this.belt) this.belt.forEach((p, i) => { if (i % 2) p.dish = pick(this.menu); });
    this.seedRoom();
    const now = VENUES.find((v) => v.id === venue);
    const hello = lineId(now.line[0]);
    if (first === venue && state.chatty !== 'never' && mayShow(hello)) { noteHeard(hello); setTimeout(() => { if (this.canvas.isConnected && venue === now.id) this.tell(now, now.line, hello); }, 900); }
  }

  /* ---------- What is owned right now ---------- */

  syncOwned() {
    // A table that was switched off stays until its customers have finished.
    this.tables = this.plan.tables.filter((t) => !t.id || active(t.id) || this.guests.some((g) => g.seat.table === t && g.state !== 'leaving'));
    this.seats = this.seats || [...(this.plan.direct || []).map((s) => ({ ...s })), ...this.plan.tables.flatMap((t) => [
      { table: t, x: t.x - 0.95, y: t.y, slot: -1 }, { table: t, x: t.x, y: t.y - 0.95, slot: 1 },
    ])];
    this.menu = menuHere();
    this.guestList = GUESTS.filter((g) => active(g.id));
    this.keeps = shelf();
    const count = active('waiter2') ? 2 : 1;
    while (this.waiters.length < count) {
      const i = this.waiters.length;
      this.waiters.push({ kind: 'waiter', look: { fur: i ? 'grey' : 'black', outfit: look.waiter }, ...this.plan.homes[i], home: this.plan.homes[i], task: null, seed: 3 + i, lines: i ? ['今日が初日です！', 'お待たせしました！'] : ['いらっしゃいませ！', 'ご注文はお決まりですか？', 'ゆっくりしていってね。'] });
    }
    if (this.waiters.length > count) { const extra = this.waiters[1]; extra.leaving = true; }
    else this.waiters.forEach((w) => { w.leaving = false; });
    this.buildGrid();
    this.warm();
  }

  /** Draw every pose of the cats who are here, so nobody flickers when they start moving. Pictures of cats who left are let go. */
  warm() {
    const looks = [this.chef, ...this.waiters, ...this.guests].map((c) => c.look), here = new Set(looks.map(lookKey));
    for (const key of bitmaps.keys()) if (key.startsWith('cat ') && ![...here].some((k) => key.startsWith(k))) bitmaps.delete(key);
    for (const look of looks) {
      for (const eyes of ['open', 'shut', 'happy']) for (const step of [0, 1, 2]) {
        catPic(look, 'front', step, eyes);
        if (eyes === 'open') catPic(look, 'back', step, eyes);
      }
    }
    this.menu.forEach(dishPic);
  }

  buildGrid() {
    this.grid = new Uint8Array(COLS * ROWS);
    const block = (x0, y0, x1, y1) => {
      for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
        const cx = (c + 0.5) * CELL, cy = (r + 0.5) * CELL;
        if (cx > x0 && cx < x1 && cy > y0 && cy < y1) this.grid[r * COLS + c] = 1;
      }
    };
    block(0, 0, 1.2, ROOM_Y);
    block(PASS_X - 0.5, 1.4, PASS_X + 0.5, 6.7);
    if (this.plan.belt) block(3, 2.95, this.plan.belt.to + 0.1, 5.05);
    for (const s of this.plan.direct || []) block(s.x - 0.35, s.y - 0.35, s.x + 0.35, s.y + 0.35);
    for (const t of this.tables) { block(t.x - 0.6, t.y - 0.6, t.x + 0.6, t.y + 0.6); block(t.x - 1.3, t.y - 0.35, t.x, t.y + 0.35); block(t.x - 0.35, t.y - 1.3, t.x + 0.35, t.y); }
    if (magicOn(SEASON)) block(CORNER.x - 0.5, 0, CORNER.x + 0.5, CORNER.y + 0.4);
    for (const d of DECOR) if (!d.z && active(d.id)) block(d.x - 0.5, d.y - 0.5, d.x + 0.5, d.y + 0.5);
  }

  /** A place on the floor that nothing stands on. */
  stroll() { const free = STOPS.filter((p) => { const [c, r] = cellOf(p); return !this.grid[r * COLS + c]; }); return pick(free.length ? free : STOPS); }

  /** Shortest walk between two floor points. Start and end may be on furniture cells. */
  route(from, to) {
    const [sc, sr] = cellOf(from), [ec, er] = cellOf(to);
    const start = sr * COLS + sc, end = er * COLS + ec;
    const cost = new Float32Array(COLS * ROWS).fill(Infinity), prev = new Int16Array(COLS * ROWS).fill(-1);
    const open = [start]; cost[start] = 0;
    while (open.length) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (cost[open[i]] < cost[open[bi]]) bi = i;
      const cur = open.splice(bi, 1)[0];
      if (cur === end) break;
      const c = cur % COLS, r = (cur - c) / COLS;
      for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) {
        if (!dc && !dr) continue;
        const nc = c + dc, nr = r + dr;
        if (nc < 0 || nr < 0 || nc >= COLS || nr >= ROWS) continue;
        const n = nr * COLS + nc;
        const wall = (k) => this.grid[k] && k !== end && k !== start;
        if (wall(n) || (dc && dr && (wall(r * COLS + nc) || wall(nr * COLS + c)))) continue;
        const g = cost[cur] + (dc && dr ? 1.42 : 1);
        if (g < cost[n]) { cost[n] = g; prev[n] = cur; if (!open.includes(n)) open.push(n); }
      }
    }
    const path = [{ x: to.x, y: to.y }];
    if (prev[end] >= 0) for (let k = prev[end]; k !== start && k >= 0; k = prev[k]) path.unshift({ x: (k % COLS + 0.5) * CELL, y: (Math.floor(k / COLS) + 0.5) * CELL });
    return path;
  }

  send(cat, to, then) { cat.path = this.route(cat, to); cat.then = then; }

  step(cat, dt, speed) {
    if (!cat.path) return;
    let left = speed * dt;
    while (left > 0 && cat.path.length) {
      const t = cat.path[0], dx = t.x - cat.x, dy = t.y - cat.y, d = Math.hypot(dx, dy);
      if (d <= left) { cat.x = t.x; cat.y = t.y; left -= d; cat.path.shift(); } else {
        cat.x += (dx / d) * left; cat.y += (dy / d) * left; left = 0;
        const across = dx - dy, down = dx + dy;
        if (Math.abs(across) > 0.02) cat.flip = across < 0;
        cat.back = down < -0.02;
      }
    }
    if (!cat.path.length) { const then = cat.then; cat.path = cat.then = null; cat.back = false; then?.(); }
  }

  /* ---------- Customers ---------- */

  freeSeat() {
    if (this.guests.length >= (this.waiters.length > 1 ? 8 : 5)) return undefined; // no more than the waiters can look after
    return pick(this.seats.filter((s) => open(s) && !s.taken));
  }

  /** Someone at home here takes one of the two best seats if it is free. */
  bestSeat(type) { return atHome(type) && this.seats.slice(0, 2).find((s) => open(s) && !s.taken); }

  makeGuest(type, seat) {
    seat.taken = true;
    const home = homeLine(type.id, venue);
    const g = { kind: 'guest', type, look: lookOf(type), seat, x: DOOR.x, y: DOOR.y, seed: rand(0, 9), lines: [...(home ? [home] : []), ...[...bondWith(type.id).told].reverse(), type.line], state: 'walking', wait: 0 };
    this.guests.push(g);
    this.warm();
    return g;
  }

  clock() { return Date.now(); }

  /** Chats that may come up now: both customers are invited, and it was not closed or heard lately. Longest unheard first. */
  possibleChats() {
    const now = this.clock();
    return CHATS.filter((c) => mayShow(chatId(c), now) && c.pair.every((id) => this.guestList.some((g) => g.id === id)))
      .sort((a, b) => lastHeard(chatId(a)) - lastHeard(chatId(b)));
  }

  /** Start with people already inside, so the café never opens empty. If a pair could chat, they share the first table. */
  seedRoom() {
    const n = Math.min(this.tables.length + (this.plan.direct ? 3 : 1), 4);
    const star = this.guestList.find((g) => g.id === state.newest), chats = this.possibleChats();
    const chat = (star && chats.find((c) => c.pair.includes(star.id) && !lastHeard(chatId(c)))) || chats[0];
    const pair = chat ? chat.pair.map((id) => this.guestList.find((g) => g.id === id)) : [];
    const rest = this.guestList.filter((g) => !pair.includes(g) && g !== star).map((g) => [Math.random() ** (atHome(g) ? 3 : 1), g]).sort((a, b) => a[0] - b[0]).map(([, g]) => g);
    const order = [...pair, ...(star && !pair.includes(star) ? [star] : []), ...rest]; // whoever you invited last is always here
    while (order.length < n) { const again = pick(this.guestList.filter((g) => REGULARS.includes(g.id))); if (!again) break; order.push(again); }
    for (let i = 0; i < Math.min(n, order.length); i++) {
      const seat = i < pair.length ? this.seats[i] : this.freeSeat();
      if (!seat) break;
      const g = this.makeGuest(order[i], seat);
      g.x = seat.x; g.y = seat.y; g.flip = seat.slot > 0;
      if (i % 2 === 0) { g.state = 'eating'; g.dish = pick(this.menu); g.wait = rand(3, 7); } else { g.state = 'ready'; g.wait = rand(0.3, 1.5); }
    }
  }

  updateGuest(g, dt) {
    this.step(g, dt, 1.55);
    g.wait -= dt;
    if (this.chat?.cats.includes(g) && ['eating', 'happy'].includes(g.state)) g.wait = Math.max(g.wait, 0.5); // nobody leaves mid-chat
    if (g.state === 'ready' && g.wait <= 0) {
      const fresh = this.fresh.dishes.shift();
      g.dish = this.menu.find((d) => d.id === fresh) || pick(this.menu);
      g.state = 'ordering';
    } else if (g.state === 'eating' && g.wait <= 0) {
      g.state = 'happy'; g.wait = 2.2; g.dish = null;
      this.floats.push({ x: g.x, y: g.y, t: 0, heart: true });
    } else if (g.state === 'happy' && g.wait <= 0) {
      g.state = 'leaving'; g.seat.taken = false;
      if (!open(g.seat)) this.syncOwned();
      this.send(g, DOOR, () => { g.gone = true; });
    }
  }

  /** An arriving customer whose friend sits beside an empty seat often joins them. */
  friendSeat() {
    for (const { pair } of this.possibleChats()) for (const [a, b] of [pair, [...pair].reverse()]) {
      if (this.guests.some((g) => g.type.id === b)) continue;
      const friend = this.guests.find((g) => g.type.id === a && !['happy', 'leaving'].includes(g.state));
      const seat = friend && this.seats.find((s) => !s.taken && beside(s, friend.seat) && open(s));
      if (seat) return { seat, type: this.guestList.find((g) => g.id === b) };
    }
    return null;
  }

  updateChat(dt) {
    if (this.chat) {
      this.chat.t += dt;
      if (this.chat.t < LINE_TIME) return;
      this.chat.t = 0; this.chat.at += 1;
      if (this.chat.at < this.chat.chat.lines.length) this.sayLine(); else { this.chat = null; this.nextChat = 20; }
      return;
    }
    this.nextChat -= dt;
    if (this.nextChat > 0) return;
    this.nextChat = 2;
    if (!maySpeak(this.clock())) return;
    for (const chat of this.possibleChats()) {
      const at = (id) => this.guests.filter((g) => g.type.id === id && CHATTY.includes(g.state));
      const cats = at(chat.pair[0]).flatMap((a) => at(chat.pair[1]).map((b) => [a, b])).find(([a, b]) => beside(a.seat, b.seat));
      if (!cats) continue;
      noteHeard(chatId(chat), this.clock());
      this.chat = { chat: { ...chat, id: chatId(chat) }, from: chat, cats, at: 0, t: 0 };
      this.sayLine();
      return;
    }
  }
  sayLine() { const { chat, cats, at } = this.chat; this.onChat?.(chat, cats.map((g) => g.type), at); }

  /* ---------- Staff ---------- */

  updateChef(dt) {
    const c = this.chef;
    this.step(c, dt, 1.7);
    if (!c.task) {
      if (!this.orders.length || c.path) return;
      const order = this.orders.shift();
      c.task = order; order.stage = 'walk';
      this.send(c, { x: CHEF_X, y: STATIONS[order.dish.station] }, () => { order.stage = 'cook'; order.t = 0; c.back = true; c.flip = true; });
    } else if (c.task.stage === 'cook') {
      c.task.t += dt; c.back = true; c.flip = true;
      if (c.task.t > 2.6) {
        const { seat } = c.task.guest, wanted = seat.belt ? [this.plan.belt.enter] : seat.counter ? [seat.counter] : this.plan.slots;
        const slot = wanted.find((y) => !this.pass.some((p) => p.y === y));
        if (slot === undefined) return;
        const order = c.task;
        order.stage = 'carry'; order.y = slot; c.carry = order.dish;
        this.pass.push({ y: slot, order, ready: false });
        this.send(c, { x: CHEF_X + 0.4, y: slot }, () => { c.carry = null; this.pass.find((p) => p.order === order).ready = true; c.task = null; c.flip = false; });
      }
    }
  }

  tableSide(seat) { return seat.side ? seat.side : seat.slot < 0 ? { x: seat.table.x - 0.25, y: seat.table.y + 0.9 } : { x: seat.table.x + 0.75, y: seat.table.y - 0.55 }; }

  updateWaiter(w, dt) {
    this.step(w, dt, 1.9);
    if (w.path || w.gone) return;
    if (w.pause > 0) { w.pause -= dt; if (w.pause <= 0) { const f = w.after; w.after = null; f?.(); } return; }
    if (w.task) return;
    if (w.leaving) { this.send(w, DOOR, () => { w.gone = true; }); return; }
    const ready = this.pass.find((p) => p.ready && !p.claimed && p.order.guest.seat.table);
    if (ready) {
      ready.claimed = true; w.task = ready;
      this.send(w, { x: WAITER_X, y: ready.y }, () => {
        this.pass.splice(this.pass.indexOf(ready), 1);
        w.carry = ready.order.dish;
        const g = ready.order.guest;
        this.send(w, this.tableSide(g.seat), () => {
          w.carry = null; w.task = null; w.happy = this.time + 1.2;
          g.state = 'eating'; g.wait = rand(6, 9);
        });
      });
      return;
    }
    const g = this.guests.find((x) => x.state === 'ordering' && !x.served);
    if (g) {
      g.served = true; w.task = g;
      this.send(w, this.tableSide(g.seat), () => {
        w.pause = 0.9;
        w.after = () => { g.state = 'waiting'; this.orders.push({ dish: g.dish, guest: g }); w.task = null; };
      });
      return;
    }
    if (Math.hypot(w.x - w.home.x, w.y - w.home.y) > 0.2) this.send(w, w.home, () => { w.flip = false; });
  }

  /** Counter customers are handed their dish. On the belt it rides round until it reaches them. */
  serveDirect(dt) {
    const eat = (g) => { g.state = 'eating'; g.wait = rand(6, 9); };
    for (const p of [...this.pass]) if (p.ready && p.order.guest.seat.counter) { this.pass.splice(this.pass.indexOf(p), 1); eat(p.order.guest); }
    if (!this.belt) return;
    const b = this.plan.belt, n = this.belt.length;
    this.round = (this.round + dt * 0.052) % 1;
    this.belt.forEach((plate, i) => {
      const at = onBelt(b, this.round + i / n);
      if (plate.order) {
        const g = plate.order.guest, { near } = g.seat;
        if (Math.hypot(at.x - near.x, at.y - near.y) < 0.14) { plate.dish = plate.order = null; eat(g); }
      } else if (at.x === b.x0 && Math.abs(at.y - 4) < 0.2) { // passing the kitchen
        const p = this.pass.find((x) => x.ready && x.order.guest.seat.belt);
        if (p && !plate.fresh) { this.pass.splice(this.pass.indexOf(p), 1); plate.dish = p.order.dish; plate.order = p.order; plate.fresh = true; }
        else if (!plate.fresh) { plate.fresh = true; plate.dish = i % 2 ? pick(this.menu) : null; }
      } else plate.fresh = false;
    });
  }

  update(dt) {
    this.time += dt;
    this.nextGuest -= dt;
    if (this.nextGuest <= 0) {
      const free = this.freeSeat();
      if (free) {
        const fresh = this.fresh.guests.shift(), friend = !fresh && Math.random() < 0.5 && this.friendSeat();
                const here = new Set(this.guests.map((g) => g.type.id));
        const options = this.guestList.filter((g) => !here.has(g.id));
        const type = friend ? friend.type : this.guestList.find((g) => g.id === fresh) || pick(options.length ? options.flatMap((g) => (atHome(g) ? [g, g, g] : [g])) : this.guestList.filter((g) => REGULARS.includes(g.id)));
        if (type) { // otherwise everyone you know is already here
          const seat = friend ? friend.seat : this.bestSeat(type) || free;
          const g = this.makeGuest(type, seat);
          this.send(g, seat, () => { if (atHome(type)) this.floats.push({ x: g.x, y: g.y, t: 0, heart: true }); g.state = 'ready'; g.wait = 0.8; g.flip = seat.slot > 0; });
        }
        this.nextGuest = rand(2.5, 5);
      } else this.nextGuest = 1;
    }
    this.guests.forEach((g) => this.updateGuest(g, dt));
    this.guests = this.guests.filter((g) => !g.gone);
    this.updateChat(dt);
    this.updateChef(dt);
    this.serveDirect(dt);
    this.waiters.forEach((w) => this.updateWaiter(w, dt));
    if (this.waiters.some((w) => w.gone)) this.waiters = this.waiters.filter((w) => !w.gone);
    this.floats.forEach((f) => { f.t += dt; });
    this.floats = this.floats.filter((f) => f.t < 1.8);
    if (active('broom')) {
      const b = this.broom ||= { x: 4.4, y: 7.6 };
      if (!b.path) this.send(b, this.stroll());
      this.step(b, dt, 0.7);
    }
    for (const r of this.roamers) if (active(r.id)) { if (!r.path) this.send(r, this.stroll()); this.step(r, dt, r.speed); }
    this.surprises.update(dt, this.calm); // surprises just happen. Tap one to hear about it.
  }

  /* ---------- Drawing ---------- */

  put(b, x, y, flip, lift = 0, tilt = 0, sx = 1, sy = 1) {
    if (!b.ready) return;
    const c = this.ctx;
    c.save(); c.translate(x, y - lift); if (tilt) c.rotate(tilt); c.scale(flip ? -sx : sx, sy);
    c.drawImage(b.canvas, b.x, b.y, b.w, b.h); c.restore();
  }

  shadow(x, y, r) { const c = this.ctx; c.fillStyle = 'rgba(75,58,64,.16)'; c.beginPath(); c.ellipse(x, y, r, r * 0.5, 0, 0, 7); c.fill(); }

  dish(dish, x, y, size) { const b = dishPic(dish); if (b.ready) this.ctx.drawImage(b.canvas, x - size / 2, y - size * 0.9, size, size * b.h / b.w); }

  cat(cat) {
    const [sx, sy] = P(cat.x, cat.y);
    const walking = Boolean(cat.path?.length);
    const seated = cat.kind === 'guest' && !['walking', 'leaving'].includes(cat.state);
    const beat = this.time * 9 + cat.seed;
    const step = walking ? [0, 1, 0, 2][Math.floor(beat) % 4] : 0;
    const blink = (this.time + cat.seed * 1.7) % 4.2 < 0.13;
    const petted = cat.petted > this.time;
    const happy = petted || cat.happy > this.time || cat.state === 'happy' || cat.state === 'eating' || cat.state === 'leaving';
    const eyes = happy ? 'happy' : blink ? 'shut' : 'open';
    let lift = 0, tilt = 0, squash = 1;
    if (!this.calm) {
      if (walking) { lift = Math.abs(Math.sin(beat * Math.PI / 2)) * 3; tilt = Math.sin(beat * Math.PI / 2) * 0.055; }
      else if (cat.state === 'eating') squash = 1 + Math.sin(this.time * 11 + cat.seed) * 0.022;
      else if (cat.kind === 'chef' && cat.task?.stage === 'cook') { squash = 1 + Math.sin(this.time * 15) * 0.03; tilt = Math.sin(this.time * 7.5) * 0.04; }
      else squash = 1 + Math.sin(this.time * 2.4 + cat.seed) * 0.012;
      if (petted) lift += Math.abs(Math.sin((cat.petted - this.time) * 7)) * 9;
    }
    const back = cat.back && !petted;
    const c = this.ctx;
    c.save(); c.translate(sx, sy); c.scale(CAT, CAT);
    this.shadow(0, 0, 24);
    const exact = catPic(cat.look, back ? 'back' : 'front', step, back ? 'open' : eyes);
    this.put(exact.ready ? exact : catPic(cat.look, 'front', 0, 'open'), 0, 0, cat.flip, lift + (seated ? (cat.seat.table && venue === 'cafe' ? 4 : 9) : 0), tilt, 2 - squash, squash);
    if (cat.carry) { c.rotate(tilt * 1.6); this.tray(cat.carry, 0, -lift - (cat.kind === 'chef' ? 16 : 0)); }
    c.restore();
  }

  tray(dish, x, y) {
    const c = this.ctx;
    c.fillStyle = '#A8744B'; c.strokeStyle = LINE; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(x, y - 62, 24, 6.500, 0, 0, 7); c.fill(); c.stroke();
    this.dish(dish, x, y - 62, 38);
  }

  bubble(x, y, w, h, draw, pop = 1) {
    const c = this.ctx;
    c.save(); c.translate(x, y); c.scale(pop, pop);
    c.fillStyle = '#fff'; c.strokeStyle = LINE; c.lineWidth = 2.4; c.lineJoin = 'round';
    c.beginPath(); c.roundRect(-w / 2, -h - 8, w, h, 10); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-6, -9.5); c.lineTo(0, 0); c.lineTo(6, -9.5); c.fill();
    c.beginPath(); c.moveTo(-6, -8); c.lineTo(0, 0); c.lineTo(6, -8); c.stroke();
    draw(c, -h / 2 - 8);
    c.restore();
  }

  /** Three bouncing dots over whoever is speaking. The words are on the card below. */
  talking(x, y) {
    this.bubble(x, y - 58, 44, 30, (k, mid) => {
      k.fillStyle = '#34497A';
      for (let i = 0; i < 3; i++) { k.beginPath(); k.arc(-11 + i * 11, mid - (this.calm ? 0 : Math.max(0, Math.sin(this.time * 7 - i * 0.9)) * 4), 3.4, 0, 7); k.fill(); }
    });
  }

  heart(c, x, y, s) {
    c.fillStyle = '#F0616D'; c.strokeStyle = LINE; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y + s * 0.75);
    c.bezierCurveTo(x - s * 1.5, y - s * 0.15, x - s * 0.75, y - s * 1.1, x, y - s * 0.35);
    c.bezierCurveTo(x + s * 0.75, y - s * 1.1, x + s * 1.5, y - s * 0.15, x, y + s * 0.75);
    c.fill(); c.stroke();
  }

  draw() {
    const c = this.ctx, k = this.scale * this.ratio;
    if (!k) return;
    c.setTransform(k, 0, 0, k, 0, 0);
    c.fillStyle = look.room.yard?.[0] || '#E3EEF3'; c.fillRect(0, 0, VIEW_W, this.viewH);
    // The room is one tile longer to the left, so the middle sits slightly left of the back corner.
    c.translate(VIEW_W / 2 + HW / 2 + this.pan, this.originY);

    const bg = bitmap(`room ${venue} ${new Date().toDateString()} ${new Date().getHours()}`, () => roomBackground(new Date(), look.room), [-560, -470, 1120, 1240]);
    if (!bg.ready) return;
    c.drawImage(bg.canvas, bg.x, bg.y, bg.w, bg.h);
    const flat = [-370, -190, 740, 720];
    for (const id of ['carpet', 'lanterns']) if (active(id)) { const o = bitmap(`flat ${id}`, OVERLAYS[id], flat); if (o.ready) c.drawImage(o.canvas, o.x, o.y, o.w, o.h); }

    if (magicOn(WEATHER) && !this.calm) this.drawWeather(c);
    this.keeps.forEach((k, i) => {
      const b = iconPic(k.icon), [x, y] = shelfSpot(i);
      if (b.ready) { c.save(); c.transform(0.24, 0.24 * WALL_SLOPE, 0, 0.24, x, y); c.drawImage(b.canvas, b.x, b.y, b.w, b.h); c.restore(); }
    });

    const things = [];
    const add = (depth, fn) => things.push({ depth, fn });
    for (const s of this.seats) if (!s.table || this.tables.includes(s.table)) add(s.x + s.y - 0.6, () => { const [x, y] = P(s.x, s.y); this.put(furniture(!s.table ? 'seat' : s.slot < 0 ? 'cushion' : 'cushion2'), x, y, false, 0, 0, STUFF, STUFF); });
    for (const t of this.tables) add(t.x + t.y, () => {
      const [x, y] = P(t.x, t.y);
      this.put(furniture('table'), x, y, false, 0, 0, STUFF, STUFF);
      for (const g of this.guests) if (g.seat.table === t && g.state === 'eating' && g.dish) this.dish(g.dish, x + g.seat.slot * 10, y - 9, 25);
    });
    for (const y of PASS_YS) add(PASS_X + y, () => {
      const [px, py] = P(PASS_X, y);
      this.put(furniture('pass'), px, py);
    });
    const stand = (dish, x, y, z, size, over) => add(x + y + over, () => { const [a, b] = P(x, y); this.dish(dish, a, b - z + 5, size); });
    for (const p of this.pass) if (p.ready) stand(p.order.dish, PASS_X, p.y, COUNTER_H, 30, 0.55);
    for (const g of this.guests) if (g.seat.plate && g.state === 'eating' && g.dish) stand(g.dish, g.seat.plate.x, g.seat.plate.y, g.seat.plate.z, 27, 0.55);
    if (this.belt) {
      BELT_PIECES.forEach((piece, i) => add(piece.depth, () => { const b = beltPiece(i); if (b.ready) c.drawImage(b.canvas, b.x, b.y, b.w, b.h); }));
      // Plates belong to the piece they are on, so they never slip underneath it.
      this.belt.forEach((plate, i) => { if (!plate.dish) return; const at = onBelt(this.plan.belt, this.round + i / this.belt.length); const home = BELT_PIECES[Math.max(0, Math.min(3, Math.floor((at.x - 3.4) / 0.9)))].depth; add(Math.max(home + 0.02 + at.y / 100, at.x + 4.2), () => { const [a, b] = P(at.x, at.y); c.fillStyle = plate.order ? '#FFE08A' : '#fff'; c.strokeStyle = LINE; c.lineWidth = 1.6; c.beginPath(); c.ellipse(a, b - this.plan.belt.high, 13, 7, 0, 0, 7); c.fill(); c.stroke(); this.dish(plate.dish, a, b - this.plan.belt.high + 3, 23); }); });
    }
    for (const d of DECOR) if (active(d.id)) add(d.x + this.decorY(d) + (d.z ? 0.05 : 0), () => {
      const [x, y] = P(d.x, this.decorY(d));
      if (!d.z) this.shadow(x, y + 2, 26);
      if (d.icon) { const k = d.size / 100; this.put(iconPic(d.icon), x, y + 6, false, d.floats ? 12 + (this.calm ? 0 : Math.sin(this.time * 1.6) * 5) : 0, 0, k, k); return; }
      this.put(furniture(d.art), x, y - (d.z || 0), false, 0, d.art === 'sakura' && !this.calm ? Math.sin(this.time) * 0.012 : 0, d.z ? 0.8 : 1, d.z ? 0.8 : 1);
    });
    if (active('broom') && this.broom) add(this.broom.x + this.broom.y, () => {
      const [x, y] = P(this.broom.x, this.broom.y), swing = Math.sin(this.time * 5) * 0.28;
      this.shadow(x, y + 3, 15);
      this.put(furniture('broom'), x, y, false, 5 + Math.sin(this.time * 2.5) * 3, swing, STUFF, STUFF);
      c.fillStyle = '#FFD968';
      for (let i = 0; i < 4; i++) { const p = (this.time * 0.8 + i / 4) % 1; c.globalAlpha = 1 - p; c.beginPath(); c.arc(x - 14 + i * 9, y - 6 - p * 26, 2.4, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    });
    if (magicOn(SEASON)) add(CORNER.x + CORNER.y, () => {
      const [x, y] = P(CORNER.x, CORNER.y);
      this.put(furniture('stand'), x, y);
      this.put(iconPic(corner().icon), x, y - 24, false, 0, 0, 0.46, 0.46);
    });
    for (const r of this.roamers) if (active(r.id)) add(r.x + r.y, () => {
      const [x, y] = P(r.x, r.y), hop = this.calm ? 0 : r.floats ? Math.sin(this.time * 2) * 7 : Math.abs(Math.sin(this.time * 4.4)) * 12, k = r.size / 100;
      this.shadow(x, y + 2, r.floats ? 9 : 14);
      if (r.floats) { c.fillStyle = 'rgba(150,220,255,.28)'; c.beginPath(); c.arc(x, y - r.floats - hop - 16, 25, 0, 7); c.fill(); }
      this.put(iconPic(r.id), x, y + 3, r.flip, (r.floats || 0) + hop, 0, k, k * (r.floats ? 1 : 1 + Math.cos(this.time * 8.8) * 0.06));
    });
    for (const s of this.surprises.sprites()) if (s.floor) add(s.floor[0] + s.floor[1] + (this.plan.aisle || 0), () => { const [x, y] = P(s.floor[0] + (this.plan.aisle || 0), s.floor[1]); this.shadow(x, y, s.size * 0.4); this.sprite(c, { ...s, x, y: y - (s.lift || 0) + s.size * 0.45 - s.size / 2 }); });
    for (const cat of [...this.guests, this.chef, ...this.waiters]) add(cat.x + cat.y, () => this.cat(cat));
    things.sort((a, b) => a.depth - b.depth).forEach((t) => t.fn());

    this.drawAir(c);
  }

  decorY(d) { return d.id === 'lucky' && this.plan.lucky ? this.plan.lucky : d.y; }

  /** One picture from a surprise, centred on x, y. */
  sprite(c, s) {
    c.save(); c.globalAlpha = Math.max(0, Math.min(1, s.alpha ?? 1)); c.translate(s.x, s.y);
    if (s.glow) { c.fillStyle = 'rgba(246,241,154,.3)'; c.beginPath(); c.arc(0, 0, s.size * 3, 0, 7); c.fill(); c.fillStyle = s.glow; c.beginPath(); c.arc(0, 0, s.size, 0, 7); c.fill(); c.restore(); return; }
    if (s.trail) { const g = c.createLinearGradient(0, 0, ...s.trail); g.addColorStop(0, 'rgba(255,224,138,.9)'); g.addColorStop(1, 'rgba(255,224,138,0)'); c.strokeStyle = g; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(...s.trail); c.stroke(); }
    if (s.tilt) c.rotate(s.tilt);
    const b = iconPic(s.icon), k = s.size / 100;
    c.scale(k, k * (s.squash || 1));
    if (b.ready) c.drawImage(b.canvas, b.x, b.y + 46, b.w, b.h);
    c.restore();
  }

  /** Snow, petals, leaves or rain, falling around the building but never inside it. */
  drawWeather(c) {
    const kind = falling();
    if (!kind) return;
    c.save(); c.beginPath(); c.rect(-700, -700, 1400, 1800);
    SILHOUETTE.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip('evenodd');
    const top = -this.originY, tall = this.viewH, left = -VIEW_W / 2 - HW / 2 - this.pan;
    for (let i = 0; i < 34; i++) {
      const pace = kind === 'rain' ? 420 : 24 + (i % 5) * 7;
      const y = top + ((i * 97 + this.time * pace) % (tall + 20)) - 10, x = left + ((i * 137) % VIEW_W) + (kind === 'rain' ? 0 : Math.sin(this.time * 0.8 + i) * 12);
      if (kind === 'rain') { c.strokeStyle = 'rgba(110,150,190,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 2, y + 12); c.stroke(); continue; }
      c.fillStyle = kind === 'snow' ? '#fff' : kind === 'petal' ? '#F6AEBD' : i % 2 ? '#DB7B3A' : '#E9B44C';
      c.beginPath(); c.ellipse(x, y, kind === 'snow' ? 2.2 + (i % 3) : 4.5, kind === 'snow' ? 2.2 + (i % 3) : 2.6, this.time * 0.7 + i, 0, 7); c.fill();
    }
    c.restore();
  }

  /** Steam, bubbles, hearts and floating lights, above everything else. */
  drawAir(c) {
    const task = this.chef.task;
    if (task?.stage === 'cook') {
      const [x, y] = P(0.5, STATIONS[task.dish.station]);
      c.fillStyle = '#fff';
      for (let i = 0; i < 4; i++) { const p = (this.time * 0.7 + i / 4) % 1; c.globalAlpha = (1 - p) * 0.8; c.beginPath(); c.arc(x + Math.sin(p * 6 + i) * 7, y - 54 - p * 34, 4 + p * 7, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      const [cx, cy] = P(this.chef.x, this.chef.y);
      this.bubble(cx, cy - 58, 40, 40, (k, mid) => {
        k.lineWidth = 4; k.strokeStyle = '#F2B73F'; k.beginPath(); k.arc(0, mid, 15.500, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, task.t / 2.6)); k.stroke();
        this.dish(task.dish, 0, mid + 10, 23);
      });
    }
    for (const g of this.guests) {
      const [x, y] = P(g.x, g.y);
      if (this.chat?.cats[this.chat.chat.lines[this.chat.at].who] === g) { this.talking(x, y); continue; }
      if (g.state === 'ordering' || g.state === 'waiting') {
        const asking = g.state === 'ordering';
        this.bubble(x, y - 58 + (asking && !this.calm ? Math.sin(this.time * 5) * 2 : 0), 42, 38, (k, mid) => { k.globalAlpha = asking ? 1 : 0.55; this.dish(g.dish, 0, mid + 14, 32); });
      } else if (g.state === 'happy') this.bubble(x, y - 58, 36, 32, (k, mid) => this.heart(k, 0, mid, 9));
    }
    for (const f of this.floats) { const [x, y] = P(f.x, f.y); c.globalAlpha = 1 - f.t / 1.8; for (let i = 0; i < 3; i++) this.heart(c, x - 22 + i * 22, y - 52 - f.t * (26 + i * 9), 5 + i % 2 * 2); c.globalAlpha = 1; }
    for (const s of this.surprises.sprites()) if (!s.floor) this.sprite(c, s);
    if (active('stars')) [[0, 7.6], [0, 4.8], [0, 2.1], [2.1, 0], [4.7, 0], [7.3, 0]].forEach(([sx, sy], i) => {
      const [x, y] = P(sx, sy, 178 + Math.sin(this.time * 1.3 + i * 2) * 7);
      c.fillStyle = 'rgba(255,233,150,.22)'; c.beginPath(); c.arc(x, y, 24 + Math.sin(this.time * 2 + i) * 3, 0, 7); c.fill();
      this.put(furniture('star'), x, y, false, 0, Math.sin(this.time + i) * 0.2);
    });
    for (const cat of [...this.guests, this.chef, ...this.waiters]) if (cat.petted > this.time) {
      const [x, y] = P(cat.x, cat.y);
      if (!cat.say) { if (!cat.quiet) this.talking(x, y); continue; }
      c.font = `700 14px ${FONT}`;
      const w = c.measureText(cat.say).width + 24;
      const left = -(VIEW_W / 2 + HW / 2 + this.pan) + w / 2 + 8, right = left + VIEW_W - w - 16;
      this.bubble(Math.min(right, Math.max(left, x)), y - 64, w, 32, (k, mid) => { k.fillStyle = '#2B3350'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(cat.say, 0, mid + 1); });
    }
  }

  /* ---------- Touch: drag to look around, tap a cat to say hello ---------- */

  pet(cat) {
    const guest = cat.kind === 'guest', lines = guest ? cat.lines.filter((l) => !hushed(lineId(l[0]))) : cat.lines;
    cat.count = (cat.count || 0) + 1;
    if (!lines.length) { cat.petted = this.time + 2.4; cat.quiet = true; this.floats.push({ x: cat.x, y: cat.y, t: 0 }); return; } // every line was closed: just a happy hop
    const line = lines[(cat.count - 1) % lines.length];
    if (!guest) { cat.say = line; cat.petted = this.time + 2.4; return; }
    // Customers speak on the card below, with furigana. Any chat going on stops politely.
    this.chat = null; this.nextChat = 20;
    cat.say = ''; cat.quiet = false; cat.petted = this.time + 2.4;
    this.onChat?.({ id: lineId(line[0]), lines: [{ who: 0, text: line[0], english: line[1] }] }, [cat.type], 0);
  }

  /** Shows a line about a thing rather than a cat. With an id, it can be hearted or closed for good. */
  tell(thing, [text, english], id) { this.chat = null; this.nextChat = 20; this.onChat?.({ id, lines: [{ who: 0, text, english }] }, [{ icon: thing.icon }], 0); }

  /** What is under a tap, if it is something other than a cat. */
  thingAt(x, y) {
    const near = (px, py, reach) => Math.hypot(px - x, py - y) < reach;
    const { now } = this.surprises;
    if (now && this.surprises.sprites().some((s) => { const [a, b] = s.floor ? P(s.floor[0] + (this.plan.aisle || 0), s.floor[1]) : [s.x, s.y]; return near(a, b - (s.floor ? 18 : 0), Math.max(26, s.size * 0.5)); })) { const id = lineId(now.item.line[0]); return () => (hushed(id) ? this.tell(now.item, [now.item.jp, now.item.en]) : this.tell(now.item, now.item.line, id)); }
    const at = this.keeps.findIndex((_, i) => { const [a, b] = shelfSpot(i); return near(a, b - 11, 13); });
    if (at >= 0) { const k = this.keeps[at]; return () => this.tell(k, [k.jp, `${k.en}. From a story in ${k.topic}.`]); }
    const [cx, cy] = P(CORNER.x, CORNER.y);
    if (magicOn(SEASON) && near(cx, cy - 38, 30)) { const now = corner(); return () => this.tell(now, [now.text, now.english]); }
    const things = [...DECOR.filter((d) => active(d.id)), ...this.roamers.filter((r) => active(r.id))];
    const d = things.find((t) => { const [a, b] = P(t.x, this.decorY(t)); return near(a, b - 22 - (t.floats > 1 ? t.floats : 0), 26); });
    if (!d) return null;
    const item = CAFE.find((i) => i.id === d.id);
    return () => this.tell(item, [item.jp, item.en]);
  }

  bindPointer() {
    let from = null;
    this.canvas.addEventListener('pointerdown', (e) => { from = { x: e.clientX, y: e.clientY, pan: this.pan, moved: false }; this.canvas.setPointerCapture(e.pointerId); });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!from) return;
      const dx = e.clientX - from.x;
      if (Math.abs(dx) > 6) from.moved = true;
      if (from.moved) this.pan = Math.max(-this.maxPan, Math.min(this.maxPan, from.pan + dx / this.scale));
    });
    this.canvas.addEventListener('pointercancel', () => { from = null; });
    this.canvas.addEventListener('pointerup', (e) => {
      const tap = from && !from.moved; from = null;
      if (!tap) return;
      const r = this.canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / this.scale - (VIEW_W / 2 + HW / 2 + this.pan), y = (e.clientY - r.top) / this.scale - this.originY;
      const hit = [...this.guests, this.chef, ...this.waiters]
        .map((cat) => { const [cx, cy] = P(cat.x, cat.y); return { cat, d: Math.hypot(cx - x, (cy - 25 - y) * 0.8) }; })
        .filter((h) => h.d < 32).sort((a, b) => a.d - b.d)[0];
      if (hit) this.pet(hit.cat); else (this.thingAt(x, y) || (() => { if (!this.chat) this.onChat?.(null); }))(); // a tap on nothing puts the card away
    });
  }
}

