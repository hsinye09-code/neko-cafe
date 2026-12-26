import { GUESTS2 } from './guests2.js';
// Friendship. Each dish you serve a customer while studying brings you closer, and at certain points they tell you
// something new. They say it when you reach it, and again when you tap them in the café. Every line is our own.
export const STEPS = [2, 5, 9, 14];

export const BONDS = {
  ginger: [
    ['ここ、[僕(ぼく)|I]の[特等席(とくとうせき)|the best seat]なんだ。', "This is my special seat."],
    ['[君(きみ)|you]が[来(く)る|come][前(まえ)|before]は、[静(しず)か|quiet]だったよ。', 'It was quiet before you came.'],
    ['[実(じつ)は|actually]、[猫舌(ねこじた)|unable to eat hot food]なんだ。[猫(ねこ)|cat]だから。', "The truth is, I can't have hot things. Because I'm a cat."],
    ['いつもの、で[通(つう)じる|be understood]って、いいね。', "It's nice when \"the usual\" is all you need to say."],
  ],
  grey: [
    ['[漢字(かんじ)|kanji]テスト、[明日(あした)|tomorrow]なんだ…', 'My kanji test is tomorrow...'],
    ['[一緒(いっしょ)に|together][勉強(べんきょう)|study]すると、[楽(たの)しい|fun]ね！', "Studying together is fun!"],
    ['[見(み)て|look]！[九十点(きゅうじゅってん)|ninety points][取(と)った|got]よ！', 'Look! I got ninety points!'],
    ['[将来(しょうらい)|in the future]は、カフェの[店長(てんちょう)|manager]になる！', "When I grow up, I'll run a café!"],
  ],
  childe: [
    ['お[箸(はし)|chopsticks]の[練習(れんしゅう)|practice]、[付(つ)き合(あ)って|keep me company]くれる？', 'Will you help me practise with chopsticks?'],
    ['[妹(いもうと)|little sister]に、お[土産(みやげ)|souvenir]を[買(か)いたい|want to buy]んだ。', 'I want to buy a present for my little sister.'],
    ['[負(ま)けた|lost]ほうが、おごる。どう？', 'Loser pays. How about it?'],
    ['[君(きみ)|you]の[成長(せいちょう)|growth]、[見(み)てて|watching][飽(あ)きない|never get bored]よ。', 'I never get tired of watching you improve.'],
  ],
  zhongli: [
    ['この[茶碗(ちゃわん)|tea bowl]は、[三百年(さんびゃくねん)|three hundred years][前(まえ)|ago]の[物(もの)|thing]だ。', 'This tea bowl is three hundred years old.'],
    ['[急(いそ)ぐ|hurry]と、[茶(ちゃ)|tea]の[味(あじ)|taste]が[逃(に)げる|escapes]。', 'If you hurry, the flavour of the tea escapes.'],
    ['[財布(さいふ)|wallet]は[持(も)って|have]きた。[中身(なかみ)|contents]は…[空(から)|empty]だ。', 'I brought my wallet. Its contents are... nothing.'],
    ['[契約(けいやく)|contract]しよう。[次(つぎ)|next time]も、[一杯(いっぱい)|a cup]。', 'Let us make a contract. Next time, another cup.'],
  ],
  kaveh: [
    ['この[天井(てんじょう)|ceiling]、もっと[高(たか)く|higher]できるよ！', 'This ceiling could be so much higher!'],
    ['[家賃(やちん)|rent]の[話(はなし)|topic]は、[今日(きょう)|today]はなしで。', "Let's not talk about rent today."],
    ['[図面(ずめん)|blueprint]を[猫(ねこ)|cat]に[踏(ふ)まれた|was stepped on]…[僕(ぼく)|I]だけど。', 'A cat stepped on my blueprints... It was me.'],
    ['いつか、[君(きみ)|you]の[店(みせ)|shop]を[設計(せっけい)|design]したいな。', "I'd love to design a café for you someday."],
  ],
  alhaitham: [
    ['[耳当(みみあ)て|ear covers]は、[会話(かいわ)|conversation]を[避(さ)ける|avoid]ためだ。', 'The headphones are for avoiding conversation.'],
    ['[君(きみ)|you]の[声(こえ)|voice]は…まあ、[聞(き)こえて|can hear]もいい。', "Your voice... well, I don't mind hearing it."],
    ['[定時(ていじ)|closing time]に[帰(かえ)る|go home]。それが[知恵(ちえ)|wisdom]だ。', 'Leave work on time. That is wisdom.'],
    ['この[本(ほん)|book]、[貸(か)そう|I will lend]。[返(かえ)す|return]のは[急(いそ)がない|no hurry]。', "I'll lend you this book. No hurry to return it."],
  ],
  nahida: [
    ['ケーキって、[雲(くも)|cloud]の[味(あじ)|taste]がするのね。', 'So cake tastes like clouds.'],
    ['[言葉(ことば)|words]は[種(たね)|seed]。あなたが[水(みず)|water]をあげたの。', 'Words are seeds. You watered them.'],
    ['ブランコに[乗(の)る|ride]と、[考(かんが)え|thoughts]も[揺(ゆ)れる|sway]わ。', 'When I ride a swing, my thoughts sway too.'],
    ['[昨日(きのう)|last night]の[夢(ゆめ)|dream]に、この[店(みせ)|shop]が[出(で)て|appeared]きたの。', 'This café was in my dream last night.'],
  ],
  scaramouche: [
    ['[苦(にが)い|bitter]お[茶(ちゃ)|tea]はあるか。…あるなら、いい。', 'Do you have bitter tea? ...Good.'],
    ['[別(べつ)に|not particularly]、[君(きみ)|you]を[待(ま)って|waiting]いたわけじゃない。', "It's not like I was waiting for you."],
    ['この[帽子(ぼうし)|hat]に[触(さわ)る|touch]な。…[一回(いっかい)|once]だけだ。', "Don't touch the hat. ...Just once."],
    ['ここは[風(かぜ)|wind]が[穏(おだ)やか|gentle]だ。[嫌(きら)い|dislike]じゃない。', "The wind is gentle here. I don't hate it."],
  ],
  venti: [
    ['[猫(ねこ)|cat]アレルギーなんだ。くしゅん！', "I'm allergic to cats. Achoo!"],
    ['りんごジュースも、[悪(わる)くない|not bad]ね。', "Apple juice isn't bad either."],
    ['[君(きみ)|you]の[歌(うた)|song]を[作(つく)った|made]よ。[一番(いちばん)|verse one]だけね。', 'I wrote a song about you. Just the first verse.'],
    ['[風(かぜ)|wind]が、[君(きみ)|you]の[話(はなし)|story]をしていたよ。', 'The wind was talking about you.'],
  ],
  traveller: [
    ['[乗(の)り換(か)え|changing trains]を[間違(まちが)えて|by mistake]、ここに[来(き)た|came]んだ。', 'I changed trains wrong and ended up here.'],
    ['[地図(ちず)|map]に、この[店(みせ)|shop]の[印(しるし)|mark]を[付(つ)けた|put]よ。', "I've marked this café on my map."],
    ['[切符(きっぷ)|ticket]は、[全部(ぜんぶ)|all][取(と)って|keep]あるんだ。', "I've kept every one of my tickets."],
    ['どこへ[行(い)って|go]も、ここに[帰(かえ)って|come back]くるよ。', "Wherever I go, I'll come back here."],
  ],
  shrine: [
    ['[朝(あさ)|morning]の[掃除(そうじ)|cleaning]で、[葉(は)っぱ|leaves]と[戦(たたか)いました|fought]。', 'I fought the leaves while sweeping this morning.'],
    ['おみくじは、[大吉(だいきち)|great luck]しか[入(い)れて|put in]いません。', 'I only put great-luck fortunes in the box.'],
    ['[神様(かみさま)|the god]も、[甘(あま)い|sweet]ものが[好(す)き|like]ですよ。', 'The god likes sweet things too.'],
    ['ここに[来(く)る|come]と、[肩(かた)|shoulders]の[力(ちから)|tension]が[抜(ぬ)けます|goes away]。', 'I can relax when I come here.'],
  ],
  herbalist: [
    ['[毒(どく)|poison]？いえ、ただの[胡椒(こしょう)|pepper]です。[残念(ざんねん)|a pity]。', "Poison? No, just pepper. What a pity."],
    ['この[草(くさ)|plant]、[眠(ねむ)れない|cannot sleep][夜(よる)|night]に[効(き)きます|works]よ。', 'This herb helps on sleepless nights.'],
    ['[噂(うわさ)|rumours]は[苦(にが)い|bitter]。お[茶(ちゃ)|tea]のほうがいいです。', 'Rumours are bitter. I prefer tea.'],
    ['あなた、[顔色(かおいろ)|complexion]がいいですね。[安心(あんしん)|relief]しました。', "You're looking well. I'm relieved."],
  ],
  adventurer: [
    ['[竜(りゅう)|dragon]を[倒(たお)す|defeat][前(まえ)|before]に、おかわり！', 'Seconds, before I defeat the dragon!'],
    ['[実(じつ)は|actually]、[暗(くら)い|dark][所(ところ)|place]が[怖(こわ)い|scary]んだ。', "Actually, I'm scared of the dark."],
    ['[宝箱(たからばこ)|treasure chest]の[中(なか)|inside]は、[空(から)|empty]のお[弁当箱(べんとうばこ)|lunch box]だった。', 'Inside the treasure chest was an empty lunch box.'],
    ['[最高(さいこう)|the best]の[宝物(たからもの)|treasure]は、この[店(みせ)|shop]だな！', 'The greatest treasure is this café!'],
  ],
  witch: [
    ['あ、あの…[隣(となり)|next to]、いいですか。', 'U-um... may I sit next to you?'],
    ['ひ、[人前(ひとまえ)|in front of people]で[話(はな)す|talk]のは、[苦手(にがて)|bad at]で…', "I'm n-not good at talking in front of people..."],
    ['[呪文(じゅもん)|spell]なら、[噛(か)まずに|without stumbling][言(い)える|can say]んです。', 'I never stumble when it is a spell.'],
    ['[友達(ともだち)|friend]って、[呼(よ)んで|call]もいいですか。', 'May I call you my friend?'],
  ],
  spirit: [
    ['…（どんぐりを[一(ひと)つ|one][置(お)いた|put down]）', '...(leaves you an acorn)'],
    ['…（[雨(あめ)|rain]の[音(おと)|sound]を[聞(き)いて|listening to]いる）', '...(listens to the rain)'],
    ['…（[傘(かさ)|umbrella]を[貸(か)して|lend]くれた）', '...(lends you an umbrella)'],
    ['…（[隣(となり)|next to]で[眠(ねむ)って|sleeping]いる）', '...(is asleep next to you)'],
  ],
};
for (const g of GUESTS2) BONDS[g.id] = g.bond;
