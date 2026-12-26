// Rooms inspired by the nations of Teyvat. The shapes are our own: mood and colours only, no game artwork.
import { box, poly, P, S, onLeft, onRight, HOME_LOOK, MAKE, COUNTER_H, ROOM_Y } from './room.js';
import { LINE } from './line.js';

const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const around = (over) => onLeft(ROOM_Y, 150, over(340)) + onRight(0, 150, over(306)); // hung along the top of both walls
const ring = (rx, fill, inner = '', at = [6.6, 5.4]) => { const [a, b] = P(...at); return `<g transform="translate(${a} ${b})"><ellipse rx="${rx}" ry="${rx * 0.74}" fill="${fill}" ${S}/>${inner}</g>`; };
const oval = (rx, c, w = 4) => `<ellipse rx="${rx}" ry="${rx * 0.74}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const bunting = (colours, w = 26) => (len) => `<path d="M0 2H${len}" stroke="${LINE}" stroke-width="2.400"/>` + many(Math.floor(len / w), (i) => `<path d="M${i * w + 2} 2H${i * w + w - 2}L${i * w + w / 2} 24Z" fill="${colours[i % colours.length]}" ${S}/>`);
const drapes = (c, trim) => (len) => { const n = Math.round(len / 44), w = len / n; return many(n, (i) => `<path d="M${i * w} 0H${(i + 1) * w}Q${(i + 0.5) * w} 42 ${i * w} 0Z" fill="${c}" ${S}/><path d="M${i * w + 7} 8Q${(i + 0.5) * w} 30 ${(i + 1) * w - 7} 8" fill="none" stroke="${trim}" stroke-width="2.600"/>`) + many(n + 1, (i) => `<path d="M${i * w} 0v14" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>`); };
const icicles = (len) => `<path d="M0 0H${len}V8${many(Math.floor(len / 17), (i) => { const x = len - i * 17; return `L${x - 6} ${[24, 15, 30, 18][i % 4]}L${x - 13} 9`; })}L0 8Z" fill="#F4FAFF" ${S}/>`;
const blossom = (len) => `<path d="M0 6Q${len / 4} 16 ${len / 2} 8T${len} 8" fill="none" stroke="${LINE}" stroke-width="9"/><path d="M0 6Q${len / 4} 16 ${len / 2} 8T${len} 8" fill="none" stroke="#7A5A6E" stroke-width="4.500"/>` + many(Math.floor(len / 24), (i) => `<circle cx="${i * 24 + 10}" cy="${8 + (i * 5 % 4) * 4}" r="${11 + (i % 3) * 3}" fill="${['#FBC1CC', '#F7A9C0', '#FFD9E0'][i % 3]}" ${S}/>`) + many(Math.floor(len / 40), (i) => `<circle cx="${i * 40 + 18}" cy="${10 + (i % 2) * 8}" r="2.600" fill="#fff"/>`);
const lights = (len) => `<path d="M0 0${many(Math.floor(len / 34), (i) => `Q${i * 34 + 17} 24 ${i * 34 + 34} 0`)}" fill="none" stroke="${LINE}" stroke-width="2"/>` + many(Math.floor(len / 34), (i) => `<circle cx="${i * 34 + 17}" cy="16" r="10" fill="#FFE9A8" opacity=".35"/><circle cx="${i * 34 + 17}" cy="16" r="4.500" fill="${['#FFE08A', '#A6DDF0'][i % 2]}" ${S}/>`);
const eaves = (len) => `<rect width="${len}" height="9" fill="#C9A24E" ${S}/>` + many(Math.floor(len / 17), (i) => `<path d="M${i * 17} 9h17v4a8.500 8.500 0 0 1-17 0Z" fill="${i % 2 ? '#3F7A6A' : '#4F8F7C'}" ${S}/>`);
const rail = (c) => `<path d="M0 122H306M0 136H306" stroke="${LINE}" stroke-width="6"/><path d="M0 122H306M0 136H306" stroke="${c}" stroke-width="3"/>`;
const flake = (r, c, w = 4) => many(3, (i) => `<g transform="scale(1 .74) rotate(${i * 60})"><path d="M0-${r}V${r}M-${r * 0.24}-${r * 0.78}L0-${r * 0.54}L${r * 0.24}-${r * 0.78}M-${r * 0.24} ${r * 0.78}L0 ${r * 0.54}L${r * 0.24} ${r * 0.78}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></g>`);

