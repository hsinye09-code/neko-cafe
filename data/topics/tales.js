// Palace mysteries, strategy and rebellion, and countryside spirits. Original stories, borrowing only the genres.
import { w } from '../word.js';
const q = (prompt, right, wrong, english) => ({ prompt, english, choices: [right, ...wrong].map((c, i) => ({ [/[ぁ-んァ-ン一-龯]/.test(c) ? 'jp' : 'en']: c, right: i === 0 })) });

export const PALACE = { words: [
  w('[薬草(やくそう)]', 'medicinal herb', '[庭(にわ)|garden]の[隅(すみ)|corner]で[珍(めずら)しい|rare]*[薬草(やくそう)]を[見(み)つけた|found]。', 'I found a rare herb in the corner of the garden.', 'やくくさ,やっそう,やくぞう', 'herb'),
  w('[毒(どく)]', 'poison', 'この[杯(さかずき)|cup]には*[毒(どく)]が[入(はい)って|be in]いる。', 'There is poison in this cup.', 'とく,ぼく,どぐ', 'poison'),
  w('[巻物(まきもの)]', 'scroll', '[古(ふる)い|old]*[巻物(まきもの)]に、[薬(くすり)|medicine]の[作(つく)り方(かた)|how to make]が[書(か)いて|written]あった。', 'An old scroll described how to make the medicine.', 'かんぶつ,まきぶつ,まぎもの', 'scroll'),
  w('[扇子(せんす)]', 'folding fan', '[彼女(かのじょ)|she]は*[扇子(せんす)]で[口元(くちもと)|mouth]を[隠(かく)した|hid]。', 'She hid her mouth behind a fan.', 'せんし,おうぎこ,せんず', 'fan'),
  w('[宮廷(きゅうてい)]', 'royal court', '*[宮廷(きゅうてい)]では、[誰(だれ)も|everyone]が[秘密(ひみつ)|secret]を[持(も)っている|has]。', 'At court, everyone has a secret.', 'くうてい,きゅてい,みやてい'),
  w('[噂(うわさ)]', 'rumour', '[妙(みょう)な|odd]*[噂(うわさ)]が、[一晩(ひとばん)|one night]で[広(ひろ)まった|spread]。', 'An odd rumour spread overnight.', 'うらさ,うわざ,うさわ'),
  w('[証拠(しょうこ)]', 'evidence', '*[証拠(しょうこ)]がなければ、[誰(だれ)も|nobody][信(しん)じて|believe]くれない。', 'Without evidence, nobody will believe me.', 'しょうきょ,しょこ,せいこ'),
  w('[犯人(はんにん)]', 'culprit', '*[犯人(はんにん)]は、この[部屋(へや)|room]の[中(なか)|inside]にいる。', 'The culprit is in this room.', 'はんじん,ばんにん,はんいん'),
  w('[疑(うたが)う]', 'to suspect, doubt', '[最初(さいしょ)|at first]に[料理人(りょうりにん)|cook]が*[疑(うたが)われた]。', 'The cook was suspected first.', 'うがたわれた,うかがわれた,きらわれた'),
  w('[症状(しょうじょう)]', 'symptoms', '[同(おな)じ|same]*[症状(しょうじょう)]の[人(ひと)|people]が[三人(さんにん)|three people]もいる。', 'As many as three people have the same symptoms.', 'しょうしょう,せいじょう,しょうじょ'),
  w('[効(き)く]', 'to be effective', 'この[薬(くすり)|medicine]は[熱(ねつ)|fever]によく*[効(き)く]。', 'This medicine works well for fevers.', 'つく,かく,なく'),
  w('[謎(なぞ)]', 'mystery', '*[謎(なぞ)]は[一(ひと)つ|one]ずつ[解(と)けて|be solved]いった。', 'The mysteries were solved one by one.', 'なそ,まい,めい'),
], story: {
  type: 'story', art: 'palace', title: '[犯人(はんにん)|culprit]は[誰(だれ)|who]だ',
  paragraphs: [
    '[宮廷(きゅうてい)|royal court]で、[姫(ひめ)|princess]が[急(きゅう)に|suddenly][頭(あたま)|head]が[痛(いた)い|hurts]と[言(い)い出(だ)した|began to say]。「[誰(だれ)か|someone]が[毒(どく)|poison]を[入(い)れた|put in]のだ」と、すぐに[噂(うわさ)|rumour]が[広(ひろ)まった|spread]。',
    '[薬師(くすし)|herbalist]の[娘(むすめ)|girl]リンは、[食事(しょくじ)|meal]ではなく[部屋(へや)|room]を[調(しら)べた|examined]。[窓(まど)|window]は[閉(し)まっていて|be closed]、[白(しろ)い|white][花(はな)|flowers]がたくさん[飾(かざ)って|decorate]ある。',
    '「[犯人(はんにん)|culprit]は[人(ひと)|person]ではありません。」リンは[窓(まど)|window]を[開(あ)けた|opened]。「この[花(はな)|flower]の[香(かお)り|scent]が[強(つよ)すぎる|too strong]のです。」[翌日(よくじつ)|the next day]、[姫(ひめ)|princess]は[元気(げんき)に|in good health][庭(にわ)|garden]を[歩(ある)いていた|was walking]。',
  ],
  questions: [
    q('[姫(ひめ)|princess]の[頭(あたま)|head]が[痛(いた)くなった|started to hurt]のは、どうしてですか。', '[花(はな)]の[香(かお)り]が[強(つよ)すぎた]から', ['[食事(しょくじ)]に[毒(どく)]が[入(はい)っていた]から', '[寝(ね)ていなかった]から', '[庭(にわ)]を[歩(ある)きすぎた]から'], "The flowers' scent was too strong in a closed room."),
    q('リンは、[何(なに)|what]を[調(しら)べました|examined]か。', '[姫(ひめ)]の[部屋(へや)]', ['[姫(ひめ)]の[食事(しょくじ)]', '[料理人(りょうりにん)]の[手(て)]', '[庭(にわ)]の[薬草(やくそう)]'], 'Lin examined the room, not the meal.'),
  ] } };

