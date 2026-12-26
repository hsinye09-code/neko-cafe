// Lessons for a trip around Kyushu: food, nature, hiking and shopping.
// Facts checked December 2026: Takachiho boats are booked online; tax is refunded at the airport since November 2026.
import { pack, tale } from '../pack.js';

export const FUKUOKA = { words: pack(`
屋台(やたい) ; food stall ; 川(かわ)の近(ちか)くに*[屋台(やたい)]が並(なら)んでいる。 ; Food stalls are lined up near the river. ; やだい,おくだい,やたえ ; stall
明太子(めんたいこ) ; spicy cod roe ; 白(しろ)いご飯(はん)に*[明太子(めんたいこ)]をのせた。 ; I put spicy cod roe on white rice. ; めいたいこ,めんだいこ,みんたいし ; roe
豚骨(とんこつ) ; pork bone (broth) ; *[豚骨(とんこつ)]スープは白(しろ)くて[濃(こ)い|rich, strong]。 ; Pork bone soup is white and rich. ; とんほね,どんこつ,ぶたこつ ; tonkotsu
替(か)え玉(だま) ; extra helping of noodles ; すみません、*[替(か)え玉(だま)]をお願(ねが)いします！ ; Excuse me, extra noodles, please! ; かわりだま,かえぎょく,たいだま
麺(めん) ; noodles ; *[麺(めん)]の固(かた)さはどうしますか。 ; How firm would you like your noodles? ; むぎ,べん,まん
博多(はかた) ; Hakata (central Fukuoka) ; *[博多(はかた)]駅(えき)で荷物(にもつ)を預(あず)けた。 ; I left my luggage at Hakata Station. ; ひろた,はくた,はかだ
地下鉄(ちかてつ) ; subway ; 空港(くうこう)から*[地下鉄(ちかてつ)]に乗(の)った。 ; I took the subway from the airport. ; じかてつ,ちげてつ,ちかでつ ; train
行列(ぎょうれつ) ; queue ; 人気(にんき)の店(みせ)に*[行列(ぎょうれつ)]ができた。 ; A queue formed at the popular shop. ; こうれつ,ぎょれつ,ぎょうれい
名物(めいぶつ) ; local speciality ; もつ鍋(なべ)は福岡(ふくおか)の*[名物(めいぶつ)]だ。 ; Offal hotpot is a Fukuoka speciality. ; めいもつ,みょうぶつ,なもの ; hotpot
席(せき) ; seat ; *[席(せき)]は空(あ)いていますか。 ; Is there a free seat? ; ぜき,さき,しき
乾杯(かんぱい) ; cheers, a toast ; 隣(となり)の人(ひと)と*[乾杯(かんぱい)]した。 ; I raised a glass with the person next to me. ; かんはい,かんばい,かんぱ ; cider
温(あたた)かい ; warm ; 寒(さむ)い夜(よる)は、*[温(あたた)かい]スープがいい。 ; On a cold night, warm soup is best. ; あつかい,おんかい,あかたかい
`), story: tale('night | stall lantern | childe,zhongli | Two cats at a food stall at night', '屋台(やたい)の夜(よる)', [
  '夜(よる)の福岡(ふくおか)で、二人(ふたり)は小(ちい)さな屋台(やたい)に入(はい)った。席(せき)は八(やっ)つだけ。隣(となり)の人(ひと)と[肩(かた)|shoulder]が[触(ふ)れる|touch]ほど近(ちか)い。',
  '「豚骨(とんこつ)ラーメンを二(ふた)つ！」と公子(こうし)が言(い)った。先生(せんせい)はゆっくりスープを飲(の)んで、「[見事(みごと)|splendid]だ」と笑(わら)った。すぐに替(か)え玉(だま)も頼(たの)んだ。',
  '帰(かえ)る前(まえ)に、店(みせ)の人(ひと)がみんなに言(い)った。「また来(き)てね！」知(し)らない人(ひと)たちと、最後(さいご)にもう一度(いちど)乾杯(かんぱい)した。',
], [
  ['屋台(やたい)はどんな所(ところ)でしたか。', 'Small, with only eight seats', 'Large and quiet', 'Closed for the night', 'On top of a building', 'There were only eight seats, so everyone sat close together.'],
  ['先生(せんせい)は何(なに)を追加(ついか)しましたか。', '替(か)え玉(だま)', '明太子(めんたいこ)', 'お茶(ちゃ)', 'ご飯(はん)', 'He ordered an extra helping of noodles.'],
  ['最後(さいご)に何(なに)をしましたか。', 'They raised a glass with strangers', 'They forgot to pay', 'They washed the dishes', 'They missed the train', 'They toasted once more with people they had only just met.'],
], ['屋台(やたい)の提灯(ちょうちん)', 'Lantern from the food stall', 'lantern']) };

