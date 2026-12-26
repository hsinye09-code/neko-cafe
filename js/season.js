// What time of year it is in the café: the scenery outside, what falls from the sky, and the little seasonal corner.
const day = (d) => (d.getMonth() + 1) * 100 + d.getDate();

/** Easter Sunday, by the usual calendar rule. */
export function easter(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 19 * l) / 433);
  const n = Math.floor((h + l - 7 * m + 90) / 25), p = (h + l - 7 * m + 33 * n + 19) % 32;
  return new Date(year, n - 1, p);
}

export function scenery(date = new Date()) {
  const m = date.getMonth() + 1;
  return m === 12 || m <= 2 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
}
const FALLING = { winter: 'snow', spring: 'petal', autumn: 'leaf' };
export function falling(date = new Date()) { return date.getMonth() === 5 ? 'rain' : FALLING[scenery(date)] || ''; }

// from, to (month and day), picture, name, what the card says
const CORNER = [
  [101, 107, 'mochi', '[鏡餅(かがみもち)|New Year rice cakes]', '[明(あ)けまして|dawning]おめでとう！[今年(ことし)|this year]もよろしくね。', 'Happy New Year! Here\u2019s to another good one.'],
  [108, 131, 'snowman', '[雪(ゆき)だるま|snowman]', '[雪(ゆき)だるま|snowman]は、[中(なか)|inside]に[入(はい)りたい|want to come in]そうだ。', 'The snowman looks as if it wants to come in.'],
  [201, 204, 'oni', '[節分(せつぶん)|Setsubun]', '[鬼(おに)|demons]は[外(そと)|outside]！[福(ふく)|good luck]は[内(うち)|inside]！', 'Out with the demons, in with good luck!'],
  [205, 214, 'heart', '[贈(おく)り物(もの)|gift]', 'チョコは、[自分(じぶん)|yourself]に[贈(おく)って|give]もいい。', 'You are allowed to give yourself the chocolate.'],
  [215, 304, 'peach', '[桃(もも)の節句(せっく)|Peach Festival]', '[桃(もも)|peach]の[花(はな)|blossom]が[咲(さ)いた|bloomed]。もうすぐ[春(はる)|spring]だね。', 'The peach blossom is out. Nearly spring.'],
  [305, 428, 'sakura', '[花見(はなみ)|blossom viewing]', '[今日(きょう)|today]は[花見(はなみ)|blossom viewing]に[行(い)こう|let\u2019s go]。[団子(だんご)|dumplings]は[忘(わす)れない|don\u2019t forget]で。', 'Let\u2019s go and see the blossom. Don\u2019t forget the dumplings.'],
  [429, 506, 'carp', '[鯉(こい)のぼり|carp streamers]', '[鯉(こい)のぼり|carp streamers]が、[風(かぜ)|wind]を[食(た)べて|eat]いる。', 'The carp streamers are eating the wind.'],
  [507, 531, 'tealeaf', '[新茶(しんちゃ)|first tea of the year]', '[新茶(しんちゃ)|first tea of the year]の[季節(きせつ)|season]です。[一杯(いっぱい)|one cup]どうぞ。', 'It is new tea season. Do have a cup.'],
  [601, 630, 'umbrella', '[梅雨(つゆ)|rainy season]', '[雨(あめ)|rain]の[音(おと)|sound]は、[昼寝(ひるね)|nap]にぴったりだ。', 'The sound of rain is perfect for a nap.'],
  [701, 708, 'star', '[七夕(たなばた)|Star Festival]', '[願(ねが)い事(ごと)|wish]を、[一(ひと)つだけ|just one][書(か)いて|write]ください。', 'Please write just one wish.'],
  [709, 831, 'fan', '[夏祭(なつまつ)り|summer festival]', '[夏祭(なつまつ)り|summer festival]は、[浴衣(ゆかた)|yukata]で[行(い)こう|let\u2019s go]！', 'Let\u2019s go to the summer festival in yukata!'],
  [901, 930, 'dango', '[月見(つきみ)|moon viewing]', '[月(つき)|moon]には[兎(うさぎ)|rabbit]がいる。[本当(ほんとう)|really]だよ。', 'There is a rabbit on the moon. Honestly.'],
  [1001, 1024, 'leaf', '[紅葉(もみじ)|autumn leaves]', '[食欲(しょくよく)|appetite]の[秋(あき)|autumn]。…[猫(ねこ)|cats]は[一年中(いちねんじゅう)|all year]だけど。', 'Autumn, season of appetite. For cats, that is all year.'],
  [1025, 1031, 'ghost', '[仮装(かそう)|fancy dress]', 'お[菓子(かし)|sweets]をくれないと、[膝(ひざ)|lap]で[寝(ね)ちゃう|fall asleep]ぞ！', 'Give me sweets or I will fall asleep on your lap!'],
  [1101, 1130, 'mushroom', '[秋(あき)の味(あじ)|autumn flavours]', '[落(お)ち葉(ば)|fallen leaves]の[下(した)|under]に、[茸(きのこ)|mushroom]を[見(み)つけた|found]。', 'I found a mushroom under the fallen leaves.'],
  [1201, 1227, 'manger', '[馬小屋(うまごや)|stable]', '[星(ほし)|star]の[下(した)|under]の[馬小屋(うまごや)|stable]。[静(しず)かな|quiet][夜(よる)|night]だね。', 'A stable under a star. What a quiet night.'],
  [1228, 1231, 'mochi', '[大晦日(おおみそか)|New Year\u2019s Eve]', '[大掃除(おおそうじ)|big clean]は[終(お)わった|finished]？…[猫(ねこ)|cats]は[見(み)ていた|was watching]だけ。', 'Finished the big clean? The cats only watched.'],
];
const LILY = [0, 0, 'flower', '[復活祭(ふっかつさい)|Easter]', '[百合(ゆり)|lily]の[花(はな)|flower]が[咲(さ)いた|bloomed]。[復活祭(ふっかつさい)|Easter]おめでとう！', 'The lilies are in bloom. Happy Easter!'];

export function corner(date = new Date()) {
  const away = (easter(date.getFullYear()) - new Date(date.getFullYear(), date.getMonth(), date.getDate())) / 864e5;
  const [, , icon, name, text, english] = Math.abs(away) <= 4 ? LILY : CORNER.find(([from, to]) => day(date) >= from && day(date) <= to) || CORNER[1];
  return { icon, name, text, english };
}
export const CORNERS = [...CORNER, LILY];
