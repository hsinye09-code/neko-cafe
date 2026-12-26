// Cooking, inns, seasons, cats and feelings.
import { w } from '../word.js';
const q = (prompt, right, wrong, english) => ({ prompt, english, choices: [right, ...wrong].map((c, i) => ({ [/[ぁ-んァ-ン一-龯]/.test(c) ? 'jp' : 'en']: c, right: i === 0 })) });

export const COOK = { words: [
  w('[包丁(ほうちょう)]', 'kitchen knife', 'この*[包丁(ほうちょう)]はよく[切(き)れる|cuts well]から、[気(き)をつけて|be careful]。', 'This knife is sharp, so be careful.', 'ほうてい,ほちょう,ぼうちょう', 'knife'),
  w('[鍋(なべ)]', 'cooking pot', '[寒(さむ)い|cold][日(ひ)|day]は、みんなで*[鍋(なべ)]を[囲(かこ)む|gather round]。', 'On cold days, we all gather round the pot.', 'かま,さら,なめ', 'pot'),
  w('[卵(たまご)]', 'egg', '*[卵(たまご)]を[二(ふた)つ|two][割(わ)って|crack]、よく[混(ま)ぜた|mixed]。', 'I cracked two eggs and mixed them well.', 'たもご,だまご,たまこ', 'egg'),
  w('[野菜(やさい)]', 'vegetables', '[畑(はたけ)|field]で[採(と)れた|was picked]*[野菜(やさい)]は、[味(あじ)|taste]が[濃(こ)い|strong]。', 'Vegetables from the field have a rich taste.', 'のさい,やせい,やざい', 'carrot'),
  w('[冷蔵庫(れいぞうこ)]', 'fridge', '[残(のこ)り|leftovers]は*[冷蔵庫(れいぞうこ)]に[入(い)れて|put in]おいて。', 'Put the leftovers in the fridge.', 'れいそうこ,れいぞこ,ひぞうこ', 'fridge'),
  w('[塩(しお)]', 'salt', '[味(あじ)|taste]が[薄(うす)い|weak]ので、*[塩(しお)]を[少(すこ)し|a little][足(た)した|added]。', 'It tasted bland, so I added a little salt.', 'さとう,しう,じお', 'salt'),
  w('[炒(いた)める]', 'to stir-fry, sauté', '[玉(たま)ねぎ|onion]を[弱火(よわび)|low heat]でゆっくり*[炒(いた)める]。', 'Slowly sauté the onions over a low heat.', 'いためいる,きわめる,あたためる'),
  w('[煮(に)る]', 'to simmer', '[魚(さかな)|fish]を[醤油(しょうゆ)|soy sauce]と[砂糖(さとう)|sugar]で*[煮(に)る]。', 'Simmer the fish in soy sauce and sugar.', 'みる,ねる,しゃる'),
  w('[焦(こ)げる]', 'to burn (food)', '[目(め)を離(はな)した|looked away][間(あいだ)|while]に、[魚(さかな)|fish]が*[焦(こ)げて]しまった。', 'The fish burned while I was looking away.', 'さげて,にげて,あげて'),
  w('[味付(あじつ)け]', 'seasoning', '[母(はは)|my mother]の*[味付(あじつ)け]は、[少(すこ)し|a little][甘(あま)め|on the sweet side]だ。', "My mother's seasoning is a little on the sweet side.", 'みつけ,あじかけ,あじふけ'),
  w('[皮(かわ)]', 'skin, peel', 'りんごの*[皮(かわ)]を[薄(うす)く|thinly]むいた。', 'I peeled the apple thinly.', 'かた,はだ,ひふ'),
  w('[余(あま)る]', 'to be left over', '[作(つく)りすぎて|made too much]、カレーが*[余(あま)って]しまった。', 'I made too much curry and some was left over.', 'のこって,たまって,うまって'),
], story: {
  type: 'story', art: 'cook', title: '[焦(こ)げた|burnt]ホットケーキ',
  paragraphs: [
    '[日曜日(にちようび)|Sunday]の[朝(あさ)|morning]、[弟(おとうと)|little brother]が[卵(たまご)|eggs]を[割(わ)って|crack]、[初(はじ)めて|for the first time]ホットケーキを[焼(や)いた|cooked]。[母(はは)|Mum]の[誕生日(たんじょうび)|birthday]だったからだ。',
    'でも、[火(ひ)|heat]が[強(つよ)すぎて|too strong]、[一枚目(いちまいめ)|the first one]は[真(ま)っ黒(くろ)|pitch black]に[焦(こ)げて|burn]しまった。[弟(おとうと)|little brother]は[泣(な)きそうな|about to cry][顔(かお)|face]で[皿(さら)|plate]を[隠(かく)した|hid]。',
    '「いい[匂(にお)い|smell]ね。」[起(お)きてきた|got up and came][母(はは)|Mum]は、[焦(こ)げた|burnt]ところを[少(すこ)し|a little][取(と)って|take off]、[蜂蜜(はちみつ)|honey]をたっぷりかけた。「[今(いま)まで|until now]で[一番(いちばん)|the most]おいしい。」',
  ],
  questions: [
    q('[弟(おとうと)|little brother]は、どうして[皿(さら)|plate]を[隠(かく)しました|hid]か。', 'ホットケーキが[焦(こ)げた]から', ['[一人(ひとり)]で[食(た)べたかった]から', '[皿(さら)]が[割(わ)れた]から', '[母(はは)]に[怒(おこ)られた]から'], 'He hid it because the pancake had burned.'),
    q('[母(はは)|Mum]は、[何(なに)|what]をしましたか。', '[焦(こ)げた][所(ところ)]を[取(と)って][食(た)べた]', ['[新(あたら)しく][作(つく)り直(なお)した]', '[弟(おとうと)]を[叱(しか)った]', '[蜂蜜(はちみつ)]を[買(か)いに][行(い)った]'], 'She took off the burnt parts and ate it.'),
  ] } };

