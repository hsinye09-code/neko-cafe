// What the first story in each topic leaves in the café. Newer stories name their own keepsake.
export const KEEPSAKES = {
  genshin: ['猫(ねこ)の原石(げんせき)', 'The lost cat\u2019s Primogem', 'gem'],
  cafe: ['雪(ゆき)の結晶(けっしょう)', 'The snow kitten\u2019s crystal', 'snow'],
  cook: ['大切(たいせつ)な鍋(なべ)', 'A well-loved pot', 'pot'],
  travel: ['終点(しゅうてん)の切符(きっぷ)', 'Ticket to the last stop', 'ticket'],
  onsen: ['猿(さる)のお湯(ゆ)', 'The monkey\u2019s hot spring', 'onsen'],
  adventure: ['竜(りゅう)の宝箱(たからばこ)', 'The little dragon\u2019s chest', 'chest'],
  magic: ['直(なお)った傘(かさ)', 'The mended umbrella', 'umbrella'],
  palace: ['秘密(ひみつ)の薬草(やくそう)', 'The secret herb', 'herb'],
  rebels: ['白(しろ)い駒(こま)', 'The white chess piece', 'chess'],
  forest: ['古(ふる)い井戸(いど)', 'The old well', 'well'],
  cats: ['お[気(き)に入(い)りの]箱(はこ)', 'The favourite box', 'box'],
  seasons: ['夏(なつ)の花火(はなび)', 'A summer firework', 'firework'],
  feelings: ['桜(さくら)の[花(はな)びら]', 'Cherry petals', 'sakura'],
  nativity: ['飼葉(かいば)おけ', 'The manger', 'manger'],
  peace: ['小(ちい)さな羊(ひつじ)', 'A little sheep', 'sheep'],
  love: ['愛(あい)の心(こころ)', 'A loving heart', 'heart'],
  strength: ['鷲(わし)の翼(つばさ)', 'Eagle\u2019s wings', 'wings'],
  worship: ['賛美(さんび)の[竪琴(たてごと)]', 'A harp for praise', 'harp'],
};
for (const k of Object.values(KEEPSAKES)) k[0] = k[0].replace(/[[\]]/g, '');
