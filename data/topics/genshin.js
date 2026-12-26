// Genshin Impact, for the learner's own study. Game terms and names only: every sentence and the story are our own.
import { w, gentle } from '../word.js';
const q = (prompt, right, wrong, english) => ({ prompt, english, choices: [right, ...wrong].map((c, i) => ({ [/[ぁ-んァ-ン一-龯]/.test(c) ? 'jp' : 'en']: c, right: i === 0 })) });

export const GENSHIN = { words: [
  w('[原石(げんせき)]', 'Primogem; uncut gem', '[崖(がけ)|cliff]の[下(した)|bottom]の[宝箱(たからばこ)|treasure chest]で、*[原石(げんせき)]を[見(み)つけた|found]。', 'I found Primogems in the chest at the bottom of the cliff.', 'がんせき,はらいし,げんいし', 'gem'),
  w('[神像(しんぞう)]', 'statue of a god', '*[神像(しんぞう)]に[触(ふ)れる|touch]と、[傷(きず)|wound]がすぐに[治(なお)った|healed]。', 'When I touched the statue, my wounds healed at once.', 'じんぞう,かみぞう,しんしょう', 'statue'),
  w('[滑空(かっくう)]', 'gliding', '[高(たか)い|high][塔(とう)|tower]の[上(うえ)|top]から[町(まち)|town]の[外(そと)|outside]まで*[滑空(かっくう)]した。', 'I glided from the top of a high tower to outside the town.', 'かっこう,こっくう,かくう', 'glider'),
  w('[雷(かみなり)]', 'lightning, thunder', '[空(そら)|sky]が[光(ひか)って|flash]、すぐに*[雷(かみなり)]が[鳴(な)った|rumbled]。', 'The sky flashed, and thunder rumbled straight after.', 'かみない,かみなに,かなみり', 'lightning'),
  w('[氷(こおり)]', 'ice', '[湖(みずうみ)|lake]に[張(は)った|formed]*[氷(こおり)]の[上(うえ)|top]を[歩(ある)いて|walk][渡(わた)った|crossed]。', 'I walked across the ice that had formed on the lake.', 'こうり,ごおり,こおる', 'ice'),
  w('[岩(いわ)]', 'rock', '[大(おお)きな|big]*[岩(いわ)]の[後(うし)ろ|behind]に[隠(かく)れた|hid]。', 'I hid behind a big rock.', 'いし,やま,いや', 'rock'),
  w('[旅人(たびびと)]', 'traveller', '*[旅人(たびびと)]は、[離(はな)ればなれ|separated]になった[家族(かぞく)|family]を[探(さが)している|is looking for]。', 'The traveller is looking for the family they were separated from.', 'たびじん,りょにん,たひびと'),
  w('[祈願(きがん)]', 'prayer; a Wish in the game', '[十回(じゅっかい)|ten times]*[祈願(きがん)]したが、[新(あたら)しい|new][仲間(なかま)|companion]は[来(こ)なかった|did not come]。', 'I made ten Wishes, but no new companion came.', 'きげん,ぎがん,きがい'),
  w('[元素(げんそ)]', 'element', 'この[敵(てき)|enemy]には、[水(みず)|water]の*[元素(げんそ)]が[効(き)かない|has no effect]。', 'The water element has no effect on this enemy.', 'がんそ,げんす,もとそ'),
  w('[反応(はんのう)]', 'reaction', '[炎(ほのお)|flames]と[水(みず)|water]がぶつかって、[激(はげ)しい|violent]*[反応(はんのう)]が[起(お)きた|happened]。', 'Fire and water collided, causing a violent reaction.', 'はんの,へんのう,はんとう'),
  w('[聖遺物(せいいぶつ)]', 'Artifact; holy relic', '[同(おな)じ|same][種類(しゅるい)|kind]の*[聖遺物(せいいぶつ)]を[四(よっ)つ|four][集(あつ)めた|collected]。', 'I collected four Artifacts of the same set.', 'せいぶつ,しょういぶつ,せいいもの'),
  w('[秘境(ひきょう)]', 'unexplored place; a Domain in the game', '[誰(だれ)も|nobody][入(はい)った|entered]ことのない*[秘境(ひきょう)]を[見(み)つけた|found]。', 'I found a hidden place that nobody had ever entered.', 'ひっきょう,びきょう,ひけい'),
  w('[樹脂(じゅし)]', 'Resin (energy); tree sap', '*[樹脂(じゅし)]が[回復(かいふく)|recovery]するまで、[料理(りょうり)|cooking]でもしていよう。', "Let's do some cooking until our Resin recovers.", 'じゅうし,しゅし,きし'),
  w('[冒険者(ぼうけんしゃ)]', 'adventurer', '[若(わか)い|young]*[冒険者(ぼうけんしゃ)]は、[地図(ちず)|map]も[持(も)たずに|without taking][出(で)かけた|set out]。', 'The young adventurer set out without even a map.', 'ぼけんしゃ,ぼうけんじゃ,もうけんしゃ'),
  w('[依頼(いらい)]', 'Commission; request', '[村(むら)|village]の[人(ひと)|person]から、[薬(くすり)|medicine]を[届(とど)ける|deliver]*[依頼(いらい)]を[受(う)けた|accepted]。', 'I took on a request from a villager to deliver medicine.', 'えらい,いれい,きらい'),
  w('[突破(とっぱ)]', 'Ascension; breaking through', '[敵(てき)|enemy]の[守(まも)り|defences]を*[突破(とっぱ)]して、[先(さき)|ahead]へ[進(すす)んだ|advanced]。', 'We broke through the enemy defences and pressed on.', 'とつは,とは,どっぱ'),
  w('[育成(いくせい)]', 'training, raising (a character)', '[好(す)きな|favourite]キャラの*[育成(いくせい)]には、[時間(じかん)|time]がかかる。', 'Building up your favourite character takes time.', 'いっせい,いくぜい,そだせい'),
  w('[大陸(たいりく)]', 'continent', 'この*[大陸(たいりく)]には、[七(なな)つ|seven]の[国(くに)|countries]がある。', 'There are seven nations on this continent.', 'だいりく,おおりく,たいろく'),
], story: {
  type: 'story', art: 'genshin', title: '[迷子(まいご)|lost]の[猫(ねこ)|cat]と[原石(げんせき)|Primogem]',
  paragraphs: [
    '[今日(きょう)|today]の[依頼(いらい)|Commission]は、[迷子(まいご)|lost]の[猫(ねこ)|cat]を[探(さが)す|look for]ことだった。「[簡単(かんたん)|easy]だな！」とパイモンは[言(い)った|said]。でも、[町(まち)|town]の[中(なか)|inside]にも[森(もり)|forest]の[中(なか)|inside]にも、[猫(ねこ)|cat]はいない。',
    '[夕方(ゆうがた)|evening]、[旅人(たびびと)|traveller]はやっと[猫(ねこ)|cat]を[見(み)つけた|found]。[丘(おか)|hill]の[神像(しんぞう)|statue of a god]の[頭(あたま)|head]の[上(うえ)|top]で[寝(ね)ていた|was asleep]のだ。[旅人(たびびと)|traveller]は[崖(がけ)|cliff]から[滑空(かっくう)|gliding]して、そっと[猫(ねこ)|cat]を[抱(だ)いた|picked up]。',
    '「[本当(ほんとう)に|really]ありがとう。これはお[礼(れい)|thanks]よ。」おばあさんは、[光(ひか)る|shining][原石(げんせき)|Primogem]を[一(ひと)つ|one]くれた。[祈願(きがん)|Wish]を[一回(いっかい)|once]するには、[原石(げんせき)|Primogem]が[百六十個(ひゃくろくじゅっこ)|160 pieces][必要(ひつよう)|necessary]だ。「あと[百五十九個(ひゃくごじゅうきゅうこ)|159 pieces]……」パイモンは[肩(かた)を落(お)とした|slumped]。[腕(うで)|arms]の[中(なか)|inside]で、[猫(ねこ)|cat]が[満足(まんぞく)|satisfied]そうに[鳴(な)いた|meowed]。',
  ],
  questions: [
    q('[猫(ねこ)|cat]は、どこにいましたか。', '[神像(しんぞう)]の[上(うえ)]', ['[森(もり)]の[中(なか)]', '[町(まち)]の[中(なか)]', 'おばあさんの[家(いえ)]'], 'The cat was asleep on top of the statue.'),
    q('パイモンは、どうして[肩(かた)を落(お)としました|slumped]か。', '[祈願(きがん)]にはまだ[足(た)りない]から', ['[猫(ねこ)]が[逃(に)げた]から', '[依頼(いらい)]に[失敗(しっぱい)した]から', 'お[礼(れい)]がなかったから'], 'One Primogem is a long way short of the 160 needed for a Wish.'),
    q('「[肩(かた)を落(お)とす]」は、どんな[意味(いみ)|meaning]ですか。', 'to be disappointed', ['to be hurt', 'to be sleepy', 'to be angry'], '肩を落とす: literally "to drop your shoulders", to look disappointed.'),
  ] } };

