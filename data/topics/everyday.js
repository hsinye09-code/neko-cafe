// Useful everyday topics, school life, animals and old tales.
import { pack, tale } from '../pack.js';

export const EATOUT = { words: pack(`
定食(ていしょく) ; set meal ; 焼(や)き魚(ざかな)の*[定食(ていしょく)]にします。 ; I'll have the grilled fish set. ; ていじき,さだしょく,ていしょ ; fish
大盛(おおも)り ; large portion ; ご飯(はん)を*[大盛(おおも)り]でください。 ; A large portion of rice, please. ; だいもり,おおせい,おおぼり ; ramen
辛(から)い ; spicy ; これは*[辛(から)い]ですか。 ; Is this spicy? ; かろい,がらい,しんい ; flame
苦手(にがて) ; not good with, not fond of ; [生(なま)の|raw]魚(さかな)が*[苦手(にがて)]です。 ; I am not fond of raw fish. ; くて,くるて,にがで ; sushi
満席(まんせき) ; full (no free seats) ; ただいま*[満席(まんせき)]です。 ; We are full at the moment. ; まんぜき,みつせき,まんせい
注文(ちゅうもん) ; order ; *[注文(ちゅうもん)]してもいいですか。 ; May I order? ; ちゅもん,ちゅうむん,じゅうもん ; pencil
食券(しょっけん) ; meal ticket ; [先(さき)に|first]*[食券(しょっけん)]を買(か)ってください。 ; Please buy a meal ticket first. ; しょくけん,しょっかん,たべけん ; ticket
禁煙(きんえん) ; no smoking ; *[禁煙(きんえん)]の席(せき)をお願(ねが)いします。 ; A non-smoking seat, please. ; きんねん,きねん,ぎんえん
相席(あいせき) ; sharing a table ; *[相席(あいせき)]でもよろしいですか。 ; Would you mind sharing a table? ; そうせき,あいぜき,あおせき ; chair
箸(はし) ; chopsticks ; *[箸(はし)]をもう一膳(いちぜん)ください。 ; Another pair of chopsticks, please. ; ばし,はじ,ちょ ; chopsticks
空腹(くうふく) ; hunger, empty stomach ; *[空腹(くうふく)]の時(とき)は、[何(なん)でも|anything]おいしい。 ; Everything tastes good when you are hungry. ; からはら,くふく,くうぶく ; chawan
別々(べつべつ) ; separately ; お会計(かいけい)は*[別々(べつべつ)]でお願(ねが)いします。 ; Separate bills, please. ; べつぺつ,わけわけ,べちべち ; yen
`), story: tale('room | ramen flame | cyno,tighnari | Two cats facing a very red bowl of noodles', '[一番(いちばん)|most]辛(から)いラーメン', [
  '「[十辛(じゅっから)|spice level ten]、大盛(おおも)りで。」風紀官(ふうきかん)は[迷(まよ)わず|without hesitation]食券(しょっけん)を買(か)った。隊長(たいちょう)は[一辛(いちから)|spice level one]にした。',
  '[赤(あか)い|red]スープが来(き)た。風紀官(ふうきかん)は[一口(ひとくち)|one mouthful]食(た)べて、[止(と)まった|stopped]。「…[大丈夫(だいじょうぶ)|all right]？」「[辛(から)い|spicy]と[辛(つら)い|painful]は、[同(おな)じ|same][漢字(かんじ)|kanji]だ。」',
  '「うまいことを言(い)う[場合(ばあい)|time, occasion]じゃないよ。」隊長(たいちょう)は[牛乳(ぎゅうにゅう)|milk]を[注文(ちゅうもん)|order]した。風紀官(ふうきかん)は[涙(なみだ)|tears]を[流(なが)しながら|while shedding]、[全部(ぜんぶ)|all]食(た)べた。',
], [
  ['風紀官(ふうきかん)は何(なに)に気(き)がつきましたか。', '"Spicy" and "painful" share a kanji', 'The soup was cold', 'He had no money', 'The bowl was cracked', 'からい (spicy) and つらい (painful) are both written with the same character.'],
  ['隊長(たいちょう)は何(なに)を注文(ちゅうもん)しましたか。', '牛乳(ぎゅうにゅう)', '水(みず)', 'お茶(ちゃ)', 'ご飯(はん)', 'He ordered milk to help with the heat.'],
], ['十辛(じゅっから)の丼(どんぶり)', 'The empty level-ten bowl', 'ramen']) };

