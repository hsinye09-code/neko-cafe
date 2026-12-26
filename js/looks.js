// How each place looks: its room, furniture, staff clothes and where everyone sits.
import { box, poly, P, S, pts, onLeft, onRight, HOME_LOOK, MAKE, COUNTER_H, ROOM_X, ROOM_Y } from './room.js';
import { LINE } from './line.js';
import { ICONS } from './icons.js';
import { nationLooks } from './looks2.js';

const FONT = 'Hiragino Maru Gothic ProN, BIZ UDPGothic, Yu Gothic UI, Meiryo, sans-serif';
const strip = (x, text, i) => `<g transform="translate(${x} 0)"><rect width="12" height="${text.length * 11 + 6}" fill="#FFFDF8" ${S}/>${[...text].map((c, n) => `<text x="6" y="${12 + n * 11}" text-anchor="middle" font-size="9.500" font-weight="700" font-family="${FONT}" fill="${i % 2 ? '#34497A' : '#C4423B'}">${c}</text>`).join('')}</g>`;
const pic = (name, x, y, size) => `<g transform="translate(${x} ${y}) scale(${size / 100})">${ICONS[name]}</g>`;
const barrelEnd = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#A9774C" ${S}/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="#C99462" stroke="${LINE}" stroke-width="1.600"/><path d="M${x - r + 6} ${y}H${x + r - 6}M${x} ${y - r + 6}V${y + r - 6}" stroke="#A9774C" stroke-width="1.600"/><circle cx="${x}" cy="${y + r * 0.45}" r="3" fill="#F2C94F" ${S}/>`;

/* ---------- Seats ---------- */
// A seat at a counter or belt is served directly: plate says where the dish goes, row and place say who sits beside whom.
const counterSeats = [1.7, 2.9, 4.1].map((y, i) => ({ x: 4, y, slot: -1, row: 'counter', place: i, counter: y, plate: { x: 3.1, y, z: COUNTER_H }, side: { x: 4.85, y } }));
export const BELT = { y: 4, high: 20, from: 3.4, to: 6.95, x0: 3.72, x1: 6.62, y0: 3.57, y1: 4.43, slots: 12, enter: 4 };
const beltSeats = [
  ...[4.4, 5.45, 6.5].map((x, i) => ({ x, y: 2.5, slot: 1, row: 'far', place: i, belt: true, near: { x, y: BELT.y0 }, plate: { x, y: 3.27, z: BELT.high }, side: { x, y: 1.5 } })),
  ...[4.4, 5.45, 6.5].map((x, i) => ({ x, y: 5.5, slot: -1, row: 'near', place: i, belt: true, near: { x, y: BELT.y1 }, plate: { x, y: 4.73, z: BELT.high }, side: { x, y: 6.3 } })),
];
const WIDE = [{ x: 6.45, y: 2.5 }, { x: 5.95, y: 5.7 }, { id: 'table3', x: 8.2, y: 4.5 }, { id: 'table4', x: 8.05, y: 7.8 }, { id: 'table5', x: 5.75, y: 9 }];
const HOME = { tables: WIDE, slots: [2, 3, 4, 5], homes: [{ x: 3.95, y: 3.2 }, { x: 3.95, y: 5.2 }] };
const COUNTER = { tables: WIDE, direct: counterSeats, slots: [4.95, 5.5], homes: [{ x: 4.5, y: 5.6 }, { x: 4.5, y: 6.7 }], lucky: 6.15 };
const SUSHI = {
  tables: [{ id: 'table3', x: 5.3, y: 7.9 }, { id: 'table4', x: 8.1, y: 7.6 }, { id: 'table5', x: 6.6, y: 9.5 }], direct: beltSeats, belt: BELT,
  slots: [2, 6], homes: [{ x: 4.2, y: 6.5 }, { x: 7.9, y: 5.2 }], lucky: 5, aisle: 3.4,
};

/* ---------- The belt, in four pieces so cats can sit in front of it and behind it ---------- */
const { high: H } = BELT;
export const BELT_PIECES = [[3.4, 4.3], [4.3, 5.2], [5.2, 6.1], [6.1, 6.95]].map(([a, b], i) => {
  const flat = (x0, y0, x1, y1, c) => poly([P(x0, y0, H), P(x1, y0, H), P(x1, y1, H), P(x0, y1, H)], c, '');
  const x0 = i === 0 ? 3.5 : a, x1 = i === 3 ? 6.84 : b;
  const slats = []; for (let x = x0 + 0.15; x < x1; x += 0.3) slats.push(`M${pts([P(x, 3.36, H), P(x, 3.78, H)])}M${pts([P(x, 4.22, H), P(x, 4.64, H)])}`);
  return { depth: (a + b) / 2 + 4, art: box(a, 3.1, b - a, 1.8, H, '#F0D6A8', '#5B86AD', '#4B7399')
    + flat(x0, 3.36, x1, 3.78, '#5C6470') + flat(x0, 4.22, x1, 4.64, '#5C6470') + (i === 0 ? flat(3.5, 3.36, 3.92, 4.64, '#5C6470') : '') + (i === 3 ? flat(6.42, 3.36, 6.84, 4.64, '#5C6470') : '')
    + `<path d="${slats.join('')}" stroke="#7B8592" stroke-width="1.600"/>` };
});

