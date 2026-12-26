// Story illustrations: a background scene plus the café's own cats.
import { bean } from './bean.js';
import { ICONS } from './icons.js';
import { GUESTS } from '../data/shop.js';

const LINE = '#5E4650';
const S = `stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const cat = (x, y, size, look, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -size : size} ${size})">${bean(look)}</g>`;
const thing = (x, y, size, name) => `<g transform="translate(${x} ${y}) scale(${size})">${ICONS[name]}</g>`;
const dots = (n, w, h, fill, r = 1.6) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 73 + 11) % w}" cy="${(i * 41 + 7) % h}" r="${r + (i % 3) * 0.6}" fill="${fill}"/>`).join('');

const SCENES = {
  cafe: {
    alt: 'A white kitten outside the café on a snowy night',
    draw: () => `<rect width="340" height="150" fill="#3A4C7C"/><circle cx="52" cy="34" r="15" fill="#FFF0C2"/>${dots(20, 340, 118, '#fff')}
      <path d="M206 128V42L196 46L262 14L328 46L318 42V128Z" fill="#7C5D70"/><path d="M190 49L262 12L334 49Q298 40 262 24Q226 40 190 49Z" fill="#fff"/>
      <rect x="222" y="62" width="34" height="34" rx="3" fill="#FFDF8E" stroke="#A8744B" stroke-width="4"/><path d="M239 62V96M222 79H256" stroke="#A8744B" stroke-width="3"/>
      <rect x="270" y="60" width="34" height="70" rx="3" fill="#FFDF8E" stroke="#A8744B" stroke-width="4"/><path d="M270 60H286V78H270ZM288 60H304V78H288Z" fill="#D9574B"/>
      <path d="M0 126Q90 112 180 126T340 124V150H0Z" fill="#F3F7FB"/><path d="M250 150L272 128H304L318 150Z" fill="#FFE9A8" opacity=".6"/>${cat(130, 137, 1.05, { fur: 'white' })}`,
  },
  travel: {
    alt: 'A grey cat looking at the sea at sunset',
    draw: () => `<rect width="340" height="150" fill="#F9B58C"/><rect width="340" height="46" fill="#EE9A92"/><path d="M0 44Q80 34 170 46T340 42V60H0Z" fill="#F4A78E"/>
      <circle cx="226" cy="74" r="26" fill="#FFF0B8"/><rect y="76" width="340" height="74" fill="#E98A72"/><path d="M196 84H256M186 94H266M202 104H250" stroke="#FFE3A0" stroke-width="4" stroke-linecap="round"/><path d="M20 92H60M90 100H124M286 90H320M300 106H330" stroke="#F6B79A" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 116Q60 104 130 122T340 132V150H0Z" fill="#7C8F6A"/><path d="M250 128V112M262 130V108M274 131V115" stroke="#5F7352" stroke-width="3" stroke-linecap="round"/>${cat(92, 134, 1.05, { fur: 'grey' })}`,
  },
  adventure: {
    alt: 'An adventurer cat beside a treasure chest in old ruins',
    draw: () => `<rect width="340" height="150" fill="#4F6F6C"/><path d="M0 0H340V26Q170 60 0 26Z" fill="#3B5654"/>
      ${[24, 116, 292].map((x) => `<path d="M${x - 14} 20H${x + 14}V122H${x - 14}Z" fill="#8FA79A" ${S}/><path d="M${x - 19} 14H${x + 19}V26H${x - 19}ZM${x - 19} 114H${x + 19}V126H${x - 19}Z" fill="#A9BFB1" ${S}/>`).join('')}
      <path d="M0 122H340V150H0Z" fill="#7E9184"/><path d="M40 136H90M190 140H250M280 134H326" stroke="#6A7D70" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="226" cy="90" rx="62" ry="52" fill="#FFE9A0" opacity=".32"/>${thing(184, 56, 0.86, 'chest')}${dots(9, 100, 60, '#FFE9A0', 1.4).replace(/cx="(\d+)"/g, (_, n) => `cx="${+n + 176}"`)}${cat(148, 140, 1.05, { fur: 'ginger', outfit: 'adventurer' })}`,
  },
  magic: {
    alt: 'A quiet witch cat in the rain with a wand',
    draw: () => `<rect width="340" height="150" fill="#8C9DBE"/><path d="M0 60H60V24L96 6L132 24V60H200V34L240 14L280 34V60H340V126H0Z" fill="#74859F"/>
      <g fill="#FFE08A"><rect x="86" y="40" width="18" height="20" rx="3"/><rect x="230" y="46" width="18" height="20" rx="3"/><rect x="20" y="78" width="16" height="18" rx="3"/><rect x="302" y="78" width="16" height="18" rx="3"/></g>
      <path d="M0 120H340V150H0Z" fill="#A8B4CB"/><g stroke="#DCE6F5" stroke-width="2" stroke-linecap="round">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 61) % 340} ${(i * 37) % 128}l-4 11"/>`).join('')}</g>
      <circle cx="226" cy="74" r="44" fill="#4A4488" opacity=".9"/><path d="M180 78A46 40 0 0 1 272 78Q256 68 241 78Q226 68 211 78Q196 68 180 78Z" fill="#E98A95" ${S}/><path d="M226 74V122Q226 130 234 128" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
      <g fill="#FFE9A0"><circle cx="204" cy="94" r="2.400"/><circle cx="244" cy="92" r="2.400"/><circle cx="236" cy="106" r="1.800"/><circle cx="214" cy="108" r="1.800"/><circle cx="256" cy="86" r="1.600"/></g>
      ${thing(146, 58, 0.42, 'wand')}${cat(118, 138, 1.05, { fur: 'black', outfit: 'witch' })}`,
  },
};

/* Simpler scenes: a sky or wall, some ground, one or two objects from the vocabulary pictures, and cats. */
// The guest who got there first.
const MONKEY = `<g transform="translate(306 126)"><path d="M-26 12Q-30-4-12-6H14Q30-2 26 12Z" fill="#8B93A8" ${S}/><path d="M-15-4Q-17-24 0-25Q17-24 15-4Z" fill="#A9826A" ${S}/><circle cx="-15" cy="-36" r="5" fill="#E9A79B" ${S}/><circle cx="15" cy="-36" r="5" fill="#E9A79B" ${S}/><circle cy="-37" r="15" fill="#A9826A" ${S}/><path d="M0-44C-4-49-11-46-11-39C-11-31-6-26 0-26C6-26 11-31 11-39C11-46 4-49 0-44Z" fill="#F2B8AC"/><path d="M-7.500-37Q-5-40-2.500-37M2.500-37Q5-40 7.500-37M-3-31Q0-28.500 3-31" stroke="#4B3A40" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`;
const VIEWS = {
  cook: { alt: 'A cat cooking in a sunny kitchen', sky: '#FBE3B8', ground: '#C98F5E', room: true, things: [[196, 48, 0.78, 'pot'], [276, 66, 0.58, 'egg']], cats: [[110, { fur: 'calico', outfit: 'chef' }]] },
  onsen: { alt: 'A cat and a monkey by an open-air hot spring on a snowy night', extra: MONKEY, sky: '#33456F', ground: '#EEF4FA', stars: 'snow', things: [[176, 34, 1.15, 'onsen']], cats: [[104, { fur: 'white', eyes: 'happy' }]] },
  seasons: { alt: 'A cat watching fireworks', sky: '#2C3766', ground: '#4E6B58', stars: 'sky', things: [[176, 2, 1.05, 'firework'], [268, 14, 0.62, 'firework']], cats: [[104, { fur: 'ginger' }]] },
  cats: { alt: 'A cat beside its favourite box', sky: '#E9D9C4', ground: '#B98A62', room: true, things: [[184, 46, 0.98, 'box'], [288, 92, 0.4, 'yarn']], cats: [[116, { fur: 'black' }]] },
  feelings: { alt: 'Two cats under falling cherry blossom', sky: '#F9D5DC', ground: '#A9C99A', things: [[24, 14, 0.4, 'sakura'], [150, 6, 0.32, 'sakura'], [286, 20, 0.46, 'sakura'], [92, 36, 0.24, 'sakura']], cats: [[128, { fur: 'white' }], [218, { fur: 'grey' }, true]] },
  palace: { alt: 'A herbalist cat in a palace room', sky: '#B65A4E', ground: '#6E4238', room: true, things: [[190, 42, 0.84, 'herb'], [266, 62, 0.62, 'scroll']], cats: [[112, { fur: 'calico', outfit: 'herbalist' }]] },
  rebels: { alt: 'Two cats facing each other over a chess piece', sky: '#4B4468', ground: '#7D7391', things: [[142, 62, 0.62, 'chess'], [282, 14, 0.62, 'flag']], cats: [[96, { fur: 'white' }], [244, { fur: 'black' }, true]] },
  forest: { alt: 'A cat beside an old well in the forest', sky: '#8FBFA4', ground: '#5E8A5C', things: [[6, 16, 1.1, 'tree'], [252, 22, 1.02, 'tree'], [172, 48, 0.82, 'well']], cats: [[128, { fur: 'ginger' }]] },
  genshin: { alt: 'An adventurer cat on a windy hill beside a shining gem', sky: '#9FD3EA', ground: '#86B567', things: [[20, 8, 0.6, 'cloud'], [262, 6, 0.72, 'cloud'], [188, 46, 0.82, 'gem']], cats: [[118, { fur: 'ginger', outfit: 'adventurer' }]] },
  peace: { alt: 'Sheep in a green pasture', sky: '#BFE0F0', ground: '#8FBF7A', things: [[34, 60, 0.74, 'sheep'], [150, 54, 0.8, 'sheep'], [248, 34, 0.94, 'crook']] },
  love: { alt: 'A heart in a warm sky', sky: '#FBD3D0', ground: '#EFA9A6', things: [[132, 26, 0.86, 'heart'], [62, 58, 0.42, 'heart'], [244, 58, 0.42, 'heart']] },
  strength: { alt: 'Wings rising in a bright sky', sky: '#A9CCEB', ground: '#7FA0BF', things: [[128, 16, 0.94, 'wings'], [16, 40, 0.6, 'cloud'], [270, 50, 0.6, 'cloud']] },
  nativity: { alt: 'A manger under a bright star, with sheep nearby', sky: '#27335F', ground: '#6B6A58', stars: 'sky', things: [[136, 0, 0.6, 'shine'], [122, 58, 0.92, 'manger'], [28, 72, 0.64, 'sheep'], [248, 72, 0.64, 'sheep']] },
  worship: { alt: 'A harp in the morning light', sky: '#FBE7B4', ground: '#D9B36C', things: [[128, 26, 0.96, 'harp'], [24, 50, 0.76, 'gate'], [252, 50, 0.76, 'gate']] },
};
const view = (v) => `<rect width="340" height="150" fill="${v.sky}"/>
  ${v.stars ? dots(v.stars === 'snow' ? 22 : 16, 340, v.stars === 'snow' ? 118 : 90, v.stars === 'snow' ? '#fff' : '#FFF0C2', 1.2) : ''}
  ${v.room ? `<rect x="22" y="20" width="58" height="50" rx="4" fill="#CFE8F2" ${S}/><path d="M51 20V70M22 45H80" ${S}/><path d="M0 116H340V150H0Z" fill="${v.ground}"/>` : `<path d="M0 118Q90 104 180 118T340 116V150H0Z" fill="${v.ground}"/>`}
  ${v.things.map((t) => thing(...t)).join('')}${(v.cats || []).map(([x, look, flip]) => cat(x, 138, 1.02, look, flip)).join('')}${v.extra || ''}`;

// Newer stories describe their picture in a line: 'sky | picture picture | guest,guest | description'.
const SKIES = {
  day: { sky: '#A9D8EC', ground: '#93BE74' }, night: { sky: '#2C3766', ground: '#4E6B58', stars: 'sky' }, dusk: { sky: '#F6B08E', ground: '#8A7A66' },
  forest: { sky: '#A5CFAE', ground: '#5E8A5C' }, sea: { sky: '#A6DCEB', ground: '#4E9DBF' }, room: { sky: '#F4E0C2', ground: '#C08B5E', room: true },
  stage: { sky: '#7A3B52', ground: '#B9825A' }, snow: { sky: '#8FA9CC', ground: '#F1F6FB', stars: 'snow' }, onsen: { sky: '#33456F', ground: '#9FC3CC', stars: 'snow' }, palace: { sky: '#B65A4E', ground: '#6E4238', room: true },
};
// Where up to three pictures go, for one, two or three cats.
const SPOTS = { 1: [[196, 38, 0.86], [282, 66, 0.52], [112, 8, 0.4]], 2: [[142, 44, 0.62], [276, 12, 0.5], [30, 10, 0.44]], 3: [[250, 10, 0.5], [30, 10, 0.46], [142, 6, 0.4]] };
const PLACES = { 1: [[108]], 2: [[92], [252, true]], 3: [[66], [170], [274, true]] };
function sketch(line) {
  const [sky, things, cats, alt] = line.split('|').map((x) => x.trim());
  const who = cats ? cats.split(',') : [], n = Math.max(1, who.length);
  const spots = SPOTS[n].map(([x, y, s]) => (SKIES[sky].room && x < 60 ? [98, y, s * 0.9] : [x, y, s]));
  return { ...SKIES[sky], alt, things: things.split(/\s+/).filter(Boolean).map((name, i) => [...spots[i], name]), cats: who.map((id, i) => [PLACES[n][i][0], lookOf(id), PLACES[n][i][1]]) };
}
const lookOf = (id) => { const g = GUESTS.find((x) => x.id === id); return g ? g.look || g.looks[0] : { fur: id }; };

/** Problems with a picture line, for the checks page. */
export function artProblems(art) {
  if (!art.includes('|')) return SCENES[art] || VIEWS[art] ? [] : [`no scene `];
  const [sky, things, cats, alt] = art.split('|').map((x) => x.trim());
  return [!SKIES[sky] && `no sky `, !alt && 'no description', things.split(/\s+/).length > 3 && 'too many pictures', cats.split(',').length > 3 && 'too many cats',
    ...things.split(/\s+/).map((x) => !ICONS[x] && `no picture `), ...(cats ? cats.split(',') : []).map((x) => !['white', 'black', 'calico'].includes(x) && !GUESTS.some((g) => g.id === x) && `no cat `)].filter(Boolean);
}

export function storyArt(name) {
  const line = name.includes('|') && sketch(name);
  const s = line ? { alt: line.alt, draw: () => view(line) } : SCENES[name] || { alt: VIEWS[name].alt, draw: () => view(VIEWS[name]) };
  return `<svg class="story-art" viewBox="0 0 340 150" role="img" aria-label="${s.alt}">${s.draw()}</svg>`;
}
