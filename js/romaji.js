// Romaji to hiragana, so readings can be typed on any keyboard.
const MAP = {};
const row = (c, kana) => [...'aiueo'].forEach((v, i) => { if (kana[i] && kana[i] !== '-') MAP[c + v] = kana[i]; });
row('', 'あいうえお'); row('k', 'かきくけこ'); row('g', 'がぎぐげご'); row('s', 'さしすせそ'); row('z', 'ざじずぜぞ');
row('t', 'たちつてと'); row('d', 'だぢづでど'); row('n', 'なにぬねの'); row('h', 'はひふへほ'); row('b', 'ばびぶべぼ');
row('p', 'ぱぴぷぺぽ'); row('m', 'まみむめも'); row('y', 'や-ゆ-よ'); row('r', 'らりるれろ'); row('w', 'わ---を');
Object.assign(MAP, { shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', "n'": 'ん', '-': 'ー' });
const small = (cs, k) => cs.forEach((c) => { MAP[`${c}a`] = `${k}ゃ`; MAP[`${c}u`] = `${k}ゅ`; MAP[`${c}o`] = `${k}ょ`; });
small(['ky'], 'き'); small(['gy'], 'ぎ'); small(['sh', 'sy'], 'し'); small(['j', 'jy', 'zy'], 'じ'); small(['ch', 'ty', 'cy'], 'ち');
small(['ny'], 'に'); small(['hy'], 'ひ'); small(['by'], 'び'); small(['py'], 'ぴ'); small(['my'], 'み'); small(['ry'], 'り');

/** Converts what it can. With final=true, a trailing n becomes ん. */
export function toHiragana(input, final = false) {
  const s = input.normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  for (let i = 0; i < s.length;) {
    const c = s[i], next = s[i + 1];
    if (/[a-z]/.test(c) && c === next && !'aeioun'.includes(c)) { out += 'っ'; i += 1; continue; }
    if (c === 't' && s.startsWith('tch', i)) { out += 'っ'; i += 1; continue; }
    // "nn" gives ん and keeps the second n waiting: it may start な行 (onna) or be a doubled ん (honn).
    if (c === 'n' && next === 'n') { out += 'ん'; i += 1; continue; }
    const len = [3, 2, 1].find((n) => MAP[s.slice(i, i + n)] && s.slice(i, i + n).length === n);
    if (len) { out += MAP[s.slice(i, i + len)]; i += len; continue; }
    if (c === 'n' && (next ? /[^aiueoyn]/.test(next) : final)) { if (!out.endsWith('ん')) out += 'ん'; i += 1; continue; }
    out += c; i += 1;
  }
  return out;
}