export const YAME = { words: pack(`
茶畑(ちゃばたけ) ; tea field ; 山(やま)いっぱいに*[茶畑(ちゃばたけ)]が広(ひろ)がる。 ; Tea fields spread over the whole hillside. ; ちゃはた,さばたけ,ちゃばたき ; teafield
新茶(しんちゃ) ; first tea of the year ; 五月(ごがつ)の*[新茶(しんちゃ)]は香(かお)りがいい。 ; The new tea in May smells wonderful. ; にいちゃ,しんさ,しっちゃ ; tealeaf
玉露(ぎょくろ) ; gyokuro, fine shaded green tea ; *[玉露(ぎょくろ)]は、とても甘(あま)いお茶(ちゃ)だ。 ; Gyokuro is a very sweet tea. ; たまつゆ,ぎょくつゆ,ぎょうろ ; yunomi
八女(やめ) ; Yame (tea town in Fukuoka) ; *[八女(やめ)]は、お茶(ちゃ)で有名(ゆうめい)な町(まち)だ。 ; Yame is a town famous for tea. ; はちじょ,やおんな,はちめ
農家(のうか) ; farmer, farming family ; お茶(ちゃ)*[農家(のうか)]の人(ひと)に話(はなし)を聞(き)いた。 ; I talked with a tea farmer. ; のうけ,のうや,のか
育(そだ)てる ; to grow, raise ; この木(き)は三十年(さんじゅうねん)*[育(そだ)てた]ものだ。 ; This tree has been tended for thirty years. ; いくてた,そたてた,くわだてた ; sprout
摘(つ)む ; to pick (leaves, flowers) ; 若(わか)い葉(は)だけを手(て)で*[摘(つ)みます]。 ; We pick only the young leaves by hand. ; てきみます,つかみます,つつみます
葉(は) ; leaf ; お茶(ちゃ)の*[葉(は)]にお湯(ゆ)を入(い)れる。 ; Pour hot water on the tea leaves. ; き,ほ,ひ ; leaf
淹(い)れ方(かた) ; way of brewing ; おいしい*[淹(い)れ方(かた)]を教(おし)えてください。 ; Please show me how to brew it well. ; ぬれかた,いれほう,われかた ; kyusu
渋(しぶ)い ; bitter, astringent ; 熱(あつ)すぎると、お茶(ちゃ)が*[渋(しぶ)く]なる。 ; If the water is too hot, the tea turns bitter. ; にがく,しふく,じゅうく
試飲(しいん) ; tasting (a drink) ; 三種類(さんしゅるい)のお茶(ちゃ)を*[試飲(しいん)]した。 ; I tasted three kinds of tea. ; しのみ,しんいん,ためいん
展望所(てんぼうしょ) ; viewpoint ; *[展望所(てんぼうしょ)]から海(うみ)まで見(み)えた。 ; From the viewpoint I could see all the way to the sea. ; てんぼしょ,てんもうしょ,てんぼうところ ; mountain
`), story: tale('day | teafield kyusu | neuvillette | A cat tasting tea beside green tea fields', '一番(いちばん)[静(しず)かな]お茶(ちゃ)', [
  '八女(やめ)の山(やま)の上(うえ)に、小(ちい)さな茶(ちゃ)の店(みせ)があった。審判官(しんぱんかん)は「水(みず)がいい場所(ばしょ)だ」と言(い)って、中(なか)に入(はい)った。',
  '農家(のうか)のおばあさんが、玉露(ぎょくろ)を淹(い)れてくれた。「お湯(ゆ)は[冷(さ)まして|let it cool]からね。熱(あつ)いと渋(しぶ)くなるの。」小(ちい)さな[器(うつわ)|cup, bowl]に、[数滴(すうてき)|a few drops]だけ。',
  '一口(ひとくち)飲(の)んで、彼(かれ)は長(なが)い間(あいだ)[黙(だま)って|say nothing]いた。外(そと)では、茶畑(ちゃばたけ)が風(かぜ)に揺(ゆ)れていた。「…この町(まち)の水(みず)は、[幸(しあわ)せ|happy]だな。」',
], [
  ['おばあさんは、なぜお湯(ゆ)を冷(さ)ましましたか。', 'Hot water makes the tea bitter', 'The cup was too thin', 'The guest was a child', 'There was no fire', 'Water that is too hot makes gyokuro bitter.'],
  ['お茶(ちゃ)はどのくらいありましたか。', 'Only a few drops', 'A large pot', 'Two full cups', 'None was left', 'Gyokuro is served in tiny amounts, here only a few drops.'],
], ['八女(やめ)の急須(きゅうす)', 'Teapot from Yame', 'kyusu']) };