export const HEALTH = { words: pack(`
風邪(かぜ) ; a cold ; *[風邪(かぜ)]をひいたみたいです。 ; I seem to have caught a cold. ; ふうか,かせ,がぜ ; thermometer
熱(ねつ) ; fever ; 昨日(きのう)から*[熱(ねつ)]があります。 ; I have had a fever since yesterday. ; ねす,あつ,ねっつ ; thermometer
頭痛(ずつう) ; headache ; *[頭痛(ずつう)]の薬(くすり)はありますか。 ; Do you have medicine for a headache? ; とうつう,あたまいた,ずうつ ; medicine
咳(せき) ; cough ; [夜(よる)|night]になると*[咳(せき)]が[止(と)まらない|will not stop]。 ; At night I cannot stop coughing. ; ぜき,さき,がい ; mask
喉(のど) ; throat ; *[喉(のど)]が痛(いた)いです。 ; My throat hurts. ; のと,くび,のぞ
薬局(やっきょく) ; pharmacy ; [近(ちか)くに|nearby]*[薬局(やっきょく)]はありますか。 ; Is there a pharmacy near here? ; やくきょく,くすりきょく,やっきょ ; medicine
食後(しょくご) ; after meals ; *[食後(しょくご)]に二錠(にじょう)飲(の)んでください。 ; Take two tablets after meals. ; しょくあと,じきご,しょっこ ; chopsticks
眠気(ねむけ) ; sleepiness ; この薬(くすり)は*[眠気(ねむけ)]が出(で)ます。 ; This medicine makes you sleepy. ; みんき,ねむき,ねむげ ; bed
酔(よ)い止(ど)め ; travel sickness medicine ; 船(ふね)に乗(の)る前(まえ)に*[酔(よ)い止(ど)め]を飲(の)む。 ; I take travel sickness pills before the ship. ; すいとめ,よいとまり,まよいどめ ; boat
絆創膏(ばんそうこう) ; sticking plaster ; [足(あし)|foot]に*[絆創膏(ばんそうこう)]を[貼(は)った|stuck on]。 ; I put a plaster on my foot. ; ばんぞうこう,はんそうこう,きずそうこう ; footprints
診察(しんさつ) ; medical examination ; *[診察(しんさつ)]は[十分(じゅっぷん)|ten minutes]で終(お)わった。 ; The examination was over in ten minutes. ; しんざつ,みさつ,しんさい
お大事(だいじ)に ; take care, get well soon ; [無理(むり)|overdoing it]をしないで、*[お大事(だいじ)に]。 ; Don't overdo it. Get well soon. ; おだいごとに,おおごとに,おたいじに ; heart
`), story: tale('room | medicine milk | sigewinne,wriothesley | A nurse cat and a large patient', '[強(つよ)い|strong][患者(かんじゃ)|patient]', [
  '「風邪(かぜ)じゃない」と公爵(こうしゃく)は言(い)った。[同時(どうじ)に|at the same time]、[大(おお)きな|big]咳(せき)が出(で)た。看護師長(かんごしちょう)は、[黙(だま)って|silently][体温計(たいおんけい)|thermometer]を渡(わた)した。',
  '「[三十八度(さんじゅうはちど)|38 degrees]。[今日(きょう)|today]は、お[仕事(しごと)|work]は[禁止(きんし)|forbidden]です。」「[書類(しょるい)|papers]が…。」「[特製(とくせい)|specially made]ミルクセーキを飲(の)みますか？」公爵(こうしゃく)は[急(きゅう)に|suddenly][静(しず)か|quiet]になって、[布団(ふとん)|bedding]に入(はい)った。',
  '[目(め)が覚(さ)める|wake up]と、[机(つくえ)|desk]の書類(しょるい)は[全部(ぜんぶ)|all]終(お)わっていた。上(うえ)に、[小(ちい)さな|small]シールが一枚(いちまい)。「よく寝(ね)ましたね」と書(か)いてあった。',
], [
  ['公爵(こうしゃく)は、なぜ急(きゅう)に静(しず)かになりましたか。', 'He did not want the milkshake', 'He fell asleep', 'He lost his voice', 'He was angry', 'Her special milkshakes are famous for their taste, so he gave in at once.'],
  ['机(つくえ)の上(うえ)に何(なに)がありましたか。', 'A sticker saying "well slept"', 'A bill', 'A cup of tea', 'More papers', 'Someone had finished his work and left a sticker.'],
], ['看護師長(かんごしちょう)のシール', 'A "well slept" sticker', 'sticker']) };

