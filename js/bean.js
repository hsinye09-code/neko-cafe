// The café's cats: plump pear shapes with tiny faces. Feet at 0,0.
// Hats are small and sit between the ears; collars follow the curve of the body just under the chin.
import { FUR as EVERYDAY, OUTFITS as CLOTHES, LINE, S } from './wardrobe.js';
import { TEYVAT_FUR, TEYVAT_OUTFITS } from './teyvat.js';
import { TEYVAT2_FUR, TEYVAT2_OUTFITS } from './teyvat2.js';

const FUR = { ...EVERYDAY, ...TEYVAT_FUR, ...TEYVAT2_FUR }, OUTFITS = { ...CLOTHES, ...TEYVAT_OUTFITS, ...TEYVAT2_OUTFITS };
const INK = '#43313A';
const BODY =
  'M-17-1C-30-1-34-9-32.500-20C-31.500-29-28.500-36-27.500-43C-27.500-50-27-57-25.500-62.500C-24.500-66-21.500-66-19.500-63.500L-12.500-55.500' +
  'C-5-57.500 5-57.500 12.500-55.500L19.500-63.500C21.500-66 24.500-66 25.500-62.500C27-57 27.500-50 27.500-43C28.500-36 31.500-29 32.500-20C34-9 30-1 17-1C8 .5-8 .5-17-1Z';

let uid = 0;
/** view: front | back. step: 0 | 1 | 2. eyes: open | shut | happy. */
export function bean({ fur, outfit = 'none', view = 'front', step = 0, eyes = 'open' }) {
  const f = FUR[fur], o = OUTFITS[outfit], back = view === 'back', id = `bean${uid++}`, pale = f.blaze ? f.soft : f.fur;
  const tail = `<path d="M21-6C32-3 38.500-12 35-20C33.500-24 34-28 36.500-31" fill="none" stroke="${LINE}" stroke-width="13.400" stroke-linecap="round"/><path d="M21-6C32-3 38.500-12 35-20C33.500-24 34-28 36.500-31" fill="none" stroke="${f.dark}" stroke-width="9" stroke-linecap="round"/>`;
  const foot = (x, up) => `<ellipse cx="${x}" cy="${-1 - (up ? 4 : 0)}" rx="7" ry="3.800" fill="${pale}" ${S}/>`;
  const open = (x) => f.iris ? `<ellipse cx="${x}" cy="-41" rx="3.300" ry="3.900" fill="${INK}"/><ellipse cx="${x}" cy="-39.700" rx="2.200" ry="2" fill="${f.iris}"/><circle cx="${x + 1}" cy="-42.700" r="1.100" fill="#fff"/>` : `<ellipse cx="${x}" cy="-41" rx="2.500" ry="3" fill="${INK}"/>`;
  const eye = (x) => eyes === 'open' ? open(x)
    : `<path d="${eyes === 'happy' ? `M${x - 3.6}-39.500Q${x}-45 ${x + 3.6}-39.500` : `M${x - 3.4}-41.500Q${x}-38 ${x + 3.4}-41.500`}" fill="none" stroke="${INK}" stroke-width="2.100" stroke-linecap="round"/>`;
  const paw = (x) => `<ellipse cx="${x}" cy="-14" rx="4.200" ry="5.200" transform="rotate(${x < 0 ? -24 : 24} ${x} -14)" fill="${pale}" ${S}/>`;
  const ears = '<path d="M-24.500-62L-23.500-52.500L-15.500-56ZM24.500-62L23.500-52.500L15.500-56Z" fill="#FFBFC2"/>';
  const muzzle = f.soft === f.fur ? '' : f.blaze
    ? '<path d="M0-55C-2-46-6-42-14-40C-20-34-16-26 0-26S20-34 14-40C6-42 2-46 0-55Z" fill="#FFFDF9"/>' : `<ellipse cy="-35" rx="11" ry="6.500" fill="${f.soft}"/>`;
  const features = `<ellipse cx="-19" cy="-35.500" rx="3.900" ry="2.400" fill="#FF9FA6" opacity=".75"/><ellipse cx="19" cy="-35.500" rx="3.900" ry="2.400" fill="#FF9FA6" opacity=".75"/>
    ${eye(-12)}${eye(12)}<path d="M-5.500-38Q-2.700-34 0-37.500Q2.700-34 5.500-38" fill="none" stroke="${INK}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pack = o.pack && back ? `<rect x="-14" y="-29" width="28" height="22" rx="8" fill="${o.pack}" ${S}/><path d="M-13-19H13" stroke="${LINE}" stroke-width="1.800"/><circle cy="-17" r="2" fill="#FFD968"/>` : '';
  const wear = (back && o.back) || o.wear || '';
  // Seen from behind, left and right swap, and whatever was behind the cat comes to the front.
  const behind = o.behind ? (back ? `<g transform="scale(-1 1)">${o.behind}</g>` : o.behind) : '';
  const hat = o.hat ? (back && o.hair ? `<g transform="scale(-1 1)">${o.hat}</g>` : o.hat) : '';
  return `<g>${back ? '' : tail + behind}${foot(-10, step === 1)}${foot(10, step === 2)}<clipPath id="${id}"><path d="${BODY}"/></clipPath><path d="${BODY}" fill="${f.fur}"/>
    <g clip-path="url(#${id})">${f.marks}${back ? '' : `${ears}${muzzle}<ellipse cy="-6" rx="17" ry="13" fill="${f.soft}"/>`}${wear}${o.neck || ''}</g>
    <path d="${BODY}" fill="none" ${S}/>${back ? `${pack}${tail}${behind}` : `${features}${o.hair || ''}${o.extra || ''}${o.charm || ''}${o.held || ''}${paw(-20)}${paw(20)}`}${hat}</g>`;
}

/** A standalone picture of a cat. */
export const portrait = (look) => `<svg class="thumb" viewBox="-53 -95 106 102" aria-hidden="true">${bean(look)}</svg>`;

/** Just the face, shown beside answers. */
export const face = (look) => `<svg class="face" viewBox="-41 -70 82 60" aria-hidden="true">${bean(look)}</svg>`;