export const KUMAMOTO = { words: pack(`
城(しろ) ; castle ; 夜(よる)の*[城(しろ)]は、とてもきれいだ。 ; The castle is beautiful at night. ; しら,くら,ひろ ; castle
石垣(いしがき) ; stone wall ; *[石垣(いしがき)]の上(うえ)は、登(のぼ)れません。 ; You cannot climb on the stone wall. ; いしかけ,せきがき,いわがき ; rock
地震(じしん) ; earthquake ; 城(しろ)は大(おお)きな*[地震(じしん)]で[壊(こわ)れた|was damaged]。 ; The castle was damaged in a big earthquake. ; ちしん,じっしん,ちじん
修理(しゅうり) ; repair ; *[修理(しゅうり)]は、まだ続(つづ)いている。 ; The repairs are still going on. ; しゅうい,しゅうりょ,すうり
阿蘇(あそ) ; Aso (volcano area) ; 明日(あした)は車(くるま)で*[阿蘇(あそ)]へ行(い)く。 ; Tomorrow we drive to Aso. ; あす,あっそ,おそ ; volcano
草原(そうげん) ; grassland ; 広(ひろ)い*[草原(そうげん)]に馬(うま)がいた。 ; There were horses on the wide grassland. ; くさげん,そうばら,そうけん
馬刺(ばさ)し ; raw horse meat ; 初(はじ)めて*[馬刺(ばさ)し]を食(た)べてみた。 ; I tried raw horse meat for the first time. ; うまさし,まさし,ばざし ; horsemeat
新鮮(しんせん) ; fresh ; この店(みせ)の魚(さかな)は*[新鮮(しんせん)]だ。 ; The fish at this shop is fresh. ; しんぜん,しっせん,しんさん ; fish
辛子(からし) ; Japanese mustard ; *[辛子(からし)]が鼻(はな)に来(き)た！ ; The mustard went right up my nose! ; つらし,がらし,しんし
団子(だんご) ; dumpling (often sweet) ; 芋(いも)の入(はい)った*[団子(だんご)]を買(か)った。 ; I bought dumplings with sweet potato inside. ; だんこ,たんご,だんし ; dango
火口(かこう) ; crater ; 今日(きょう)は*[火口(かこう)]に近(ちか)づけない。 ; We cannot go near the crater today. ; ひこう,かごう,かっこう
車窓(しゃそう) ; train or car window (view) ; *[車窓(しゃそう)]から山(やま)が見(み)えた。 ; I could see mountains from the train window. ; くるままど,しゃまど,しゃぞう ; train
`), story: tale('day | castle | alhaitham,kaveh | Two cats in front of a black and white castle', '直(なお)す人(ひと)の城(しろ)', [
  '熊本城(くまもとじょう)の前(まえ)で、建築家(けんちくか)は[動(うご)かなく|not moving]なった。「この石垣(いしがき)を見(み)ろよ！美(うつく)しい！」書記官(しょきかん)は本(ほん)から顔(かお)を上(あ)げた。',
  '城(しろ)は2016年(ねん)の地震(じしん)で壊(こわ)れた。今(いま)も修理(しゅうり)が続(つづ)いている。[落(お)ちた|fallen]石(いし)には、一(ひと)つ一(ひと)つ番号(ばんごう)が[付(つ)いて|attached]いる。',
  '「全部(ぜんぶ)、元(もと)の場所(ばしょ)に戻(もど)すんだ」と建築家(けんちくか)は言(い)った。目(め)が少(すこ)し赤(あか)い。書記官(しょきかん)は静(しず)かに団子(だんご)を[差(さ)し出(だ)した|held out]。「食(た)べろ。長(なが)い[仕事(しごと)|work]だ。」',
], [
  ['石(いし)に付(つ)いている物(もの)は何(なに)ですか。', '番号(ばんごう)', '名前(なまえ)', '写真(しゃしん)', '花(はな)', 'Each fallen stone has a number, so it can go back where it was.'],
  ['書記官(しょきかん)は何(なに)をしましたか。', 'Offered a dumpling', 'Went home first', 'Repaired the wall', 'Took a photo', 'He quietly held out a dumpling and told him to eat.'],
], ['小(ちい)さな熊本城(くまもとじょう)', 'A tiny Kumamoto Castle', 'castle']) };

export const TAKACHIHO = { words: pack(`
滝(たき) ; waterfall ; *[滝(たき)]の音(おと)が遠(とお)くから聞(き)こえる。 ; I can hear the waterfall from far away. ; だき,たけ,りゅう ; waterfall
峡谷(きょうこく) ; gorge ; 深(ふか)い*[峡谷(きょうこく)]の下(した)を川(かわ)が流(なが)れる。 ; A river flows at the bottom of the deep gorge. ; きょうたに,こうこく,きょこく
神話(しんわ) ; myth ; ここは*[神話(しんわ)]の町(まち)だ。 ; This is a town of myths. ; かみばなし,じんわ,しんは
洞窟(どうくつ) ; cave ; 神様(かみさま)が*[洞窟(どうくつ)]に隠(かく)れた。 ; The god hid in a cave. ; とうくつ,どうぐつ,どくつ
漕(こ)ぐ ; to row, pedal ; 二人(ふたり)でボートを*[漕(こ)いだ]。 ; The two of us rowed the boat. ; そいだ,かいだ,ついだ ; boat
借(か)りる ; to rent, borrow ; 三十分(さんじゅっぷん)だけボートを*[借(か)りた]。 ; We rented a boat for just thirty minutes. ; しゃりた,かした,かありた ; ticket
事前(じぜん) ; in advance ; *[事前(じぜん)]にネットで予約(よやく)してください。 ; Please book online in advance. ; ことまえ,しぜん,じまえ ; phone
中止(ちゅうし) ; cancelled, called off ; 雨(あめ)でボートは*[中止(ちゅうし)]になった。 ; The boats were cancelled because of rain. ; なかどめ,ちゅし,じゅうし ; raincoat
遊歩道(ゆうほどう) ; walking path ; 川(かわ)に沿(そ)って*[遊歩道(ゆうほどう)]がある。 ; There is a walking path along the river. ; ゆうふどう,あそほどう,ゆほどう ; footprints
神楽(かぐら) ; sacred shrine dance ; 夜(よる)、神社(じんじゃ)で*[神楽(かぐら)]を見(み)た。 ; At night we watched sacred dance at the shrine. ; しんがく,かみらく,かくら
霧(きり) ; mist, fog ; 朝(あさ)は*[霧(きり)]が出(で)やすい。 ; Mist forms easily in the morning. ; ぎり,くり,けむり ; cloud
救命胴衣(きゅうめいどうい) ; life jacket ; *[救命胴衣(きゅうめいどうい)]を着(き)てください。 ; Please put on a life jacket. ; きゅうめいとうい,くめいどうい,きゅうみょうどうい
`), story: tale('forest | waterfall boat | furina,neuvillette | Two cats in a rowing boat under a waterfall', '隠(かく)れた太陽(たいよう)', [
  '昔(むかし)、太陽(たいよう)の神様(かみさま)が怒(おこ)って、洞窟(どうくつ)に隠(かく)れた。[世界(せかい)|world]は真(ま)っ暗(くら)になった。これは高千穂(たかちほ)の神話(しんわ)だ。',
  '「それで、どうしたの？」と女優(じょゆう)がボートの上(うえ)で聞(き)いた。「外(そと)で神(かみ)たちが[踊(おど)って|dance]、大(おお)きな声(こえ)で笑(わら)った。太陽(たいよう)は気(き)になって、少(すこ)し[扉(とびら)|door]を開(あ)けた。」',
  '「つまり、世界(せかい)を[救(すく)った|saved]のは舞台(ぶたい)だね！」彼女(かのじょ)は立(た)ち上(あ)がった。ボートが大(おお)きく揺(ゆ)れて、二人(ふたり)に滝(たき)の水(みず)がかかった。「…座(すわ)って漕(こ)ぎなさい。」',
], [
  ['太陽(たいよう)の神様(かみさま)は、どこに隠(かく)れましたか。', '洞窟(どうくつ)', '川(かわ)', '舟(ふね)', '町(まち)', 'The sun hid in a cave, and the world went dark.'],
  ['なぜ扉(とびら)を開(あ)けましたか。', 'The laughter outside made her curious', 'She was hungry', 'The door was broken', 'It began to rain', 'She heard the gods dancing and laughing, and wanted to know why.'],
  ['ボートが揺(ゆ)れたのは、なぜですか。', 'Furina stood up', 'A fish jumped', 'The wind was strong', 'They hit a rock', 'She stood up in excitement, and they both got wet.'],
], ['高千穂(たかちほ)の滝(たき)', 'Takachiho waterfall in miniature', 'waterfall']) };

