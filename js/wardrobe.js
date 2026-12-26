// What the cats are made of: fur colours and markings, and the clothes.
// Everything is placed on the Bean cat's shape, feet at 0,0.
const tabby = (c) => `<path d="M0-59V-51M-6.500-58.500V-53M6.500-58.500V-53" stroke="${c}" stroke-width="3.400" stroke-linecap="round"/>
  <path d="M-36-22H-27M-36-14H-28M36-22H27M36-14H28" stroke="${c}" stroke-width="3.400" stroke-linecap="round"/>`;
export const FUR = {
  ginger: { fur: '#FBC47A', dark: '#EFA04E', soft: '#FFF6E6', marks: tabby('#EFA04E') },
  grey: { fur: '#BCC6D2', dark: '#97A4B4', soft: '#F7F9FB', marks: tabby('#97A4B4') },
  white: { fur: '#FFFDF9', dark: '#FFFDF9', soft: '#FFFDF9', marks: '' },
  black: { blaze: true, fur: '#7F7489', dark: '#7F7489', soft: '#FFFDF9', marks: '' },
  calico: { fur: '#FFFDF9', dark: '#F3AE62', soft: '#FFFDF9', marks: '<path d="M-40-70H-7C-6-58-9-50-17-48C-24-46-30-46-36-44Z" fill="#F3AE62"/><path d="M40-70H11C11-60 15-52 22-50C28-48 32-48 38-46Z" fill="#7D6C74"/><circle cx="30" cy="-12" r="11" fill="#F3AE62"/>' },
  cream: { fur: '#FFF0D8', dark: '#B08E78', soft: '#FFF9EE', marks: '<path d="M-34-70H-13L-15-57L-29-50ZM34-70H13L15-57L29-50Z" fill="#B08E78"/>' },
  brown: { fur: '#CFA07A', dark: '#B07F58', soft: '#FFF3E2', marks: tabby('#B07F58') },
  spirit: { fur: '#D3ECF7', dark: '#B4DBEC', soft: '#F6FCFF', marks: '' },
};

export const LINE = '#5A4048';
export const S = `stroke="${LINE}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"`;
// Everything worn below the chin hangs from this one curve, so nothing floats or cuts across the face.
export const NECK = 'M-36-29.500Q0-18.500 36-29.500';
export const cloth = (c) => `<path d="${NECK}V6H-36Z" fill="${c}"/>`;
export const front = (c, x = 8) => `<path d="M-36-29.500Q-20-24-${x}-24.500L-${x + 4} 6H-36ZM36-29.500Q20-24 ${x}-24.500L${x + 4} 6H36Z" fill="${c}"/>`;
export const collar = (c) => `<path d="${NECK}" fill="none" stroke="${LINE}" stroke-width="7.400"/><path d="${NECK}" fill="none" stroke="${c}" stroke-width="3.400"/>`;
export const bow = (c) => `<path d="M0-22L-8-26.500V-17.500ZM0-22L8-26.500V-17.500Z" fill="${c}" ${S}/><circle cy="-22" r="2.200" fill="${c}" ${S}/>`;
export const bell = `<circle cy="-20.500" r="3.400" fill="#FFD968" ${S}/>`;