export const DIRECTIONS = { words: pack(`
交差点(こうさてん) ; crossroads ; 次(つぎ)の*[交差点(こうさてん)]を右(みぎ)です。 ; Turn right at the next crossroads. ; こさてん,こうしゃてん,まじわりてん ; signpost
曲(ま)がる ; to turn, bend ; [角(かど)|corner]を[左(ひだり)|left]に*[曲(ま)がって]ください。 ; Please turn left at the corner. ; まわって,きょくがって,さがって ; signpost
信号(しんごう) ; traffic lights ; *[信号(しんごう)]が[青(あお)|green, blue]になったら渡(わた)る。 ; Cross when the lights turn green. ; しんご,しんこう,じんごう ; car
真(ま)っ直(す)ぐ ; straight on ; この道(みち)を*[真(ま)っ直(す)ぐ]行(い)ってください。 ; Go straight along this road. ; まっちょく,しんすぐ,まつなおぐ ; compass
突(つ)き当(あ)たり ; end of the road ; *[突(つ)き当(あ)たり]に[郵便局(ゆうびんきょく)|post office]がある。 ; There is a post office at the end of the road. ; とつきあたり,つきとうたり,うきあたり
向(む)かい側(がわ) ; opposite side ; 駅(えき)の*[向(む)かい側(がわ)]にあります。 ; It is on the other side from the station. ; むかいそく,こうかいがわ,むこがわ ; train
近道(ちかみち) ; shortcut ; 猫(ねこ)は*[近道(ちかみち)]をよく知(し)っている。 ; Cats know all the shortcuts. ; きんどう,ちがみち,ちかどう ; paw
入口(いりぐち) ; entrance ; *[入口(いりぐち)]は[反対(はんたい)|opposite]側(がわ)です。 ; The entrance is on the opposite side. ; にゅうこう,いれくち,はいくち ; gate
階段(かいだん) ; stairs ; *[階段(かいだん)]を上(のぼ)って、右(みぎ)です。 ; Go up the stairs, and it is on the right. ; かいたん,がいだん,かいど ; footprints
目印(めじるし) ; landmark ; 赤(あか)い[看板(かんばん)|sign]が*[目印(めじるし)]です。 ; The red sign is the landmark. ; もくいん,めしるし,めいん ; flag
建物(たてもの) ; building ; あの高(たか)い*[建物(たてもの)]は[何(なん)|what]ですか。 ; What is that tall building? ; けんぶつ,たてぶつ,だてもの ; school
通(とお)り過(す)ぎる ; to go past ; [話(はな)して|talk]いて、駅(えき)を*[通(とお)り過(す)ぎた]。 ; We were talking and went past the station. ; つうりすぎた,かよいすぎた,とおりかぎた ; train
`), story: tale('day | signpost gate | mitya,grey | A lost scholar asking a kitten the way', '猫(ねこ)の[道案内(みちあんない)|directions]', [
  '学者(がくしゃ)は[二時間(にじかん)|two hours]も[図書館(としょかん)|library]を[探(さが)して|look for]いた。「すみません、図書館(としょかん)は[どこ|where]ですか。」子猫(こねこ)は[答(こた)えた|answered]。「[魚屋(さかなや)|fishmonger]さんの交差点(こうさてん)を右(みぎ)。」',
  '「いい[匂(にお)い|smell]のするパン屋(や)さんで曲(ま)がって、[怖(こわ)い|scary]犬(いぬ)の家(いえ)を[急(いそ)いで|hurriedly]通(とお)り過(す)ぎる。[日(ひ)|sun]の[当(あ)たる|shine on]階段(かいだん)で[昼寝(ひるね)|nap]をしたら、[突(つ)き当(あ)たり|end of the road]だよ。」',
  '学者(がくしゃ)は[言(い)われた通(とお)りに|just as told]歩(ある)いた。[昼寝(ひるね)|nap]もした。[着(つ)いた|arrived]時(とき)、図書館(としょかん)はもう[閉(し)まって|closed]いた。でも、[ノート|notebook]には新(あたら)しい[研究(けんきゅう)|research]の[題名(だいめい)|title]が書(か)いてあった。「猫(ねこ)の地図(ちず)」。',
], [
  ['子猫(こねこ)の道案内(みちあんない)は、どんな案内(あんない)でしたか。', 'By smells, dogs and sunny spots', 'By street names', 'By bus numbers', 'By phone map', 'The kitten used things that matter to a cat.'],
  ['学者(がくしゃ)は、なぜ図書館(としょかん)に入(はい)れませんでしたか。', 'It had already closed', 'He never found it', 'The dog stopped him', 'He had no ticket', 'He took the advised nap, so he arrived after closing time.'],
], ['猫(ねこ)の地図(ちず)', 'The cat\u2019s own map', 'map']) };