export const BEPPU = { words: pack(`
地獄(じごく) ; hell, a boiling hot spring in Beppu ; 青(あお)い*[地獄(じごく)]は海(うみ)のようだ。 ; The blue "hell" looks like the sea. ; ちごく,じこく,ちこく ; oni
湯気(ゆげ) ; steam ; 町(まち)のあちこちから*[湯気(ゆげ)]が出(で)ている。 ; Steam rises all over the town. ; ゆき,とうき,ゆけ ; onsen
蒸(む)す ; to steam ; 野菜(やさい)を温泉(おんせん)の湯気(ゆげ)で*[蒸(む)します]。 ; We steam the vegetables over the hot spring. ; むきます,じょうします,ふします ; steambasket
砂湯(すなゆ) ; hot sand bath ; *[砂湯(すなゆ)]は重(おも)くて温(あたた)かい。 ; The sand bath is heavy and warm. ; さゆ,すなとう,ずなゆ ; beach
源泉(げんせん) ; source of a hot spring ; 別府(べっぷ)には*[源泉(げんせん)]がたくさんある。 ; Beppu has many hot spring sources. ; げんぜん,がんせん,みなせん
足湯(あしゆ) ; foot bath ; 歩(ある)いて疲(つか)れたので、*[足湯(あしゆ)]に入(はい)った。 ; I was tired from walking, so I used a foot bath. ; そくとう,あしとう,あじゆ
効能(こうのう) ; health benefit ; この湯(ゆ)の*[効能(こうのう)]は何(なん)ですか。 ; What is this hot spring good for? ; きくのう,こうの,ごうのう ; medicine
肌(はだ) ; skin ; お湯(ゆ)で*[肌(はだ)]がつるつるになった。 ; The water made my skin smooth. ; はた,かわ,あだ
鶏肉(とりにく) ; chicken ; *[鶏肉(とりにく)]の天(てん)ぷらが有名(ゆうめい)だ。 ; The chicken tempura is famous. ; けいにぐ,とにく,どりにく ; friedchicken
脱衣所(だついじょ) ; changing room ; *[脱衣所(だついじょ)]で靴下(くつした)を脱(ぬ)いだ。 ; I took my socks off in the changing room. ; だっいしょ,だついところ,ぬぎいじょ ; socks
入浴(にゅうよく) ; bathing ; *[入浴(にゅうよく)]の前(まえ)に水(みず)を飲(の)む。 ; Drink water before bathing. ; にゅうよう,にゅよく,いりよく ; bath
硫黄(いおう) ; sulphur ; *[硫黄(いおう)]の匂(にお)いがする。 ; It smells of sulphur. ; りゅうおう,りゅうこう,いおん
`), story: tale('day | steambasket cloud | hutao,cyno | Two cats waiting beside a steaming basket', '地獄(じごく)へようこそ', [
  '「地獄(じごく)へようこそ！」葬儀屋(そうぎや)さんは、とても[嬉(うれ)しそう|looks happy]だ。「ただの温泉(おんせん)だ」と風紀官(ふうきかん)は答(こた)えた。赤(あか)い池(いけ)から湯気(ゆげ)が上(あ)がっている。',
  '二人(ふたり)は卵(たまご)と野菜(やさい)を[籠(かご)|basket]に入(い)れて、蒸(む)した。十分(じゅっぷん)待(ま)つ間(あいだ)、彼(かれ)は[真面目(まじめ)な|serious]顔(かお)で言(い)った。「地獄(じごく)で[過(す)ごす|spend time]と、すごく[満足(まんぞく)|satisfied]だ。」',
  '長(なが)い[沈黙(ちんもく)|silence]。「…じごく、すごく。[説明(せつめい)|explanation]しようか？」「ううん、大丈夫(だいじょうぶ)！」彼女(かのじょ)は笑(わら)いながら、熱(あつ)い卵(たまご)を渡(わた)した。',
], [
  ['二人(ふたり)は何(なに)を蒸(む)しましたか。', '卵(たまご)と野菜(やさい)', '魚(さかな)と肉(にく)', 'お茶(ちゃ)とお菓子(かし)', '米(こめ)とパン', 'They steamed eggs and vegetables over the hot spring.'],
  ['風紀官(ふうきかん)は何(なに)を言(い)いましたか。', 'A pun on "jigoku" and "sugoku"', 'A warning about the heat', 'A sad poem', 'The way to the station', 'Jigoku (hell) and sugoku (very) sound alike. He offered to explain it.'],
], ['地獄(じごく)の鬼(おに)さん', 'A friendly ogre from Beppu', 'oni']) };