export const REBELS = { words: [
  w('[王冠(おうかん)]', 'crown', '[重(おも)い|heavy]*[王冠(おうかん)]を[置(お)いて|put down]、[王子(おうじ)|prince]は[城(しろ)|castle]を[出(で)た|left]。', 'The prince put down the heavy crown and left the castle.', 'おうがん,おかん,おうかむり', 'crown'),
  w('[仮面(かめん)]', 'mask', '*[仮面(かめん)]の[男(おとこ)|man]の[名前(なまえ)|name]は、[誰(だれ)も|nobody][知(し)らない|does not know]。', "Nobody knows the masked man's name.", 'かりめん,がめん,かおもて', 'mask'),
  w('[旗(はた)]', 'flag', '[丘(おか)|hill]の[上(うえ)|top]に[新(あたら)しい|new]*[旗(はた)]が[立(た)った|stood]。', 'A new flag stood on the hill.', 'はだ,かた,ばた', 'flag'),
  w('[駒(こま)]', 'game piece', '[彼(かれ)|he]は[盤(ばん)|board]の[上(うえ)|top]の*[駒(こま)]を[一(ひと)つ|one][進(すす)めた|moved forward]。', 'He moved one piece forward on the board.', 'くま,ごま,うま', 'chess'),
  w('[作戦(さくせん)]', 'operation, strategy', '*[作戦(さくせん)]は[夜明(よあ)け|dawn]に[始(はじ)まる|begin]。', 'The operation begins at dawn.', 'さっせん,さくさん,つくせん'),
  w('[命令(めいれい)]', 'order, command', '[兵士(へいし)|soldier]は*[命令(めいれい)]に[従(したが)わなかった|did not obey]。', 'The soldier did not obey the order.', 'めれい,めいりょう,いのちれい'),
  w('[裏切(うらぎ)る]', 'to betray', '[一番(いちばん)|the most][信(しん)じていた|trusted][友(とも)|friend]に*[裏切(うらぎ)られた]。', 'I was betrayed by the friend I trusted most.', 'うらきられた,うらみられた,よこぎられた'),
  w('[革命(かくめい)]', 'revolution', '[小(ちい)さな|small][町(まち)|town]から*[革命(かくめい)]が[始(はじ)まった|began]。', 'The revolution began in a small town.', 'かわめい,かくみょう,がくめい'),
  w('[同盟(どうめい)]', 'alliance', '[二(ふた)つ|two]の[国(くに)|country]は*[同盟(どうめい)]を[結(むす)んだ|formed]。', 'The two countries formed an alliance.', 'とうめい,どうみょう,どめい'),
  w('[契約(けいやく)]', 'contract', '[商人(しょうにん)|merchant]と[長(なが)い|long]*[契約(けいやく)]を[結(むす)んだ|made (a contract)]。', 'I signed a long contract with the merchant.', 'けんやく,けやく,ちぎやく'),
  w('[犠牲(ぎせい)]', 'sacrifice, victim', '[誰(だれ)も|nobody]*[犠牲(ぎせい)]にしない[方法(ほうほう)|way]を[探(さが)す|look for]。', 'I will look for a way that sacrifices no one.', 'きせい,ぎしょう,ぎぜん'),
  w('[正体(しょうたい)]', 'true identity', 'ついに[敵(てき)|enemy]の*[正体(しょうたい)]が[分(わ)かった|became known]。', "At last we learned the enemy's true identity.", 'せいたい,しょうだ,まさたい'),
], story: {
  type: 'story', art: 'rebels', title: '[盤(ばん)|board]の[上(うえ)|top]の[約束(やくそく)|promise]',
  paragraphs: [
    '[王子(おうじ)|prince]カイと[兵士(へいし)|soldier]の[息子(むすこ)|son]レオは、[毎晩(まいばん)|every night][塔(とう)|tower]でチェスをしていた。「いつか、[戦(たたか)い|fighting]のない[国(くに)|country]を[作(つく)ろう|let us make]。」それが[二人(ふたり)|the two]の[約束(やくそく)|promise]だった。',
    '[十年後(じゅうねんご)|ten years later]、[仮面(かめん)|mask]をつけた[男(おとこ)|man]が、[仲間(なかま)|companions]と[城(しろ)|castle]に[現(あらわ)れた|appeared]。[王(おう)|king]となったカイは、[剣(けん)|sword]を[抜(ぬ)かずに|without drawing]、[古(ふる)い|old]チェスの[盤(ばん)|board]を[机(つくえ)|table]に[置(お)いた|placed]。',
    'カイは[駒(こま)|game piece]を[一(ひと)つ|one][進(すす)めた|moved forward]。「[君(きみ)|you]の[番(ばん)|turn]だ、レオ。」[男(おとこ)|man]は[長(なが)い|long][間(あいだ)|while][黙(だま)っていた|was silent]が、やがて[仮面(かめん)|mask]を[外(はず)した|took off]。その[夜(よる)|night]、[戦(たたか)い|fighting]は[終(お)わった|ended]。',
  ],
  questions: [
    q('カイは、[仮面(かめん)|mask]の[男(おとこ)|man]に[会(あ)って|meet][何(なに)|what]をしましたか。', 'チェスの[盤(ばん)]を[置(お)いた]', ['[剣(けん)]で[戦(たたか)った]', '[兵士(へいし)]を[呼(よ)んだ]', '[城(しろ)]から[逃(に)げた]'], 'Instead of fighting, Kai set out the old chess board.'),
    q('[仮面(かめん)|mask]の[男(おとこ)|man]は、[誰(だれ)|who]でしたか。', '[昔(むかし)]の[友達(ともだち)]', ['カイの[弟(おとうと)]', '[前(まえ)]の[王(おう)]', '[知(し)らない][商人(しょうにん)]'], 'The masked man was Leo, his childhood friend.'),
  ] } };

