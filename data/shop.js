// Everything you can add to the café. A lesson earns about 80 to 145 points, a matching game about 55.
// So dishes take one to four lessons, customers two to six, decorations up to six, and places six to fourteen.
import { VENUE_DISHES } from './venues.js';
export const DISHES = [
  { id: 'matcha', jp: '[抹茶(まっちゃ)]', en: 'Matcha', icon: 'chawan', station: 0, price: 0 },
  { id: 'dango', jp: '[だんご]', en: 'Three-colour dango', icon: 'dango', station: 2, price: 0 },
  { id: 'onigiri', jp: '[おにぎり]', en: 'Rice ball', icon: 'onigiri', station: 2, price: 120 },
  { id: 'cake', jp: '[苺(いちご)のケーキ]', en: 'Strawberry cake', icon: 'slice', station: 2, price: 180 },
  { id: 'taiyaki', jp: '[たい焼(や)き]', en: 'Fish-shaped waffle', icon: 'taiyaki', station: 1, price: 240 },
  { id: 'omurice', jp: '[オムライス]', en: 'Omelette rice', icon: 'omurice', station: 1, price: 300 },
  { id: 'ramen', jp: '[味噌(みそ)ラーメン]', en: 'Miso ramen', icon: 'ramen', station: 1, price: 360 },
  { id: 'parfait', jp: '[抹茶(まっちゃ)パフェ]', en: 'Matcha parfait', icon: 'parfait', station: 0, price: 420 },
  { id: 'tonkotsu', jp: '[博多(はかた)ラーメン]', en: 'Hakata tonkotsu ramen', icon: 'tonkotsu', station: 1, price: 270 },
  { id: 'shavedice', jp: '[白熊(しろくま)]', en: 'Kagoshima shaved ice', icon: 'shavedice', station: 2, price: 270 },
  { id: 'cider', jp: '[林檎(りんご)サイダー]', en: 'Mondstadt apple cider', icon: 'cider', station: 0, price: 210 },
  { id: 'tofu', jp: '[杏仁豆腐(あんにんどうふ)]', en: 'Almond tofu from Liyue', icon: 'tofu', station: 2, price: 240 },
  { id: 'chicken', jp: '[蜂蜜(はちみつ)チキン]', en: 'Honey fried chicken', icon: 'friedchicken', station: 1, price: 300 },
  { id: 'pudding', jp: '[プリン]', en: 'Custard pudding', icon: 'pudding', station: 2, price: 270, level: 2 },
  { id: 'soda', jp: '[水(みず)の国(くに)のソーダ]', en: 'Fontaine soda', icon: 'soda', station: 0, price: 240, level: 2 },
  { id: 'steamed', jp: '[地獄蒸(じごくむ)し]', en: 'Beppu steamed basket', icon: 'steambasket', station: 1, price: 330, level: 2 },
  { id: 'borscht', jp: '[ボルシチ]', en: 'Snezhnaya borscht', icon: 'borscht', station: 1, price: 330, level: 2 },
  { id: 'krumkake', jp: '[北国(きたぐに)の巻(ま)き菓子(がし)]', en: 'Nod-Krai krumkake', icon: 'krumkake', station: 2, price: 330, level: 3 },
  { id: 'pizza', jp: '[茸(きのこ)のピザ]', en: 'Mushroom pizza', icon: 'pizza', station: 1, price: 360, level: 3 },
  { id: 'motsunabe', jp: '[もつ鍋(なべ)]', en: 'Hakata hotpot', icon: 'hotpot', station: 1, price: 420, level: 4 },
  ...VENUE_DISHES,
];

import { GUESTS2 } from './guests2.js';

