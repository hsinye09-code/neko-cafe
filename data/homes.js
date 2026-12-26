// Where customers feel at home: [customer, place, what they only say there, English].
// They drop in more often there, take the best seat, and say this line first when tapped. Written for this café.
export const HOMES = [
  ['venti', 'v-tavern', '[風(かぜ)]が、この[席(せき)]を[取(と)って]くれたんだ。', 'The wind saved this seat for me.'],
  ['varka', 'v-tavern', '[帰(かえ)って]きたぞ！みんなに[一杯(いっぱい)]ずつ！', "I'm home! A drink for everyone!"],

  ['zhongli', 'v-liyue', 'ここの[お茶(ちゃ)]は、[故郷(こきょう)]の[味(あじ)]だ。', 'The tea here tastes of home.'],
  ['hutao', 'v-liyue', '[港(みなと)]の[夜風(よかぜ)]だ！[詩(し)]を[作(つく)ろう]っと。', 'Ah, the harbour night breeze! Time to write a poem.'],

  ['shrine', 'v-inazuma', '[桜(さくら)]の[下(した)]は、[心(こころ)]が[静(しず)か]になります。', 'My heart grows quiet under the cherry blossom.'],
  ['scaramouche', 'v-inazuma', 'この[匂(にお)い]…[昔(むかし)]を[思(おも)い出(だ)す]な。', 'This smell... it takes me back.'],

  ['scaramouche', 'v-sumeru', '[学者(がくしゃ)]だらけで、[騒(さわ)がしい][店(みせ)]だね。', 'Full of scholars. What a noisy place.'],
  ['nahida', 'v-sumeru', '[砂漠(さばく)]の[夢(ゆめ)]は、[温(あたた)かい][色(いろ)]なの。', 'Desert dreams have warm colours.'],
  ['alhaitham', 'v-sumeru', 'ここなら、[本(ほん)]を[最後(さいご)]まで[読(よ)める]。', 'Here I can read a book to the end.'],
  ['kaveh', 'v-sumeru', 'この[柱(はしら)]、[見事(みごと)]だ！[誰(だれ)]の[設計(せっけい)]？', 'What a splendid pillar! Who designed it?'],
  ['tighnari', 'v-sumeru', 'ここの[料理(りょうり)]は、[全部(ぜんぶ)][安全(あんぜん)]だよ。', 'Everything on the menu here is safe to eat.'],
  ['cyno', 'v-sumeru', 'サラダの[皿(さら)]だ。…[笑(わら)う]ところだぞ。', 'A salad plate: "sarada" no "sara da". ...This is where you laugh.'],
  ['collei', 'v-sumeru', '[師匠(ししょう)]と[来(き)た]お[店(みせ)]です。[嬉(うれ)しい]な。', "My teacher brought me here once. I'm so happy."],

  ['furina', 'v-fontaine', '[一番(いちばん)]いい[席(せき)]は、もちろん[僕(ぼく)]のさ！', 'The best seat is mine, of course!'],
  ['neuvillette', 'v-fontaine', 'ここの[水(みず)]は、[懐(なつ)かしい][味(あじ)]がする。', 'The water here tastes like old times.'],
  ['wriothesley', 'v-fontaine', '[水(みず)]の[上(うえ)]で[飲(の)む][紅茶(こうちゃ)]も、[悪(わる)くない]。', 'Tea above the water is not bad either.'],
  ['sigewinne', 'v-fontaine', 'みんな、[顔色(かおいろ)]がいいですね。[安心(あんしん)]です。', 'Everyone looks well. What a relief.'],
  ['navia', 'v-fontaine', '[地元(じもと)]のマカロンが[一番(いちばん)]！[絶対(ぜったい)]よ！', 'Macarons from back home are the best. No contest!'],
  ['arlecchino', 'v-fontaine', 'ここは[家(いえ)]に[近(ちか)い]。[子供(こども)たち]も[呼(よ)ぼう]。', 'This is near home. I shall call the children.'],

  ['adventurer', 'v-natlan', '[火山(かざん)]を[見(み)ながら]の[肉(にく)]、[最高(さいこう)]！', 'Meat with a view of a volcano. The best!'],

  ['columbina', 'v-nodkrai', 'ここの[月(つき)]は、[私(わたし)]を[覚(おぼ)えて]いるの。', 'The moon here remembers me.'],
  ['sandrone', 'v-nodkrai', 'この[歯車(はぐるま)]の[音(おと)]、[落(お)ち着(つ)く]わね。', 'The sound of these gears is soothing.'],
  ['aino', 'v-nodkrai', 'この[機械(きかい)]、[全部(ぜんぶ)][私(わたし)]が[直(なお)した]の！', 'I fixed every one of these machines!'],
  ['ineffa', 'v-nodkrai', 'おかえりなさい。…あ、[私(わたし)]が[客(きゃく)]でした。', 'Welcome home. ...Oh. I am the customer.'],
  ['flins', 'v-nodkrai', '[灯台(とうだい)]の[光(ひかり)]が、ここまで[届(とど)きます]ね。', 'The light from the lighthouse reaches this far.'],

  ['childe', 'v-snezhnaya', '[懐(なつ)かしい][匂(にお)い]！[弟(おとうと)]も[連(つ)れて]きたいな。', 'That smell takes me back! I want to bring my little brother.'],
  ['alyosha', 'v-snezhnaya', '[雪(ゆき)]の[日(ひ)]は、[暖炉(だんろ)]の[前(まえ)]が[一番(いちばん)]だ。', 'On a snowy day, nothing beats a seat by the fire.'],
  ['odette', 'v-snezhnaya', '[雪(ゆき)]の[降(ふ)る][音(おと)]に[合(あ)わせて]、[踊(おど)る]の。', 'I dance to the sound of falling snow.'],
  ['vodyanitsa', 'v-snezhnaya', '[氷(こおり)]の[下(した)]でも、[歌(うた)]は[聞(き)こえる]わ。', 'Even under the ice, you can hear a song.'],
  ['mitya', 'v-snezhnaya', 'ここなら、インクも[凍(こお)りません]。', 'In here, even my ink does not freeze.'],
];
/** What a customer says at this place, if it is home to them. */
export function homeLine(guest, place) { const home = HOMES.find(([g, p]) => g === guest && p === place); return home && [home[2], home[3]]; }
export const homesOf = (guest) => HOMES.filter(([g]) => g === guest).map(([, place]) => place);
export const localsOf = (place) => HOMES.filter(([, p]) => p === place).map(([guest]) => guest);