export const SCHOOL = { words: pack(`
教室(きょうしつ) ; classroom ; *[教室(きょうしつ)]に[誰(だれ)も|nobody]いない。 ; There is nobody in the classroom. ; おしえしつ,きょしつ,きょうむろ ; school
制服(せいふく) ; school uniform ; [新(あたら)しい|new]*[制服(せいふく)]は少(すこ)し大(おお)きい。 ; The new uniform is a little big. ; せふく,せいぶく,しょうふく ; shirt
転校生(てんこうせい) ; transfer student ; *[転校生(てんこうせい)]は[窓際(まどぎわ)|by the window]の席(せき)だ。 ; The transfer student sits by the window. ; てんこせい,でんこうせい,うつこうせい ; backpack
部活(ぶかつ) ; club activities ; *[部活(ぶかつ)]は[何(なに)|what]に入(はい)る？ ; Which club will you join? ; ぶがつ,へやかつ,ふかつ ; note
屋上(おくじょう) ; rooftop ; *[屋上(おくじょう)]でお[弁当(べんとう)|packed lunch]を食(た)べる。 ; We eat lunch on the rooftop. ; やじょう,おくうえ,やうえ ; bento
遅刻(ちこく) ; being late ; パンを[くわえて|in one's mouth]*[遅刻(ちこく)]する。 ; I'm late, with toast in my mouth. ; じこく,ちごく,おそこく ; bread2
宿題(しゅくだい) ; homework ; *[宿題(しゅくだい)]を家(いえ)に忘(わす)れた。 ; I left my homework at home. ; しゅくたい,やどだい,しゅだい ; pencil
試験(しけん) ; exam ; 明日(あした)の*[試験(しけん)]は[数学(すうがく)|maths]だ。 ; Tomorrow's exam is maths. ; しげん,じけん,しけ ; clock
生徒会(せいとかい) ; student council ; *[生徒会(せいとかい)]は学校(がっこう)で一番(いちばん)強(つよ)い。 ; The student council rules the school. ; せとかい,せいどかい,しょうとかい ; crown
先輩(せんぱい) ; older student, senior ; *[先輩(せんぱい)]、[一緒(いっしょ)に|together]帰(かえ)りませんか。 ; Would you walk home with me? (to an older student) ; せんばい,さきはい,ぜんぱい
幼馴染(おさななじ)み ; childhood friend ; [隣(となり)|next door]の*[幼馴染(おさななじ)み]が[迎(むか)え|pick up]に来(き)た。 ; My childhood friend next door came to fetch me. ; ようなじみ,おさなしみ,こななじみ ; house
卒業(そつぎょう) ; graduation ; *[卒業(そつぎょう)]しても、[忘(わす)れない|will not forget]。 ; Even after we graduate, I will not forget. ; そつごう,そっきょう,しゅつぎょう ; sakura
`), story: tale('room | school bread2 | grey,witch | A kitten and a witch in a classroom', '転校生(てんこうせい)は[魔女(まじょ)|witch]', [
  '「転校生(てんこうせい)です。[名前(なまえ)|name]は…[言(い)えません|cannot say]。」教室(きょうしつ)は静(しず)かになった。制服(せいふく)の上(うえ)に、[黒(くろ)い|black]帽子(ぼうし)。どう見(み)ても、魔女(まじょ)だ。',
  '昼(ひる)、[隣(となり)|next]の席(せき)の子(こ)が屋上(おくじょう)で[聞(き)いた|asked]。「ねえ、魔女(まじょ)でしょう？」「ち、[違(ちが)います|that is wrong]！」その時(とき)、ほうきが[自分(じぶん)で|by itself]飛(と)んできて、[忘(わす)れた|forgotten]お弁当(べんとう)を[届(とど)けた|delivered]。',
  '「…[秘密(ひみつ)|secret]に、してくれますか。」「いいよ。でも、[条件(じょうけん)|condition]がある。」転校生(てんこうせい)は[震(ふる)えた|trembled]。「明日(あした)、[一緒(いっしょ)に|together]遅刻(ちこく)しない？ほうきで。」',
], [
  ['お弁当(べんとう)は、どうやって届(とど)きましたか。', 'A broom flew it to the roof', 'Her mother brought it', 'A friend shared it', 'A bird dropped it', 'Her broom delivered it by itself, which rather gave her away.'],
  ['隣(となり)の子(こ)の条件(じょうけん)は何(なん)でしたか。', 'A ride on the broom', 'Money for lunch', 'Help with homework', 'A magic hat', 'The condition was to come to school late together, by broom.'],
], ['魔女(まじょ)のお弁当(べんとう)', 'The flying lunch box', 'bento']) };