export const GUESTS = [
  { id: 'ginger', jp: '[常連(じょうれん)さん]', en: 'The regular', look: { fur: 'ginger' }, line: ['いつもの、お[願(ねが)い|please]！', "The usual, please!"], price: 0 },
  { id: 'grey', jp: '[小学生(しょうがくせい)]', en: 'School kitten', look: { fur: 'grey', outfit: 'student' }, line: ['[宿題(しゅくだい)|homework]、[終(お)わった|finished]よ！', "I finished my homework!"], price: 0 },
  // Inspired by Genshin Impact. Named by what they do; each has two outfits you can swap at any time.
  { id: 'childe', jp: '[公子(こうし)]', en: 'Young lord (Childe)', looks: [{ fur: 'fox', outfit: 'childe' }, { fur: 'fox', outfit: 'childeWhale' }], line: ['お[会計(かいけい)|the bill]は、[俺(おれ)|me]に[任(まか)せて|leave it]！', "Leave the bill to me!"], price: 240 },
  { id: 'zhongli', jp: '[物知(ものし)りな紳士(しんし)]', en: 'Learned gentleman (Zhongli)', looks: [{ fur: 'amber', outfit: 'zhongli' }, { fur: 'amber', outfit: 'zhongliDragon' }], line: ['……[財布(さいふ)|wallet]を[忘(わす)れて|forgot]しまった。', "...I have forgotten my wallet."], price: 320 },
  { id: 'kaveh', jp: '[建築家(けんちくか)]', en: 'Architect (Kaveh)', looks: [{ fur: 'honey', outfit: 'kaveh' }, { fur: 'honey', outfit: 'kavehToolbox' }], line: ['[今月(こんげつ)|this month]も、[家賃(やちん)|rent]が[厳(きび)しい|tough]な…', "Rent is tough again this month..."], price: 400 },
  { id: 'alhaitham', jp: '[書記官(しょきかん)]', en: 'Scribe (Alhaitham)', looks: [{ fur: 'silver', outfit: 'alhaitham' }, { fur: 'silver', outfit: 'alhaithamBook' }], line: ['[静(しず)かな|quiet][席(せき)|seat]を[頼(たの)む|I ask for]。', "A quiet seat, please."], price: 400 },
  { id: 'nahida', jp: '[草(くさ)の神様(かみさま)]', en: 'God of green things (Nahida)', looks: [{ fur: 'sprout', outfit: 'nahida' }, { fur: 'sprout', outfit: 'nahidaLeaf' }], line: ['この[味(あじ)|taste]、[初(はじ)めて|for the first time][知(し)った|learned]わ。', "This taste is new to me."], price: 480 },
  { id: 'scaramouche', jp: '[放浪者(ほうろうしゃ)]', en: 'Wanderer (Scaramouche)', looks: [{ fur: 'indigo', outfit: 'scaramouche' }, { fur: 'indigo', outfit: 'wanderer' }], line: ['[甘(あま)い|sweet]ものは[苦手(にがて)|not fond of]だ。…もらうけど。', "I'm not fond of sweets. ...I'll take it, though."], price: 480 },
  { id: 'venti', jp: '[吟遊詩人(ぎんゆうしじん)]', en: 'Bard (Venti)', looks: [{ fur: 'breeze', outfit: 'venti' }, { fur: 'breeze', outfit: 'ventiWings' }], line: ['[一曲(いっきょく)|one song][歌(うた)う|sing]から、おごってくれる？', "If I sing you a song, will you treat me?"], price: 560 },
  ...GUESTS2,
  { id: 'traveller', jp: '[旅人(たびびと)]', en: 'Traveller', look: { fur: 'cream', outfit: 'traveller' }, line: ['[駅(えき)|station]から[歩(ある)いて|on foot][来(き)た|came]んだ。', "I walked here from the station."], price: 240 },
  { id: 'shrine', jp: '[巫女(みこ)さん]', en: 'Shrine maiden', look: { fur: 'white', outfit: 'shrine' }, line: ['いいことがありますように。', "May good things come to you."], price: 320 },
  { id: 'herbalist', jp: '[薬師(くすし)]', en: 'Palace herbalist', look: { fur: 'brown', outfit: 'herbalist' }, line: ['この[香(かお)り|aroma]、[珍(めずら)しい|rare][薬草(やくそう)|medicinal herb]かも…', "This aroma, it might be a rare herb..."], price: 400 },
  { id: 'adventurer', jp: '[冒険者(ぼうけんしゃ)]', en: 'Adventurer', look: { fur: 'ginger', outfit: 'adventurer' }, line: ['[次(つぎ)|next]の[冒険(ぼうけん)|adventure]の[前(まえ)|before]に、[腹(はら)ごしらえ|a good meal]！', "A good meal before the next adventure!"], price: 480 },
  { id: 'witch', jp: '[魔女(まじょ)]', en: 'Quiet witch', look: { fur: 'black', outfit: 'witch' }, line: ['……お、おいしいです。', "...I-it's delicious."], price: 560 },
  { id: 'spirit', jp: '[森(もり)の精霊(せいれい)]', en: 'Forest spirit', look: { fur: 'spirit', outfit: 'leaf' }, line: ['…（うれしそう）', "...(looks happy)"], price: 640 },
];