/* ---------- Rooms ---------- */
const checks = (() => {
  let s = '';
  for (let i = 0; i < 5; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) s += poly([P(4 + i, j), P(5 + i, j), P(5 + i, j + 1), P(4 + i, j + 1)], '#F0C3A6', '');
  return s;
})();
const river = (() => {
  const towers = [[0, 40, 46], [34, 64, 30], [58, 34, 40], [92, 76, 26], [112, 48, 40], [184, 58, 34], [212, 82, 28], [236, 44, 40], [270, 66, 36]];
  return `<rect width="306" height="150" fill="#26345F"/><circle cx="262" cy="26" r="13" fill="#FFF0C2"/><g fill="#FFF6D8">${[[20, 34], [66, 22], [104, 40], [150, 26], [196, 36], [232, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600"/>`).join('')}</g>
    ${towers.map(([x, t, w], i) => `<rect x="${x}" y="${104 - t}" width="${w}" height="${t}" fill="${i % 2 ? '#3A4A7C' : '#33416F'}"/>${Array.from({ length: Math.floor(t / 13) }, (_, k) => `<path d="M${x + 6} ${104 - t + 9 + k * 12}h${w - 12}" stroke="#FFD968" stroke-width="4" stroke-dasharray="${i % 2 ? '4 7' : '6 5'}" opacity=".85"/>`).join('')}`).join('')}
    <rect y="104" width="306" height="46" fill="#2F4B7C"/>${towers.map(([x, , w], i) => `<path d="M${x + w / 2} 108v${14 + (i % 3) * 7}" stroke="${['#FFD968', '#EF7B6E', '#A6DDF0'][i % 3]}" stroke-width="7" stroke-linecap="round" opacity=".5"/>`).join('')}
    <path d="M0 122H306M0 136H306" stroke="${LINE}" stroke-width="6"/><path d="M0 122H306M0 136H306" stroke="#8E5F40" stroke-width="3"/>`;
})();
const awning = (a, b) => Array.from({ length: 17 }, (_, i) => `<path d="M${i * 18} 0h18v20q-9 9-18 0Z" fill="${i % 2 ? b : a}" ${S}/>`).join('');
const leaves = (n, seed) => Array.from({ length: n }, (_, i) => `<circle cx="${i * 21 + 6}" cy="${4 + ((i * 7 + seed) % 5) * 3}" r="${12 + ((i * 3 + seed) % 3) * 3}" fill="${['#7FA86A', '#93BB78', '#6E9A5C'][(i + seed) % 3]}" ${S}/>`).join('') + Array.from({ length: Math.floor(n / 3) }, (_, i) => `<circle cx="${i * 62 + 24}" cy="${20 + (i % 2) * 6}" r="4" fill="${i % 2 ? '#FFFDF8' : '#F7A9B5'}" ${S}/>`).join('');
const moss = [[6.4, 2.6, 54, 34], [5.8, 5.8, 52, 32], [7.9, 7.6, 50, 32], [5.3, 9, 40, 22]].map(([x, y, rx, ry]) => { const [a, b] = P(x, y); return `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" fill="#B5CC8B"/><ellipse cx="${a - 8}" cy="${b - 4}" rx="${rx * 0.6}" ry="${ry * 0.6}" fill="#C6D99E"/>`; }).join('');
const rug = (() => { const [a, b] = P(6.6, 5.4); return `<ellipse cx="${a}" cy="${b}" rx="132" ry="98" fill="#7FA6A0" ${S}/><ellipse cx="${a}" cy="${b}" rx="116" ry="85" fill="none" stroke="#F2E2B8" stroke-width="4"/><path d="M${a} ${b - 40}l10 28 30 12-30 12-10 28-10-28-30-12 30-12z" fill="#F2E2B8"/>`; })();
const banner = (x, c) => `<g transform="translate(${x} 0)"><path d="M0 0H30V54L15 44L0 54Z" fill="${c}" ${S}/><path d="M15 12Q24 14 25 24Q18 22 15 30Q12 22 5 24Q6 14 15 12Z" fill="#FFF6E0"/></g>`;

