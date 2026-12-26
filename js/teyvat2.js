// More customers inspired by Genshin Impact, from Liyue to Snezhnaya. Original drawings on the Bean cat's shape.
// Slots work as in teyvat.js.
import { LINE, S, cloth, front, collar, bow } from './wardrobe.js';
import { GOLD, shape, tube, line, gem, orb, hem, earring, fringe, flower } from './teyvat.js';

export const TEYVAT2_FUR = {
  plum: { fur: '#94695A', dark: '#5F3F37', soft: '#FBEBDD', marks: '', iris: '#DB4A45' },
  moonlit: { fur: '#6E5C78', dark: '#46394F', soft: '#FFFDF9', marks: '', iris: '#E0619B', blaze: true },
  doll: { fur: '#E2C6A8', dark: '#C39F7C', soft: '#FFF7EC', marks: '', iris: '#5C8FD0' },
  ash: { fur: '#F1EFF2', dark: '#57505E', soft: '#FFFFFF', marks: '<path d="M-4-60L-8-48L-1-52L1-46L5-53L10-48L7-60Z" fill="#57505E"/>', iris: '#D8483F' },
  foam: { fur: '#F5F9FD', dark: '#A9D3F0', soft: '#FFFFFF', marks: '<path d="M-34-70H-13L-19-60L-30-54Z" fill="#A9D3F0"/>', iris: '#5A9BE0' },
  tide: { fur: '#E9EEF4', dark: '#BFCDDB', soft: '#FFFFFF', marks: '', iris: '#9C7FDB' },
  slate: { fur: '#82808C', dark: '#5B5966', soft: '#F6F4F3', marks: '', iris: '#8FBBE0' },
  bubble: { fur: '#C4E4F3', dark: '#8FC8E6', soft: '#FFFDFD', marks: '', iris: '#E45F86' },
  lemon: { fur: '#FCE7AE', dark: '#EBC567', soft: '#FFFBF0', marks: '', iris: '#5AA2DC' },
  fennec: { fur: '#7D8778', dark: '#4C564A', soft: '#FFF6E4', marks: '', iris: '#8DB85C' },
  desert: { fur: '#EEEAE4', dark: '#C09670', soft: '#FFFFFF', marks: '', iris: '#D9473F' },
  mint: { fur: '#B4D8A5', dark: '#82B47C', soft: '#FBFDF3', marks: '', iris: '#9A7BD0' },
  candy: { fur: '#F0CDE4', dark: '#D79DCB', soft: '#FFFBFD', marks: '', iris: '#9A8FA6' },
  tin: { fur: '#D5E6F3', dark: '#9FC3E0', soft: '#FFFFFF', marks: '', iris: '#4FBEDB' },
  wolf: { fur: '#F0D09A', dark: '#CFA25F', soft: '#FFF8E9', marks: '', iris: '#4F8FD0' },
  dusk: { fur: '#6D71A3', dark: '#454873', soft: '#FFFDF9', marks: '', iris: '#EFC43F', blaze: true },
  snow: { fur: '#EAF2F4', dark: '#C0D1D8', soft: '#FFFFFF', marks: '', iris: '#E0A233' },
  swan: { fur: '#CBE6F7', dark: '#93C6E8', soft: '#FFFFFF', marks: '', iris: '#CE72CF' },
  lagoon: { fur: '#5B8791', dark: '#365A65', soft: '#FFFDF9', marks: '', iris: '#9A80E0', blaze: true },
  lilac: { fur: '#CFCCF0', dark: '#A09CD8', soft: '#FFFEFF', marks: '', iris: '#8A62C8' },
};