export const KAGOSHIMA = { words: pack(`
火山(かざん) ; volcano ; 桜島(さくらじま)は[今(いま)も|even now]*[火山(かざん)]だ。 ; Sakurajima is still an active volcano. ; ひやま,がざん,かさん ; volcano
火山灰(かざんばい) ; volcanic ash ; 車(くるま)に*[火山灰(かざんばい)]が積(つ)もった。 ; Volcanic ash settled on the car. ; ひやまばい,かざんべい,ほざんばい
噴火(ふんか) ; eruption ; 小(ちい)さな*[噴火(ふんか)]は珍(めずら)しくない。 ; Small eruptions are not unusual. ; ふんひ,ぶんか,ふか
船(ふね) ; ship ; *[船(ふね)]で十五分(じゅうごふん)、島(しま)に着(つ)いた。 ; Fifteen minutes by ship, and we reached the island. ; ふな,ふめ,ぶね ; boat
島(しま) ; island ; *[島(しま)]を一周(いっしゅう)するバスに乗(の)る。 ; Take the bus that goes round the island. ; じま,すま,しき ; bus
黒豚(くろぶた) ; Kagoshima black pork ; *[黒豚(くろぶた)]のしゃぶしゃぶを注文(ちゅうもん)した。 ; I ordered black pork shabu-shabu. ; こくとん,くろふた,くろとん ; pig
薩摩芋(さつまいも) ; sweet potato ; 焼(や)いた*[薩摩芋(さつまいも)]は蜜(みつ)のように甘(あま)い。 ; A baked sweet potato is as sweet as syrup. ; さつまうい,さつもいも,さまいも ; potato
焼酎(しょうちゅう) ; shochu, distilled spirit ; 芋(いも)の*[焼酎(しょうちゅう)]は香(かお)りが強(つよ)い。 ; Sweet potato shochu has a strong aroma. ; やきちゅう,しょちゅう,しょうちゅ
練乳(れんにゅう) ; condensed milk ; かき氷(ごおり)に*[練乳(れんにゅう)]をかける。 ; Pour condensed milk over the shaved ice. ; ねりちち,れんにゅ,りんにゅう ; shavedice
白熊(しろくま) ; polar bear, Kagoshima shaved ice ; *[白熊(しろくま)]は、一人(ひとり)では多(おお)すぎる。 ; A "polar bear" is too much for one person. ; はくくま,しろぐま,しらくま ; bear
景色(けしき) ; scenery ; 海(うみ)と山(やま)の*[景色(けしき)]が最高(さいこう)だ。 ; The view of sea and mountain is the best. ; けいじき,けしょく,かげいろ
溶岩(ようがん) ; lava rock ; *[溶岩(ようがん)]の道(みち)を歩(ある)いた。 ; We walked along a path of lava rock. ; とけいわ,ようかん,よがん ; rock
`), story: tale('sea | volcano shavedice | sigewinne,wriothesley | Two cats sharing shaved ice in front of a volcano', '白(しろ)い熊(くま)と黒(くろ)い灰(はい)', [
  '「白熊(しろくま)を一(ひと)つください」と看護師長(かんごしちょう)が言(い)った。公爵(こうしゃく)は少(すこ)し[驚(おどろ)いた|was surprised]。「[熊(くま)|bear]を…食(た)べるのか？」',
  '来(き)たのは、大(おお)きなかき氷(ごおり)だった。練乳(れんにゅう)がたっぷり、果物(くだもの)で熊(くま)の顔(かお)ができている。「[可愛(かわい)くて|cute]食(た)べられませんね」と言(い)いながら、彼女(かのじょ)はもう[耳(みみ)|ear]を食(た)べていた。',
  'その時(とき)、窓(まど)の向(む)こうで桜島(さくらじま)が小(ちい)さく噴火(ふんか)した。店(みせ)の人(ひと)は「いつものことです」と笑(わら)って、[洗濯物(せんたくもの)|laundry]を中(なか)に入(い)れた。',
], [
  ['「白熊(しろくま)」は何(なん)でしたか。', 'Shaved ice', 'A toy bear', 'A kind of fish', 'The name of the ship', 'Shirokuma means polar bear, but in Kagoshima it is also a shaved ice dessert.'],
  ['店(みせ)の人(ひと)は、噴火(ふんか)を見(み)てどうしましたか。', 'Smiled and brought in the laundry', 'Closed the shop and ran', 'Called the police', 'Started to cry', 'Small eruptions are normal there, so they just saved the laundry from the ash.'],
], ['白熊(しろくま)のかき氷(ごおり)', 'Polar bear shaved ice', 'shavedice']) };

