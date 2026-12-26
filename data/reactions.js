import { GUESTS2 } from './guests2.js';
// What the customer you are studying with says after each answer. [Japanese, English]. Every line is our own.
export const REACTIONS = {
  right: [
    ['やった！', 'Yes!'], ['さすが！', 'As expected of you!'], ['その[通(とお)り|as you say]！', 'Exactly!'],
    ['おっ、[早(はや)い|fast]！', 'Oh, that was quick!'], ['[完璧(かんぺき)|perfect]！', 'Perfect!'], ['いい[調子(ちょうし)|going well]！', "You're on a roll!"],
    ['[知(し)ってた|knew]の？すごい！', 'You knew that? Amazing!'], ['ばっちり！', 'Spot on!'], ['[見事(みごと)|splendid]！', 'Splendid!'],
    ['しっぽが[揺(ゆ)れちゃう|sways by itself]！', 'You made my tail wag!'], ['[耳(みみ)|ears]がぴんとした！', 'That made my ears stand up!'],
    ['お[腹(なか)|stomach]が[空(す)いて|getting hungry]きた…', "I'm getting hungry..."],
  ],
  // A word you got wrong earlier in this lesson, now right.
  fixed: [
    ['ほら、できた！', 'See, you did it!'], ['もう[覚(おぼ)えた|remembered]ね！', "You've got it now!"], ['さっきの[仕返(しかえ)し|payback]だ！', 'Payback for last time!'],
    ['[諦(あきら)めない|not giving up]の、かっこいい！', "It's cool that you don't give up!"],
  ],
  hinted: [
    ['ヒントも[上手(じょうず)に|skilfully][使(つか)えた|could use]ね。', 'Good use of a hint.'], ['[次(つぎ)|next]はヒントなしで！', 'Next time without the hint!'],
    ['[少(すこ)し|a little]ずつ、ね。', 'Little by little.'],
  ],
  wrong: [
    ['おしい！', 'So close!'], ['[一緒(いっしょ)に|together][覚(おぼ)えよう|let us remember]。', "Let's learn it together."], ['[大丈夫(だいじょうぶ)|it is fine]、もう[一回(いっかい)|once more]！', "It's fine, one more go!"],
    ['これ、[難(むずか)しい|difficult]よね。', 'This one is hard, right?'], ['[猫(ねこ)|cat]も[木(き)|tree]から[落(お)ちる|fall]。', 'Even cats fall from trees.'],
  ],
  // Every third right answer: their dish arrives.
  served: [
    ['いただきます！', 'Time to eat!'], ['わあ、おいしそう！', 'Wow, that looks delicious!'], ['[待(ま)ってました|I was waiting for this]！', "I've been waiting for this!"],
    ['これ、[大好(だいす)き|love]！', 'I love this!'], ['[幸(しあわ)せ|happiness]の[味(あじ)|taste]がする…', 'It tastes like happiness...'],
    ['おかわり、いい？', 'Can I have seconds?'], ['ふう、[生(い)き返(かえ)った|came back to life]！', 'Phew, I feel alive again!'],
  ],
};