const both = (draw) => [-1, 1].map(draw).join('');
const part = (c) => shape('M-17-53C-15-62-6-65 2-62C10-64 16-60 17-53C13-49.500 9-47.500 4-47.500C3-51 1-54-1-56C-4-50.500-9-47.500-15-47.500C-14-49.500-15-51-17-53Z', c);
const straight = (c) => shape('M-17-54Q0-62 17-54L16-47L9-48.500L4-47L0-48.500L-4-47L-9-48.500L-16-47Z', c);
const streak = (d, c) => `<path d="${d}" fill="${c}" stroke="${LINE}" stroke-width="1.500" stroke-linejoin="round"/>`;
const tails = (c, tip) => both((s) => shape(`M${s * 23}-52C${s * 41}-54 ${s * 48}-36 ${s * 43}-13C${s * 38}-17 ${s * 33}-23 ${s * 31}-31Z`, c) + (tip ? streak(`M${s * 44.500}-24L${s * 43}-13C${s * 39}-16 ${s * 36}-20 ${s * 34}-24Z`, tip) : ''));
const longHair = (c) => shape('M-28-50C-43-34-46-12-41 1C-20 6 20 6 41 1C46-12 43-34 28-50Z', c);
const cup = `<g transform="translate(0 -11)">${shape('M-8-6H8C8 2 5 5 0 5C-5 5-8 2-8-6Z', '#fff')}${line('M8-4C13-4 12 1 6 2', LINE, 1.800)}<ellipse cy="-6" rx="8" ry="2.400" fill="#C98A5C" ${S}/>${line('M-2-11q-2-3 0-5M3-11q-2-3 0-5', '#fff', 1.800)}</g>`;
const heartAt = (x, y, k, c) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 4C-8-2-5-8 0-4.500C5-8 8-2 0 4Z" fill="${c}" ${S}/>`;