export const HIKING = { words: pack(`
登山(とざん) ; mountain climbing ; 朝(あさ)早(はや)く*[登山(とざん)]を始(はじ)めた。 ; We started the climb early in the morning. ; とうさん,のぼやま,どざん ; mountain
登山口(とざんぐち) ; trailhead ; *[登山口(とざんぐち)]までバスで行(い)ける。 ; You can get to the trailhead by bus. ; とざんこう,とうざんくち,どざんぐち ; signpost
頂上(ちょうじょう) ; summit ; *[頂上(ちょうじょう)]でおにぎりを食(た)べた。 ; We ate rice balls at the summit. ; ちょうじょ,てんじょう,ていじょう ; onigiri
山道(やまみち) ; mountain path ; *[山道(やまみち)]は石(いし)が多(おお)くて滑(すべ)りやすい。 ; The mountain path is rocky and slippery. ; やまどう,さんみち,やまとう ; boots
坂(さか) ; slope, hill ; この*[坂(さか)]を上(のぼ)れば、海(うみ)が見(み)える。 ; If you go up this slope, you can see the sea. ; はん,ざか,さが
地図(ちず) ; map ; *[地図(ちず)]では、あと一(いち)キロだ。 ; On the map, it is one more kilometre. ; じず,ちと,ちづく ; map
天気予報(てんきよほう) ; weather forecast ; 出(で)かける前(まえ)に*[天気予報(てんきよほう)]を見(み)る。 ; Check the weather forecast before you set out. ; てんきようほう,てんけよほう,てんきよほ ; sun
湿原(しつげん) ; marsh, wetland ; *[湿原(しつげん)]には木(き)の道(みち)がある。 ; There is a wooden path across the marsh. ; しめげん,しつばら,しっけん
紅葉(こうよう) ; autumn colours ; 十月(じゅうがつ)の終(お)わりは*[紅葉(こうよう)]がきれいだ。 ; The autumn colours are beautiful in late October. ; べにば,こよう,くれは ; leaf
休憩(きゅうけい) ; break, rest ; あの木(き)の下(した)で*[休憩(きゅうけい)]しよう。 ; Let's take a break under that tree. ; きゅけい,やすけい,きゅうげい
水筒(すいとう) ; water flask ; *[水筒(すいとう)]の水(みず)がなくなった。 ; My water flask is empty. ; みずづつ,すいど,すっとう ; juice
危険(きけん) ; danger ; この先(さき)は*[危険(きけん)]です。 ; Danger ahead. ; あぶけん,ぎけん,きっけん
迷(まよ)う ; to get lost ; 道(みち)に*[迷(まよ)った]ら、戻(もど)りましょう。 ; If you lose your way, go back. ; まいった,めいった,さよった ; compass
下(くだ)り ; descent, going down ; *[下(くだ)り]のほうが、足(あし)が疲(つか)れる。 ; Going down is harder on your legs. ; したり,さがり,おりり
`), story: tale('day | mountain signpost | tighnari,collei | Two cats at a signpost below a mountain', '山(やま)の一番(いちばん)いい所(ところ)', [
  '「地図(ちず)、水筒(すいとう)、[雨具(あまぐ)|rain gear]。全部(ぜんぶ)あるね」と隊長(たいちょう)が言(い)った。[見習(みなら)い|trainee]は大(おお)きくうなずいた。今日(きょう)は、九州(きゅうしゅう)の山(やま)に登(のぼ)る。',
  '山道(やまみち)の途中(とちゅう)で、急(きゅう)に霧(きり)が出(で)た。頂上(ちょうじょう)は、もう見(み)えない。「あと少(すこ)しなのに…」と彼女(かのじょ)は下(した)を向(む)いた。「戻(もど)ろう。山(やま)は[逃(に)げない|will not run away]よ。」',
  '下(くだ)りの道(みち)で、霧(きり)の中(なか)に小(ちい)さな[青(あお)い|blue]花(はな)を見(み)つけた。「頂上(ちょうじょう)まで行(い)ったら、[気(き)づかなかった|would not have noticed]ね。」二人(ふたり)はそこで休憩(きゅうけい)して、おにぎりを食(た)べた。',
], [
  ['なぜ頂上(ちょうじょう)に行(い)きませんでしたか。', '霧(きり)が出(で)たから', '水(みず)がなかったから', '足(あし)が痛(いた)かったから', '夜(よる)だったから', 'Mist came in, so they turned back safely.'],
  ['帰(かえ)り道(みち)で何(なに)を見(み)つけましたか。', 'A small blue flower', 'A lost map', 'Another hiker', 'A hot spring', 'They found a little blue flower they would otherwise have missed.'],
], ['山(やま)の道(みち)しるべ', 'Signpost from the mountain', 'signpost']) };

