// The café building and furniture, drawn in isometric view.
// Floor position (x, y): x runs down to the right, y runs down to the left, and 0,0 is the back corner.
import { LINE } from './line.js';
import { scenery } from './season.js';
import { ICONS } from './icons.js';

export const HW = 34, HH = 25.5, ROOM_X = 9, ROOM_Y = 10, WALL = 150, COUNTER_H = 28;
export const P = (x, y, z = 0) => [(x - y) * HW, (x + y) * HH - z];

export const S = `stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
export const pts = (list) => list.map((p) => p.map((n) => +n.toFixed(1)).join(' ')).join('L');
export const poly = (list, fill, extra = S) => `<path d="M${pts(list)}Z" fill="${fill}" ${extra}/>`;

export function box(x, y, w, d, h, top, left, right, z = 0) {
  return poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], left)
    + poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], right)
    + poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top);
}
const SLOPE = HH / HW;
/** Draw flat art on a wall. Local 0,0 is the given wall point; x follows the wall to the right, y goes down. */
export const onRight = (x, z, art) => { const [a, b] = P(x, 0, z); return `<g transform="matrix(1 ${SLOPE} 0 1 ${a} ${b})">${art}</g>`; };
export const onLeft = (y, z, art) => { const [a, b] = P(0, y, z); return `<g transform="matrix(1 ${-SLOPE} 0 1 ${a} ${b})">${art}</g>`; };

const SKY = { day: ['#A9D8EE', '#FFF6D8'], evening: ['#F3A98F', '#FFE08A'], night: ['#2F4274', '#FFE08A'] };
export function skyFor(date) {
  const h = date.getHours();
  return h >= 7 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'evening' : 'night';
}

// Ground, lighter patches and bushes outside, by season.
const YARD = { winter: ['#E3EEF3', '#F4F9FB', '#6F9A84'], spring: ['#CFE3A6', '#DDEDBB', '#F0A9B8'], summer: ['#B4D48C', '#C5E09F', '#6FA656'], autumn: ['#E3D3A0', '#EDE0B8', '#E0914E'] };
function outside(season, yard) {
  const winter = season === 'winter', [ground, patch, leaf] = yard || YARD[season];
  const bush = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${leaf}" ${S}/><circle cx="${x + r * 0.9}" cy="${y + r * 0.35}" r="${r * 0.75}" fill="${leaf}" ${S}/>${winter ? `<path d="M${x - r * 0.8} ${y - r * 0.5}Q${x} ${y - r * 1.5} ${x + r * 0.8} ${y - r * 0.5}Q${x} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 0.5}Z" fill="#fff"/>` : ''}`;
  const stone = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="11" fill="#B9C3CC" stroke="#94A1AD" stroke-width="2"/>`;
  return `<rect x="-560" y="-560" width="1120" height="1400" fill="${ground}"/><g transform="translate(0 116)">
    <ellipse cx="-150" cy="420" rx="170" ry="60" fill="${patch}"/><ellipse cx="230" cy="470" rx="150" ry="55" fill="${patch}"/><ellipse cx="190" cy="-190" rx="160" ry="40" fill="${patch}"/>
    ${stone(60, 424)}${stone(16, 462)}${stone(-34, 500)}${stone(-20, 548)}${stone(30, 590)}
    ${bush(-196, 372, 22)}${bush(178, 402, 19)}${bush(-150, 520, 26)}${bush(150, 556, 24)}
    <g transform="translate(118 452)"><path d="M-12 8H12L9-26H-9Z" fill="#AEB8C1" ${S}/><rect x="-14" y="-46" width="28" height="20" rx="3" fill="#C5CED6" ${S}/><rect x="-7" y="-42" width="14" height="12" fill="#FFE08A" ${S}/><path d="M-24-44L0-64L24-44Z" fill="${winter ? '#fff' : '#AEB8C1'}" ${S}/></g></g>`;
}

function windowArt(sky, season, frame = '#A8744B', round = false) {
  const winter = season === 'winter';
  const [air, glow] = SKY[sky];
  const rx = round ? 30 : 4, id = `win${sky}${round}`;
  return `<clipPath id="${id}"><rect width="66" height="62" rx="${rx}"/></clipPath><g clip-path="url(#${id})"><rect width="66" height="62" fill="${air}"/><path d="M0 48Q18 30 34 42T66 36V62H0Z" fill="${winter ? '#fff' : YARD[season][0]}"/>
    <circle cx="52" cy="14" r="6" fill="${glow}"/>${winter ? '<g fill="#fff"><circle cx="12" cy="14" r="2"/><circle cx="26" cy="24" r="2"/><circle cx="40" cy="12" r="1.600"/><circle cx="16" cy="34" r="1.600"/><circle cx="56" cy="30" r="2"/></g>' : ''}
    <path d="M33 0V62M0 31H66" stroke="${frame}" stroke-width="4"/></g><rect width="66" height="62" rx="${rx}" fill="none" stroke="${LINE}" stroke-width="9"/><rect width="66" height="62" rx="${rx}" fill="none" stroke="${frame}" stroke-width="5"/>`;
}

function kitchen(look) {
  const unit = (y, d = 1) => box(0, y, 1, d, COUNTER_H, ...look.units) + (() => {
    const [a, b] = P(1, y + d / 2, 18); return `<path d="M${a - 5} ${b + 3}L${a + 5} ${b - 3}" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>`; })();
  const at = (x, y, z, art) => { const [a, b] = P(x, y, z); return `<g transform="translate(${a} ${b})">${art}</g>`; };
  const units = [1.4, 2.4, 3.4, 4.4, 5.4, 6.4].map((y) => unit(y)).join('');
  // Other places stand three familiar pictures on their worktops instead.
  if (look.props) return box(0, 0.35, 0.95, 0.95, 84, ...look.fridge) + units + look.props.map((name, i) => at(0.5, 1.9 + i * 2, COUNTER_H, `<g transform="translate(-25 -37) scale(.5)">${ICONS[name]}</g>`)).join('');
  return box(0, 0.35, 0.95, 0.95, 84, '#EAF2F4', '#CFDEE3', '#B9CDD4')
    + at(0.95, 0.85, 56, `<path d="M-6 4L-6-22M-6 26V14" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>`)
    + units
    // Matcha corner
    + at(0.5, 1.9, COUNTER_H, `<rect x="-20" y="-20" width="15" height="22" rx="3" fill="#7FA05A" ${S}/><path d="M0-8H20L17 5H3Z" fill="#3F6B78" ${S}/><ellipse cx="10" cy="-8" rx="10" ry="3.500" fill="#9CBF5C" ${S}/>`)
    // Stove and pot
    + at(0.5, 3.9, COUNTER_H, `<path d="M0-13L28 4L0 21L-28 4Z" fill="#5C6470" ${S}/><path d="M-17-16V2Q0 11 17 2V-16Z" fill="#E4505F" ${S}/><ellipse cx="0" cy="-16" rx="17" ry="7" fill="#FFE6B8" ${S}/><path d="M-17-9h-6M17-9h6" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>`)
    // Baking board
    + at(0.5, 5.9, COUNTER_H, `<path d="M0-12L26 4L0 20L-26 4Z" fill="#E5B984" ${S}/><path d="M-12-8Q0-18 13-8V3Q0 11-12 3Z" fill="#F6D797" ${S}/><path d="M-12-8Q0-18 13-8Q0 1-12-8Z" fill="#FFFDF8" ${S}/><circle cx="1" cy="-12" r="4.500" fill="#E4505F" ${S}/>`);
}

// Two shelves by the door hold story keepsakes, four on each.
const SHELF_Y = 9.75, SHELVES = [88, 48];
/** Where a keepsake stands: the middle of its base, and how the wall slants it. */
export const shelfSpot = (i) => { const along = 12 + (i % 4) * 23.4, [x, y] = P(0, SHELF_Y - along / HW, SHELVES[i < 4 ? 0 : 1]); return [x, y]; };
export const WALL_SLOPE = -SLOPE;
/** The outline of the building, so that snow and petals can fall around it. */
export const SILHOUETTE = [P(0, ROOM_Y, -14), P(ROOM_X, ROOM_Y, -14), P(ROOM_X, 0, -14), P(ROOM_X, 0, WALL), P(0, 0, WALL), P(0, ROOM_Y, WALL)];

/** The look of the first café. Every other place changes some of these. */
export const HOME_LOOK = {
  walls: ['#A9CFBC', '#FBE8C6'], beam: '#A8744B', top: '#C08A5C', slab: ['#B07C4F', '#96673F'], floor: '#F2D9AC', plank: '#E2C391',
  mats: ['#DDE3AE', '#E6EABD', '#7E9A5E'], sign: ['ねこカフェ', '#34497A', '#FDFBF4'], noren: '#D9574B', units: ['#F6F1E7', '#D98C6A', '#C97955'], fridge: ['#EAF2F4', '#CFDEE3', '#B9CDD4'],
  jars: ['#7FA05A', '#F29CA8', '#F2C94F', '#5B86AD', '#FFFDF8'],
};
/** Everything that never moves and always sits behind the cats. */
export function roomBackground(date = new Date(), look = HOME_LOOK) {
  const season = scenery(date);
  const X = ROOM_X, Y = ROOM_Y, T = 0.28;
  const tatami = [];
  if (look.mats) for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
    const x = 4.3 + i * 2.25, y = 1.1 + j * 2.15;
    tatami.push(poly([P(x, y), P(x + 2.19, y), P(x + 2.19, y + 2.09), P(x, y + 2.09)], look.mats[(i + j) % 2], `stroke="${look.mats[2]}" stroke-width="3" stroke-linejoin="round"`));
  }
  const planks = Array.from({ length: Y * 2 - 1 }, (_, i) => `<path d="M${pts([P(0, (i + 1) / 2), P(X, (i + 1) / 2)])}" stroke="${look.plank}" stroke-width="1.800"/>`).join('');
  const { beam } = look;
  const shelf = `<rect x="0" y="0" width="150" height="7" rx="2" fill="${beam}" ${S}/>
    ${[6, 30, 52, 96, 120].map((x, i) => `<rect x="${x}" y="${-20 - (i % 3) * 3}" width="17" height="${20 + (i % 3) * 3}" rx="3" fill="${look.jars[i]}" ${S}/>`).join('')}`;
  const sign = `<rect width="132" height="36" rx="6" fill="${look.sign[1]}" ${S}/><text x="66" y="27" text-anchor="middle" font-size="${look.sign[0].length > 5 ? 20 : 24}" font-weight="700" font-family="Hiragino Maru Gothic ProN, BIZ UDPGothic, Yu Gothic UI, Meiryo, sans-serif" fill="${look.sign[2]}">${look.sign[0]}</text>`;
  const door = `<path d="M0 0H46V104H0Z" fill="${SKY[skyFor(date)][0]}"/><path d="M0 74H46V104H0Z" fill="${YARD[season][1]}"/>
    <path d="M0 104V0H46V104" fill="none" stroke="${LINE}" stroke-width="10"/><path d="M0 104V0H46V104" fill="none" stroke="${beam}" stroke-width="5.500"/>
    <path d="M2 3H22V42Q12 46 2 42ZM24 3H44V42Q34 46 24 42Z" fill="${look.noren}" ${S}/>
    <g fill="#fff"><ellipse cx="23" cy="28" rx="7" ry="5.500"/><circle cx="14" cy="21" r="2.800"/><circle cx="20" cy="16" r="3"/><circle cx="27" cy="16" r="3"/><circle cx="33" cy="21" r="2.800"/></g>`;

  return outside(season, look.yard)
    // Floor slab, then planks and tatami
    + poly([P(0, Y), P(X, Y), P(X, Y, -14), P(0, Y, -14)], look.slab[0]) + poly([P(X, 0), P(X, Y), P(X, Y, -14), P(X, 0, -14)], look.slab[1])
    + poly([P(0, 0), P(X, 0), P(X, Y), P(0, Y)], look.floor) + planks + tatami.join('') + (look.rug || '')
    // Walls
    + poly([P(0, 0), P(0, Y), P(0, Y, WALL), P(0, 0, WALL)], look.walls[0]) + poly([P(0, 0), P(X, 0), P(X, 0, WALL), P(0, 0, WALL)], look.walls[1]) + (look.art || '')
    + poly([P(0, 0), P(0, Y), P(0, Y, 12), P(0, 0, 12)], beam) + poly([P(0, 0), P(X, 0), P(X, 0, 12), P(0, 0, 12)], beam)
    + poly([P(0, Y, WALL), P(0, 0, WALL), P(X, 0, WALL), P(X, -T, WALL), P(-T, -T, WALL), P(-T, Y, WALL)], look.top)
    + poly([P(-T, Y), P(0, Y), P(0, Y, WALL), P(-T, Y, WALL)], beam) + poly([P(X, -T), P(X, 0), P(X, 0, WALL), P(X, -T, WALL)], beam)
    + `<path d="M${pts([P(0, 0), P(0, 0, WALL)])}" ${S}/>`
    + onLeft(6.7, 86, shelf) + SHELVES.map((z) => onLeft(SHELF_Y, z, `<rect x="0" y="0" width="94" height="6" rx="2" fill="${beam}" ${S}/>`)).join('') + onLeft(5.9, 138, sign)
    + (look.open ? '' : [1.1, 6.4].map((x) => onRight(x, 126, windowArt(skyFor(date), season, look.frame, look.round))).join('')) + onRight(3.8, 104, door)
    + (look.over || '') + kitchen(look);
}

/* ---------- Furniture that cats can walk behind ---------- */

const table = (top, side, grain) => `<ellipse cx="0" cy="3" rx="31" ry="18" fill="${LINE}" opacity=".14"/>
    <path d="M-17-8V4M17-8V4M0 0V11" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M-17-8V4M17-8V4M0 0V11" stroke="${side}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-30-14V-10A30 18 0 0 0 30-10V-14Z" fill="${side}" ${S}/><ellipse cx="0" cy="-14" rx="30" ry="18" fill="${top}" ${S}/><path d="M-18-17Q-6-24 8-23M-12-8Q4-3 18-9" fill="none" stroke="${grain}" stroke-width="2" stroke-linecap="round"/>`;
