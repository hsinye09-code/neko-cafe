// Extra words for the first four topics.
import { w, from } from '../word.js';
import { LESSON as cafe } from './cafe.js';
import { LESSON as travel } from './travel.js';
import { LESSON as adventure } from './adventure.js';
import { LESSON as magic } from './magic.js';

const story = (lesson) => lesson.find((ex) => ex.type === 'story');

export const CAFE = { words: [
  ...from(cafe, { 急須: 'きゅす,きゅうしゅ,いそうす', 控えめ: 'ひがえめ,こうえめ,たがえめ', 香り: 'こうり,におり,かおい', 予約: 'ようやく,よやき,よきゃく' }),
  w('[湯(ゆ)のみ]', 'tea cup', '[祖父(そふ)|my grandfather]は[大(おお)きな|big]*[湯(ゆ)のみ]でお[茶(ちゃ)|tea]を[飲(の)む|drink]。', 'My grandfather drinks tea from a big cup.', 'とうのみ,ゆうのみ,おゆのみ', 'yunomi'),
  w('[和菓子(わがし)]', 'Japanese sweets', '[祖母(そぼ)|my grandmother]が、お[茶(ちゃ)|tea]と*[和菓子(わがし)]を[出(だ)して|serve]くれた。', 'My grandmother served me tea and Japanese sweets.', 'わかし,わがじ,かがし', 'dango'),
  w('[注文(ちゅうもん)]', 'order', '[店員(てんいん)|shop assistant]さんに、ケーキを[二(ふた)つ|two]*[注文(ちゅうもん)]した。', 'I ordered two cakes from the assistant.', 'ちゅもん,ちゅうも,ちゅうもく'),
  w('[苦(にが)い]', 'bitter', '[抹茶(まっちゃ)|matcha]は[少(すこ)し|a little]*[苦(にが)い]が、[甘(あま)い|sweet]お[菓子(かし)|sweets]によく[合(あ)う|go with]。', 'Matcha is a little bitter, but it goes well with sweets.', 'くるい,つらい,にかい'),
  w('[味見(あじみ)]', 'tasting, a taste', 'スープを[一口(ひとくち)|one mouthful]だけ*[味見(あじみ)]してみた。', 'I tried just one mouthful of the soup.', 'みみ,あじけん,みけん'),
  w('[材料(ざいりょう)]', 'ingredients', '[足(た)りない|missing]*[材料(ざいりょう)]を[買(か)いに|to buy][行(い)った|went]。', 'I went to buy the missing ingredients.', 'さいりょう,ざいりょ,ざいろう'),
  w('[冷(さ)ます]', 'to let cool', '[熱(あつ)い|hot]お[茶(ちゃ)|tea]を、[少(すこ)し|a little]*[冷(さ)まして]から[飲(の)む|drink]。', 'I let the hot tea cool a little before drinking it.', 'ひやまして,れいまして,すまして'),
], story: story(cafe) };

export const TRAVEL = { words: [
  ...from(travel, { 駅弁: 'えきべ,やくべん,えきぺん', 遠回り: 'とうまわり,えんまわり,とおめぐり', 両替: 'りょうかえ,りょがえ,りょうたい', 乗り換え: 'のりがえ,じょりかえ,のりかい' }),
  w('[切符(きっぷ)]', 'ticket', '*[切符(きっぷ)]を[無(な)くして|lose]、[駅員(えきいん)|station staff]さんに[相談(そうだん)|ask for advice]した。', 'I lost my ticket and asked the station staff for help.', 'きりふ,きっぽ,せっぷ', 'ticket'),
  w('[地図(ちず)]', 'map', '*[地図(ちず)]を[見(み)て|look at]も、[場所(ばしょ)|place]が[分(わ)からない|do not know]。', "Even looking at the map, I can't tell where it is.", 'じず,ちと,ちす', 'map'),
  w('[荷物(にもつ)]', 'luggage', '[重(おも)い|heavy]*[荷物(にもつ)]をロッカーに[預(あず)けた|left, checked in]。', 'I left my heavy luggage in a locker.', 'かもつ,にぶつ,にもの', 'suitcase'),
  w('[終点(しゅうてん)]', 'last stop', 'この[電車(でんしゃ)|train]の*[終点(しゅうてん)]は、[海(うみ)|sea]の[近(ちか)く|near]だ。', "This train's last stop is near the sea.", 'しゅてん,しょうてん,しゅうでん'),
  w('[改札(かいさつ)]', 'ticket gate', '*[改札(かいさつ)]の[前(まえ)|in front]で[友達(ともだち)|friend]と[待(ま)ち合(あ)わせた|met up]。', 'I met my friend in front of the ticket gate.', 'かいさく,がいさつ,かいれい'),
  w('[指定席(していせき)]', 'reserved seat', '[新幹線(しんかんせん)|bullet train]の*[指定席(していせき)]を[予約(よやく)|booking]した。', 'I booked a reserved seat on the bullet train.', 'しせいせき,していぜき,ゆびていせき'),
  w('[遅(おく)れる]', 'to be late', '[雪(ゆき)|snow]で[電車(でんしゃ)|train]が[三十分(さんじゅっぷん)|thirty minutes]*[遅(おく)れた]。', 'The train was thirty minutes late because of snow.', 'おそれた,おぼれた,おくねた'),
], story: story(travel) };

