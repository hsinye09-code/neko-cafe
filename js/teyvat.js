// Customers inspired by favourite Genshin Impact characters: original drawings on the Bean cat's shape.
// Each has two outfits. Slots: behind = in back of the body, hair = over the forehead, extra = over the face,
// held = in front of the paws. The rest work like the other clothes in wardrobe.js.
import { LINE, S, cloth, front, collar, bow } from './wardrobe.js';

export const GOLD = '#F0C453';
export const TEYVAT_FUR = {
  fox: { fur: '#F4AC6C', dark: '#DC8447', soft: '#FFF3E4', marks: '', iris: '#5C9BDB' },
  amber: { fur: '#A98066', dark: '#6E4C3E', soft: '#F6E6D0', marks: '', iris: '#F2A93B' },
  honey: { fur: '#FBE3A6', dark: '#E8BF63', soft: '#FFFAEC', marks: '', iris: '#D9534C' },
  silver: { fur: '#CDD5DB', dark: '#A3AFB9', soft: '#F9FBFB', marks: '', iris: '#35A08D' },
  sprout: { fur: '#FFFDF9', dark: '#CFE9B4', soft: '#FFFDF9', marks: '<path d="M-34-70H-13L-19-60L-30-54ZM34-70H13L19-60L30-54Z" fill="#BFE3A0"/>', iris: '#5DB553' },
  indigo: { fur: '#8480B4', dark: '#54508A', soft: '#FFFDF9', marks: '', iris: '#7A6CE0', blaze: true },
  breeze: { fur: '#6F7FA6', dark: '#43517A', soft: '#FFFDF9', marks: '', iris: '#3DB79E', blaze: true },
};