/* ---------- Views and wall pieces ---------- */
const volcano = `<rect width="306" height="150" fill="#FBC58E"/><circle cx="252" cy="38" r="17" fill="#FFF0C2"/><path d="M0 108L50 74L92 100L150 34H184L238 100L272 82L306 104V150H0Z" fill="#B8644A" ${S}/>
  <path d="M150 34H184L190 42L180 56L172 46L166 74L158 50L146 42Z" fill="#FF9A3E" ${S}/><g fill="#FFF3E4" ${S}><circle cx="158" cy="20" r="10"/><circle cx="174" cy="13" r="13"/><circle cx="190" cy="22" r="8"/></g>
  <path d="M0 116Q40 98 84 112T180 110T306 108V150H0Z" fill="#8FAF5A" ${S}/>${[24, 214, 286].map((x) => `<path d="M${x} 116V94" stroke="${LINE}" stroke-width="6"/><path d="M${x} 116V94" stroke="#A9774C" stroke-width="3"/><path d="M${x} 94q-14-8-18 4q10-3 18-4q14-8 18 4q-10-3-18-4q-4-14 6-16q2 10-6 16Z" fill="#6E9A5C" ${S}/>`).join('')}${rail('#C98F5E')}`;
const moonsea = `<rect width="306" height="150" fill="#2B3A66"/><path d="M0 34Q70 8 150 30T306 18V44Q230 62 150 48T0 62Z" fill="#6FC3B8" opacity=".4"/><path d="M0 52Q90 34 170 56T306 48V60Q220 76 150 64T0 74Z" fill="#9C8FE0" opacity=".4"/>
  <circle cx="228" cy="44" r="26" fill="#FFF3C4" opacity=".25"/><circle cx="228" cy="44" r="18" fill="#FFF3C4"/><g fill="#FFF6D8">${[[18, 20], [52, 28], [84, 14], [122, 24], [172, 16], [280, 28], [264, 70], [40, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700"/>`).join('')}</g>
  <rect y="100" width="306" height="50" fill="#3E5F92"/><path d="M206 108h44M214 116h28M222 124h12" stroke="#FFF3C4" stroke-width="3.400" stroke-linecap="round" opacity=".7"/>
  <path d="M58 104L62 58H76L80 104Z" fill="#F4F1FA" ${S}/><path d="M60.500 78H77.500L78.500 90H59.500Z" fill="#D9574B"/><rect x="60" y="46" width="18" height="12" fill="#FFE08A" ${S}/><path d="M57 46L69 36L81 46Z" fill="#5C6C8E" ${S}/><path d="M36 106Q68 92 104 106Z" fill="#55678F" ${S}/>${rail('#7C8AA8')}`;
const hanging = (paper, art) => `<path d="M-2 0H34" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/><path d="M-2 0H34" stroke="#8E5F40" stroke-width="3" stroke-linecap="round"/><rect y="2" width="32" height="62" fill="${paper}" ${S}/>${art}<path d="M-2 66H34" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/><path d="M-2 66H34" stroke="#8E5F40" stroke-width="3" stroke-linecap="round"/>`;
const peaks = hanging('#FFF6E0', '<path d="M3 48L10 26L15 38L21 18L29 48Z" fill="#7FA6A0"/><circle cx="25" cy="12" r="4" fill="#D9574B"/><path d="M4 54q6-4 12 0t12 0" fill="none" stroke="#C9A24E" stroke-width="2.400"/>');
const lattice = (c) => `<rect width="26" height="64" fill="#FFF1D0" ${S}/><path d="M9 0V64M17 0V64M0 16H26M0 32H26M0 48H26" stroke="${c}" stroke-width="3"/><rect width="26" height="64" fill="none" stroke="${c}" stroke-width="4"/>`;
const bolt = hanging('#F6EEF2', '<circle cx="16" cy="32" r="13" fill="#C9B4EA"/><path d="M19 16L8 34H15L12 50L25 29H17Z" fill="#8E62B8"/>');
const arch = `<path d="M0 62V24Q0 10 17 0Q34 10 34 24V62Z" fill="#3F7A6A" ${S}/><path d="M6 62V26Q6 16 17 9Q28 16 28 26V62Z" fill="#FFE6A6"/><path d="M17 9V28" stroke="${LINE}" stroke-width="2"/><path d="M10 32Q17 22 24 32L22 42H12Z" fill="#F2A23E" ${S}/>`;
const drop = `<rect width="34" height="46" rx="3" fill="#D9B65C" ${S}/><rect x="5" y="5" width="24" height="36" fill="#F4F8FF"/><path d="M17 9C28 24 26 35 17 35S6 24 17 9Z" fill="#6FA8DC" ${S}/><path d="M12 26q1 5 5 5" stroke="#fff" stroke-width="2.400" fill="none"/>`;
const hearth = `<path d="M0 0H36V56H0Z" fill="#9A7A74" ${S}/><path d="M-4 0H40V8H-4Z" fill="#C9B0A2" ${S}/><path d="M7 56V28Q18 14 29 28V56Z" fill="#4A3A44" ${S}/><path d="M18 26C28 40 26 54 18 54S8 42 13 38C15 42 17 38 18 26Z" fill="#FF9A3E"/><path d="M18 40C23 47 21 54 18 54S13 48 18 40Z" fill="#FFE08A"/>`;
const flag = (c, mark) => `<path d="M0 0H30V50H20L15 42L10 50H0Z" fill="${c}" ${S}/>${mark}`;
const tiles = (a, b) => { let t = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 10; j++) t += poly([P(4 + i, j), P(5 + i, j), P(5 + i, j + 1), P(4 + i, j + 1)], (i + j) % 2 ? a : b, ''); return t; };
const zigzag = (() => { const line = (y, c, w) => `<path d="M${many(11, (i) => { const [a, b] = P(4.1 + i * 0.47, y + (i % 2) * 0.55); return `${i ? 'L' : ''}${a} ${b}`; })}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`; return [1.2, 4.2, 7.2].map((y) => line(y, '#D9574B', 11) + line(y + 0.6, '#3FA79A', 7) + line(y + 1.05, '#FFD04E', 5)).join(''); })();