const HOME_FURNITURE = {}; // the drawings in room.js
export const LOOKS = {
  cafe: { room: HOME_LOOK, plan: HOME, furniture: HOME_FURNITURE, chef: 'chef', waiter: 'waiter', lines: ['おいしく作るにゃ！', '火加減が大事なんだ。', '味見は、まかせて！'] },
  'v-ramen': {
    room: {
      ...HOME_LOOK, walls: ['#E8A583', '#FFF1D4'], beam: '#8A4A3B', top: '#A65F4A', slab: ['#A05B45', '#874A38'], floor: '#FBE6CC', plank: '#F0D3B2', mats: null, rug: checks, frame: '#B5483C',
      sign: ['ねこラーメン', '#C4423B', '#FFF6E0'], noren: '#C4423B', units: ['#E9EEF1', '#B9C4CB', '#A3B0B9'], props: ['kyusu', 'hotpot', 'porkbowl'], jars: ['#C4423B', '#F2C94F', '#5C6470', '#FFFDF8', '#7FA05A'],
      art: onRight(5.25, 118, ['醤油', '味噌', '餃子'].map((t, i) => strip(i * 14, t, i)).join('')) + onRight(0.15, 118, ['大盛り', '替え玉'].map((t, i) => strip(i * 14, t, i + 1)).join('')),
    },
    plan: COUNTER, chef: 'ramenChef', waiter: 'happi', lines: ['麺は、ゆで加減が命！', 'スープは朝から煮込んだよ。', 'へい、お待ち！'],
    furniture: { pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#E9B77E', '#C4423B', '#A93831'), table: MAKE.table('#F3CF97', '#A9502F', '#DDAE70'), cushion: MAKE.stool('#D9574B', '#8E5F40'), cushion2: MAKE.stool('#D9574B', '#8E5F40'), seat: MAKE.stool('#D9574B', '#8E5F40') },
  },
  'v-sushi': {
    room: {
      ...HOME_LOOK, walls: ['#A9CFDE', '#F7F9F6'], beam: '#4B6F8E', top: '#6A8FAE', slab: ['#8FA3B0', '#7A8F9D'], floor: '#EEE2C8', plank: '#DECDA8', mats: null, frame: '#4B6F8E',
      sign: ['回転ねこ寿司', '#FFFDF8', '#34497A'], noren: '#34497A', units: ['#FFFDF8', '#D7BE92', '#C4A878'], props: ['yunomi', 'pot', 'fish'], jars: ['#34497A', '#8CBF5F', '#FFFDF8', '#E4505F', '#F2C94F'],
      art: onRight(5.25, 118, ['大漁', '旬の魚'].map((t, i) => strip(i * 16, t, i + 1)).join('')) + onRight(0, 34, Array.from({ length: 13 }, (_, i) => `<path d="M${i * 23.5} 22a11.750 11.750 0 0 1 23.500 0M${i * 23.5 + 5} 22a6.500 6.500 0 0 1 13.500 0" fill="none" stroke="#8FB8CE" stroke-width="2.600"/>`).join('')),
    },
    plan: SUSHI, chef: 'sushiChef', waiter: 'happiBlue', lines: ['今日のおすすめは、鮪だよ！', 'お皿は、とってもいいんだよ。', 'わさび、入れる？'],
    furniture: { pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#F0D6A8', '#5B86AD', '#4B7399'), table: MAKE.table('#FFFDF8', '#5B86AD', '#D9E4EA'), cushion2: MAKE.stool('#6F8FC4', '#4B6F8E'), cushion: MAKE.stool('#6F8FC4', '#4B6F8E'), seat: MAKE.stool('#6F8FC4', '#4B6F8E') },
  },
  'v-yatai': {
    room: {
      ...HOME_LOOK, walls: ['#A24A44', '#26345F'], beam: '#6E4A33', top: '#8E5F40', slab: ['#6B7390', '#596180'], floor: '#9AA3BA', plank: '#868FA8', mats: null, open: true, yard: ['#4A5678', '#56638A', '#5E8A74'],
      sign: ['ねこ屋台', '#FFF0C2', '#C4423B'], noren: '#C4423B', units: ['#D9B27C', '#8E5F40', '#7A4F35'], fridge: ['#C98F5E', '#A9774C', '#94663F'], props: ['oden', 'yakitori', 'roe'], jars: ['#F2C94F', '#FFFDF8', '#5B86AD', '#7FA05A', '#EF7B6E'],
      art: onRight(0, 150, river), over: onRight(0, 150, awning('#D9574B', '#FFF6E0')),
      rug: Array.from({ length: 24 }, (_, i) => { const [a, b] = P(3.4 + (i % 6) * 0.98 + (Math.floor(i / 6) % 2) * 0.4, 0.9 + Math.floor(i / 6) * 2.4); return `<ellipse cx="${a}" cy="${b}" rx="22" ry="13" fill="#A9B2C8"/>`; }).join(''),
    },
    plan: COUNTER, chef: 'happi', waiter: 'happi', lines: ['おでん、よく染みてるよ。', '川の風が、涼しいね。', 'もう一本、焼こうか？'],
    furniture: { pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#E0B67E', '#8E5F40', '#7A4F35'), table: MAKE.barrel('#E0B67E', '#A9774C', '#F2C94F'), cushion: MAKE.stool('#EF7B6E', '#6E4A33'), cushion2: MAKE.stool('#F2C94F', '#6E4A33'), seat: MAKE.stool('#EF7B6E', '#6E4A33') },
  },
  'v-tavern': {
    room: {
      ...HOME_LOOK, walls: ['#B9C7B4', '#EADBBE'], beam: '#6E4A33', top: '#8A6145', slab: ['#8F8578', '#7B7266'], floor: '#D3A878', plank: '#BC8E5E', mats: null, rug, frame: '#6E4A33', round: true,
      sign: ['風の酒場', '#4F8A7E', '#FFF6E0'], noren: '#4F8A7E', units: ['#D9A066', '#8E5F40', '#7A4F35'], fridge: ['#C98F5E', '#8E5F40', '#7A4F35'], props: ['cider', 'pot', 'bread'], jars: ['#8E62B8', '#4F8A7E', '#D9574B', '#F2C94F', '#A6DDF0'],
      art: onRight(5.2, 130, banner(0, '#4F8A7E')) + onRight(8.4, 44, barrelEnd(0, 14, 17)) + onRight(0.1, 134, banner(2, '#5B86AD')),
    },
    plan: HOME, chef: 'tavernKeeper', waiter: 'tavernWaiter', lines: ['葡萄ジュースも、自慢の味だよ。', '一曲歌えば、一杯おまけ！', '今日は、いい風が吹いてるね。'],
    furniture: { pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#C98F5E', '#8E5F40', '#7A4F35'), table: MAKE.barrel('#D9A066', '#9A6A43', '#5C6470'), cushion: MAKE.stool('#C98F5E', '#6E4A33'), cushion2: MAKE.stool('#C98F5E', '#6E4A33') },
  },
  'v-forest': {
    room: {
      ...HOME_LOOK, walls: ['#A9C592', '#DCE8BF'], beam: '#7A5A3E', top: '#94714F', slab: ['#8A6B4C', '#745840'], floor: '#E0CDA0', plank: '#CDB684', mats: null, rug: moss, frame: '#7A5A3E', round: true,
      sign: ['森の喫茶', '#7A5A3E', '#FFF6E0'], noren: '#6E9A5C', units: ['#E9D3A4', '#A98560', '#94714F'], fridge: ['#C9A878', '#A98560', '#94714F'], props: ['yakan', 'mushroom', 'basket'], jars: ['#F7A9B5', '#A5CF78', '#FFFDF8', '#C98AE0', '#F2C94F'],
      art: onRight(5.15, 92, pic('firefly', 0, 0, 38)),
      over: onLeft(ROOM_Y, 161, leaves(17, 1)) + onRight(0, 161, leaves(15, 3)),
    },
    plan: HOME, chef: 'forestCook', waiter: 'leafApron', lines: ['木の実は、今朝拾ったの。', '茸の椅子、ふかふかでしょう？', '小さな声で話すと、森が答えるよ。'],
    furniture: { pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#E0BE8A', '#A98560', '#94714F'), table: MAKE.barrel('#EBD3A2', '#A98560', '#8CBF5F'), cushion: MAKE.toadstool('#E4705F'), cushion2: MAKE.toadstool('#E9A94C') },
  },
};
Object.assign(LOOKS, nationLooks({ HOME, COUNTER }));
export const lookOfPlace = (id) => LOOKS[id] || LOOKS.cafe;

/** A little shopfront, for the shop. */
export function shopfront(venue) {
  const { room } = lookOfPlace(venue.id);
  return `<svg class="thumb" viewBox="-50 -100 100 112" aria-hidden="true"><path d="M-40 6V-62H40V6Z" fill="${room.walls[1]}" ${S}/><path d="M-46-60L-34-86H34L46-60Z" fill="${room.top}" ${S}/>
    <rect x="-34" y="-58" width="68" height="17" rx="3" fill="${room.sign[1]}" ${S}/><text y="-45.500" text-anchor="middle" font-size="${room.sign[0].length > 5 ? 10 : 12}" font-weight="700" font-family="${FONT}" fill="${room.sign[2]}">${room.sign[0]}</text>
    <path d="M-32 6V-34H-6V6Z" fill="${room.noren}" ${S}/><path d="M-19-34V-14" stroke="${LINE}" stroke-width="1.600"/><path d="M-32-14H-6V6H-32Z" fill="${room.beam}" ${S}/><g transform="translate(-2 -36) scale(.4)">${ICONS[venue.icon]}</g></svg>`;
}