export const ONSEN = { words: [
  w('[温泉(おんせん)]', 'hot spring', '[雪(ゆき)|snow]を[見(み)ながら|while looking at][入(はい)る|soak in]*[温泉(おんせん)]は[最高(さいこう)|the best]だ。', 'Nothing beats soaking in a hot spring while watching the snow.', 'おんぜん,おんすい,うんせん', 'onsen'),
  w('[旅館(りょかん)]', 'Japanese inn', '[川(かわ)|river]の[近(ちか)く|near]の[古(ふる)い|old]*[旅館(りょかん)]に[泊(と)まった|stayed]。', 'I stayed at an old inn near the river.', 'りょうかん,りょがん,たびかん', 'ryokan'),
  w('[浴衣(ゆかた)]', 'light cotton kimono', '[夕食(ゆうしょく)|dinner]の[前(まえ)|before]に、*[浴衣(ゆかた)]に[着替(きが)えた|changed into]。', 'I changed into a yukata before dinner.', 'よくえ,ゆがた,ゆいかた', 'yukata'),
  w('[布団(ふとん)]', 'futon bedding', '[部屋(へや)|room]に[戻(もど)る|return]と、もう*[布団(ふとん)]が[敷(し)いて|laid out]あった。', 'When I got back to the room, the futon was already laid out.', 'ふどん,ふだん,ぬのだん', 'futon'),
  w('[畳(たたみ)]', 'tatami mat', '[新(あたら)しい|new]*[畳(たたみ)]の[匂(にお)い|smell]が[好(す)き|like]だ。', 'I like the smell of new tatami.', 'たたき,ただみ,たたい', 'tatami'),
  w('[露天風呂(ろてんぶろ)]', 'open-air bath', '*[露天風呂(ろてんぶろ)]から[星(ほし)|stars]が[見(み)えた|could be seen]。', 'You could see the stars from the open-air bath.', 'つゆてんぶろ,ろうてんぶろ,ろてんぷろ'),
  w('[朝食(ちょうしょく)]', 'breakfast', '*[朝食(ちょうしょく)]は[七時(しちじ)|seven o’clock]から[食堂(しょくどう)|dining room]で[出(で)ます|is served]。', 'Breakfast is served in the dining room from seven.', 'あさしょく,ちょしょく,ちゅうしょく'),
  w('[女将(おかみ)]', 'landlady of an inn', '*[女将(おかみ)]が[玄関(げんかん)|entrance]で[迎(むか)えて|welcome]くれた。', 'The landlady welcomed us at the entrance.', 'おかめ,おんなみ,おがみ'),
  w('[泊(と)まる]', 'to stay overnight', '[海(うみ)|sea]の[見(み)える|can be seen][部屋(へや)|room]に*[泊(と)まり]たい。', 'I want to stay in a room with a sea view.', 'とどまり,さだまり,はくまり'),
  w('[疲(つか)れ]', 'tiredness', '[足湯(あしゆ)|foot bath]で、[旅(たび)|trip]の*[疲(つか)れ]が[取(と)れた|went away]。', 'The foot bath took away the tiredness of the trip.', 'つがれ,よごれ,たおれ'),
  w('[眺(なが)め]', 'view', '[窓(まど)|window]からの*[眺(なが)め]が[素晴(すば)らしい|wonderful]。', 'The view from the window is wonderful.', 'ながれ,なだめ,ながね'),
  w('[貸(か)し切(き)り]', 'private, all to yourself', 'この[時間(じかん)|time]は、お[風呂(ふろ)|bath]が*[貸(か)し切(き)り]だ。', 'At this hour, the bath is all ours.', 'かりきり,かしいり,たいきり'),
], story: {
  type: 'story', art: 'onsen', title: '[先(さき)に|first][来(き)ていた|had come]お[客(きゃく)さん|guest]',
  paragraphs: [
    '[温泉旅館(おんせんりょかん)|hot spring inn]に[着(つ)いた|arrived][夜(よる)|night]、[姉(あね)|my older sister]と[二人(ふたり)|two people]で[露天風呂(ろてんぶろ)|open-air bath]に[入(はい)った|got into]。[雪(ゆき)|snow]が[静(しず)かに|quietly][降(ふ)っていた|was falling]。',
    'ふと[見(み)る|look]と、[岩(いわ)|rock]の[上(うえ)|top]に[猿(さる)|monkey]が[一匹(いっぴき)|one (animal)][座(すわ)っている|is sitting]。[猿(さる)|monkey]は[私(わたし)たち|us]を[気(き)にせず|without minding]、[気持(きも)ちよさそうに|looking blissful][目(め)|eyes]を[閉(と)じた|closed]。',
    '「あちらのお[客(きゃく)さん|guest]は、[毎年(まいとし)|every year][冬(ふゆ)|winter]に[来(く)る|come]んですよ。」[翌朝(よくあさ)|the next morning]、[女将(おかみ)|landlady]は[笑(わら)って|laughing][教(おし)えて|tell]くれた。',
  ],
  questions: [
    q('[露天風呂(ろてんぶろ)|open-air bath]には、[誰(だれ)|who]がいましたか。', '[猿(さる)]', ['[女将(おかみ)]', '[知(し)らない][旅行客(りょこうきゃく)]', '[小(ちい)さな][子供(こども)]'], 'A monkey was already there.'),
    q('この「お[客(きゃく)さん|guest]」は、いつ[来(き)ます|come]か。', '[毎年(まいとし)]の[冬(ふゆ)]', ['[毎日(まいにち)]の[朝(あさ)]', '[今年(ことし)]が[初(はじ)めて]', '[夏(なつ)]だけ'], 'The monkey comes every winter.'),
  ] } };