const barrel = (top, side, band) => `<ellipse cx="0" cy="7" rx="26" ry="13" fill="${LINE}" opacity=".14"/><path d="M-26-14C-32-4-28 6-21 9A24 12 0 0 0 21 9C28 6 32-4 26-14Z" fill="${side}" ${S}/><path d="M-29-5A30 15 0 0 0 29-5M-25 5A27 13 0 0 0 25 5" fill="none" stroke="${band}" stroke-width="3"/><ellipse cx="0" cy="-14" rx="27" ry="16" fill="${top}" ${S}/><ellipse cx="0" cy="-14" rx="19" ry="10.500" fill="none" stroke="${side}" stroke-width="2"/>`;
const stool = (top, leg) => `<path d="M-11-2V9M11-2V9M0 2V13" stroke="${LINE}" stroke-width="6.500" stroke-linecap="round"/><path d="M-11-2V9M11-2V9M0 2V13" stroke="${leg}" stroke-width="3" stroke-linecap="round"/><path d="M-18-6V-2A18 10 0 0 0 18-2V-6Z" fill="${leg}" ${S}/><ellipse cy="-6" rx="18" ry="10" fill="${top}" ${S}/>`;
const toadstool = (cap) => `<path d="M-8-2Q-10 10-6 12Q0 15 6 12Q10 10 8-2Z" fill="#FFF6E6" ${S}/><path d="M-22 0C-22-14 22-14 22 0Q0 10-22 0Z" fill="${cap}" ${S}/><g fill="#fff"><ellipse cx="-10" cy="-3" rx="3.600" ry="2.200"/><ellipse cx="3" cy="-6" rx="4" ry="2.400"/><ellipse cx="12" cy="-1" rx="3" ry="1.900"/></g>`;
/** Shapes that a place can have in its own colours. */
export const MAKE = { table, barrel, stool, toadstool };