const porkpie = `<g transform="rotate(5 0 -57)"><ellipse cy="-56" rx="21" ry="4.600" fill="#4B3A40" ${S}/>${shape('M-13-57V-71Q0-75 13-71V-57Q0-53.500-13-57Z', '#4B3A40')}${line('M-12.500-60Q0-56.500 12.500-60', '#D8483F', 3)}<rect x="-3.500" y="-70" width="7" height="8" rx="1" fill="${GOLD}" ${S}/></g><g transform="translate(16 -61) scale(.95)">${[0, 72, 144, 216, 288].map((a) => `<circle cy="-3.600" r="2.900" transform="rotate(${a})" fill="#E9606A" stroke="${LINE}" stroke-width="1.300"/>`).join('')}<circle r="1.800" fill="${GOLD}"/></g>`;
const ghost = `<g transform="translate(40 -57)">${shape('M-9 8C-11-8-6-13 0-13C7-13 11-7 9 8L5 5L1 9L-4 5Z', '#fff')}<circle cx="-3" cy="-4" r="1.500" fill="${LINE}"/><circle cx="4" cy="-4" r="1.500" fill="${LINE}"/>${line('M-1-.5Q.5 1 2-.5', LINE, 1.300)}</g>`;
const moonWing = `<g transform="translate(-22 -56)">${shape('M2 4C-10 6-20-2-22-14C-14-12-10-9-7-5C-10-14-8-22-3-27C3-20 6-10 5-1Z', '#FFFDFB')}${shape('M2 2C-8 8-10 16-8 23C-2 19 3 12 5 3Z', '#FFFDFB')}<circle cx="2" cy="1" r="3" fill="#E88BB2" ${S}/></g>`;
const frill = `${shape('M-21-54C-22-70-9-73 0-68C9-73 22-70 21-54Q0-60.500-21-54Z', '#3F3440')}${line('M-20-55Q0-62 20-55', '#fff', 3.400)}${line('M-20-55Q0-62 20-55', '#D8483F', 1.200)}${shape('M0-68L-9-76V-63ZM0-68L9-76V-63Z', '#D8483F')}<circle cy="-68.500" r="2.500" fill="${GOLD}" ${S}/>`;
const windKey = `<g transform="translate(38 -24)">${line('M-12 0H2', LINE, 5.600)}${line('M-12 0H2', GOLD, 2)}<circle cx="5" cy="-6" r="5.500" fill="none" stroke="${LINE}" stroke-width="6"/><circle cx="5" cy="6" r="5.500" fill="none" stroke="${LINE}" stroke-width="6"/><circle cx="5" cy="-6" r="5.500" fill="none" stroke="${GOLD}" stroke-width="2.400"/><circle cx="5" cy="6" r="5.500" fill="none" stroke="${GOLD}" stroke-width="2.400"/></g>`;
const topHat = `<g transform="translate(9 -57) rotate(14)"><ellipse rx="15" ry="4" fill="#3E63A8" ${S}/>${shape('M-9.500-1L-11-16Q0-20 11-16L9.500-1Q0 2-9.500-1Z', '#3E63A8')}${line('M-9.700-4Q0-1 9.700-4', '#CFE7F7', 2.600)}<path d="M-1-9l3-4 3 4-3 4z" fill="#6FC1F0" ${S}/></g>`;
const feelers = both((s) => tube(`M${s * 6}-57C${s * 7}-68 ${s * 15}-74 ${s * 22}-69`, '#6FB8EC', 2.600));
const jabot = shape('M-7-24H7L9-15L5-16.500L4-9L0-11L-4-9L-5-16.500L-9-15Z', '#fff') + gem('#6FB8EC', -20);
const nurse = `${shape('M-14-55C-16-67-9-70 0-70C9-70 16-67 14-55Q0-59.500-14-55Z', '#fff')}${heartAt(0, -61, 0.95, '#EE7F9B')}${both((s) => shape(`M${s * 15}-57C${s * 27}-64 ${s * 34}-58 ${s * 33}-45C${s * 28}-49 ${s * 22}-51 ${s * 16}-52Z`, '#EE9DB4'))}`;
const tonic = `<g transform="translate(0 -12)"><rect x="-4" y="-10" width="8" height="5" rx="1.500" fill="#C89362" ${S}/><rect x="-7" y="-6" width="14" height="13" rx="4" fill="#FCE3EA" ${S}/>${heartAt(0, 1.500, 0.75, '#EE7F9B')}</g>`;
const naviaHat = `<g transform="rotate(-6 0 -56)"><ellipse cy="-56.500" rx="27" ry="5.600" fill="#4A4654" ${S}/>${shape('M-15-58C-15-73-7-75 0-73C7-75 15-73 15-58Q0-53.500-15-58Z', '#4A4654')}${line('M-14.500-60.500Q0-56 14.500-60.500', '#F5C64A', 3.600)}${both((s) => `<rect x="${s * 6 - 4.500}" y="-69" width="9" height="6" rx="2.600" fill="#8DC6E8" ${S}/>`)}</g><g transform="translate(-17 -61)">${shape('M0 0C-8-2-9-9-4-11C0-14 6-10 5-4Z', '#F5C64A')}</g>`;
const macaron = `<g transform="translate(0 -11)"><path d="M-9-1C-9-9 9-9 9-1Z" fill="#F7B6C4" ${S}/><path d="M-9 2C-9 8 9 8 9 2Z" fill="#F7B6C4" ${S}/><rect x="-10" y="-1.500" width="20" height="4" rx="2" fill="#FFF7E8" ${S}/></g>`;
const bigEars = both((s) => `${shape(`M${s * 11}-55C${s * 12}-76 ${s * 24}-90 ${s * 36}-90C${s * 39}-74 ${s * 36}-58 ${s * 28}-47Z`, '#6C7868')}<path d="M${s * 17}-58C${s * 19}-71 ${s * 26}-80 ${s * 32}-82C${s * 33}-71 ${s * 31}-62 ${s * 26}-54Z" fill="#F4DCC0"/>`);
const sprig = `<g transform="translate(0 -13)">${line('M0 9V-1', LINE, 5)}${line('M0 9V-1', '#8CCB6B', 2)}${shape('M0-1C-9 0-12-6-11-11C-4-12 0-8 0-1ZM0-1C0-8 4-13 11-12C12-5 7 0 0-1Z', '#8CCB6B')}<circle cy="-9" r="2.600" fill="#F7A9B5" ${S}/></g>`;
const jackal = `${both((s) => shape(`M${s * 9}-58L${s * 17}-88L${s * 27}-55Z`, '#4B4256') + shape(`M${s * 15}-62L${s * 18}-77L${s * 22}-60Z`, GOLD))}${shape('M-24-53C-19-66-8-68 0-64C8-68 19-66 24-53C16-57 8-57 0-49C-8-57-16-57-24-53Z', '#4B4256')}${line('M-20-56C-13-60-6-59 0-53C6-59 13-60 20-56', GOLD, 1.800)}<circle cy="-60" r="2.800" fill="#A98BEA" ${S}/>`;
const card = `<g transform="translate(2 -14) rotate(8)"><rect x="-8" y="-11" width="16" height="21" rx="2.600" fill="#7A6CC0" ${S}/><rect x="-5" y="-8" width="10" height="15" rx="1.400" fill="#FFF6DC"/><path d="M0-5l2 4h-2l1 4-3.500-5h2z" fill="#A98BEA"/></g>`;
const catDoll = `<g transform="translate(0 -9)">${shape('M-9-13L-8-19L-3-16H3L8-19L9-13C11-7 8-3 0-3C-8-3-11-7-9-13Z', '#7FB07A')}${shape('M-6-3C-8 3-7 7 0 7C7 7 8 3 6-3Z', '#7FB07A')}${line('M-4.500-11L-2-9M-4.500-9L-2-11M2-10.500h2.500', '#FFF6DC', 1.500)}${line('M-2-6.500Q0-5 2-6.500', '#FFF6DC', 1.300)}</g>`;
const topKnot = `${tube('M0-58C-1-74-14-86-30-78', '#D79DCB', 6)}<circle cy="-61" r="6" fill="${GOLD}" ${S}/><circle cy="-61" r="2.200" fill="${LINE}"/>`;
const boltClip = (x, y) => line(`M${x}${y}l5 4M${x + 5} ${y}l-5 4`, '#DB4A45', 2.200);
const wrench = `<g transform="translate(16 -14) rotate(24)">${line('M0 9V-6', LINE, 7)}${line('M0 9V-6', '#A9B7C4', 3)}${shape('M-6-14V-7C-6-3 6-3 6-7V-14L2.500-11V-8.500H-2.500V-11Z', '#A9B7C4')}</g>`;
const buns = both((s) => `<circle cx="${s * 33}" cy="-42" r="9" fill="#9FC3E0" ${S}/>${shape(`M${s * 31}-34l-5 9 5-1.500 2 5 3-12z`, '#DB4A45')}`);
const maidCap = `${shape('M-18-54C-18-67-9-70 0-70C9-70 18-67 18-54Q0-60-18-54Z', '#4568A8')}${line('M-17.500-55Q0-61 17.500-55', '#fff', 3)}${line('M0-70V-77', LINE, 2.400)}<circle cy="-79" r="3.200" fill="#FFE27A" ${S}/>`;
const mantle = `${both((s) => shape(`M${s * 12}-25C${s * 20}-34 ${s * 30}-37 ${s * 40}-31L${s * 37}-27L${s * 44}-23L${s * 38}-20L${s * 42}-14L${s * 34}-14C${s * 26}-15 ${s * 18}-18 ${s * 12}-25Z`, '#FFFDF9') + line(`M${s * 25}-27L${s * 33}-25M${s * 24}-22L${s * 32}-19`, '#E9CFA6', 1.700))}`;
const claymore = `<g transform="translate(-30 -40) rotate(-24)">${shape('M-7 26V-30L0-42L7-30V26Z', '#C9D6DF')}${line('M0-32V22', '#8FA3B2', 2)}${shape('M-13 26H13V32H-13Z', GOLD)}</g>`;
const soulLamp = `<g transform="translate(0 -13)">${line('M0-15V-19Q0-23-5-22', LINE, 2.400)}${shape('M-6-12H6L8 5H-8Z', '#D9ECF7')}<path d="M0 3C-5-1-2-5 0-9C3-5 5-1 0 3Z" fill="#6D8BF2"/>${shape('M-8-15H8L6-11H-6ZM-9 4H9V8H-9Z', '#5E5A74')}</g>`;
const lowTail = `${shape('M24-44C38-42 46-28 42-8C39-3 35-1 31-3C35-14 34-26 26-34Z', '#454873')}${line('M31-36l7-4', GOLD, 2.600)}`;
const furHood = `${shape('M-31-37C-37-62-22-74 0-75C22-74 37-62 31-37C28-52 18-59 0-59C-18-59-28-52-31-37Z', '#F8FBFC')}${line('M-25-57L-21-63L-16-61L-13-67L-7-64L-3-69L0-65L3-69L7-64L13-67L16-61L21-63L25-57', '#DB4A45', 2.200)}${both((s) => shape(`M${s * 15}-69L${s * 24}-80L${s * 28}-61Z`, '#F8FBFC'))}`;
const pup = `<g transform="translate(43 -10)">${shape('M-9 12C-12 0-9-6-8-10L-8-17L-3-13H3L8-17V-10C9-6 12 0 9 12Z', '#8C9BB0')}<circle cx="-3" cy="-6" r="1.400" fill="${LINE}"/><circle cx="3.500" cy="-6" r="1.400" fill="${LINE}"/><ellipse cy="-2.500" rx="3.600" ry="2.600" fill="#fff"/><circle cy="-3.400" r="1.200" fill="${LINE}"/></g>`;
const swanCrown = `${shape('M-13-57C-10-62-6-62-4-60L0-70L4-60C6-62 10-62 13-57Q0-54-13-57Z', '#fff')}<circle cy="-61" r="2.500" fill="#CE9BE8" ${S}/>`;
const plume = both((s) => shape(`M${s * 24}-56C${s * 30}-70 ${s * 40}-76 ${s * 45}-74C${s * 46}-66 ${s * 42}-61 ${s * 40}-59C${s * 41}-53 ${s * 34}-47 ${s * 27}-47Z`, '#fff') + line(`M${s * 30}-55L${s * 39}-67`, '#A9D3F0', 1.800));
const tutu = `<path d="M-42-8C-34-19-20-18 0-18C20-18 34-19 42-8L35-9L29-3L22-8L14-1L7-7L0-1L-7-7L-14-1L-22-8L-29-3L-35-9Z" fill="#F4FAFF" ${S}/>`;
const finEars = both((s) => shape(`M${s * 24}-52C${s * 33}-62 ${s * 43}-64 ${s * 48}-60L${s * 42}-55L${s * 48}-49L${s * 41}-46L${s * 44}-39C${s * 36}-37 ${s * 29}-39 ${s * 26}-43Z`, '#C3B9F2') + line(`M${s * 29}-51L${s * 41}-56M${s * 29}-47L${s * 40}-46`, '#8FA6EE', 1.700));
const pearls = [[-13, -57], [-7, -60], [0, -61], [7, -60], [13, -57]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#fff" ${S}/>`).join('');
const mic = `<g transform="translate(0 -13)">${line('M0 8V-3', LINE, 5)}${line('M0 8V-3', '#C9D6DF', 2)}<ellipse cy="-8" rx="6.500" ry="7.500" fill="#DDE6EE" ${S}/>${line('M-5.500-10H5.500M-5.500-6H5.500', '#93A4B8', 1.400)}</g>`;
const starBook = `<g transform="translate(0 -11)"><rect x="-13" y="-9" width="26" height="17" rx="2.600" fill="#4A4F92" ${S}/>${line('M-9-9V8', '#8D92D6', 1.800)}<path transform="translate(2 -.5) scale(.52)" d="M0-13l4 8.500 9.300 1.100-6.900 6.300 1.800 9.200L0 7.500-8.200 12.100l1.800-9.200-6.900-6.300 9.300-1.100z" fill="${GOLD}"/></g>`;
const wideCollar = (c) => both((s) => shape(`M${s * 3}-23L${s * 34}-35L${s * 38}-24L${s * 15}-11Z`, c));

export const TEYVAT2_OUTFITS = {
  hutao: { wear: cloth('#6B4A42') + line('M0-25V4', '#D8483F', 2.600) + hem(GOLD), back: cloth('#6B4A42') + hem(GOLD), neck: collar('#D8483F'), charm: orb('#E9606A'), hair: part('#5F3F37'), behind: tails('#5F3F37', '#D8483F') + ghost, hat: porkpie },
  columbina: { wear: cloth('#FFFDFB') + hem('#E7B9D0'), back: cloth('#46394F'), neck: collar('#FFFDFB'), charm: bow('#fff'), hair: straight('#46394F') + streak('M-15-53L-16-46.500L-11-47.500Z', '#E0619B'), behind: longHair('#46394F'), hat: moonWing },
  sandrone: { wear: cloth('#F6E5EA') + front('#3F3440', 10) + hem('#D8483F'), back: cloth('#3F3440') + hem('#D8483F'), neck: collar('#D8483F'), charm: bow('#D8483F'), hair: part('#C39F7C'), behind: windKey, hat: frill },
  arlecchino: { wear: cloth('#F4F2F4') + front('#57505E', 7) + line('M0-24V4', '#C73E3A', 3), back: cloth('#57505E') + line('M0-24V6', '#C73E3A', 3), neck: collar('#57505E'), charm: gem('#D8483F'), hair: '', behind: shape('M22-46C36-42 41-24 36-3L30-6C33-20 31-31 24-37Z', '#57505E'), extra: earring(-28, '#D8483F') + line('M-14.500-45.500L-18-48M14.500-45.500L18-48', '#D8483F', 1.700) },
  furina: { wear: cloth('#F4FAFF') + front('#3E63A8', 9) + hem('#8CCBF0'), back: cloth('#3E63A8') + hem('#8CCBF0'), neck: collar('#fff'), charm: bow('#6FC1F0'), hair: fringe('#D5EAF8') + streak('M-15-53L-12-47L-9-51Z', '#6FA9E0'), behind: tails('#F5F9FD', '#8CC4EE'), hat: topHat },
  neuvillette: { wear: cloth('#3E5288') + hem(GOLD), back: cloth('#3E5288') + hem(GOLD), neck: collar(GOLD), charm: jabot, hair: part('#D7E1EB'), behind: longHair('#E1E9F1') + line('M-39-20C-41-12-40-6-38 0M39-20C41-12 40-6 38 0', '#6FB8EC', 3.400), hat: feelers },
  wriothesley: { wear: cloth('#A9B3C2') + front('#4C4A57', 10), back: cloth('#4C4A57') + hem('#8FBBE0'), neck: collar('#4C4A57'), charm: shape('M-3-23H3L4-14L0-11L-4-14Z', '#C4483F'), hair: fringe('#5B5966') + streak('M4-61L9-49L13-52L10-60Z', '#D9DEE4'), extra: line('M15-33L20-31', LINE, 1.700), held: cup },
  sigewinne: { wear: cloth('#fff') + front('#F7B9C8', 11) + hem('#6FB3DA'), back: cloth('#F7B9C8') + hem('#fff'), neck: collar('#6FB3DA'), charm: '', hair: fringe('#8FC8E6'), hat: nurse, held: tonic },
  navia: { wear: cloth('#F5C64A') + front('#4A4654', 12) + hem('#fff'), back: cloth('#4A4654') + hem('#F5C64A'), neck: collar('#fff'), charm: '', hair: part('#EBC567'), behind: tails('#F6D98C'), hat: naviaHat, held: macaron },
  tighnari: { wear: cloth('#54604F') + front('#A9C97F', 11) + hem(GOLD), back: cloth('#A9C97F') + hem('#54604F'), neck: collar('#D8A93F'), charm: '', hair: fringe('#4C564A') + streak('M6-61L10-50L13-54Z', '#A9C97F'), behind: '', hat: bigEars, held: sprig },
  cyno: { wear: cloth('#C09670') + `<path d="M-36-14Q0-6 36-14V6H-36Z" fill="#4B4256"/>` + line('M-36-14Q0-6 36-14', GOLD, 3), back: cloth('#4B4256') + hem(GOLD), neck: collar(GOLD), charm: gem('#A98BEA'), hair: part('#DAD5CE'), hat: jackal, held: card },
  collei: { wear: cloth('#FFF6E4') + front('#C79A6B', 12) + hem('#7FB07A'), back: cloth('#C79A6B') + hem('#7FB07A'), neck: collar('#7FB07A'), charm: '', hair: fringe('#82B47C'), behind: shape('M22-50C36-52 44-38 40-20C36-23 31-28 29-35Z', '#82B47C'), hat: flower(-15, -58), held: catDoll },
  aino: { wear: cloth('#C6D88A') + front('#FFFDF9', 13) + hem('#E98A95'), back: cloth('#FFFDF9') + hem('#C6D88A'), neck: collar('#C6D88A'), charm: heartAt(0, -20, 0.9, '#F29CB6'), hair: fringe('#D79DCB') + boltClip(-15, -51), behind: tails('#EBC3DF', '#D79DCB'), hat: topKnot, held: wrench },
  ineffa: { wear: cloth('#FFFDF9') + front('#4568A8', 11) + hem('#DB4A45'), back: cloth('#4568A8') + hem('#DB4A45'), neck: collar('#4568A8'), charm: bow('#DB4A45'), hair: straight('#9FC3E0'), behind: buns, hat: maidCap },
  varka: { wear: cloth('#2F6F80') + line('M-7-24L0-11L7-24', GOLD, 2.600) + hem('#3F3B45'), back: cloth('#3F3B45') + hem('#2F6F80'), neck: collar('#3F3B45'), charm: mantle + gem('#5FD6C2'), hair: fringe('#CFA25F'), behind: claymore },
  flins: { wear: cloth('#E8E6F0') + front('#3F3D5E', 6) + hem(GOLD), back: cloth('#3F3D5E') + hem(GOLD), neck: collar('#3F3D5E'), charm: gem('#B08CF0'), hair: part('#454873'), behind: lowTail, held: soulLamp },
  alyosha: { wear: cloth('#40567E') + hem('#DB4A45') + line('M-24-26L16-2', '#A8744B', 4), back: cloth('#F8FBFC') + hem('#DB4A45'), neck: collar('#F8FBFC'), charm: `<circle cx="0" cy="-18" r="3.600" fill="${GOLD}" ${S}/>`, hair: part('#D3E0E5'), behind: pup, hat: furHood },
  odette: { wear: cloth('#6E8FD0') + hem('#fff', -14), back: cloth('#6E8FD0'), neck: collar('#fff'), charm: tutu + gem('#CE72CF'), hair: part('#93C6E8'), behind: plume, hat: swanCrown },
  vodyanitsa: { wear: cloth('#EDE6FA') + front('#7F74C8', 13) + hem('#8FE0E6'), back: cloth('#7F74C8') + hem('#8FE0E6'), neck: collar('#fff'), charm: '', hair: straight('#365A65'), behind: longHair('#365A65') + finEars, hat: pearls, held: mic },
  mitya: { wear: cloth('#2F3560') + hem(GOLD), back: cloth('#2F3560') + hem(GOLD), neck: collar('#fff'), charm: wideCollar('#7C6CD0') + shape('M-5-24H5L6-15L0-12L-6-15Z', '#fff'), hair: fringe('#A09CD8'), held: starBook },
};