export const shape = (d, c) => `<path d="${d}" fill="${c}" ${S}/>`;
export const tube = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${w + 4.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const line = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const gem = (c, y = -21) => `<path d="M0 ${y - 5}L4.600 ${y}L0 ${y + 5}L-4.600 ${y}Z" fill="${c}" ${S}/>`;
export const orb = (c) => `<circle cy="-21" r="4.200" fill="${GOLD}" ${S}/><circle cy="-21" r="2" fill="${c}"/>`;
export const hem = (c, y = -5) => line(`M-36 ${y - 7}Q0 ${y} 36 ${y - 7}`, c, 2.600);
export const earring = (x, c) => `${line(`M${x}-49V-45`, LINE, 1.600)}<path d="M${x}-46l2.600 4.500l-2.600 4l-2.600-4z" fill="${c}" stroke="${LINE}" stroke-width="1.500" stroke-linejoin="round"/>`;
// A soft, tousled fringe between the ears.
export const fringe = (c) => shape('M-16-54C-15-61-8-64-3-61C3-65 12-63 16-54C14-50.500 11-50 9-47.500C8-50 6-51 4-51C3-48 0-46.500-3-46C-2-48.500-3-50-4-51C-7-50-10-48.500-12-48.500C-11-50.500-13-52-16-54Z', c);

/* ---------- Pieces used by one character ---------- */

const mask = `<g transform="translate(19 -55) rotate(24) scale(1.200)">${shape('M-7.500-5Q0-9 7.500-5Q8 3 0 7Q-8 3-7.500-5Z', '#D8483F')}${line('M-4.500-2.500L-1.500-.5M4.500-2.500L1.500-.5', '#fff', 1.800)}</g>`;
const whale = `<g transform="translate(0 -65)">${shape('M12-1C18-3 20-8 18-13C23-13 25-9 24-5', '#6FA9DE')}${shape('M-18 0C-19-11-8-15 1-13C11-11 14-4 16 1C12 8-12 9-18 0Z', '#6FA9DE')}<path d="M-16.500 2C-9 5 5 5 14 2.500C8 7-12 7.500-16.500 2Z" fill="#fff"/><circle cx="-10" cy="-3" r="1.700" fill="${LINE}"/>${line('M-4-14V-19M-4-19q-1-4-5-3M-4-19q1-4 5-3', '#8CCBF0', 2.400)}</g>`;
const ponytail = `${shape('M-22-50C-37-47-43-28-39-9L-35-2L-31-8C-34-22-32-32-23-36Z', '#6E4C3E')}${shape('M-39.500-14L-39-9L-35-2L-31-8L-32-14Q-36-11-39.500-14Z', '#F2A93B')}<path d="M-34.500-39l5 5" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
const horns = ['', 'scale(-1 1)'].map((t) => `<g transform="${t}">${tube('M9-56C10-64 13-69 12-77M11.500-67L18-72', '#EDB24B', 3)}</g>`).join('');
const liner = line('M-15.800-40.500L-19-42.500M15.800-40.500L19-42.500', '#D9473F', 1.700);
const mehrak = `<g transform="translate(0 -69)">${line('M-5-9V-12H5V-9', LINE, 2.600)}<rect x="-13" y="-9" width="26" height="17" rx="4" fill="#E9DFC9" ${S}/><rect x="-9" y="-5.500" width="18" height="10" rx="2" fill="#33524A"/>${line('M-5-3V-.5M5-3V-.5M-2.500 1.500Q0 3.300 2.500 1.500', '#8FF0B0', 1.700)}</g>`;
const clips = line('M-13-53L-6-50M-12-49.500L-7-54', '#D8483F', 2.300);
const feather = shape('M22-58C30-66 38-66 41-61C37-54 30-52 23-54Z', '#67B7B0') + line('M25-56L36-61', '#fff', 1.400);
const headphones = `${line('M-27-46C-29-70 29-70 27-46', LINE, 6.400)}${line('M-27-46C-29-70 29-70 27-46', '#4B9F8C', 2.400)}${[-27, 27].map((x) => `<rect x="${x - 4.500}" y="-51" width="9" height="13" rx="4.200" fill="#4B9F8C" ${S}/><circle cx="${x}" cy="-44.500" r="1.900" fill="${GOLD}"/>`).join('')}`;
const book = `${shape('M0-14C-6-18-13-18-18-16V-4C-13-6-6-6 0-2C6-6 13-6 18-4V-16C13-18 6-18 0-14Z', '#3E8E7E')}<path d="M0-12C-5-15.500-11-15.500-15.500-14V-6.500C-11-7.500-5-7 0-4C5-7 11-7.500 15.500-6.500V-14C11-15.500 5-15.500 0-12Z" fill="#FFF9EA"/>${line('M0-12V-4', LINE, 1.500)}${line('M-12-12L-4-10.500M-12-9.500L-4-8M12-12L4-10.500M12-9.500L4-8', '#B9AE9A', 1.200)}`;
const sideTail = `${shape('M-22-59C-37-62-46-50-43-38C-42-32-38-27-32-25C-36-32-34-40-24-45Z', '#FFFDF9')}${shape('M-43-38C-42-32-38-27-32-25C-34-29-34.500-32-34-35.500Q-39-34-43-38Z', '#A9D886')}`;
const leafPin = shape('M-22-55C-31-54-35-60-34-66C-27-67-21-62-22-55ZM-22-55C-25-62-21-68-15-69C-12-63-15-57-22-55Z', '#8CCB6B');
const petals = `<path d="M-36-13Q-28-6-22-10Q-17-3-11-8Q-6-1 0-7Q6-1 11-8Q17-3 22-10Q28-6 36-13V6H-36Z" fill="#A9D886"/>${line('M-36-13Q-28-6-22-10Q-17-3-11-8Q-6-1 0-7Q6-1 11-8Q17-3 22-10Q28-6 36-13', LINE, 1.600)}`;
const umbrella = `${line('M25-13C33-28 33-50 27-64', LINE, 5.400)}${line('M25-13C33-28 33-50 27-64', '#7DB65A', 1.800)}${shape('M-38-61C-34-80-14-90 5-88C26-86 39-74 40-60C32-65 26-65 20-61C13-67 5-67-1-62C-9-68-17-67-22-62C-28-66-34-65-38-61Z', '#8CCB6B')}${line('M4-86Q-8-78-20-64M5-86Q8-76 0-65M7-86Q22-78 28-66', '#5F9E45', 1.600)}`;
const kasa = (top, trim, veil) => `${[-1, 1].map((s) => `<path d="M${s * 34}-52Q${s * 41}-34 ${s * 37}-13L${s * 30}-16Q${s * 33}-34 ${s * 27}-50Z" fill="${veil}" opacity=".85" ${S}/>`).join('')}${shape('M-41-51C-27-61-13-73 0-76C13-73 27-61 41-51C24-46.500-24-46.500-41-51Z', top)}${line('M-34-51.500C-20-49-20-49 0-49C20-49 20-49 34-51.500', trim, 2.200)}${line('M0-74L-17-52M0-74L17-52', trim, 1.500)}<circle cy="-75" r="3.600" fill="${GOLD}" ${S}/>`;
const hime = shape('M-17-54Q0-62 17-54L16-46.500L9-48L4-46.500L0-48L-4-46.500L-9-48L-16-46.500Z', '#54508A');
const beret = (c) => `<g transform="rotate(-9 0 -58)">${shape('M-17-57C-21-69-5-74 6-71C18-69 21-60 16-56Q0-52-17-57Z', c)}${line('M-14-57.500Q0-54.500 14-57.500', GOLD, 1.800)}</g>`;
export const flower = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-4" rx="2.700" ry="4" transform="rotate(${a})" fill="#fff" stroke="${LINE}" stroke-width="1.400"/>`).join('')}<circle r="2" fill="${GOLD}"/></g>`;
const braids = [-1, 1].map((s) => `${tube(`M${s * 27}-46C${s * 31}-40 ${s * 27}-35 ${s * 30}-28`, '#43517A', 4.400)}${line(`M${s * 28.300}-34Q${s * 28.600}-31 ${s * 30}-28`, '#62DCC4', 4.400)}`).join('');
const lyre = `<g transform="translate(20 -14) rotate(12)">${tube('M-6-8C-10 0-5 7 0 7S10 0 6-8', GOLD, 2)}${line('M-6-6H6', LINE, 2)}${line('M-2.500-5V5M0-5V6M2.500-5V5', '#fff', 1)}</g>`;
const wings = `<g transform="translate(0 -7)">${[-1, 1].map((s) => shape(`M${s * 24}-24C${s * 30}-42 ${s * 42}-45 ${s * 45}-41C${s * 46}-35 ${s * 45}-32 ${s * 43}-29C${s * 44}-25 ${s * 42}-21 ${s * 39}-20C${s * 39}-15 ${s * 33}-13 ${s * 26}-14Z`, '#fff') + line(`M${s * 34}-31L${s * 42}-29M${s * 33}-24L${s * 38}-20.500`, '#9ADBD0', 1.800)).join('')}</g>`;
// Hair swept across, almost covering one eye.
const sweep = shape('M-15-54C-13-62-4-65 3-62C12-64 19-59 20-52C21-46 20-41 17-36C15-40 12-41 9-41C8-45 5-48 2-49C0-46-4-45.500-7-45.500C-6-48-7-50-9-51C-11-50-13-51-15-54Z', '#A3AFB9');

export const TEYVAT_OUTFITS = {
  // Childe: ginger hair, blue eyes, red scarf and mask.
  childe: { wear: cloth('#B8433F') + front('#AEB4C2', 6), back: cloth('#AEB4C2'), neck: collar('#DB4A45'), charm: `${shape('M2-23L13-9L7-6L-2-19Z', '#DB4A45')}${orb('#5FB2EC')}`, hair: fringe('#DC8447'), hat: mask, extra: earring(-28, '#DB4A45') },
  childeWhale: { wear: cloth('#4B5570') + front('#AEB4C2', 5) + hem('#DB4A45'), back: cloth('#AEB4C2') + hem('#DB4A45'), neck: collar('#DB4A45'), charm: orb('#5FB2EC'), hair: fringe('#DC8447'), hat: whale, extra: earring(-28, '#DB4A45') },
  // Zhongli: long brown hair with amber tips, a formal coat, and in the second outfit, dragon horns.
  zhongli: { wear: cloth('#FFF6E4') + front('#5B423A', 5) + hem(GOLD), back: cloth('#5B423A') + hem(GOLD), neck: collar('#5B423A'), charm: gem('#F2A93B'), hair: fringe('#6E4C3E'), behind: ponytail, extra: liner + earring(28, '#F2A93B') },
  zhongliDragon: { wear: cloth('#FFFDF6') + line('M0-26V4', GOLD, 2.600) + hem(GOLD, -6), back: cloth('#FFFDF6') + hem(GOLD, -6), neck: collar(GOLD), charm: gem('#F2A93B'), hair: fringe('#6E4C3E'), behind: ponytail, hat: horns, extra: liner },
  // Kaveh: golden hair, red clips, a feather and a red cape. Then the talking toolbox.
  kaveh: { wear: cloth('#FFFDF9') + front('#CF4A46', 13), back: cloth('#CF4A46') + hem(GOLD), neck: collar(GOLD), charm: gem('#67B7B0'), hair: fringe('#E8BF63') + clips, behind: feather },
  kavehToolbox: { wear: cloth('#FFFDF9') + line('M-7-25L0-12L7-25', '#CF4A46', 2.800) + hem('#CF4A46'), back: cloth('#FFFDF9') + hem('#CF4A46'), neck: collar(GOLD), charm: '', hair: fringe('#E8BF63') + clips, hat: mehrak },
  // Alhaitham: silver hair over one eye and headphones. Then a book he will not put down.
  alhaitham: { wear: cloth('#4A5260') + front('#3E8E7E', 12), back: cloth('#3E8E7E') + hem(GOLD), neck: collar('#4A5260'), charm: gem('#5FD0A5'), hair: sweep, hat: headphones },
  alhaithamBook: { wear: cloth('#4A5260'), back: cloth('#3E8E7E'), neck: collar('#3E8E7E'), charm: '', hair: sweep, hat: headphones, held: book },
  // Nahida: white and leaf green, with a side ponytail. Then a leaf umbrella.
  nahida: { wear: cloth('#fff') + petals, neck: collar('#8CCB6B'), charm: gem('#A9E07C'), hair: fringe('#F1F7E4'), behind: sideTail, hat: leafPin },
  nahidaLeaf: { wear: cloth('#E4F4D2') + petals, neck: collar('#8CCB6B'), charm: bow('#A9D886'), hair: fringe('#F1F7E4'), behind: sideTail, hat: umbrella },
  // Scaramouche: a straight fringe under a wide hat, first in red and black, then as the Wanderer in blue.
  scaramouche: { wear: cloth('#54508A') + front('#3B3760', 9) + hem('#D8483F'), back: cloth('#3B3760') + hem('#D8483F'), neck: collar('#D8483F'), charm: orb('#A98BEA'), hair: hime, hat: kasa('#3F3A63', '#D8483F', '#B8465A') },
  wanderer: { wear: cloth('#F4F9FC') + front('#4C7FB5', 9) + hem('#8FD3E8'), back: cloth('#4C7FB5') + hem('#8FD3E8'), neck: collar('#F4F9FC'), charm: orb('#62DCC4'), hair: hime, hat: kasa('#4C7FB5', '#BFE6F2', '#BFE6F2') },
  // Venti: a green beret, braids with glowing tips and a lyre. Then little white wings.
  venti: { wear: cloth('#fff') + front('#4FA37C', 9), back: cloth('#4FA37C') + hem(GOLD), neck: collar('#fff'), charm: orb('#62DCC4'), hair: fringe('#43517A') + braids, hat: beret('#4FA37C') + flower(-13, -61), held: lyre },
  ventiWings: { wear: cloth('#fff') + hem('#62DCC4'), back: cloth('#fff') + hem('#62DCC4'), neck: collar(GOLD), charm: orb('#62DCC4'), hair: fringe('#43517A') + braids, behind: wings, hat: flower(-13, -57) },
};