gentle(GENSHIN.words, {
  原石: ['きれいな*[原石(げんせき)]を[三(みっ)つ|three]もらった。', 'I got three beautiful Primogems.'],
  神像: ['[大(おお)きい|big]*[神像(しんぞう)]の[前(まえ)|front]で[写真(しゃしん)|photo]を[撮(と)った|took]。', 'I took a photo in front of a big statue.'],
  滑空: ['[鳥(とり)|bird]のように、[空(そら)|sky]を*[滑空(かっくう)]した。', 'I glided through the sky like a bird.'],
  雷: ['*[雷(かみなり)]の[音(おと)|sound]が[怖(こわ)い|scary]。', 'The sound of thunder is scary.'],
  氷: ['[水(みず)|water]に*[氷(こおり)]を[入(い)れて|put in][飲(の)む|drink]。', 'I put ice in my water and drink it.'],
  岩: ['[山(やま)|mountain]の[上(うえ)|top]に、[大(おお)きな|big]*[岩(いわ)]がある。', 'There is a big rock on top of the mountain.'],
  旅人: ['*[旅人(たびびと)]は、[歩(ある)いて|on foot][次(つぎ)|next]の[町(まち)|town]へ[行(い)った|went]。', 'The traveller walked on to the next town.'],
  祈願: ['[友達(ともだち)|friend]のために、[神社(じんじゃ)|shrine]で*[祈願(きがん)]した。', 'I prayed at the shrine for my friend.'],
  元素: ['[火(ひ)|fire]と[水(みず)|water]は、[違(ちが)う|different]*[元素(げんそ)]だ。', 'Fire and water are different elements.'],
  反応: ['[名前(なまえ)|name]を[呼(よ)んでも|even when I call]、[猫(ねこ)|cat]は*[反応(はんのう)]しない。', 'Even when I call its name, the cat does not react.'],
  聖遺物: ['もっと[強(つよ)い|strong]*[聖遺物(せいいぶつ)]が[欲(ほ)しい|want]。', 'I want stronger Artifacts.'],
  秘境: ['[今日(きょう)|today]は、[友達(ともだち)|friend]と*[秘境(ひきょう)]に[行(い)く|go]。', 'Today I am going to a Domain with a friend.'],
  樹脂: ['*[樹脂(じゅし)]がもうないから、[今日(きょう)|today]は[終(お)わり|the end]だ。', 'I have no Resin left, so that is all for today.'],
  冒険者: ['[私(わたし)|I]は、[強(つよ)い|strong]*[冒険者(ぼうけんしゃ)]になりたい。', 'I want to become a strong adventurer.'],
  依頼: ['[今日(きょう)|today]の*[依頼(いらい)]は、[四(よっ)つ|four]ある。', 'There are four Commissions today.'],
  突破: ['やっと*[突破(とっぱ)]できた！キャラが[強(つよ)く|stronger]なった。', 'I finally managed the Ascension! My character got stronger.'],
  育成: ['[毎日(まいにち)|every day]、[好(す)きな|favourite]キャラを*[育成(いくせい)]している。', 'I build up my favourite character every day.'],
  大陸: ['[船(ふね)|ship]で、[遠(とお)い|far-off]*[大陸(たいりく)]に[着(つ)いた|arrived]。', 'I reached a far-off continent by ship.'],
});

