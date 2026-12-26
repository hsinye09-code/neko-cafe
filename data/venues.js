// The places you can open. Each has its own room, staff clothes and menu; customers and decorations come along.
// brings: the dishes a new place opens with. More are in its Menu tab.
export const VENUES = [
  { id: 'cafe', jp: '[猫(ねこ)カフェ]', en: 'Cat café', icon: 'chawan', price: 0, about: 'Where it all began.', line: ['お帰(かえ)りなさい！[落(お)ち着(つ)く|feel at home]でしょう？', 'Welcome back! Cosy, isn’t it?'] },
  { id: 'v-ramen', jp: '[ラーメン屋(や)]', en: 'Ramen bar', icon: 'ramen', price: 150, brings: ['r-shoyu', 'r-gyoza', 'r-don'], about: 'Counter seats, right in front of the chef.', line: ['へい、いらっしゃい！[麺(めん)|noodles]の[硬(かた)さ|firmness]は？', 'Welcome! How firm would you like your noodles?'] },
  { id: 'v-sushi', jp: '[回転寿司(かいてんずし)]', en: 'Conveyor-belt sushi', icon: 'sushi', price: 250, brings: ['s-salmon', 's-tuna', 's-egg'], about: 'Plates ride round on a moving belt.', line: ['お[皿(さら)|plates]が[回(まわ)ります|go round]。[目(め)|eyes]も[回(まわ)ります|spin]。', 'The plates go round. So does my head.'] },
  { id: 'v-yatai', jp: '[博多(はかた)の屋台(やたい)]', en: 'Hakata night stall', icon: 'stall', price: 250, level: 2, brings: ['y-oden', 'y-yakitori', 'y-mentai'], about: 'A street stall by the river, always at night.', line: ['[夜風(よかぜ)|night breeze]が[気持(きも)ちいい|feels nice]ね。[座(すわ)って|sit down]、座(すわ)って！', 'The night breeze feels nice. Sit down, sit down!'] },
  { id: 'v-tavern', jp: '[風(かぜ)の酒場(さかば)]', en: 'Tavern of the wind', icon: 'cider', price: 350, level: 3, brings: ['t-grape', 't-toast', 't-skewer'], about: 'Barrels, banners and songs, in the style of Mondstadt.', line: ['[今夜(こんや)|tonight]は[歌(うた)|songs]も[飲(の)み物(もの)|drinks]も、たっぷりあるよ！', 'Plenty of songs and drinks tonight!'] },
  { id: 'v-forest', jp: '[森(もり)の喫茶店(きっさてん)]', en: 'Forest tea room', icon: 'mushroom', price: 350, level: 3, brings: ['f-tea', 'f-bread', 'f-soup'], about: 'Mushroom stools in a mossy, storybook wood.', line: ['[葉(は)っぱ|leaf]の[鍵(かぎ)|key]で、[扉(とびら)|door]が[開(ひら)いた|opened]よ。', 'The door opened with a key made of leaf.'] },
];
/** Dishes that belong to one place. The same fields as in shop.js, plus at. */
const dish = (at, id, jp, en, icon, station, price) => ({ id, at, jp, en, icon, station, price });
export const VENUE_DISHES = [
  dish('v-ramen', 'r-shoyu', '[醤油(しょうゆ)ラーメン]', 'Soy sauce ramen', 'ramen', 1, 0),
  dish('v-ramen', 'r-gyoza', '[餃子(ぎょうざ)]', 'Gyoza dumplings', 'gyoza', 1, 0),
  dish('v-ramen', 'r-don', '[チャーシュー丼(どん)]', 'Roast pork rice bowl', 'porkbowl', 2, 0),
  dish('v-ramen', 'r-egg', '[味玉(あじたま)]', 'Marinated egg', 'softegg', 2, 40),
  dish('v-ramen', 'r-karaage', '[唐揚(からあ)げ]', 'Japanese fried chicken', 'friedchicken', 0, 70),
  dish('v-ramen', 'r-tsukemen', '[つけ麺(めん)]', 'Dipping noodles', 'tsukemen', 1, 90),
  dish('v-sushi', 's-salmon', '[サーモン]', 'Salmon sushi', 'sushi', 2, 0),
  dish('v-sushi', 's-tuna', '[鮪(まぐろ)]', 'Tuna sushi', 'tuna', 2, 0),
  dish('v-sushi', 's-egg', '[玉子(たまご)]', 'Egg sushi', 'eggsushi', 0, 0),
  dish('v-sushi', 's-shrimp', '[海老(えび)]', 'Prawn sushi', 'prawnsushi', 2, 50),
  dish('v-sushi', 's-roll', '[巻(ま)き寿司(ずし)]', 'Sushi rolls', 'rolls', 0, 50),
  dish('v-sushi', 's-miso', '[味噌汁(みそしる)]', 'Miso soup', 'misosoup', 1, 60),
  dish('v-sushi', 's-roe', '[いくら]', 'Salmon roe sushi', 'roesushi', 2, 80),
  dish('v-yatai', 'y-oden', '[おでん]', 'Oden, a slow-simmered winter stew', 'oden', 1, 0),
  dish('v-yatai', 'y-yakitori', '[焼(や)き鳥(とり)]', 'Grilled chicken skewers', 'yakitori', 0, 0),
  dish('v-yatai', 'y-mentai', '[明太子(めんたいこ)]', 'Spicy cod roe', 'roe', 2, 0),
  dish('v-yatai', 'y-ramune', '[ラムネ]', 'Ramune soda', 'soda', 2, 40),
  dish('v-yatai', 'y-gyoza', '[一口餃子(ひとくちぎょうざ)]', 'Bite-sized gyoza', 'gyoza', 0, 70),
  dish('v-yatai', 'y-hotpot', '[もつ鍋(なべ)]', 'Hakata hotpot', 'hotpot', 1, 100),
  dish('v-tavern', 't-grape', '[葡萄(ぶどう)ジュース]', 'Grape juice', 'grapejuice', 0, 0),
  dish('v-tavern', 't-toast', '[チーズトースト]', 'Cheese on toast', 'cheesetoast', 2, 0),
  dish('v-tavern', 't-skewer', '[茸(きのこ)の串焼(くしや)き]', 'Mushroom skewers', 'skewer', 1, 0),
  dish('v-tavern', 't-pie', '[アップルパイ]', 'Apple pie', 'tart', 2, 70),
  dish('v-tavern', 't-stew', '[シチュー]', 'Creamy stew', 'stew', 1, 90),
  dish('v-forest', 'f-tea', '[薬草茶(やくそうちゃ)]', 'Herbal tea', 'yunomi', 0, 0),
  dish('v-forest', 'f-bread', '[木(き)の実(み)のパン]', 'Bread with nuts and berries', 'bread', 2, 0),
  dish('v-forest', 'f-soup', '[茸(きのこ)のスープ]', 'Mushroom soup', 'stew', 1, 0),
  dish('v-forest', 'f-milk', '[蜂蜜(はちみつ)ミルク]', 'Honey milk', 'milk', 0, 50),
  dish('v-forest', 'f-pancake', '[ホットケーキ]', 'Pancakes', 'pancake', 1, 70),
  dish('v-forest', 'f-tart', '[木苺(きいちご)のタルト]', 'Raspberry tart', 'berrytart', 2, 80),
];