export const FOODSHOP = { words: pack(`
お土産(みやげ) ; souvenir, gift from a trip ; 会社(かいしゃ)の人(ひと)に*[お土産(みやげ)]を買(か)う。 ; I buy souvenirs for people at work. ; おみやけ,おどさん,おとさん ; shopbag
賞味期限(しょうみきげん) ; best-before date ; *[賞味期限(しょうみきげん)]は来週(らいしゅう)までです。 ; It is best before next week. ; しょみきげん,しょうみごげん,しょうあじきげん ; sticker
個包装(こほうそう) ; individually wrapped ; *[個包装(こほうそう)]だから、配(くば)りやすい。 ; It is individually wrapped, so it is easy to share out. ; こぼそう,かほうそう,こつつみそう ; candy
限定(げんてい) ; limited edition ; これは九州(きゅうしゅう)*[限定(げんてい)]の味(あじ)です。 ; This flavour is sold only in Kyushu. ; げんじょう,かんてい,げんで ; snack
試食(ししょく) ; free sample, tasting ; *[試食(ししょく)]してもいいですか。 ; May I try a sample? ; しいしょく,ためしょく,じしょく
保冷剤(ほれいざい) ; ice pack ; *[保冷剤(ほれいざい)]を入(い)れてください。 ; Please put in an ice pack. ; ほうれいざい,ほれざい,ほれいさい ; ice
袋(ふくろ) ; bag ; *[袋(ふくろ)]は一枚(いちまい)五円(ごえん)です。 ; A bag costs five yen. ; ぶくろ,ふころ,ふくら
売(う)り場(ば) ; sales floor, counter ; お菓子(かし)*[売(う)り場(ば)]は地下(ちか)です。 ; The sweets counter is in the basement. ; うりじょう,ばいりば,かりば ; stall
贈(おく)り物(もの) ; gift ; *[贈(おく)り物(もの)]用(よう)に包(つつ)んでください。 ; Please wrap it as a gift. ; ぞうりもの,おくりぶつ,おかりもの ; box
液体(えきたい) ; liquid ; *[液体(えきたい)]は飛行機(ひこうき)の中(なか)に持(も)ち込(こ)めない。 ; You cannot take liquids on board the plane. ; えきてい,よるたい,えいたい ; soda
割引(わりびき) ; discount ; 夜(よる)八時(はちじ)から*[割引(わりびき)]になる。 ; It is discounted from eight at night. ; かついん,わりひき,さきびき ; receipt
包(つつ)む ; to wrap ; 割(わ)れないように、紙(かみ)で*[包(つつ)みます]。 ; I will wrap it in paper so it does not break. ; つかみます,ほうみます,つづみます
`), story: tale('room | shopbag snack | navia,varka | Two cats with bags full of souvenirs', 'お土産(みやげ)は[難(むずか)しい]', [
  '「お土産(みやげ)は、これで全部(ぜんぶ)？」会長(かいちょう)が聞(き)くと、大団長(だいだんちょう)は大(おお)きな袋(ふくろ)を五(いつ)つ見(み)せた。「[騎士(きし)|knights]が百人(ひゃくにん)いるからな！」',
  '「待(ま)って。賞味期限(しょうみきげん)、明日(あした)までよ。」二人(ふたり)は袋(ふくろ)の中(なか)を見(み)た。生(なま)のケーキが百個(ひゃっこ)。帰(かえ)るのは三日後(みっかご)だ。',
  '売(う)り場(ば)の人(ひと)が笑(わら)って、個包装(こほうそう)のクッキーに換(か)えてくれた。でも、ケーキが十個(じゅっこ)だけ残(のこ)った。「[仕方(しかた)ない|cannot be helped]な！」大団長(だいだんちょう)は、とても嬉(うれ)しそうだった。',
], [
  ['ケーキの問題(もんだい)は何(なん)でしたか。', 'It had to be eaten by tomorrow', 'It was too expensive', 'It tasted strange', 'It was too small', 'The best-before date was tomorrow, but they were going home in three days.'],
  ['残(のこ)ったケーキは、どうなると思(おも)いますか。', 'Varka will happily eat them', 'The knights will get them', 'They will be thrown away', 'Navia will sell them', 'Ten cakes were left, and he looked very happy about it.'],
], ['限定(げんてい)のお菓子(かし)', 'Limited-edition snack', 'snack']) };

export const CLOTHES = { words: pack(`
試着(しちゃく) ; trying on clothes ; これ、*[試着(しちゃく)]できますか。 ; Can I try this on? ; しぎ,ためぎ,しつちゃく ; shirt
試着室(しちゃくしつ) ; fitting room ; *[試着室(しちゃくしつ)]は奥(おく)にあります。 ; The fitting rooms are at the back. ; しちゃくむろ,しきしつ,しちゃっしつ ; mirror
上着(うわぎ) ; jacket ; 夜(よる)は寒(さむ)いから、*[上着(うわぎ)]がいる。 ; It is cold at night, so you need a jacket. ; うえぎ,じょうぎ,うわき ; coat
靴下(くつした) ; socks ; *[靴下(くつした)]は三足(さんそく)で千円(せんえん)だ。 ; Socks are three pairs for a thousand yen. ; くつげ,かした,くっした ; socks
素材(そざい) ; material, fabric ; この*[素材(そざい)]は軽(かる)くて暖(あたた)かい。 ; This material is light and warm. ; すざい,そさい,もとざい
色違(いろちが)い ; same item in another colour ; *[色違(いろちが)い]はありますか。 ; Do you have this in another colour? ; しょくちがい,いろたがい,いるちがい
在庫(ざいこ) ; stock ; *[在庫(ざいこ)]を調(しら)べてもらった。 ; They checked the stock for me. ; ざいく,さいこ,ありこ ; box
丈(たけ) ; length (of clothes) ; ズボンの*[丈(たけ)]を短(みじか)くしたい。 ; I would like the trousers shortened. ; たき,なが,じょ
綿(めん) ; cotton ; *[綿(めん)]のシャツは洗(あら)いやすい。 ; Cotton shirts are easy to wash. ; まん,べん,もめ
似合(にあ)う ; to suit (someone) ; その色(いろ)、よく*[似合(にあ)います]よ。 ; That colour suits you. ; じごういます,にごういます,にわいます
収納(しゅうのう) ; storage ; 小(ちい)さい*[収納(しゅうのう)]ケースが欲(ほ)しい。 ; I want a small storage case. ; しゅのう,しゅうとう,おさのう ; locker
文房具(ぶんぼうぐ) ; stationery ; 無印(むじるし)で*[文房具(ぶんぼうぐ)]を見(み)た。 ; I looked at stationery in Muji. ; ぶんぽうぐ,もんぼうぐ,ぶんぼぐ ; pencil
`), story: tale('room | coat mirror | arlecchino,furina | Two cats in a clothes shop', '同(おな)じ靴下(くつした)', [
  '「子供(こども)たちに靴下(くつした)を買(か)う」と院長(いんちょう)が言(い)った。女優(じょゆう)は、もう試着室(しちゃくしつ)の中(なか)だ。「この上着(うわぎ)、似合(にあ)うかな？」「…三着目(さんちゃくめ)だ。」',
  '店(みせ)には、色違(いろちが)いの靴下(くつした)が二十色(にじゅっしょく)あった。院長(いんちょう)は一人(ひとり)一人(ひとり)の顔(かお)を思(おも)い出(だ)して、ゆっくり選(えら)んだ。',
  '最後(さいご)に、彼女(かのじょ)は小(ちい)さな袋(ふくろ)を女優(じょゆう)に渡(わた)した。中(なか)には、青(あお)い靴下(くつした)が入(はい)っていた。「足(あし)が寒(さむ)いと、良(よ)い演技(えんぎ)はできない。」',
], [
  ['院長(いんちょう)は、どうやって靴下(くつした)を選(えら)びましたか。', 'By thinking of each child', 'By choosing the cheapest', 'By closing her eyes', 'By asking the staff', 'She remembered each child and chose a colour slowly.'],
  ['女優(じょゆう)は何(なに)をもらいましたか。', '青(あお)い靴下(くつした)', '赤(あか)い上着(うわぎ)', '白(しろ)い帽子(ぼうし)', '黒(くろ)い傘(かさ)', 'She was given blue socks, so her feet would be warm.'],
], ['青(あお)い靴下(くつした)', 'A pair of blue socks', 'socks']) };