export const TALES = { words: pack(`
昔々(むかしむかし) ; once upon a time ; *[昔々(むかしむかし)]、ある所(ところ)に猫(ねこ)がいた。 ; Once upon a time, in a certain place, there was a cat. ; せきせき,むかしかし,むかじむかし ; book
桃(もも) ; peach ; 川(かわ)から大(おお)きな*[桃(もも)]が[流(なが)れて|float down]来(き)た。 ; A big peach came floating down the river. ; とう,もう,むも ; peach
鬼(おに) ; ogre, demon ; *[鬼(おに)]は[島(しま)|island]に住(す)んでいる。 ; The ogres live on an island. ; おみ,ぎ,おぬ ; oni
亀(かめ) ; turtle ; *[亀(かめ)]を[助(たす)けた|saved]ら、[お礼(れい)|thanks]を言(い)われた。 ; I saved a turtle and it thanked me. ; がめ,かに,きめ
竜宮城(りゅうぐうじょう) ; the Dragon Palace under the sea ; [海(うみ)|sea]の[底(そこ)|bottom]に*[竜宮城(りゅうぐうじょう)]がある。 ; The Dragon Palace is at the bottom of the sea. ; りゅうきゅうじょう,たつみやしろ,りゅうぐうしろ ; castle
玉手箱(たまてばこ) ; casket you must not open ; *[玉手箱(たまてばこ)]を[開(あ)けて|open]はいけない。 ; You must not open the casket. ; たましゅばこ,ぎょくてばこ,たまではこ ; box
鶴(つる) ; crane (bird) ; [白(しろ)い|white]*[鶴(つる)]が[雪(ゆき)|snow]の中(なか)に[倒(たお)れて|collapsed]いた。 ; A white crane had fallen in the snow. ; づる,かく,つろ ; bird
恩返(おんがえ)し ; repaying a kindness ; 鳥(とり)が*[恩返(おんがえ)し]に来(き)た。 ; The bird came to repay the kindness. ; おんかえし,おんへんし,いんがえし ; heart
退治(たいじ) ; getting rid of (monsters) ; [鬼(おに)|ogre]*[退治(たいじ)]に[行(い)く|go]！ ; I am off to defeat the ogres! ; たいち,だいじ,しりぞじ ; sword
家来(けらい) ; follower, retainer ; 犬(いぬ)と[猿(さる)|monkey]が*[家来(けらい)]になった。 ; A dog and a monkey became his followers. ; いえき,からい,かけらい
正直(しょうじき) ; honest ; *[正直(しょうじき)]な[おじいさん|old man]がいた。 ; There was an honest old man. ; せいちょく,しょうちょく,しょじき ; smile
竹(たけ) ; bamboo ; *[竹(たけ)]の中(なか)が[光(ひか)って|shine]いる。 ; The inside of the bamboo is shining. ; だけ,ちく,たき ; sprout
`), story: tale('sea | peach boat oni | ginger,white | A small hero setting off towards an island', '桃(もも)と[鬼(おに)|ogre]の[島(しま)|island]', [
  '昔々(むかしむかし)、川(かわ)から大(おお)きな桃(もも)が流(なが)れてきた。[中(なか)|inside]から、[元気(げんき)な|lively][子猫(こねこ)|kitten]が[飛(と)び出(だ)した|jumped out]。子猫(こねこ)は大(おお)きくなって、鬼退治(おにたいじ)に[行(い)くことにした|decided to go]。',
  '[団子(だんご)|dumplings]をあげると、犬(いぬ)と猿(さる)と[鳥(とり)|bird]が家来(けらい)になった。[船(ふね)|ship]で島(しま)に着(つ)くと、鬼(おに)たちは[泣(な)いて|cry]いた。「[料理(りょうり)|cooking]が[下手(へた)|bad at]で、[毎日(まいにち)|every day]お腹(なか)が[空(す)く|get hungry]んだ…。」',
  '子猫(こねこ)は剣(けん)を[置(お)いて|put down]、団子(だんご)の[作(つく)り方(かた)|how to make]を[教(おし)えた|taught]。鬼(おに)たちは[盗(ぬす)んだ|stolen]宝(たから)を[返(かえ)した|returned]。[今(いま)|now]、その島(しま)の団子(だんご)は[日本一(にほんいち)|best in Japan]だそうだ。',
], [
  ['鬼(おに)たちは、なぜ泣(な)いていましたか。', 'They could not cook and were hungry', 'They were afraid of dogs', 'Their ship had sunk', 'They had lost their gold', 'They were bad at cooking, and hungry every day.'],
  ['子猫(こねこ)は剣(けん)の代(か)わりに何(なに)を使(つか)いましたか。', '団子(だんご)', '船(ふね)', '桃(もも)', '歌(うた)', 'Teaching them to make dumplings solved everything.'],
], ['大(おお)きな桃(もも)', 'The hero\u2019s peach', 'peach']) };