export const SEASONS = { words: [
  w('[花火(はなび)]', 'fireworks', '[川(かわ)|river]の[上(うえ)|above]に、[大(おお)きな|big]*[花火(はなび)]が[上(あ)がった|went up]。', 'Big fireworks went up over the river.', 'はなひ,かび,かか', 'firework'),
  w('[桜(さくら)]', 'cherry blossom', '[四月(しがつ)|April]になると、[駅前(えきまえ)|in front of the station]の*[桜(さくら)]が[咲(さ)く|bloom]。', 'In April, the cherry trees by the station bloom.', 'うめ,もも,まくら', 'sakura'),
  w('[落(お)ち葉(ば)]', 'fallen leaves', '[庭(にわ)|garden]の*[落(お)ち葉(ば)]を[集(あつ)めた|gathered]。', 'I gathered up the fallen leaves in the garden.', 'おちは,おちぱ,らくちば', 'leaf'),
  w('[雪(ゆき)だるま]', 'snowman', '[子供(こども)たち|children]が[庭(にわ)|garden]に*[雪(ゆき)だるま]を[作(つく)った|made]。', 'The children made a snowman in the garden.', 'せつだるま,ゆきたるま,ゆうだるま', 'snowman'),
  w('[風鈴(ふうりん)]', 'wind chime', '[窓辺(まどべ)|by the window]の*[風鈴(ふうりん)]が[涼(すず)しい|cool][音(おと)|sound]を[立(た)てた|made]。', 'The wind chime by the window made a cool sound.', 'かぜりん,ふりん,ふうれい', 'chime'),
  w('[屋台(やたい)]', 'food stall', '[祭(まつ)り|festival]の*[屋台(やたい)]でたこ[焼(や)き|grilled (octopus balls)]を[買(か)った|bought]。', 'I bought takoyaki from a festival stall.', 'おくたい,やだい,やだん'),
  w('[夕立(ゆうだち)]', 'sudden evening shower', '[急(きゅう)な|sudden]*[夕立(ゆうだち)]で、[服(ふく)|clothes]が[濡(ぬ)れて|get wet]しまった。', 'My clothes got wet in a sudden evening shower.', 'ゆうたち,せきりつ,ゆうりつ'),
  w('[初詣(はつもうで)]', 'first shrine visit of the year', '[元日(がんじつ)|New Year’s Day]に、[家族(かぞく)|family]で*[初詣(はつもうで)]に[行(い)った|went]。', "On New Year's Day, my family made our first shrine visit.", 'はつもで,しょもう,はじめもうで'),
  w('[大晦日(おおみそか)]', "New Year's Eve", '*[大晦日(おおみそか)]の[夜(よる)|night]は、[家族(かぞく)|family]でそばを[食(た)べる|eat]。', "On New Year's Eve, my family eats soba noodles.", 'おおみぞか,だいみそか,おおみそが'),
  w('[涼(すず)しい]', 'pleasantly cool', '[夕方(ゆうがた)|evening]になると、*[涼(すず)しい][風(かぜ)|wind]が[吹(ふ)いて|blow]きた。', 'In the evening, a cool breeze began to blow.', 'すすしい,さびしい,まずしい'),
  w('[積(つ)もる]', 'to pile up (snow)', '[朝(あさ)|morning][起(お)きる|wake up]と、[雪(ゆき)|snow]が*[積(つ)もって]いた。', 'When I woke up, the snow had piled up.', 'たもって,こもって,せきって'),
  w('[祭(まつ)り]', 'festival', '[夏(なつ)|summer]の*[祭(まつ)り]の[夜(よる)|night]は、[町(まち)|town]が[明(あか)るい|bright]。', 'On summer festival nights, the town is bright.', 'かざり,さいり,まずり'),
], story: {
  type: 'story', art: 'seasons', title: '[花火(はなび)|fireworks]と[女(おんな)の子(こ)|girl]',
  paragraphs: [
    '[夏祭(なつまつ)り|summer festival]の[夜(よる)|night]、[私(わたし)|I]は[人混(ひとご)み|crowd]で[友達(ともだち)|friend]とはぐれてしまった。[電話(でんわ)|phone]もつながらない。',
    '[神社(じんじゃ)|shrine]の[階段(かいだん)|steps]に[座(すわ)って|sit]いると、[浴衣(ゆかた)|light kimono]の[女(おんな)の子(こ)|girl]が[隣(となり)|beside me]に[来(き)て|come]、「ここが[一番(いちばん)|the most]よく[見(み)える|can see]よ」と[言(い)った|said]。',
    'その[時(とき)|moment]、[大(おお)きな|big][花火(はなび)|firework]が[空(そら)|sky]いっぱいに[開(ひら)いた|opened]。[振(ふ)り返(かえ)る|turn round]と、[女(おんな)の子(こ)|girl]はもういなかった。[石(いし)|stone]の[上(うえ)|top]には、[小(ちい)さな|small][狐(きつね)|fox]の[足跡(あしあと)|footprints]が[残(のこ)っていた|remained]。',
  ],
  questions: [
    q('[私(わたし)|I]は、どうして[一人(ひとり)|alone]でしたか。', '[友達(ともだち)]とはぐれたから', ['[友達(ともだち)]とけんかしたから', '[祭(まつ)り]が[嫌(きら)い]だから', '[早(はや)く][着(つ)いた]から'], 'They had lost their friend in the crowd.'),
    q('[女(おんな)の子(こ)|girl]は、[本当(ほんとう)は|really][何(なん)だった|what was]と[思(おも)います|think]か。', '[狐(きつね)]', ['[友達(ともだち)]の[妹(いもうと)]', '[神社(じんじゃ)]の[人(ひと)]', '[猫(ねこ)]'], 'The fox footprints suggest she was a fox spirit.'),
  ] } };