export const TAXFREE = { words: pack(`
免税(めんぜい) ; tax-free ; この店(みせ)は*[免税(めんぜい)]ができますか。 ; Can I shop tax-free here? ; めんせい,べんぜい,めんざい ; passport
税込(ぜいこ)み ; tax included ; *[税込(ぜいこ)み]で五千円(ごせんえん)です。 ; It is 5,000 yen including tax. ; ぜいごみ,せいこみ,ざいこみ ; receipt
返金(へんきん) ; refund ; 空港(くうこう)で確認(かくにん)の後(あと)、*[返金(へんきん)]される。 ; You get a refund after a check at the airport. ; かえしきん,はんきん,へんこん ; yen
税関(ぜいかん) ; customs ; *[税関(ぜいかん)]で品物(しなもの)を見(み)せた。 ; I showed the goods at customs. ; せいかん,ぜいせき,ざいかん ; suitcase
手続(てつづ)き ; procedure, paperwork ; 荷物(にもつ)を預(あず)ける前(まえ)に*[手続(てつづ)き]をする。 ; Do the paperwork before you check in your bags. ; しゅぞくき,てつつき,てつき
出国(しゅっこく) ; leaving a country ; *[出国(しゅっこく)]の日(ひ)は早(はや)めに空港(くうこう)へ。 ; Get to the airport early on the day you leave. ; でぐに,しゅつくに,しゅうこく ; plane
商品(しょうひん) ; goods, product ; 棚(たな)が高(たか)くて、*[商品(しょうひん)]に手(て)が届(とど)かない。 ; The shelf is so high I cannot reach the goods. ; しょひん,しょうしな,じょうひん ; basket
会計(かいけい) ; paying, the bill ; お*[会計(かいけい)]は二階(にかい)です。 ; You pay on the second floor. ; かいげい,あいけい,かけい
現金(げんきん) ; cash ; *[現金(げんきん)]とカード、どちらでもいい。 ; Cash or card, either is fine. ; げんこん,けんきん,あらきん
深夜(しんや) ; late at night ; *[深夜(しんや)]まで開(あ)いているので便利(べんり)だ。 ; It is handy because it is open until late at night. ; ふかよ,じんや,しんよ ; moon
化粧品(けしょうひん) ; cosmetics ; 日本(にほん)の*[化粧品(けしょうひん)]は人気(にんき)がある。 ; Japanese cosmetics are popular. ; かしょうひん,けしょひん,けしょうしな ; mirror
薬(くすり) ; medicine ; *[薬(くすり)]の使(つか)い方(かた)を店員(てんいん)に聞(き)いた。 ; I asked the staff how to use the medicine. ; やく,ぐすり,くずり ; medicine
合計(ごうけい) ; total ; *[合計(ごうけい)]で一万円(いちまんえん)を超(こ)えた。 ; The total went over ten thousand yen. ; あいけい,こうけい,がっけい
領収書(りょうしゅうしょ) ; receipt (official) ; *[領収書(りょうしゅうしょ)]を失(な)くさないでください。 ; Please do not lose the receipt. ; りょしゅうしょ,りょうしゅしょ,れいしゅうしょ
`), story: tale('night | shopbag penguin | aino,ineffa | Two cats leaving a huge shop at night', '深夜(しんや)の[迷路(めいろ)|maze]', [
  '夜(よる)十一時(じゅういちじ)、発明家(はつめいか)とロボットは大(おお)きな店(みせ)に入(はい)った。棚(たな)は[天井(てんじょう)|ceiling]まで高(たか)くて、まるで迷路(めいろ)だ。「[電池(でんち)|batteries]だけ買(か)うね！」',
  '一時間後(いちじかんご)。籠(かご)の中(なか)には、お菓子(かし)、化粧品(けしょうひん)、猫(ねこ)の[着(き)ぐるみ|animal costume]が入(はい)っていた。「合計(ごうけい)、一万二千円(いちまんにせんえん)です。免税(めんぜい)の手続(てつづ)きが必要(ひつよう)です」とロボットが言(い)った。',
  '税込(ぜいこ)みの[値段(ねだん)|price]を払(はら)って、領収書(りょうしゅうしょ)をもらった。[税金(ぜいきん)|tax]は、空港(くうこう)で確認(かくにん)してから返(かえ)ってくる。外(そと)に出(で)て、発明家(はつめいか)が叫(さけ)んだ。「あ！電池(でんち)！」',
], [
  ['発明家(はつめいか)は、最初(さいしょ)何(なに)を買(か)うつもりでしたか。', '電池(でんち)', 'お菓子(かし)', '化粧品(けしょうひん)', '着(き)ぐるみ', 'She only wanted batteries, and that is the one thing she forgot.'],
  ['税金(ぜいきん)は、いつ返(かえ)ってきますか。', 'After a check at the airport', 'Straight away in the shop', 'The next morning', 'Never', 'You pay the full price first, and the tax comes back after customs confirm the goods at the airport.'],
], ['深夜(しんや)のお買(か)い物(もの)', 'Late-night shopping bag', 'shopbag']) };
