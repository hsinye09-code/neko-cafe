// Vocabulary pictures, drawn in the same outline style as the cats.
import { LINE } from './line.js';
import { MORE } from './icons2.js';
import { MORE2 } from './icons3.js';
import { MORE3 } from './icons4.js';
import { MORE4 } from './icons5.js';

const L = `stroke="${LINE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const steam = `<g fill="none" stroke="#9DB8B0" stroke-width="3.500" stroke-linecap="round"><path d="M38 28q-6-7 0-13t0-12M50 28q-6-7 0-13t0-12M62 28q-6-7 0-13t0-12"/></g>`;

const chawan = `
  <path d="M18 42C19 68 32 80 40 80H60C68 80 81 68 82 42Z" fill="#3F6B78" ${L}/>
  <path d="M19 46Q24 62 32 54T48 60T64 58T81 46V42H18Z" fill="#E9E3D4"/>
  <ellipse cx="50" cy="42" rx="32" ry="9" fill="#E9E3D4" ${L}/><ellipse cx="50" cy="44" rx="26" ry="5.500" fill="#9CBF5C"/>
  <path d="M38 80H62V86H38Z" fill="#2F525D" ${L}/>`;

export const ICONS = {
  kyusu: `
    <path d="M70 52L92 38" stroke="${LINE}" stroke-width="15" stroke-linecap="round"/><path d="M70 52L92 38" stroke="#B5583F" stroke-width="9.500" stroke-linecap="round"/>
    <path d="M24 58L8 42L15 37L32 48Z" fill="#B5583F" ${L}/>
    <path d="M20 60C20 42 32 36 48 36S76 42 76 60S64 84 48 84S20 78 20 60Z" fill="#C96A4E" ${L}/>
    <path d="M30 40Q48 30 66 40Q48 48 30 40Z" fill="#B5583F" ${L}/><circle cx="48" cy="29" r="5" fill="#B5583F" ${L}/>
    <path d="M30 62Q38 56 46 62T62 62" fill="none" stroke="#F0B79F" stroke-width="3" stroke-linecap="round"/>`,
  chawan,
  steaming: steam + chawan,
  yakan: `
    <path d="M28 44C28 12 72 12 72 44" fill="none" stroke="${LINE}" stroke-width="8"/><path d="M28 44C28 12 72 12 72 44" fill="none" stroke="#6A7480" stroke-width="3"/>
    <path d="M24 62L6 46L12 40L32 50Z" fill="#E3B23C" ${L}/>
    <path d="M18 80C16 54 30 42 50 42S84 54 82 80Q50 90 18 80Z" fill="#F2C94F" ${L}/>
    <path d="M36 44Q50 36 64 44" fill="#E3B23C" ${L}/><circle cx="50" cy="35" r="4.500" fill="${LINE}"/>
    <path d="M30 66Q32 56 42 52" fill="none" stroke="#FFF0B8" stroke-width="4" stroke-linecap="round"/>`,
  yunomi: `
    <path d="M28 22L32 80Q50 88 68 80L72 22Z" fill="#5B86AD" ${L}/>
    <ellipse cx="50" cy="22" rx="22" ry="7" fill="#EEF4F7" ${L}/><ellipse cx="50" cy="24" rx="16" ry="3.800" fill="#B9C96B"/>
    <path d="M32 50Q38 42 44 50T56 50T68 50M33 60Q39 52 45 60T57 60T67 60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  slice: `
    <ellipse cx="50" cy="82" rx="42" ry="8" fill="#F6FAFA" ${L}/>
    <path d="M14 46L82 34V68L14 78Z" fill="#F6D797" ${L}/><path d="M14 58L82 48V55L14 66Z" fill="#E8697A"/>
    <path d="M14 46C22 30 62 22 82 34L82 40Q74 48 68 41Q60 50 53 43Q44 53 37 46Q28 55 14 50Z" fill="#FFFDF8" ${L}/>
    <path d="M48 30C38 24 40 12 50 12S64 22 56 31Q52 34 48 30Z" fill="#E4505F" ${L}/><path d="M44 13Q51 6 58 13" fill="none" stroke="#6E9A63" stroke-width="4" stroke-linecap="round"/>`,
  bread: `<g fill="none" stroke="#E0B27A" stroke-width="3.500" stroke-linecap="round"><path d="M36 26q-6-6 0-11t0-10M52 24q-6-6 0-11t0-10M68 26q-6-6 0-11t0-10"/></g>
    <path d="M10 66C8 46 26 34 50 34S92 46 90 66Q88 80 74 80H26Q12 80 10 66Z" fill="#E3A354" ${L}/>
    <path d="M30 42Q36 50 32 60M50 40Q56 49 52 60M70 43Q75 50 71 60" fill="none" stroke="#FBE0AE" stroke-width="6" stroke-linecap="round"/>`,
  cake: `
    <path d="M42 80H58L64 92H36Z" fill="#E8F0F2" ${L}/><ellipse cx="50" cy="79" rx="44" ry="7" fill="#F6FAFA" ${L}/>
    <path d="M16 44V72Q50 82 84 72V44Z" fill="#F6D797" ${L}/><path d="M16 57Q50 66 84 57V63Q50 72 16 63Z" fill="#E8697A"/>
    <path d="M14 42Q50 32 86 42V50Q80 60 73 51Q65 62 57 52Q48 63 40 52Q32 61 25 51Q18 58 14 50Z" fill="#FFFDF8" ${L}/>
    ${[28, 50, 72].map((x) => `<path d="M${x - 2} 40C${x - 10} 34 ${x - 7} 23 ${x} 23S${x + 10} 34 ${x + 2} 40Z" fill="#E4505F" ${L}/><path d="M${x - 5} 24Q${x} 18 ${x + 5} 24" fill="none" stroke="#6E9A63" stroke-width="3.500" stroke-linecap="round"/>`).join('')}`,
  dango: `
    <path d="M50 94V10" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M50 94V10" stroke="#E5B984" stroke-width="3.500" stroke-linecap="round"/>
    <circle cx="50" cy="66" r="15" fill="#A9C970" ${L}/><circle cx="50" cy="43" r="15" fill="#FFFDF8" ${L}/><circle cx="50" cy="20" r="15" fill="#F7A9B5" ${L}/>
    <path d="M42 15q3-5 8-5M42 38q3-5 8-5M42 61q3-5 8-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
  onigiri: `
    <path d="M50 12C58 12 88 62 88 72C88 84 78 86 50 86S12 84 12 72C12 62 42 12 50 12Z" fill="#FFFDF8" ${L}/>
    <path d="M34 56H66V86Q50 88 34 86Z" fill="#3E4A45" ${L}/><path d="M44 30h.1M56 34h.1M42 44h.1M60 48h.1" stroke="#D9D2C5" stroke-width="5" stroke-linecap="round"/>`,
  taiyaki: `
    <path d="M70 48L92 26Q96 48 92 72Z" fill="#D98F45" ${L}/><path d="M8 50C16 22 56 18 76 44Q80 50 76 56C56 82 16 78 8 50Z" fill="#E9A95C" ${L}/>
    <circle cx="24" cy="45" r="4" fill="${LINE}"/><path d="M34 32Q42 50 34 68M46 38q8 5 0 12q8 5 0 12M60 40q7 4 0 10q7 4 0 10" fill="none" stroke="#B9722F" stroke-width="3.500" stroke-linecap="round"/>`,
  ramen: `
    <path d="M62 34L88 6M70 36L95 12" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/><path d="M62 34L88 6M70 36L95 12" stroke="#D9574B" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 44C10 72 28 84 38 84H62C72 84 90 72 92 44Z" fill="#D9574B" ${L}/><path d="M16 58l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6" fill="none" stroke="#fff" stroke-width="3"/>
    <ellipse cx="50" cy="44" rx="42" ry="13" fill="#F6D797" ${L}/><path d="M18 46q8-6 16 0t16 0M24 52q8-5 16 0" fill="none" stroke="#E3A354" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="66" cy="44" rx="12" ry="7" fill="#FFFDF8" ${L}/><ellipse cx="66" cy="44" rx="5.500" ry="3.500" fill="#F2A33F"/><path d="M30 40L28 18L44 16L46 40Z" fill="#3E5A4C" ${L}/>`,
  parfait: `
    <path d="M44 72H56V84H68V91H32V84H44Z" fill="#D8ECF2" ${L}/><path d="M24 34H76L62 74H38Z" fill="#E9F6FA" ${L}/>
    <path d="M28 46H72L68 57H32Z" fill="#F7A9B5"/><path d="M32 58H68L64 68H36Z" fill="#9CBF5C"/>
    <path d="M20 36C18 24 32 20 36 24C40 12 60 12 64 24C70 20 82 26 80 36Q50 44 20 36Z" fill="#FFFDF8" ${L}/><path d="M44 20C34 12 40 4 49 5S60 13 54 21Z" fill="#E4505F" ${L}/><path d="M66 24L82 4" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M66 24L82 4" stroke="#C89362" stroke-width="4" stroke-linecap="round"/>`,
  omurice: `
    <ellipse cx="50" cy="72" rx="44" ry="16" fill="#F6FAFA" ${L}/><path d="M14 66C16 34 84 34 86 66Q50 84 14 66Z" fill="#FFD34E" ${L}/>
    <path d="M30 56q7-9 13 0t13 0t13 0" fill="none" stroke="#D9423B" stroke-width="6" stroke-linecap="round"/><path d="M50 44V20" stroke="${LINE}" stroke-width="3"/><path d="M50 14H74L68 21L74 28H50Z" fill="#5B86AD" ${L}/>`,
  bento: `
    <path d="M8 34H92V80Q50 88 8 80Z" fill="#B5483F" ${L}/><path d="M15 38H85V74Q50 80 15 74Z" fill="#54474E"/>
    <path d="M18 41H48V73Q30 74 18 72Z" fill="#FFFDF8"/><circle cx="33" cy="56" r="5" fill="#E4505F"/><path d="M52 41H82V55H52Z" fill="#FFD34E"/><path d="M57 41v14M66 41v14M75 41v14" stroke="#E3A354" stroke-width="2"/>
    <circle cx="60" cy="65" r="7" fill="#E9825C"/><path d="M69 72q0-13 13-13v13z" fill="#7FB062"/><path d="M22 24L90 14M22 30L90 20" stroke="${LINE}" stroke-width="6" stroke-linecap="round"/><path d="M22 24L90 14M22 30L90 20" stroke="#E5B984" stroke-width="2.500" stroke-linecap="round"/>`,
  ticket: `
    <g transform="rotate(-10 50 50)"><path d="M10 28H90V42A8 8 0 0 0 90 58V72H10V58A8 8 0 0 0 10 42Z" fill="#F9C7B8" ${L}/><path d="M66 30V70" stroke="${LINE}" stroke-width="2.500" stroke-dasharray="4 5"/>
    <path d="M22 41H54M22 51H46" stroke="#B5583F" stroke-width="5" stroke-linecap="round"/><path d="M22 61H38" stroke="#D98C6A" stroke-width="4" stroke-linecap="round"/><circle cx="78" cy="50" r="5" fill="#B5583F"/></g>`,
  suitcase: `
    <path d="M36 26V12H64V26" fill="none" stroke="${LINE}" stroke-width="9" stroke-linejoin="round"/><path d="M36 26V12H64V26" fill="none" stroke="#C9A06A" stroke-width="3.500" stroke-linejoin="round"/>
    <rect x="12" y="25" width="76" height="58" rx="10" fill="#6FA8B8" ${L}/><path d="M28 26V82M72 26V82" stroke="#E9C46A" stroke-width="7"/><path d="M28 26V82M72 26V82" stroke="${LINE}" stroke-width="1"/>
    <circle cx="50" cy="52" r="11" fill="#FFFDF8" ${L}/><path d="M44 54q6-9 12 0z" fill="#E4505F"/><path d="M24 87h.1M76 87h.1" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/>`,
  map: `
    <path d="M8 22L36 12L64 22L92 12V74L64 84L36 74L8 84Z" fill="#F4E6BF" ${L}/><path d="M36 12V74M64 22V84" stroke="${LINE}" stroke-width="2.500"/>
    <path d="M10 62Q24 52 36 60V72L10 82Z" fill="#A9D3E8"/><path d="M66 26L90 18V40Q78 44 66 38Z" fill="#B5D49A"/><path d="M20 38Q32 30 44 44T72 54" fill="none" stroke="#D9574B" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>
    <path d="M76 62C66 50 68 38 77 38S88 50 76 62Z" fill="#E4505F" ${L}/><circle cx="77" cy="47" r="3" fill="#fff"/>`,
  train: `
    <path d="M10 84H90M22 92L30 80M78 92L70 80" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/><path d="M18 30C18 12 34 8 50 8S82 12 82 30V68Q82 78 72 78H28Q18 78 18 68Z" fill="#FFFDF8" ${L}/>
    <path d="M18 54H82V68Q82 78 72 78H28Q18 78 18 68Z" fill="#7FB062" ${L}/><path d="M26 26Q50 18 74 26V46Q50 50 26 46Z" fill="#A9D3E8" ${L}/><path d="M50 22V48" stroke="${LINE}" stroke-width="2.500"/>
    <circle cx="31" cy="65" r="5" fill="#FFE08A" ${L}/><circle cx="69" cy="65" r="5" fill="#FFE08A" ${L}/>`,
  shield: `
    <path d="M50 8Q68 20 86 18C88 54 76 78 50 90C24 78 12 54 14 18Q32 20 50 8Z" fill="#5B86AD" ${L}/><path d="M50 18Q64 27 77 27C77 54 68 70 50 79C32 70 23 54 23 27Q36 27 50 18Z" fill="#8FB6D6"/>
    <path d="M50 28l5.500 12.500 13.500 1.300-10.200 9 3 13.300L50 57l-11.800 7.100 3-13.300-10.200-9 13.500-1.300z" fill="#F2C94F" ${L}/>`,
  sword: `
    <path d="M88 8L84 26L42 68L30 56L72 14Z" fill="#DCE8EF" ${L}/><path d="M84 12L38 60" stroke="#9DB3C2" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 50L48 76" stroke="${LINE}" stroke-width="14" stroke-linecap="round"/><path d="M22 50L48 76" stroke="#F2C94F" stroke-width="7.500" stroke-linecap="round"/><path d="M32 66L16 82" stroke="${LINE}" stroke-width="13" stroke-linecap="round"/><path d="M32 66L16 82" stroke="#8E5F40" stroke-width="7" stroke-linecap="round"/><circle cx="14" cy="84" r="6" fill="#E4505F" ${L}/>`,
  chest: `
    <path d="M12 44C12 24 24 16 50 16S88 24 88 44Z" fill="#A8744B" ${L}/><path d="M12 44H88V82H12Z" fill="#C08A5C" ${L}/><path d="M12 44H88V52H12Z" fill="#F2C94F" ${L}/>
    <path d="M28 19V44M72 19V44M28 52V82M72 52V82" stroke="${LINE}" stroke-width="10"/><path d="M28 19V44M72 19V44M28 52V82M72 52V82" stroke="#F2C94F" stroke-width="4.500"/><rect x="41" y="42" width="18" height="20" rx="4" fill="#FFE08A" ${L}/><path d="M50 50V55" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`,
  bow: `
    <path d="M22 10C74 18 84 60 78 86" fill="none" stroke="${LINE}" stroke-width="11" stroke-linecap="round"/><path d="M22 10C74 18 84 60 78 86" fill="none" stroke="#B57A4A" stroke-width="5.500" stroke-linecap="round"/><path d="M22 10L78 86" stroke="${LINE}" stroke-width="2.500"/>
    <path d="M22 78L80 22" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/><path d="M22 78L80 22" stroke="#E5B984" stroke-width="3" stroke-linecap="round"/><path d="M90 12L84 32L70 18Z" fill="#DCE8EF" ${L}/><path d="M12 74L24 76L26 88L12 90Z" fill="#E4505F" ${L}/>`,
  wand: `
    <path d="M18 86L64 34" stroke="${LINE}" stroke-width="13" stroke-linecap="round"/><path d="M18 86L64 34" stroke="#A8744B" stroke-width="7" stroke-linecap="round"/><path d="M58 36C54 18 76 8 86 20S80 44 66 40" fill="none" stroke="${LINE}" stroke-width="11" stroke-linecap="round"/><path d="M58 36C54 18 76 8 86 20S80 44 66 40" fill="none" stroke="#A8744B" stroke-width="5.500" stroke-linecap="round"/>
    <circle cx="72" cy="27" r="8" fill="#8FE0E8" ${L}/><path d="M32 18l2.500 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500zM84 58l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F2C94F" ${L}/>`,
  broom: `
    <path d="M86 8L46 52" stroke="${LINE}" stroke-width="10" stroke-linecap="round"/><path d="M86 8L46 52" stroke="#B57A4A" stroke-width="5" stroke-linecap="round"/><path d="M38 44L56 60C54 78 36 90 10 90C12 64 22 48 38 44Z" fill="#F2C94F" ${L}/><path d="M34 46L54 64" stroke="#D9574B" stroke-width="7" stroke-linecap="round"/><path d="M20 82L36 62M30 84L44 68" stroke="#C99A2E" stroke-width="3" stroke-linecap="round"/>`,
  hat: `
    <ellipse cx="50" cy="74" rx="44" ry="13" fill="#6C5AA0" ${L}/><path d="M24 70C32 46 40 18 66 8C60 20 68 24 78 28C64 34 70 52 76 70Q50 82 24 70Z" fill="#7F6CB8" ${L}/><path d="M27 62Q50 72 74 61L76 70Q50 82 24 70Z" fill="#F2C94F" ${L}/>
    <path d="M52 34l2.400 5 5.500.8-4 3.900 1 5.500-4.900-2.600-4.900 2.600 1-5.500-4-3.900 5.500-.8z" fill="#FFE08A"/>`,
  potion: `
    <path d="M40 24H60V40C78 46 84 58 82 70Q80 88 62 88H38Q20 88 18 70C16 58 22 46 40 40Z" fill="#E6F4F7" ${L}/><path d="M22 60Q36 54 50 60T78 60C80 74 76 84 62 84H38C24 84 20 74 22 60Z" fill="#B48BE0"/>
    <path d="M40 10H60V24H40Z" fill="#C08A5C" ${L}/><path d="M36 24H64" stroke="${LINE}" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="70" r="4.500" fill="#E3CBF7"/><circle cx="58" cy="74" r="3.500" fill="#E3CBF7"/><circle cx="54" cy="50" r="3" fill="#B48BE0"/><path d="M28 56Q30 50 36 47" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  ...MORE, ...MORE2, ...MORE3, ...MORE4,
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 100 96" aria-hidden="true">${ICONS[name]}</svg>`;
}