export const ANIMALS = { words: pack(`
水族館(すいぞくかん) ; aquarium ; *[水族館(すいぞくかん)]は雨(あめ)の日(ひ)に[人気(にんき)|popular]だ。 ; The aquarium is popular on rainy days. ; みずぞくかん,すいそくかん,すいぞかん ; fish
動物園(どうぶつえん) ; zoo ; *[動物園(どうぶつえん)]で[象(ぞう)|elephant]を見(み)た。 ; I saw an elephant at the zoo. ; どうもつえん,とうぶつえん,どうぶつその ; bear
海月(くらげ) ; jellyfish ; *[海月(くらげ)]は[一日中(いちにちじゅう)|all day]浮(う)いている。 ; Jellyfish float about all day. ; うみつき,かいげつ,くらけ ; jellyfish
兎(うさぎ) ; rabbit ; *[兎(うさぎ)]の[耳(みみ)|ears]は[長(なが)い|long]。 ; Rabbits have long ears. ; うざぎ,うなぎ,おさぎ ; rabbit
熊(くま) ; bear ; [山(やま)|mountain]で*[熊(くま)]に[会(あ)ったら|if you meet]、[走(はし)るな|do not run]。 ; If you meet a bear in the mountains, do not run. ; ぐま,うま,こま ; bear
鯨(くじら) ; whale ; *[鯨(くじら)]が[潮(しお)|sea spray]を[吹(ふ)いた|spouted]。 ; The whale blew a spout of water. ; くしら,げい,ぐじら ; whale
羊(ひつじ) ; sheep ; *[羊(ひつじ)]を[百匹(ひゃっぴき)|a hundred]数(かぞ)えた。 ; I counted a hundred sheep. ; ひちじ,よう,びつじ ; sheep
卵(たまご) ; egg ; [巣(す)|nest]に*[卵(たまご)]が三(みっ)つある。 ; There are three eggs in the nest. ; たまこ,たなご,だまご ; egg
飼育員(しいくいん) ; zookeeper ; *[飼育員(しいくいん)]が餌(えさ)をあげる。 ; The keeper gives them food. ; しくいん,かいいくいん,しいくえん ; carrot
珍(めずら)しい ; rare, unusual ; [青(あお)い|blue]*[珍(めずら)しい]鳥(とり)だ。 ; It is a rare blue bird. ; ちんしい,めづらい,ほこらしい ; bird
絶滅(ぜつめつ) ; extinction ; この鳥(とり)は*[絶滅(ぜつめつ)]しそうだ。 ; This bird is close to extinction. ; ぜっめつ,せつめつ,たえめつ ; bird
群(む)れ ; flock, herd ; [魚(さかな)|fish]の*[群(む)れ]が[光(ひか)る|shine]。 ; The shoal of fish gleams. ; ぐんれ,くれ,むらがれ ; fish
`), story: tale('sea | penguin jellyfish whale | columbina,sandrone | Two cats in front of an aquarium tank', 'ペンギンの[散歩(さんぽ)|walk]', [
  '水族館(すいぞくかん)で、人形師(にんぎょうし)は[設計図(せっけいず)|blueprint]を[描(か)いて|draw]いた。「ペンギンの[歩(ある)き方(かた)|way of walking]は、[無駄(むだ)|waste]が[多(おお)い|a lot]。」月(つき)の乙女(おとめ)は、海月(くらげ)に[小(ちい)さな|small]声(こえ)で[歌(うた)って|sing]いる。',
  '「ペンギンの散歩(さんぽ)の[時間(じかん)|time]です。」飼育員(しいくいん)の[後(うし)ろ|behind]を、群(む)れが歩(ある)いてきた。[一羽(いちわ)|one bird]が[止(と)まって|stop]、人形師(にんぎょうし)の[靴(くつ)|shoe]の上(うえ)に[座(すわ)った|sat]。',
  '人形師(にんぎょうし)は[動(うご)けない|cannot move]。[五分(ごふん)|five minutes]、[十分(じゅっぷん)|ten minutes]。「…[無駄(むだ)|waste]も、[悪(わる)くない|not bad]わ。」設計図(せっけいず)の[端(はし)|edge]に、小(ちい)さなペンギンの[絵(え)|drawing]が[増(ふ)えて|increase]いた。',
], [
  ['ペンギンは、どこに座(すわ)りましたか。', '靴(くつ)の上(うえ)', '椅子(いす)の上(うえ)', '水(みず)の中(なか)', '箱(はこ)の中(なか)', 'It sat down on the puppet maker\u2019s shoe.'],
  ['人形師(にんぎょうし)の気持(きも)ちは、どう変(か)わりましたか。', 'She began to like the "wasteful" penguins', 'She became angry', 'She was bored', 'She was frightened', 'At first she criticised their walk, and in the end she was drawing them.'],
], ['ペンギンの設計図(せっけいず)', 'Penguin blueprint', 'penguin']) };