// How each customer talks. They use these more often than the shared lines above.
export const OWN = {
  childe: {
    right: [['やるね！[勝負(しょうぶ)|a match]しようよ！', "Not bad! Let's have a match!"], ['いい[腕(うで)|skill]だ！もう[一問(いちもん)|one question]！', 'Great skills! One more!'], ['[楽(たの)しく|fun]なってきた！', 'Now this is getting fun!']],
    wrong: [['[負(ま)け|a loss]も[経験(けいけん)|experience]さ。もう[一回(いっかい)|once more]！', "Losing is experience too. Again!"]],
    served: [['お[会計(かいけい)|the bill]は[任(まか)せて|leave it to me]！', 'Leave the bill to me!'], ['お[箸(はし)|chopsticks]じゃなくて、フォークで！', 'A fork please, not chopsticks!']],
  },
  zhongli: {
    right: [['うむ、[見事(みごと)|splendid]だ。', 'Hm, splendid.'], ['[石(いし)|stone]のように[確(たし)かな|certain][答(こた)え|answer]だ。', 'An answer as solid as stone.'], ['[歴史(れきし)|history]に[残(のこ)る|remain][答(こた)え|answer]だな。', 'An answer for the history books.']],
    wrong: [['[焦(あせ)る|rush]ことはない。[石(いし)|stone]も[少(すこ)しずつ|little by little][育(そだ)つ|grows]。', 'No need to rush. Even stone grows little by little.']],
    served: [['[良(よ)い|good]お[茶(ちゃ)|tea]の[香(かお)り|aroma]だ。', 'What a fine aroma of tea.'], ['[代金(だいきん)|payment]は…[後(あと)で|later]いいか。', 'As for payment... may it wait until later?']],
  },
  kaveh: {
    right: [['[美(うつく)しい|beautiful][答(こた)え|answer]だ！', 'What a beautiful answer!'], ['[芸術(げいじゅつ)|art]だよ、これは！', 'This is art!'], ['[土台(どだい)|foundation]がしっかりしてる！', 'You have solid foundations!']],
    wrong: [['[僕(ぼく)|I]も[今日(きょう)|today]、[図面(ずめん)|blueprint]を[間違(まちが)えた|got wrong]よ…', 'I got a blueprint wrong today too...']],
    served: [['これ、つけでもいい？', 'Can I put this on my tab?'], ['[盛(も)り付(つ)け|presentation]が[素敵(すてき)|lovely]だ！', 'The presentation is lovely!']],
  },
  alhaitham: {
    right: [['[正(ただ)しい|correct]。[次(つぎ)|next]。', 'Correct. Next.'], ['[無駄(むだ)|waste]がない。いい[答(こた)え|answer]だ。', 'No waste. A good answer.'], ['[説明(せつめい)|explanation]の[必要(ひつよう)|need]はないな。', 'No explanation needed, then.']],
    wrong: [['[間違(まちが)い|mistake]は[情報(じょうほう)|information]だ。[次(つぎ)|next]に[使(つか)え|use it]。', 'A mistake is information. Use it next time.']],
    served: [['[静(しず)か|quiet]で、[悪(わる)くない|not bad]。', "It's quiet. Not bad."], ['コーヒーがあれば、[本(ほん)|book]が[進(すす)む|goes faster]。', 'With coffee, the book goes faster.']],
  },
  nahida: {
    right: [['[知識(ちしき)|knowledge]の[芽(め)|sprout]が[出(で)た|came out]わ！', 'Your knowledge has sprouted!'], ['[頭(あたま)|head]の[中(なか)|inside]に、[花(はな)|flower]が[咲(さ)いた|bloomed]みたい。', 'It is as if a flower bloomed in your head.'], ['ふふ、[正解(せいかい)|correct]よ。', 'Hehe, correct.']],
    wrong: [['[種(たね)|seed]も、すぐには[芽(め)|sprout]が[出(で)ない|does not come out]の。', "Seeds don't sprout right away either."]],
    served: [['ふふ、[夢(ゆめ)|dream]みたいな[味(あじ)|taste]ね。', 'Hehe, it tastes like a dream.'], ['この[形(かたち)|shape]、[葉(は)っぱ|leaf]に[似(に)ている|resembles]わ。', 'This looks like a leaf.']],
  },
  scaramouche: {
    right: [['ふん、[当然(とうぜん)|naturally]だろ。', 'Hmph, of course you got it.'], ['…[少(すこ)し|a little]は、やるじゃないか。', '...Not entirely useless, are you.'], ['[褒(ほ)めて|praise]ないからな。', "That wasn't praise."]],
    wrong: [['[笑(わら)わない|will not laugh]さ。…[今回(こんかい)|this time]はね。', "I won't laugh. ...This time."]],
    served: [['……[悪(わる)くない|not bad]。', '...Not bad.'], ['[甘(あま)すぎる|too sweet]。…[残(のこ)さない|will not leave any]けど。', "Too sweet. ...I'll finish it, though."]],
  },
  venti: {
    right: [['[一曲(いっきょく)|one song][歌(うた)いたく|want to sing]なった！', 'That makes me want to sing!'], ['[風(かぜ)|wind]が[味方(みかた)|ally]してるね！', 'The wind is on your side!'], ['らららー♪', 'La la laa!']],
    wrong: [['[風向(かざむ)き|wind direction]が[悪(わる)かった|was bad]だけさ。', 'The wind was just blowing the wrong way.']],
    served: [['[乾杯(かんぱい)|cheers]！', 'Cheers!'], ['お[代(だい)|payment]は、[歌(うた)|song]でいい？', 'Can I pay with a song?']],
  },
  traveller: { right: [['[次(つぎ)|next]の[駅(えき)|station]まで、あと[少(すこ)し|a little]！', 'Almost at the next station!'], ['[旅(たび)|journey]が[進(すす)んだ|moved forward]ね。', 'The journey moves on.']], served: [['[旅先(たびさき)|on a trip]のご[飯(はん)|meal]は、[最高(さいこう)|the best]！', 'Food on a trip is the best!']] },
  shrine: { right: [['[大吉(だいきち)|great luck]です！', 'Great luck!'], ['[神様(かみさま)|the god]も[拍手(はくしゅ)|applause]しています。', 'The god is clapping too.']], served: [['ありがたくいただきます。', 'I receive this with thanks.']] },
  herbalist: { right: [['なるほど、[効(き)いて|working]いますね。', "I see, it's taking effect."], ['[毒(どく)|poison]より[面白(おもしろ)い|interesting]です！', 'More interesting than poison!']], served: [['[念(ねん)のため|just in case]、[毒見(どくみ)|taste for poison]を…おいしい。', 'Just in case, a taste for poison... Delicious.']] },
  adventurer: { right: [['[敵(てき)|enemy]を[倒(たお)した|defeated]！', 'Enemy defeated!'], ['レベルが[上(あ)がった|went up][気(き)|feeling]がする！', 'I feel like I levelled up!']], served: [['[体力(たいりょく)|stamina]、[全回復(ぜんかいふく)|full recovery]！', 'Health fully restored!']] },
  witch: { right: [['す、すごいです……！', 'Th-that was amazing...!'], ['ま、[魔法(まほう)|magic]みたいです…', "I-it's like magic..."]], served: [['あ、あったかい……', 'I-it is warm...']] },
  spirit: { right: [['…（こくこく）', '...(nods happily)'], ['…（ぴょん！）', '...(hops!)']], served: [['…（もぐもぐ）', '...(munch munch)']] },
};
for (const g of GUESTS2) OWN[g.id] = g.own;