export const CATS = { words: [
  w('[肉球(にくきゅう)]', 'paw pad', '[猫(ねこ)|cat]の*[肉球(にくきゅう)]は[柔(やわ)らかくて|soft]、[少(すこ)し|a little][冷(つめ)たい|cold]。', "A cat's paw pads are soft and a little cold.", 'にくきゅ,にっきゅう,にくだま', 'paw'),
  w('[毛糸(けいと)]', 'wool yarn', '[子猫(こねこ)|kitten]が*[毛糸(けいと)]の[玉(たま)|ball]で[遊(あそ)んでいる|is playing]。', 'The kitten is playing with a ball of yarn.', 'もうし,けいど,けし', 'yarn'),
  w('[首輪(くびわ)]', 'collar', '[鈴(すず)|bell]の[付(つ)いた|attached][赤(あか)い|red]*[首輪(くびわ)]を[買(か)った|bought]。', 'I bought a red collar with a bell.', 'くびは,しゅりん,くびりん', 'collar'),
  w('[箱(はこ)]', 'box', '[猫(ねこ)|cat]は[空(から)|empty]の*[箱(はこ)]を[見(み)る|see]と、[必(かなら)ず|without fail][入(はい)る|go in]。', 'When cats see an empty box, they always climb in.', 'ばこ,かご,はご', 'box'),
  w('[鈴(すず)]', 'small bell', '[歩(ある)く|walk]たびに、[小(ちい)さな|small]*[鈴(すず)]が[鳴(な)る|ring]。', 'A little bell rings with every step.', 'すす,かね,ずす', 'bell'),
  w('[昼寝(ひるね)]', 'nap', '[窓辺(まどべ)|by the window]で[気持(きも)ちよく|comfortably]*[昼寝(ひるね)]をする。', 'It naps comfortably by the window.', 'ひるしん,ちゅうね,ひるめ'),
  w('[甘(あま)える]', 'to snuggle up for attention', 'お[腹(なか)|tummy]が[空(す)く|get hungry]と、[急(きゅう)に|suddenly]*[甘(あま)えて]くる。', 'When it gets hungry, it suddenly turns affectionate.', 'かまえて,あたえて,うまえて'),
  w('[撫(な)でる]', 'to stroke, pet', '[頭(あたま)|head]を*[撫(な)でる]と、のどを[鳴(な)らした|purred]。', 'When I stroked its head, it purred.', 'たでる,ゆでる,かなでる'),
  w('[飼(か)う]', 'to keep (a pet)', 'いつか[猫(ねこ)|cat]を[二匹(にひき)|two (animals)]*[飼(か)い]たい。', 'Someday I want to have two cats.', 'くい,すい,まい'),
  w('[鳴(な)く]', 'to meow, cry', '[夜中(よなか)|middle of the night]に[猫(ねこ)|cat]が[小(ちい)さく|softly]*[鳴(な)いた]。', 'The cat meowed softly in the middle of the night.', 'さいた,ひいた,ういた'),
  w('[柔(やわ)らかい]', 'soft', 'この[毛布(もうふ)|blanket]は[雲(くも)|cloud]のように*[柔(やわ)らかい]。', 'This blanket is as soft as a cloud.', 'なめらかい,あたたかい,こまかい'),
  w('[気(き)まぐれ]', 'moody, whimsical', 'うちの[猫(ねこ)|cat]は*[気(き)まぐれ]で、[呼(よ)んでも|even if called][来(こ)ない|does not come]。', "Our cat does as it pleases and won't come when called.", 'けまぐれ,いまぐれ,きまずれ'),
], story: {
  type: 'story', art: 'cats', title: '[箱(はこ)|box]が[好(す)き|like]な[店長(てんちょう)|manager]',
  paragraphs: [
    '[駅前(えきまえ)|in front of the station]の[本屋(ほんや)|bookshop]には、[店長(てんちょう)|manager]と[呼(よ)ばれる|is called][猫(ねこ)|cat]がいる。[仕事(しごと)|job]は、[箱(はこ)|box]の[中(なか)|inside]で[昼寝(ひるね)|nap]をすることだ。',
    'ある[日(ひ)|day]、[店(みせ)|shop]の[人(ひと)|person]が[古(ふる)い|old][箱(はこ)|box]を[捨(す)てて|throw away]、[高(たか)い|expensive]ベッドを[買(か)って|buy]きた。[店長(てんちょう)|manager]は[匂(にお)い|smell]をかいで、すぐに[背中(せなか)|back]を[向(む)けた|turned]。',
    '[閉店(へいてん)|closing time]の[後(あと)|after]、[変(へん)な|strange][音(おと)|sound]がした。[見(み)る|look]と、[店長(てんちょう)|manager]がお[金(かね)|money]の[箱(はこ)|box]に[無理(むり)やり|by force][体(からだ)|body]を[入(い)れて|put in]、[満足(まんぞく)|satisfied]そうに[寝(ね)ていた|was asleep]。',
  ],
  questions: [
    q('[店長(てんちょう)|manager]は、[新(あたら)しい|new]ベッドをどう[思(おも)いました|thought]か。', '[気(き)に][入(い)らなかった]', ['とても[喜(よろこ)んだ]', '[怖(こわ)がった]', '[食(た)べよう]とした'], 'The cat turned its back on the bed: it did not like it.'),
    q('[店長(てんちょう)|manager]は、どこで[寝(ね)ていました|was sleeping]か。', 'お[金(かね)]の[箱(はこ)]の[中(なか)]', ['[高(たか)い]ベッドの[上(うえ)]', '[本棚(ほんだな)]の[上(うえ)]', '[店(みせ)]の[外(そと)]'], 'It had squeezed itself into the cash box.'),
  ] } };