// wear and neck are trimmed to the body. charm sits on top of the collar. hat goes between the ears.
const apron = (c) => `<path d="M-36-14Q0-7 36-14V6H-36Z" fill="${c}"/><path d="M-36-14Q0-7 36-14" stroke="${LINE}" stroke-width="1.800" fill="none"/>`;
const headband = (c, dots = "#fff") => `<path d="M-13-57.500Q0-53.500 13-57.500" stroke="${LINE}" stroke-width="7.400" stroke-linecap="round" fill="none"/><path d="M-13-57.500Q0-53.500 13-57.500" stroke="${c}" stroke-width="3.600" stroke-linecap="round" fill="none"/><path d="M13-57.500l8-5v9z" fill="${c}" ${S}/><circle cy="-55.700" r="1.900" fill="${dots}"/>`;
export const OUTFITS = {
  // Staff of the other places
  ramenChef: { wear: `${cloth("#4B4A57")}${apron("#C4423B")}`, back: cloth("#4B4A57"), neck: collar("#FFFDF8"), hat: headband("#FFFDF8", "#C4423B") },
  sushiChef: { wear: `${cloth("#fff")}<path d="M-10-26L0-14.500L10-26" fill="none" stroke="#5B86AD" stroke-width="2.800"/>${apron("#34497A")}`, back: cloth("#fff"), neck: collar("#fff"), hat: `<path d="M-13-57C-13-66 13-66 13-57Q0-53-13-57Z" fill="#fff" ${S}/><path d="M-12-58.500Q0-55 12-58.500" stroke="#5B86AD" stroke-width="2.200" fill="none"/>` },
  happi: { wear: `${front("#C4423B", 7)}<path d="M-36-10Q0-3 36-10" stroke="#fff" stroke-width="3" fill="none"/>`, back: cloth("#C4423B"), neck: collar("#FFF6E0"), hat: headband("#C4423B") },
  happiBlue: { wear: `${front("#5B86AD", 7)}<path d="M-36-10Q0-3 36-10" stroke="#fff" stroke-width="3" fill="none"/>`, back: cloth("#5B86AD"), neck: collar("#FFF6E0"), hat: headband("#5B86AD") },
  tavernKeeper: { wear: `${cloth("#FFF6E0")}${apron("#4F8A7E")}`, back: cloth("#FFF6E0"), neck: collar("#4F8A7E"), charm: bow("#D9574B"), hat: headband("#4F8A7E", "#F2C94F") },
  tavernWaiter: { wear: `${cloth("#FFF6E0")}${front("#6E4A33", 9)}`, back: cloth("#6E4A33"), neck: collar("#4F8A7E"), charm: bow("#4F8A7E") },
  forestCook: { wear: apron("#E9D3A4"), neck: collar("#6E9A5C"), charm: bow("#6E9A5C"), hat: `<path d="M-13-56C-13-70 13-70 13-56Q0-52-13-56Z" fill="#E4705F" ${S}/><circle cx="-5" cy="-61" r="2" fill="#fff"/><circle cx="4" cy="-63" r="2.300" fill="#fff"/>` },
  leafApron: { wear: apron("#8CBF5F"), neck: collar("#8CBF5F"), charm: bow("#8CBF5F"), hat: `<path d="M0-60C-9-59-12-66-10-70C-3-71 1-67 0-60ZM0-60C2-68 8-72 14-69C13-62 8-57 0-60Z" fill="#A5CF78" ${S}/>` },
  none: { neck: collar('#EC6B73'), charm: bell },
  chef: {
    wear: `<path d="M-36-13Q0-6 36-13V6H-36Z" fill="#fff"/><path d="M-36-13Q0-6 36-13" stroke="${LINE}" stroke-width="1.800" fill="none"/>`, neck: collar('#EC6B73'), charm: bow('#EC6B73'),
    hat: `<path d="M-9-55V-62C-17-63-16-73-8-72C-5-79 5-79 8-72C16-73 17-63 9-62V-55Q0-53-9-55Z" fill="#fff" ${S}/><path d="M-8-58.500Q0-56.500 8-58.500" stroke="#EC6B73" stroke-width="2.200" fill="none"/>`,
  },
  waiter: { wear: `<path d="M-36-14Q0-7 36-14V6H-36Z" fill="#4A639C"/><path d="M-36-14Q0-7 36-14" stroke="${LINE}" stroke-width="1.800" fill="none"/>`, neck: collar('#4A639C'), charm: bow('#4A639C') },
  student: {
    neck: collar('#EC6B73'), pack: '#EC6B73',
    hat: `<path d="M-10-56C-10-68 10-68 10-56Z" fill="#FFD968" ${S}/><path d="M-13-56Q0-52 13-56" stroke="${LINE}" stroke-width="5.600" stroke-linecap="round" fill="none"/><path d="M-13-56Q0-52 13-56" stroke="#FFD968" stroke-width="2" stroke-linecap="round" fill="none"/>`,
  },
  traveller: {
    neck: collar('#86B27A'), charm: bow('#86B27A'), pack: '#86B27A',
    hat: `<ellipse cy="-56.500" rx="16" ry="4" fill="#F6DC9C" ${S}/><path d="M-9-57.500C-9-67 9-67 9-57.500Q0-54.500-9-57.500Z" fill="#F6DC9C" ${S}/><path d="M-9-59Q0-56 9-59" stroke="#EC6B73" stroke-width="2.200" fill="none"/>`,
  },
  shrine: {
    wear: `${cloth('#fff')}<path d="M-36-13Q0-6 36-13V6H-36Z" fill="#E96660"/><path d="M-10-26L0-15.500L10-26" fill="none" stroke="#E96660" stroke-width="2.800"/>`, back: `${cloth('#fff')}<path d="M-36-13Q0-6 36-13V6H-36Z" fill="#E96660"/>`, neck: collar('#fff'),
    hat: `<path d="M-13-57l-8-5v10zM-13-57l8-5v10z" fill="#E96660" ${S}/><circle cx="-13" cy="-57" r="2.300" fill="#FFD968" ${S}/>`,
  },
  herbalist: {
    wear: `${cloth('#8FC3A0')}<path d="M-36-12Q0-5 36-12" stroke="#F0D080" stroke-width="3.600" fill="none"/><path d="M-10-26L0-14.500L10-26" fill="none" stroke="#fff" stroke-width="2.800"/>`, back: `${cloth('#8FC3A0')}<path d="M-36-12Q0-5 36-12" stroke="#F0D080" stroke-width="3.600" fill="none"/>`, neck: collar('#D9EBDD'),
    hat: `<circle cy="-60.500" r="5.500" fill="#9A7257" ${S}/><path d="M-9-63.500L9-58" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/><path d="M-9-63.500L9-58" stroke="#F0D080" stroke-width="1.600" stroke-linecap="round"/><circle cx="10" cy="-57.500" r="3.200" fill="#F7A9B5" ${S}/>`,
  },
  adventurer: {
    wear: front('#58A7AE', 9), back: cloth('#58A7AE'), neck: collar('#FFF6E0'), charm: `<circle cy="-21.500" r="3.500" fill="#8FE8DA" ${S}/>`,
    hat: `<path d="M-11-55.500C-12-66 12-68 13-56.500Q0-52.500-11-55.500Z" fill="#D9826A" ${S}/><path d="M6-62C9-72 16-74 20-72C20-65 14-60 7-60Z" fill="#fff" ${S}/>`,
  },
  witch: {
    wear: front('#9385C6', 8), back: cloth('#9385C6'), neck: collar('#9385C6'), charm: bow('#F7A9B5'),
    hat: `<g transform="rotate(-5 0 -56)"><ellipse cy="-56.500" rx="17" ry="4.200" fill="#9385C6" ${S}/><path d="M-9.500-58C-6-67-3-77 8-81C6-75 10-73 14-72C9-69 9-63 10-58Q0-54.500-9.500-58Z" fill="#9385C6" ${S}/><path d="M-8.800-59.500Q0-56.500 9.500-59.500" stroke="#FFD968" stroke-width="2.600" fill="none"/></g>`,
  },
  leaf: {
    neck: collar('#A5CF78'), charm: bell,
    hat: `<path d="M0-56V-61" stroke="${LINE}" stroke-width="2.400"/><path d="M0-60C-9-59-12-66-10-70C-3-71 1-67 0-60ZM0-60C2-68 8-72 14-69C13-62 8-57 0-60Z" fill="#A5CF78" ${S}/>`,
  },
};