export const CAFE = [
  { id: 'table3', jp: '[三(みっ)つ目(め)のテーブル]', en: 'Third table', art: 'table', price: 150 },
  { id: 'lanterns', jp: '[提灯(ちょうちん)]', en: 'Paper lanterns', art: 'lantern', price: 150 },
  { id: 'xmas', jp: '[クリスマスツリー]', en: 'Christmas tree', art: 'xmas', price: 180 },
  { id: 'lucky', jp: '[招(まね)き猫(ねこ)]', en: 'Lucky cat', art: 'lucky', price: 210 },
  { id: 'table4', jp: '[四(よっ)つ目(め)のテーブル]', en: 'Fourth table', art: 'table', price: 240 },
  { id: 'waiter2', jp: '[新(あたら)しい店員(てんいん)]', en: 'A second waiter', look: { fur: 'grey', outfit: 'waiter' }, price: 300 },
  { id: 'carpet', jp: '[赤(あか)いじゅうたん]', en: 'Red carpet', art: 'carpet', price: 240 },
  { id: 'sakura', jp: '[桜(さくら)の木(き)]', en: 'Cherry tree', art: 'sakura', price: 270 },
  { id: 'fish', jp: '[水槽(すいそう)]', en: 'Fish tank', art: 'fish', price: 330 },
  { id: 'table5', jp: '[五(いつ)つ目(め)のテーブル]', en: 'Fifth table', art: 'table', price: 360 },
  { id: 'broom', jp: '[魔法(まほう)のほうき]', en: 'Magic broom that sweeps by itself', art: 'broom', price: 450 },
  { id: 'stars', jp: '[星(ほし)の明(あ)かり]', en: 'Floating star lights', art: 'star', price: 480 },
  { id: 'windwheel', jp: '[風車菊(かざぐるまぎく)]', en: 'Windwheel flowers', icon: 'windwheel', price: 180, spot: { x: 0.65, y: 9.4, size: 58 } },
  { id: 'teabush', jp: '[八女(やめ)の茶(ちゃ)の木(き)]', en: 'Yame tea bush', art: 'teabush', price: 180, spot: { x: 2.5, y: 9.4 } },
  { id: 'slime', jp: '[水(みず)のスライム]', en: 'A slime that hops about', icon: 'slime', price: 300, level: 2 },
  { id: 'waterfall', jp: '[高千穂(たかちほ)の滝(たき)]', en: 'Little Takachiho waterfall', icon: 'waterfall', price: 360, level: 2, spot: { x: 0.65, y: 7.9, size: 62 } },
  { id: 'crystal', jp: '[光(ひか)る水晶(すいしょう)]', en: 'Glowing crystal', icon: 'crystal', price: 360, level: 3, spot: { x: 8.5, y: 9.4, size: 56 } },
  { id: 'statue', jp: '[七天神像(しちてんしんぞう)]', en: 'Statue of a god', icon: 'statue', price: 480, level: 3, spot: { x: 8.5, y: 2.2, size: 80 } },
  { id: 'seelie', jp: '[仙霊(せんれい)]', en: 'A seelie that drifts about', icon: 'seelie', price: 540, level: 4 },
  { id: 'teapot', jp: '[塵歌壺(じんかこ)]', en: 'Floating teapot with a world inside', icon: 'teapotrealm', price: 600, level: 5, spot: { x: 7.3, y: 9.45, size: 58, floats: true } },
];