export const HOME = { words: pack(`
掃除(そうじ) ; cleaning ; *[掃除(そうじ)]は[日曜日(にちようび)|Sunday]にする。 ; I do the cleaning on Sundays. ; そうじょ,しょうじ,そじ ; broom
洗濯(せんたく) ; laundry, washing clothes ; [天気(てんき)|weather]がいいから*[洗濯(せんたく)]しよう。 ; It's a nice day, so let's do the washing. ; せんらく,せんよう,あらたく ; soap
台所(だいどころ) ; kitchen ; *[台所(だいどころ)]からいい[匂(にお)い|smell]がする。 ; Something smells good in the kitchen. ; たいどころ,だいしょ,だいところ ; pot
引(ひ)き出(だ)し ; drawer ; [一番(いちばん)|most]下(した)の*[引(ひ)き出(だ)し]を開(あ)けて。 ; Open the bottom drawer. ; いんきだし,ひきでし,びきだし ; locker
鏡(かがみ) ; mirror ; *[鏡(かがみ)]の[前(まえ)|front]で[笑(わら)う|smile][練習(れんしゅう)|practice]をした。 ; I practised smiling in front of the mirror. ; かかみ,きょう,かみ ; mirror
電気(でんき) ; light, electricity ; *[電気(でんき)]を[消(け)して|turn off]、寝(ね)ましょう。 ; Let's turn off the light and go to sleep. ; てんき,でんけ,でき ; lamp
歯(は)を磨(みが)く ; to brush your teeth ; 寝(ね)る前(まえ)に*[歯(は)を磨(みが)く]。 ; I brush my teeth before bed. ; しをみがく,はをまく,はをすく ; tooth
目覚(めざ)まし ; alarm clock ; *[目覚(めざ)まし]を三回(さんかい)も[止(と)めた|stopped]。 ; I turned off the alarm three times. ; めさまし,もくざまし,めざめし ; clock
椅子(いす) ; chair ; この*[椅子(いす)]は猫(ねこ)の[場所(ばしょ)|place]だ。 ; This chair belongs to the cat. ; いし,きす,いず ; chair
隣(となり) ; next door, beside ; *[隣(となり)]の[人(ひと)|person]に[林檎(りんご)|apples]をもらった。 ; My neighbour gave me some apples. ; どなり,りん,となみ ; house
片付(かたづ)ける ; to tidy up ; [机(つくえ)|desk]の[上(うえ)|top]を*[片付(かたづ)けた]。 ; I tidied my desk. ; かたふけた,へんづけた,かたずかけた ; box
捨(す)てる ; to throw away ; [古(ふる)い|old]服(ふく)は、まだ*[捨(す)てない]。 ; I am not throwing away my old clothes yet. ; しゃてない,ひろてない,あてない
`), story: tale('room | broom clock | ineffa,aino | A robot cat tidying while an inventor sleeps', '[完璧(かんぺき)な|perfect]片付(かたづ)け', [
  '「[部屋(へや)|room]を片付(かたづ)けて！」と発明家(はつめいか)は[言(い)って|say]、[出(で)かけた|went out]。ロボットは[考(かんが)えた|thought]。「いらない[物(もの)|things]は、捨(す)てる。いる物(もの)は、[残(のこ)す|keep]。」',
  '引(ひ)き出(だ)しの中(なか)に、[壊(こわ)れた|broken][時計(とけい)|clock]、[片方(かたほう)|one of a pair]の[靴下(くつした)|socks]、[丸(まる)い|round][石(いし)|stone]。[全部(ぜんぶ)|all]、いらない物(もの)…のはずだった。[裏(うら)|the back]に、[字(じ)|writing]が書(か)いてある。「[初(はじ)めて|first time][動(うご)いた|worked][日(ひ)|day]」。',
  '発明家(はつめいか)が[帰(かえ)る|come home]と、部屋(へや)は[きれい|tidy]だった。引(ひ)き出(だ)しだけ、[元(もと)の|original]まま。「[捨(す)てなかった|did not throw away]の？」「はい。[計算(けいさん)|calculation]では、[一番(いちばん)|most][大切(たいせつ)な|precious]引(ひ)き出(だ)しです。」',
], [
  ['引(ひ)き出(だ)しの物(もの)は、なぜ残(のこ)りましたか。', 'They were precious memories', 'They were too heavy', 'The drawer was locked', 'The robot ran out of time', 'The writing on the back showed that they were keepsakes.'],
  ['引(ひ)き出(だ)しに入(はい)っていなかった物(もの)はどれですか。', '鏡(かがみ)', '時計(とけい)', '靴下(くつした)', '石(いし)', 'There was a clock, a sock and a stone, but no mirror.'],
], ['動(うご)いた日(ひ)の歯車(はぐるま)', 'The gear from the first day', 'gear']) };