export const FOREST = { words: [
  w('[森(もり)]', 'forest', '*[森(もり)]の[中(なか)|inside]は、[昼(ひる)|daytime]でも[薄暗(うすぐら)い|dim]。', 'It is dim in the forest even in the daytime.', 'はやし,もぎ,しん', 'tree'),
  w('[傘(かさ)]', 'umbrella', '[雨(あめ)|rain]なのに、*[傘(かさ)]を[忘(わす)れて|forget]しまった。', "It's raining, but I forgot my umbrella.", 'がさ,かざ,かき', 'umbrella'),
  w('[雲(くも)]', 'cloud', '[大(おお)きな|big]*[雲(くも)]が[山(やま)|mountain]を[越(こ)えて|cross]いった。', 'A big cloud passed over the mountain.', 'ゆき,くむ,うん', 'cloud'),
  w('[虹(にじ)]', 'rainbow', '[雨(あめ)|rain]が[上(あ)がる|let up]と、[空(そら)|sky]に*[虹(にじ)]が[出(で)た|came out]。', 'When the rain let up, a rainbow appeared in the sky.', 'にし,ふじ,むし', 'rainbow'),
  w('[井戸(いど)]', 'well', '[古(ふる)い|old]*[井戸(いど)]から、[冷(つめ)たい|cold][水(みず)|water]が[出(で)る|come out]。', 'Cold water comes from the old well.', 'いと,せいど,いこ', 'well'),
  w('[蛍(ほたる)]', 'firefly', '[川辺(かわべ)|riverside]で*[蛍(ほたる)]が[静(しず)かに|quietly][光(ひか)っていた|was glowing]。', 'Fireflies were glowing quietly by the river.', 'ほだる,かける,ほとる', 'firefly'),
  w('[田舎(いなか)]', 'countryside', '[夏休(なつやす)み|summer holidays]に、[祖母(そぼ)|grandmother]の[住(す)む|live]*[田舎(いなか)]へ[行(い)った|went]。', 'In the summer holidays I went to the countryside where my grandmother lives.', 'たしゃ,たなか,いなが'),
  w('[引(ひ)っ越(こ)す]', 'to move house', '[静(しず)かな|quiet][村(むら)|village]に*[引(ひ)っ越(こ)した]。', 'We moved to a quiet village.', 'ひっかした,ひきこした,いっこした'),
  w('[精霊(せいれい)]', 'spirit', 'この[木(き)|tree]には*[精霊(せいれい)]が[住(す)んでいる|lives]という。', 'They say a spirit lives in this tree.', 'しょうれい,せいりょう,せれい'),
  w('[迷子(まいご)]', 'lost child, getting lost', '[森(もり)|forest]で*[迷子(まいご)]になったが、[猫(ねこ)|cat]が[道(みち)|way]を[教(おし)えて|show]くれた。', 'I got lost in the forest, but a cat showed me the way.', 'まいこ,めいし,めいこ'),
  w('[嵐(あらし)]', 'storm', '*[嵐(あらし)]の[夜(よる)|night]、[窓(まど)|window]が[大(おお)きな|loud][音(おと)|sound]を[立(た)てた|made]。', 'On the night of the storm, the windows rattled loudly.', 'あなし,おろし,あらじ'),
  w('[守(まも)る]', 'to protect', '[村人(むらびと)|villagers]は[昔(むかし)|long ago]から[森(もり)|forest]を*[守(まも)って]きた。', 'The villagers have protected the forest since long ago.', 'まわって,さわって,もどって'),
], story: {
  type: 'story', art: 'forest', title: '[井戸(いど)|well]の[歌(うた)|song]',
  paragraphs: [
    '[田舎(いなか)|countryside]に[引(ひ)っ越(こ)した|moved][最初(さいしょ)|first]の[夜(よる)|night]、ハナは[庭(にわ)|garden]の[井戸(いど)|well]から[小(ちい)さな|small][歌(うた)|song]が[聞(き)こえる|can be heard]ことに[気(き)づいた|noticed]。',
    '[次(つぎ)|next]の[日(ひ)|day]も、その[次(つぎ)|next]の[日(ひ)|day]も、[歌(うた)|song]は[続(つづ)いた|continued]。ハナは[怖(こわ)かった|was scared]が、[思(おも)い切(き)って|boldly][同(おな)じ|same][歌(うた)|song]を[歌(うた)って|sing]みた。',
    'すると、[水(みず)|water]の[中(なか)|inside]から[青(あお)い|blue][光(ひかり)|light]が[浮(う)かんで|float up]、ハナの[周(まわ)り|around]をくるくる[回(まわ)った|circled]。その[夏(なつ)|summer]、[雨(あめ)|rain]が[降(ふ)らなくても|even without falling]、ハナの[家(いえ)|house]の[井戸(いど)|well]だけは*[枯(か)れなかった|(see question 2)]。',
  ],
  questions: [
    q('ハナは、[歌(うた)|song]を[聞(き)いて|hear]どうしましたか。', '[同(おな)じ][歌(うた)]を[歌(うた)った]', ['[井戸(いど)]を[閉(し)めた]', '[町(まち)]に[帰(かえ)った]', '[水(みず)]を[全部(ぜんぶ)][飲(の)んだ]'], 'She bravely sang the same song back.'),
    q('「[枯(か)れる]」は、どんな[意味(いみ)|meaning]ですか。', 'to dry up', ['to overflow', 'to freeze', 'to shine'], '枯れる: to dry up (a well), or to wither (a plant).'),
  ] } };