// Surprises that now and then pass through the café. They cost nothing and arrive with your level.
export const MAGIC = [
  { id: 'season', jp: '[季節(きせつ)の飾(かざ)り]', en: 'Seasonal corner, which changes through the year', icon: 'leaf', level: 1 },
  { id: 'weather', jp: '[雪(ゆき)や花(はな)びら]', en: 'Snow, petals or leaves falling outside', icon: 'snow', level: 1 },
  { id: 'ev-petals', jp: '[花吹雪(はなふぶき)]', en: 'A gust of petals', icon: 'sakura', level: 1, line: ['[花吹雪(はなふぶき)|shower of petals]だ！[窓(まど)|window]、[開(あ)けた|opened]のは誰(だれ)？', 'A shower of petals! Who opened the window?'] },
  { id: 'ev-slime', jp: '[迷子(まいご)のスライム]', en: 'A lost slime', icon: 'slime', level: 1, line: ['[迷子(まいご)|lost child]のスライムが[通(とお)ります|pass through]。', 'A lost slime, coming through.'] },
  { id: 'ev-fireflies', jp: '[蛍(ほたる)]', en: 'Fireflies', icon: 'firefly', level: 2, line: ['[蛍(ほたる)|fireflies]が[遊(あそ)び|play]に[来(き)た|came]。静(しず)かに[見(み)よう|let us watch]。', 'Fireflies have come to play. Let us watch quietly.'] },
  { id: 'ev-stars', jp: '[流(なが)れ星(ぼし)]', en: 'Shooting stars', icon: 'star', level: 2, line: ['[流(なが)れ星(ぼし)|shooting star]！[願(ねが)い事(ごと)|wish]は[決(き)まった|decided]？', 'A shooting star! Have you decided on a wish?'] },
  { id: 'ev-jellyfish', jp: '[空飛(そらと)ぶ海月(くらげ)]', en: 'Flying jellyfish', icon: 'jellyfish', level: 3, line: ['[海月(くらげ)|jellyfish]が[空(そら)|sky]を[泳(およ)いで|swim]いる。', 'Jellyfish are swimming through the air.'] },
  { id: 'ev-ghost', jp: '[お化(ば)けの散歩(さんぽ)]', en: 'A ghost out for a walk', icon: 'ghost', level: 3, line: ['お[化(ば)け|ghost]も、[甘(あま)い|sweet][匂(にお)い|smell]が好(す)きらしい。', 'It seems ghosts like sweet smells too.'] },
  { id: 'ev-whale', jp: '[空(そら)の鯨(くじら)]', en: 'A whale in the sky', icon: 'whale', level: 4, line: ['[大(おお)きな|big][鯨(くじら)|whale]が、[天井(てんじょう)|ceiling]の[上(うえ)|above]を[行(い)く|go]。', 'A great whale passes above the ceiling.'] },
  { id: 'ev-robot', jp: '[ロボットの配達(はいたつ)]', en: 'A robot delivery', icon: 'robot', level: 5, line: ['お[届(とど)け物(もの)|delivery]です。[中身(なかみ)|contents]は…[秘密(ひみつ)|secret]です。', 'A delivery for you. The contents are... a secret.'] },
  { id: 'ev-dragon', jp: '[風(かぜ)の竜(りゅう)]', en: 'A dragon on the wind', icon: 'dragon', level: 6, line: ['[竜(りゅう)|dragon]の[影(かげ)|shadow]だ。…[歌(うた)|song]が[聞(き)こえる|can be heard]。', 'A dragon\u2019s shadow. ...I can hear a song.'] },
];