export const FRIENDS = { words: pack(`
友達(ともだち) ; friend ; *[友達(ともだち)]と[映画(えいが)|film]を見(み)に行(い)く。 ; I am going to see a film with a friend. ; ゆうたつ,どもだち,ともたち ; smile
約束(やくそく) ; promise, plan to meet ; [土曜日(どようび)|Saturday]に*[約束(やくそく)]がある。 ; I have plans on Saturday. ; やくぞく,やっそく,やくそ ; key
待(ま)ち合(あ)わせ ; arranging to meet ; *[待(ま)ち合(あ)わせ]は[駅前(えきまえ)|in front of the station]です。 ; We are meeting in front of the station. ; もちあわせ,じちあわせ,たちあわせ ; clock
返事(へんじ) ; reply ; *[返事(へんじ)]が[遅(おそ)くて|late]、ごめんね。 ; Sorry for the slow reply. ; へんごと,はんじ,へんし ; letter
電話(でんわ) ; phone (call) ; [夜(よる)|night]、[母(はは)|mother]に*[電話(でんわ)]をした。 ; I phoned my mother at night. ; でんは,てんわ,でんばなし ; phone
写真(しゃしん) ; photograph ; [昨日(きのう)|yesterday]の*[写真(しゃしん)]を[送(おく)って|send]！ ; Send me the photos from yesterday! ; しゃじん,さしん,うつしん ; camera
暇(ひま) ; free time, free ; *[暇(ひま)]な[時(とき)|time]、[連絡(れんらく)|contact]して。 ; Get in touch when you are free. ; びま,いま,ひも ; chair
誕生日(たんじょうび) ; birthday ; *[誕生日(たんじょうび)]おめでとう！ ; Happy birthday! ; だんじょうび,たんじょび,たんしょうび ; cake
喧嘩(けんか) ; quarrel ; [小(ちい)さな|small]ことで*[喧嘩(けんか)]した。 ; We quarrelled over something small. ; げんか,かんか,けんが ; lightning
謝(あやま)る ; to apologise ; [先(さき)に|first]*[謝(あやま)った]ほうが[勝(か)ち|win]だ。 ; Whoever apologises first wins. ; しゃった,あやまた,まちがった ; dove
誘(さそ)う ; to invite ; [勇気(ゆうき)|courage]を[出(だ)して|summon]*[誘(さそ)った]。 ; I plucked up my courage and invited them. ; ゆうった,いざった,ならった ; letter
久(ひさ)しぶり ; it's been a while ; *[久(ひさ)しぶり]！[元気(げんき)|well]だった？ ; Long time no see! Have you been well? ; くしぶり,ひざしぶり,きゅうしぶり ; smile
`), story: tale('dusk | clock phone | kaveh,venti | Two cats who cannot find each other at a station', '[右(みぎ)|right]の[出口(でぐち)|exit]、左(ひだり)の出口(でぐち)', [
  '待(ま)ち合(あ)わせは六時(ろくじ)、駅前(えきまえ)。「着(つ)いたよ。[どこ|where]？」「[僕(ぼく)|me]も着(つ)いた！時計(とけい)の[下(した)|under]！」「僕(ぼく)も時計(とけい)の下(した)だよ？」',
  '[十分後(じゅっぷんご)|ten minutes later]、電話(でんわ)をした。「[何(なに)|what]が[見(み)える|can see]？」「パン屋(や)と、[大(おお)きな|big]猫(ねこ)の[看板(かんばん)|sign]。」「[同(おな)じ|same]だ！[手(て)|hand]を[振(ふ)って|wave]！」[二人(ふたり)とも|both]手(て)を振(ふ)った。[誰(だれ)も|nobody]いない。',
  'この駅(えき)には、右(みぎ)と左(ひだり)に同(おな)じ[出口(でぐち)|exit]があったのだ。二人(ふたり)は[同時(どうじ)に|at the same time][反対側(はんたいがわ)|other side]へ[走(はし)って|run]、また[会(あ)えなかった|could not meet]。[結局(けっきょく)|in the end]、[改札(かいさつ)|ticket gates]で[笑(わら)いながら|laughing]会(あ)えたのは七時(しちじ)だった。',
], [
  ['なぜ会(あ)えませんでしたか。', 'The station had two identical exits', 'One of them was late', 'The clock was wrong', 'They were in different towns', 'The right and left exits looked exactly the same.'],
  ['最後(さいご)に、どこで会(あ)えましたか。', '改札(かいさつ)', 'パン屋(や)', '時計(とけい)の下(した)', '家(いえ)', 'They finally met at the ticket gates, an hour late and laughing.'],
], ['駅(えき)の時計(とけい)', 'The station clock', 'clock']) };