const pass = (top, left, right) => box(-0.32, -0.5, 0.64, 1, COUNTER_H, top, left, right);
const stools = (a, b, leg) => ({ cushion: MAKE.stool(a, leg), cushion2: MAKE.stool(b, leg), seat: MAKE.stool(a, leg) });

export const nationLooks = ({ HOME, COUNTER }) => ({
  'v-liyue': {
    room: {
      ...HOME_LOOK, walls: ['#E2A67E', '#FBEACB'], beam: '#8E3B33', top: '#3F7A6A', slab: ['#9A5A46', '#834A39'], floor: '#E6C393', plank: '#D2AB77', mats: null, frame: '#A8453B', round: true,
      rug: ring(130, '#B5443B', oval(115, '#E9C15C') + oval(58, '#E9C15C', 3) + `<path d="M0-34L46 0L0 34L-46 0Z" fill="#E9C15C" ${S}/><path d="M0-19L26 0L0 19L-26 0Z" fill="#B5443B" ${S}/>`),
      sign: ['港の茶館', '#A8322F', '#FFE6A6'], noren: '#A8322F', units: ['#F0CF9C', '#A8453B', '#8E3B33'], fridge: ['#C9714F', '#A8453B', '#8E3B33'], props: ['steambasket', 'kettletea', 'crystaldumpling'], jars: ['#A8322F', '#E9C15C', '#3F7A6A', '#FFF6E0', '#5B86AD'],
      art: onRight(5.25, 118, peaks) + onRight(8.25, 112, lattice('#A8453B')) + onRight(0.15, 112, lattice('#A8453B')), over: around(eaves),
    },
    plan: HOME, chef: 'liyueChef', waiter: 'liyueWaiter', lines: ['お茶は、ゆっくり待つものだよ。', '点心が、蒸し上がったよ！', '商談なら、奥の席をどうぞ。'],
    furniture: { pass: pass('#F0CF9C', '#A8453B', '#8E3B33'), table: MAKE.table('#C9553F', '#8E3B33', '#E58A6A'), ...stools('#4F8F7C', '#E9C15C', '#8E3B33') },
  },
  'v-inazuma': {
    room: {
      ...HOME_LOOK, walls: ['#B9A9DA', '#F8F0F4'], beam: '#5E4A7A', top: '#7A64A0', slab: ['#7E6C98', '#6A5984'], floor: '#EAD9C4', plank: '#D8C3AA', mats: ['#D8DDB4', '#E3E7C4', '#7A64A0'], frame: '#7A64A0',
      sign: ['桜の甘味処', '#5E4A7A', '#FFF0F4'], noren: '#8E62B8', units: ['#F6EEF2', '#9A84BE', '#8570A8'], fridge: ['#CBBBE6', '#A48FCB', '#8F7AB6'], props: ['yunomi', 'soba', 'sakuramochi'], jars: ['#8E62B8', '#F7A9C0', '#FFFDF8', '#7FA86A', '#F2C94F'],
      art: onRight(5.25, 116, bolt), over: around(blossom),
    },
    plan: HOME, chef: 'inazumaChef', waiter: 'inazumaWaiter', lines: ['雷の音は、太鼓みたいだね。', '桜餅の葉っぱは、食べられるよ。', '静かな時間も、おいしいよ。'],
    furniture: { pass: pass('#F0DCC4', '#8E76B4', '#7A64A0'), table: MAKE.table('#7A5A6E', '#5E4456', '#9A7A8E') },
  },
  'v-sumeru': {
    room: {
      ...HOME_LOOK, walls: ['#8FC0A4', '#F6E6C2'], beam: '#A07A42', top: '#D9A94E', slab: ['#C99A5E', '#B0844C'], floor: '#EFD9A8', plank: '#DEC48C', mats: null, frame: '#A07A42', round: true, yard: ['#EAD9A6', '#F3E6BE', '#7FA86A'],
      rug: poly([P(4.3, 1.4), P(8.6, 1.4), P(8.6, 9.4), P(4.3, 9.4)], '#B5583F') + poly([P(4.6, 1.75), P(8.3, 1.75), P(8.3, 9.05), P(4.6, 9.05)], 'none', 'stroke="#F2C94F" stroke-width="4"')
        + [2.9, 5.4, 7.9].map((y) => poly([P(6.45, y - 1), P(7.7, y), P(6.45, y + 1), P(5.2, y)], '#3F7A6A') + poly([P(6.45, y - 0.5), P(7.05, y), P(6.45, y + 0.5), P(5.85, y)], '#F2C94F')).join(''),
      sign: ['砂漠の食堂', '#3F7A6A', '#FFE6A6'], noren: '#3F7A6A', units: ['#FBEFD2', '#D9A94E', '#BF9040'], fridge: ['#A9CFB4', '#7FAF92', '#6B9A7E'], props: ['rosetea', 'curry', 'datesweet'], jars: ['#D9573B', '#F2A23E', '#7FA86A', '#F2C94F', '#8E62B8'],
      art: onRight(5.2, 112, arch), over: around(drapes('#C4584A', '#F2C94F')),
    },
    plan: HOME, chef: 'sumeruChef', waiter: 'sumeruWaiter', lines: ['香辛料は、知識の味がするよ。', '砂嵐の日は、カレーが一番！', 'お茶に、花びらをどうぞ。'],
    furniture: { pass: pass('#FBEFD2', '#C99444', '#B0803A'), table: MAKE.table('#F0CF8E', '#A07A42', '#D9B065'), ...stools('#3F8A7A', '#D9573B', '#A07A42') },
  },
  'v-fontaine': {
    room: {
      ...HOME_LOOK, walls: ['#AFCDEB', '#F5F3FC'], beam: '#4B6F9E', top: '#D9B65C', slab: ['#8DA6C6', '#7891B3'], floor: '#EDF1F8', plank: '#DCE4F0', mats: null, rug: tiles('#C5D9F0', '#FBFCFF'), frame: '#D9B65C', round: true,
      sign: ['水辺のサロン', '#34497A', '#FFE6A6'], noren: '#5B86C4', units: ['#FFFFFF', '#8FB0DA', '#7A9BC8'], fridge: ['#DCE9F8', '#B4CDEA', '#9DBADB'], props: ['teacup', 'croissant', 'macaron'], jars: ['#5B86C4', '#F9BCC8', '#D9B65C', '#FFFDF8', '#8E7CC3'],
      art: onRight(5.2, 112, drop) + onRight(0, 32, many(13, (i) => `<path d="M${i * 23.5} 20q6-14 12-4t11.500 4" fill="none" stroke="#8FB4DC" stroke-width="3"/>`)), over: around(drapes('#5B86C4', '#E9CB74')),
    },
    plan: HOME, chef: 'fontaineChef', waiter: 'fontaineWaiter', lines: ['開演まで、紅茶をどうぞ。', '甘さは、控えめが正義です。', '本日のケーキは、名演技ですよ。'],
    furniture: { pass: pass('#FFFFFF', '#8FB0DA', '#7A9BC8'), table: MAKE.table('#FFFDF8', '#C9A24E', '#D5DEEC'), ...stools('#5B86C4', '#F9BCC8', '#C9A24E') },
  },
  'v-natlan': {
    room: {
      ...HOME_LOOK, walls: ['#E58A5A', '#FBC58E'], beam: '#8A4A36', top: '#A85E40', slab: ['#A9644A', '#93543D'], floor: '#EBC08E', plank: '#D9A974', mats: null, rug: zigzag, open: true, yard: ['#DDB27C', '#EAC696', '#8FAF5A'],
      sign: ['炎の焼肉', '#B5382E', '#FFE08A'], noren: '#3FA79A', units: ['#F2C98E', '#B5583F', '#9C4A35'], fridge: ['#D98A5E', '#B5644A', '#9C523C'], props: ['corn', 'bonemeat', 'fruitplate'], jars: ['#FFD04E', '#3FA79A', '#D9573B', '#8FAF5A', '#FFF6E0'],
      art: onRight(0, 150, volcano), over: around(bunting(['#D9574B', '#FFD04E', '#3FA79A', '#F2894E', '#8E62B8'])),
    },
    plan: COUNTER, chef: 'natlanChef', waiter: 'natlanWaiter', lines: ['火加減は、火山に任せて！', '太鼓が鳴ったら、踊る時間だ！', '焼きたて、熱いから気をつけて！'],
    furniture: { pass: pass('#F2C98E', '#B5583F', '#9C4A35'), table: MAKE.barrel('#EBC08E', '#B5644A', '#3FA79A'), ...stools('#FFD04E', '#3FA79A', '#8A4A36') },
  },
  'v-nodkrai': {
    room: {
      ...HOME_LOOK, walls: ['#6F80A6', '#2B3A66'], beam: '#4A5878', top: '#5C6C8E', slab: ['#5A6788', '#4C5876'], floor: '#BFA999', plank: '#AA9384', mats: null, open: true, yard: ['#46557C', '#53638C', '#5E8290'],
      rug: ring(124, '#44557F', oval(110, '#FFE9A0', 3) + `<circle r="38" fill="#FFE9A0" ${S}/><circle cx="16" cy="-9" r="31" fill="#44557F"/>`),
      sign: ['月の工房', '#2F3F66', '#FFF0C2'], noren: '#5B6FA8', units: ['#D5DCE6', '#8291AE', '#6F7E9C'], fridge: ['#B0BCCF', '#8B99B4', '#76859F'], props: ['coffee', 'gear', 'smokedfish'], jars: ['#FFE08A', '#6FC3B8', '#D5DCE6', '#9C8FE0', '#D9574B'],
      art: onRight(0, 150, moonsea), over: around(lights),
    },
    plan: COUNTER, chef: 'nodkraiChef', waiter: 'nodkraiWaiter', lines: ['月が出たら、開店の合図。', 'その歯車、おやつだよ。', '灯台の光が、道しるべなんだ。'],
    furniture: { pass: pass('#D5DCE6', '#6F7E9C', '#5E6C8A'), table: MAKE.barrel('#C9B4A2', '#6F7E9C', '#FFE08A'), ...stools('#6FC3B8', '#FFE08A', '#4A5878') },
  },
  'v-snezhnaya': {
    room: {
      ...HOME_LOOK, walls: ['#9DB6D6', '#EDF1F8'], beam: '#5A6C8E', top: '#F7FAFD', slab: ['#8798B2', '#74859F'], floor: '#D9C3A8', plank: '#C4AC90', mats: null, frame: '#5A6C8E', yard: ['#E3EEF3', '#F7FBFD', '#8FB0B8'],
      rug: ring(130, '#4B6B9E', oval(116, '#EAF3FB', 3) + flake(82, '#EAF3FB', 5)),
      sign: ['雪国の食堂', '#3E5C8A', '#FFFDF8'], noren: '#C4423B', units: ['#F7FAFD', '#8FA6C6', '#7B93B5'], fridge: ['#DCE8F4', '#B4C8DE', '#9DB4CD'], props: ['samovar', 'pelmeni', 'pirozhki'], jars: ['#C4423B', '#EAF3FB', '#F2C94F', '#3E5C8A', '#8E62B8'],
      art: onRight(5.2, 70, hearth) + onRight(8.32, 130, flag('#3E5C8A', '<path d="M15 10V32M6 15.500L24 26.500M24 15.500L6 26.500" stroke="#EAF3FB" stroke-width="3" stroke-linecap="round"/>')), over: around(icicles),
    },
    plan: HOME, chef: 'snezhnayaChef', waiter: 'snezhnayaWaiter', lines: ['暖炉のそばへ、どうぞ。', 'スープで、体の中から温まるよ。', '外は吹雪。ゆっくりしていって。'],
    furniture: { pass: pass('#E9D3B6', '#7B93B5', '#6A81A2'), table: MAKE.table('#E0BE92', '#8A6A54', '#C9A274'), ...stools('#C4423B', '#4B6B9E', '#8A6A54') },
  },
});