export const ADVENTURE = { words: [
  ...from(adventure, { 盾: 'だて,たで,じゅん', 油断: 'ゆたん,あぶらだん,ゆうだん', 仲間: 'ちゅうま,なかあい,なかも', 解く: 'かいて,ついて,おいて' }),
  w('[剣(けん)]', 'sword', '[勇者(ゆうしゃ)|hero]は[光(ひか)る|shining]*[剣(けん)]を[抜(ぬ)いた|drew]。', 'The hero drew a shining sword.', 'げん,たけ,せん', 'sword', 'つるぎ'),
  w('[宝箱(たからばこ)]', 'treasure chest', '[洞窟(どうくつ)|cave]の[奥(おく)|deep inside]に*[宝箱(たからばこ)]がある。', 'There is a treasure chest deep in the cave.', 'ほうばこ,たからはこ,だからばこ', 'chest'),
  w('[弓(ゆみ)]', 'bow', '[遠(とお)く|far away]の[敵(てき)|enemy]は*[弓(ゆみ)]で[狙(ねら)う|aim at]。', 'Aim at distant enemies with a bow.', 'ゆめ,いみ,ゆび', 'bow'),
  w('[炎(ほのお)]', 'flames', '[魔法(まほう)|magic]の*[炎(ほのお)]が[暗(くら)い|dark][道(みち)|path]を[照(て)らした|lit up]。', 'Magic flames lit up the dark path.', 'ほのう,ほおの,ひのお', 'flame'),
  w('[竜(りゅう)]', 'dragon', '[山(やま)|mountain]の[上(うえ)|top]に*[竜(りゅう)]が[住(す)んでいる|lives]。', 'A dragon lives at the top of the mountain.', 'りん,りゅ,りく', undefined, 'たつ'),
  w('[敵(てき)]', 'enemy', '*[敵(てき)]の[弱点(じゃくてん)|weak point]は[水(みず)|water]だ。', "The enemy's weakness is water.", 'でき,まと,てん'),
  w('[封印(ふういん)]', 'magic seal', '[百年(ひゃくねん)|a hundred years][続(つづ)いた|lasted]*[封印(ふういん)]が[破(やぶ)られた|was broken]。', 'The seal that had held for a hundred years was broken.', 'ふいん,ほういん,ふうじん'),
], story: story(adventure) };

export const MAGIC = { words: [
  ...from(magic, { 杖: 'つね,ずえ,つめ', 無口: 'むくう,むぐち,ぶくち', 不思議: 'ふしき,ふじぎ,ぶしぎ', 混ぜる: 'まげて,まかせて,こんぜて' }),
  w('[帽子(ぼうし)]', 'hat', '[魔女(まじょ)|witch]は[黒(くろ)い|black]*[帽子(ぼうし)]を[深(ふか)く|low, deep]かぶった。', 'The witch pulled her black hat down low.', 'ほうし,ぼし,ぼうじ', 'hat'),
  w('[薬(くすり)]', 'medicine, potion', '[飲(の)む|drink]と[空(そら)|sky]を[飛(と)べる|can fly]*[薬(くすり)]を[作(つく)った|made]。', 'I made a potion that lets you fly when you drink it.', 'くつり,やくり,ぐすり', 'potion'),
  w('[ほうき]', 'broom', '*[ほうき]に[乗(の)って|ride][空(そら)|sky]を[飛(と)ぶ|fly]。', 'I fly through the sky on a broom.', '', 'broom'),
  w('[秘密(ひみつ)]', 'secret', '[二人(ふたり)|two people]だけの*[秘密(ひみつ)]を[守(まも)る|keep]。', 'We keep a secret known only to the two of us.', 'ひめつ,びみつ,ひみち'),
  w('[魔女(まじょ)]', 'witch', '*[魔女(まじょ)]は[森(もり)|forest]の[小(ちい)さな|small][家(いえ)|house]に[住(す)んでいる|lives]。', 'The witch lives in a small house in the forest.', 'まおんな,まじょう,ましょ'),
  w('[才能(さいのう)]', 'talent', '[彼女(かのじょ)|she]には、[特別(とくべつ)な|special]*[才能(さいのう)]がある。', 'She has a special talent.', 'ざいのう,さいの,さんのう'),
  w('[唱(とな)える]', 'to recite, chant', '[小(ちい)さな|small][声(こえ)|voice]で[呪文(じゅもん)|spell]を*[唱(とな)えた]。', 'I recited the spell in a quiet voice.', 'うたえた,かなえた,となった'),
], story: story(magic) };