export const FURNITURE = {
  pass: box(-0.32, -0.5, 0.64, 1, COUNTER_H, '#F3CF97', '#C89362', '#B07C4F'),
  table: `<ellipse cx="0" cy="3" rx="31" ry="18" fill="${LINE}" opacity=".14"/>
    <path d="M-17-8V4M17-8V4M0 0V11" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M-17-8V4M17-8V4M0 0V11" stroke="#A06E44" stroke-width="4" stroke-linecap="round"/>
    <path d="M-30-14V-10A30 18 0 0 0 30-10V-14Z" fill="#A06E44" ${S}/><ellipse cx="0" cy="-14" rx="30" ry="18" fill="#D9A066" ${S}/><path d="M-18-17Q-6-24 8-23M-12-8Q4-3 18-9" fill="none" stroke="#C48A52" stroke-width="2" stroke-linecap="round"/>`,
  cushion: `<path d="M0-13Q26-4 27 1Q24 9 0 15Q-24 9-27 1Q-26-4 0-13Z" fill="#E98A95" ${S}/><circle cx="0" cy="0" r="2.600" fill="#fff"/>`,
  cushion2: `<path d="M0-13Q26-4 27 1Q24 9 0 15Q-24 9-27 1Q-26-4 0-13Z" fill="#6F8FC4" ${S}/><circle cx="0" cy="0" r="2.600" fill="#fff"/>`,
  lucky: `<path d="M-15 0C-20-14-14-22-13-26C-15-34-13-42-10-43L-4-37H4L10-43C13-42 15-34 13-26C14-22 20-14 15 0Q0 6-15 0Z" fill="#FFFDF8" ${S}/>
    <path d="M12-24C22-26 22-40 16-44" stroke="${LINE}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M12-24C22-26 22-40 16-44" stroke="#FFFDF8" stroke-width="6.500" stroke-linecap="round" fill="none"/>
    <path d="M-7-29Q-4.500-32-2-29M2-29Q4.500-32 7-29" stroke="${LINE}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-3-25Q-1.500-23 0-25Q1.500-23 3-25" stroke="${LINE}" stroke-width="1.600" fill="none"/>
    <path d="M-12-20Q0-14 12-20" stroke="#D9574B" stroke-width="4" fill="none"/><ellipse cx="-1" cy="-7" rx="7" ry="9" fill="#F2C94F" ${S}/>`,
  sakura: `<path d="M-15-14H15L11 6Q0 11-11 6Z" fill="#5B86AD" ${S}/><path d="M0-14C-2-34 8-40 2-62M2-38L-16-56M4-44L20-60" stroke="${LINE}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0-14C-2-34 8-40 2-62M2-38L-16-56M4-44L20-60" stroke="#8E5F40" stroke-width="4.500" stroke-linecap="round" fill="none"/>
    <g fill="#FBC1CC" ${S}><circle cx="-20" cy="-62" r="15"/><circle cx="23" cy="-65" r="15"/><circle cx="1" cy="-76" r="19"/></g><g fill="#FBC1CC"><circle cx="-14" cy="-64" r="12"/><circle cx="17" cy="-66" r="12"/></g>
    <g fill="#fff"><circle cx="-22" cy="-66" r="2.600"/><circle cx="-4" cy="-82" r="2.600"/><circle cx="8" cy="-70" r="2.600"/><circle cx="25" cy="-70" r="2.600"/><circle cx="-10" cy="-58" r="2.600"/></g>`,
  xmas: `<path d="M-7-4H7V8H-7Z" fill="#8E5F40" ${S}/><path d="M-32-6L-14-32H14L32-6Q0 6-32-6Z" fill="#4F8A63" ${S}/><path d="M-25-28L-10-52H10L25-28Q0-18-25-28Z" fill="#5C9A70" ${S}/><path d="M-17-49L0-78L17-49Q0-41-17-49Z" fill="#6BAA7E" ${S}/>
    <path d="M0-91l3.500 7 7.500 1-5.500 5.300 1.300 7.700-6.800-3.700-6.800 3.700 1.300-7.700-5.500-5.300 7.500-1z" fill="#F2C94F" ${S}/>
    <g ${S}><circle cx="-15" cy="-12" r="4" fill="#E4505F"/><circle cx="8" cy="-9" r="4" fill="#F2C94F"/><circle cx="-6" cy="-33" r="4" fill="#F29CA8"/><circle cx="12" cy="-34" r="4" fill="#E4505F"/><circle cx="1" cy="-54" r="4" fill="#F2C94F"/></g>`,
  fish: `<g>${box(-0.5, -0.36, 1, 0.72, 20, '#A8744B', '#A06E44', '#8C5D38')}<g opacity=".96">${box(-0.42, -0.28, 0.84, 0.56, 36, '#D6F0F6', '#9FD8E8', '#8CCBDF', 20)}</g></g>
    <path d="M-14-26q7-6 13 0q-6 6-13 0l-6-4v8z" fill="#EF7B45" ${S}/><path d="M22-34q-6-5-11 0q5 5 11 0l5-4v8z" fill="#FFFDF8" ${S}/><path d="M-20-10q-3-8 1-13" stroke="#5C9A70" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  broom: `<path d="M0-4L14-62" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M0-4L14-62" stroke="#C89362" stroke-width="4" stroke-linecap="round"/><path d="M-3-22L10-19L12 3Q-4 9-19 0Z" fill="#F2C94F" ${S}/><path d="M-4-20L10-17" stroke="#D9574B" stroke-width="4"/><path d="M-9 1L-3-9M1 4L3-7" stroke="#C99A2E" stroke-width="2"/>`,
  teabush: `<path d="M-15-14H15L11 6Q0 11-11 6Z" fill="#B5583F" ${S}/><path d="M-25-20C-32-38-14-50-4-46C8-58 30-46 26-32C36-20 18-10 0-12C-14-10-24-12-25-20Z" fill="#6E9F57" ${S}/><path d="M-14-30L-8-38L-3-29M4-36L10-45L15-35M-4-19L2-27L8-18" fill="none" stroke="#C5E08A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  stand: `<ellipse cx="0" cy="2" rx="26" ry="13" fill="${LINE}" opacity=".14"/>${box(-0.36, -0.36, 0.72, 0.72, 22, '#D9574B', '#A06E44', '#8C5D38')}`,
  star: `<path d="M0-13l4 8.500 9.300 1.100-6.900 6.300 1.800 9.200L0 7.500-8.200 12.100l1.800-9.200-6.900-6.300 9.300-1.100z" fill="#FFE08A" ${S}/>`,
};

/** Flat decorations painted onto the room, under or over the walls. */
export const OVERLAYS = {
  carpet: poly([P(3.98, 0.12), P(4.98, 0.12), P(4.98, 9.7), P(3.98, 9.7)], '#D9574B') + `<path d="M${pts([P(4.12, 0.2), P(4.12, 9.6)])}M${pts([P(4.84, 0.2), P(4.84, 9.6)])}" stroke="#F2C94F" stroke-width="2.600"/>`,
  lanterns: [[0, 6.4], [0, 1.2], [0.7, 0], [3.4, 0], [5.8, 0], [8.7, 0]].map(([x, y], i) => {
    const [a, b] = P(x, y, 141);
    return `<g transform="translate(${a} ${b})"><path d="M0 0V8" stroke="${LINE}" stroke-width="2"/><circle cx="0" cy="22" r="24" fill="#FFE9A8" opacity=".4"/><ellipse cx="0" cy="22" rx="12" ry="14" fill="${i % 2 ? '#FFF0C2' : '#EF7B6E'}" ${S}/><path d="M-11 17Q0 21 11 17M-11 26Q0 30 11 26" stroke="${LINE}" stroke-width="1" opacity=".4" fill="none"/><path d="M-5 8H5M-5 36H5" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/></g>`;
  }).join(''),
};