export const FEELINGS = { words: [
  w('[涙(なみだ)]', 'tears', '[映画(えいが)|film]の[最後(さいご)|ending]で、*[涙(なみだ)]が[止(と)まらなかった|would not stop]。', "At the end of the film, I couldn't stop crying.", 'なまだ,なだみ,あせ', 'tear'),
  w('[笑顔(えがお)]', 'smile', '[彼女(かのじょ)|she]の*[笑顔(えがお)]を[見(み)る|see]と、[元気(げんき)|energy]が[出(で)る|come out]。', 'Seeing her smile cheers me up.', 'えかお,えがう,しょうがん', 'smile'),
  w('[照(て)れる]', 'to feel bashful', '[褒(ほ)められて|be praised]、[彼(かれ)|he]は[少(すこ)し|a little]*[照(て)れて]いた。', 'He was a little bashful at being praised.', 'しれて,はれて,たれて'),
  w('[切(せつ)ない]', 'bittersweet, heart-rending', '[別(わか)れ|parting]の[場面(ばめん)|scene]がとても*[切(せつ)ない]。', 'The parting scene is heart-rending.', 'きりない,きたない,はかない'),
  w('[悔(くや)しい]', 'frustrated (at losing)', '[一点差(いってんさ)|by one point]で[負(ま)けて|lose]、[本当(ほんとう)に|really]*[悔(くや)しい]。', 'Losing by one point is really frustrating.', 'くわしい,くるしい,かいしい'),
  w('[懐(なつ)かしい]', 'nostalgic', 'この[曲(きょく)|tune]を[聞(き)く|hear]と、[子供(こども)|child]の[頃(ころ)|time]が*[懐(なつ)かしい]。', 'Hearing this tune makes me nostalgic for my childhood.', 'なづかしい,はずかしい,むずかしい'),
  w('[緊張(きんちょう)]', 'nervousness, tension', '[初(はじ)めて|first time]の[発表(はっぴょう)|presentation]で、とても*[緊張(きんちょう)]した。', 'I was very nervous at my first presentation.', 'きんちょ,けんちょう,きんちゅう'),
  w('[安心(あんしん)]', 'relief', '[無事(ぶじ)|safe]だと[聞(き)いて|hear]、*[安心(あんしん)]した。', 'I was relieved to hear they were safe.', 'あんし,やすしん,あんぜん'),
  w('[焦(あせ)る]', 'to feel rushed, panic', '[時間(じかん)|time]がなくて*[焦(あせ)って]しまった。', 'I panicked because there was no time.', 'こげって,さわって,あさって'),
  w('[感動(かんどう)]', 'being deeply moved', '[小(ちい)さな|small][親切(しんせつ)|kindness]に*[感動(かんどう)]した。', 'I was moved by a small act of kindness.', 'かんとう,かどう,がんどう'),
  w('[憧(あこが)れる]', 'to admire, long to be like', '[強(つよ)くて|strong][優(やさ)しい|kind][主人公(しゅじんこう)|main character]に*[憧(あこが)れて]いる。', 'I look up to the strong, kind hero.', 'うかれて,あごかれて,たそがれて'),
  w('[落(お)ち込(こ)む]', 'to feel down', '[失敗(しっぱい)|failure]して、[一日中(いちにちじゅう)|all day]*[落(お)ち込(こ)んで]いた。', 'I made a mistake and felt down all day.', 'おちとんで,らくこんで,おちくんで'),
], story: {
  type: 'story', art: 'feelings', title: '[渡(わた)せなかった|could not hand over][手紙(てがみ)|letter]',
  paragraphs: [
    '[卒業式(そつぎょうしき)|graduation]の[日(ひ)|day]、[私(わたし)|I]は[先輩(せんぱい)|older student]に[手紙(てがみ)|letter]を[渡(わた)す|hand over]つもりだった。でも、[緊張(きんちょう)|nervous]して[声(こえ)|voice]が[出(で)なかった|did not come out]。',
    '[帰(かえ)り道(みち)|on the way home]、[悔(くや)しくて|frustrated][涙(なみだ)|tears]が[出(で)た|came out]。その[時(とき)|moment]、[後(うし)ろ|behind]から[先輩(せんぱい)|older student]が[走(はし)って|run]きた。「これ、[落(お)とした|dropped]よ。」[手(て)|hand]には、[私(わたし)|I]の[手紙(てがみ)|letter]があった。',
    '「[中(なか)|inside]はまだ[読(よ)んで|read]いない。でも、[僕(ぼく)|I]の[名前(なまえ)|name]が[書(か)いて|written]あったから。」[先輩(せんぱい)|older student]は[照(て)れながら|bashfully][言(い)った|said]。「[読(よ)んで|read]もいい？」',
  ],
  questions: [
    q('[私(わたし)|I]は、どうして[泣(な)きました|cried]か。', '[手紙(てがみ)]を[渡(わた)せなかった]から', ['[先輩(せんぱい)]に[怒(おこ)られた]から', '[卒業(そつぎょう)]できなかったから', '[道(みち)]に[迷(まよ)った]から'], 'They were upset at not managing to hand over the letter.'),
    q('[先輩(せんぱい)|older student]は、どうして[手紙(てがみ)|letter]を[持(も)っていました|had]か。', '[私(わたし)]が[落(お)とした]から', ['[私(わたし)]が[渡(わた)した]から', '[自分(じぶん)]で[書(か)いた]から', '[友達(ともだち)]に[頼(たの)まれた]から'], 'The narrator had dropped it without noticing.'),
  ] } };