// The same tale, shorter and simpler.
GENSHIN.easyStory = {
  type: 'story', art: 'genshin', title: '[猫(ねこ)|cat]はどこ？',
  paragraphs: [
    '[今日(きょう)|today]の[依頼(いらい)|Commission]は、[猫(ねこ)|cat]を[探(さが)す|look for]こと。[旅人(たびびと)|traveller]とパイモンは、[町(まち)|town]を[歩(ある)いた|walked]。でも、[猫(ねこ)|cat]はいない。',
    '[夕方(ゆうがた)|evening]、パイモンが[言(い)った|said]。「あ、[神像(しんぞう)|statue of a god]の[上(うえ)|top]だ！」[猫(ねこ)|cat]は、[気持(きも)ちよさそうに|comfortably][寝(ね)ていた|was asleep]。',
    'おばあさんは[喜(よろこ)んで|happily]、[原石(げんせき)|Primogem]を[一(ひと)つ|one]くれた。「[一(ひと)つ|one]だけ……？」と、パイモンは[小(ちい)さな|small][声(こえ)|voice]で[言(い)った|said]。',
  ],
  questions: [
    q('[猫(ねこ)|cat]は、どこにいましたか。', '[神像(しんぞう)|statue of a god]の[上(うえ)|top]', ['[森(もり)|forest]の[中(なか)|inside]', 'おばあさんの[家(いえ)|house]'], 'The cat was asleep on top of the statue.'),
    q('パイモンは、どうして[小(ちい)さな|small][声(こえ)|voice]で[言(い)いました|said]か。', 'もっと[欲(ほ)しかった|wanted]から', ['[猫(ねこ)|cat]が[嫌(きら)い|dislike]だから', '[道(みち)|road]に[迷(まよ)った|got lost]から'], 'Paimon was hoping for more than one Primogem.'),
  ],
};
