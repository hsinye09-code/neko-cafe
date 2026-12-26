// Driving in Japan, and booking a stay on a Japanese travel website such as Rakuten Travel.
// Some search and booking words were matched to labels on travel.rakuten.co.jp (December 2026); the rest are standard booking terms. The sentences and stories are our own.
import { pack, tale } from '../pack.js';

export const DRIVE = { words: pack(`
左側(ひだりがわ) ; left-hand side ; [日本(にほん)|Japan]では、[車(くるま)|cars]は*[左側(ひだりがわ)]を[走(はし)る|run]。 ; In Japan, cars drive on the left-hand side. ; さがわら,ひだりかわら,みぎがわ
標識(ひょうしき) ; road sign ; [曲(ま)がる|turn][前(まえ)に|before]*[標識(ひょうしき)]をよく見(み)よう。 ; Look carefully at the road signs before you turn. ; ひょうしょく,ひょうじ,しょうしき ; signpost
右折(うせつ) ; right turn ; ここは*[右折(うせつ)]できません。 ; You cannot turn right here. ; みぎおり,ゆうせつ,うせき
左折(させつ) ; left turn ; [次(つぎ)|next]の[角(かど)|corner]を*[左折(させつ)]してください。 ; Please turn left at the next corner. ; ひだりおり,させき,しゃせつ
交差点(こうさてん) ; crossroads, junction ; 大(おお)きな*[交差点(こうさてん)]をまっすぐ[進(すす)む|go forward]。 ; Go straight through the big junction. ; こうしゃてん,こうさでん,きょうさてん
一時停止(いちじていし) ; coming to a full stop ; 「[止(と)まれ|stop]」では、[必(かなら)ず|always]*[一時停止(いちじていし)]する。 ; Always come to a full stop at a "Stop" sign. ; いちじてんし,いっときていし,ひとときとまり
徐行(じょこう) ; driving slowly ; [雪(ゆき)|snow]の日(ひ)は*[徐行(じょこう)]してください。 ; Please drive slowly on snowy days. ; ぞこう,よこう,じょぎょう ; snow
渋滞(じゅうたい) ; traffic jam ; *[渋滞(じゅうたい)]で一時間(いちじかん)も[遅(おく)れた|was late]。 ; We were a whole hour late because of a traffic jam. ; しぶたい,じゅたい,じゅうだい ; car
制限速度(せいげんそくど) ; speed limit ; この[道(みち)|road]の*[制限速度(せいげんそくど)]は[四十(よんじゅっ)キロ|40 km/h]だ。 ; The speed limit on this road is 40 kilometres an hour. ; せいけんそくど,せいげんはやど,さいげんそくど
踏切(ふみきり) ; railway crossing ; *[踏切(ふみきり)]の[前(まえ)|in front]で、[一度(いちど)|once][止(と)まる|stop]。 ; You stop once before a railway crossing. ; とうせつ,ふみぎり,とうきり ; train
歩行者(ほこうしゃ) ; pedestrian ; *[歩行者(ほこうしゃ)]が[渡(わた)る|cross]まで待(ま)つ。 ; I wait until the pedestrian has crossed. ; ほぎょうしゃ,あるきもの,ほうこうしゃ ; footprints
一方通行(いっぽうつうこう) ; one-way traffic ; この[狭(せま)い|narrow][道(みち)|road]は*[一方通行(いっぽうつうこう)]だ。 ; This narrow road is one-way. ; いちほうつうこう,いっぽうとおりゆき,ひとかたつうこう
`), story: tale('day | signpost car | childe,zhongli | Two cats setting off in a car', '[先生(せんせい)|the learned gentleman]の[地図(ちず)|map]', [
  '公子(こうし)が[運転(うんてん)|driving]し、先生(せんせい)が[隣(となり)|next to him]で[古(ふる)い|old]地図(ちず)を[広(ひろ)げた|spread out]。「[次(つぎ)|next]の交差点(こうさてん)を左折(させつ)だ」と先生(せんせい)が言(い)った。',
  'でも、そこには一方通行(いっぽうつうこう)の標識(ひょうしき)があった。「先生(せんせい)、[入(はい)れない|cannot go in]よ」「おかしいな。[百年前(ひゃくねんまえ)|a hundred years ago]は入(はい)れたのだが」',
  '[仕方(しかた)なく|having no choice]、二人(ふたり)は渋滞(じゅうたい)の[中(なか)|inside]を徐行(じょこう)した。[窓(まど)|window]の外(そと)に、[小(ちい)さな|little]たい[焼(や)き屋(や)|fish-waffle shop]が見(み)えた。「ふむ。[遠回(とおまわ)り|long way round]も、[悪(わる)くない|not bad]」',
], [
  ['先生(せんせい)は何(なに)を見(み)ていましたか。', 'An old map', 'A phone', 'A guidebook', 'The stars', 'He had an old paper map open beside the driver.'],
  ['どうして左折(させつ)できませんでしたか。', '一方通行(いっぽうつうこう)だったから', '[雪(ゆき)|snow]が[降(ふ)った|fell]から', '[車(くるま)|car]が[壊(こわ)れた|broke]から', '[眠(ねむ)かった|was sleepy]から', 'A sign showed that the street was one-way.'],
  ['先生(せんせい)は、[最後(さいご)に|in the end]どう思(おも)いましたか。', 'The long way round was not so bad', 'He wanted to go home', 'He was angry with the driver', 'He wanted to drive instead', 'He spotted a taiyaki shop, so the detour was worth it.'],
], ['[百年前(ひゃくねんまえ)の地図(ちず)]', 'Map from a hundred years ago', 'map']) };

export const DRIVE2 = { words: pack(`
運転(うんてん) ; driving ; [山(やま)|mountain]の[道(みち)|road]では、ゆっくり*[運転(うんてん)]する。 ; I drive slowly on mountain roads. ; うんでん,おんてん,うんどう
免許証(めんきょしょう) ; driving licence ; [受付(うけつけ)|reception desk]で*[免許証(めんきょしょう)]を[見(み)せた|showed]。 ; I showed my driving licence at the desk. ; めんきょうしょう,べんきょしょう,めんきょせい
借(か)りる ; to borrow, rent ; [空港(くうこう)|airport]で[車(くるま)|car]を*[借(か)りる]つもりだ。 ; I plan to rent a car at the airport. ; かえりる,しゃくりる,たりる ; key
返却(へんきゃく) ; returning (something rented) ; *[返却(へんきゃく)]は[五時(ごじ)|five o'clock]までにお願(ねが)いします。 ; Please return it by five o'clock. ; へんかく,はんきゃく,へんきょく
保険(ほけん) ; insurance ; [念(ねん)のため|just in case]、*[保険(ほけん)]に[入(はい)った|joined]。 ; I took out insurance, just in case. ; ほうけん,ほげん,ぼけん
給油(きゅうゆ) ; refuelling ; [返(かえ)す|give back][前(まえ)に|before]*[給油(きゅうゆ)]してください。 ; Please refuel before you return it. ; きゅうゆう,きょうゆ,ぎゅうゆ
料金所(りょうきんじょ) ; toll gate ; *[料金所(りょうきんじょ)]で[現金(げんきん)|cash]を[払(はら)った|paid]。 ; I paid cash at the toll gate. ; りょきんじょ,りょうかねしょ,りょうぎんじょ ; yen
駐車場(ちゅうしゃじょう) ; car park ; *[駐車場(ちゅうしゃじょう)]は[満車(まんしゃ)|full (of cars)]だった。 ; The car park was full. ; ちゅうしゃば,じゅうしゃじょう,ちゅしゃじょう ; car
傷(きず) ; scratch, damage ; [出発(しゅっぱつ)|departure]の前(まえ)に、[車(くるま)|car]の*[傷(きず)]を[確(たし)かめた|checked]。 ; Before setting off, I checked the car for scratches. ; いず,きじ,しょ
事故(じこ) ; accident ; *[事故(じこ)]のときは、ここに[電話(でんわ)|phone call]する。 ; If there is an accident, you call here. ; じご,しこ,じこう ; phone
高速道路(こうそくどうろ) ; motorway ; *[高速道路(こうそくどうろ)]なら、[二時間(にじかん)|two hours]で着(つ)く。 ; On the motorway, you get there in two hours. ; こうそくとうろ,たかはやどうろ,こうぞくどうろ
休憩所(きゅうけいじょ) ; rest stop ; *[休憩所(きゅうけいじょ)]で[名物(めいぶつ)|local speciality]のアイスを食(た)べた。 ; I ate the local ice cream at a rest stop. ; きゅけいじょ,きゅうけいば,やすみどころ ; icecream
`), story: tale('dusk | key volcano | traveller,grey | Two cats beside a car, with a volcano behind', '小(ちい)さな[傷(きず)|scratch]', [
  '旅人(たびびと)は阿蘇(あそ)で[一日(いちにち)|one day]、[車(くるま)|car]を借(か)りた。[返却(へんきゃく)|return]の前(まえ)に給油(きゅうゆ)をして、ほっと[息(いき)|breath]をついた。',
  'ところが、[ドアの下(した)|under the door]に小(ちい)さな傷(きず)がある。「どうしよう…」[正直(しょうじき)に|honestly]話(はな)すと、[店(みせ)|shop]の人(ひと)は[虫眼鏡(むしめがね)|magnifying glass]でじっと見(み)た。',
  '「これは傷(きず)じゃありませんよ」。[店(みせ)|shop]の人(ひと)が[布(ぬの)|cloth]で[拭(ふ)く|wipe]と、すっと[消(き)えた|disappeared]。それは、[猫(ねこ)|cat]の[足跡(あしあと)|pawprint]だった。',
], [
  ['旅人(たびびと)は[返(かえ)す|give back]前(まえ)に何(なに)をしましたか。', '給油(きゅうゆ)をした', '[車(くるま)|car]を[洗(あら)った|washed]', '[写真(しゃしん)|photo]を[撮(と)った|took]', '[昼寝(ひるね)|nap]をした', 'The traveller filled up before returning the car.'],
  ['旅人(たびびと)は[傷(きず)|scratch]を[見(み)つけて|find]、どうしましたか。', 'Told the shop honestly', 'Hid it with mud', 'Ran away', 'Called the police', 'The traveller owned up straight away.'],
  ['[本当(ほんとう)は|in truth]、何(なん)でしたか。', "A cat's pawprint", 'A deep scratch', 'A sticker', 'A leaf', 'It wiped off with a cloth: it was only a pawprint.'],
], ['[車(くるま)の鍵(かぎ)]', 'Key ring from the rental car', 'key']) };

export const BOOK = { words: pack(`
宿泊(しゅくはく) ; staying overnight, lodging ; *[宿泊(しゅくはく)]の[予約(よやく)|booking]は、[早(はや)い|early]ほうがいい。 ; It is better to book your stay early. ; しゅくとまり,すくはく,しゅはく ; ryokan
検索(けんさく) ; search ; [町(まち)|town]の[名前(なまえ)|name]を[入(い)れて|put in]、*[検索(けんさく)]する。 ; You type the name of the town and search. ; けんそく,けいさく,げんさく ; magnifier
日付(ひづけ) ; date (on the calendar) ; まず、*[日付(ひづけ)]を[選(えら)んで|choose]ください。 ; First, please choose the date. ; にちづけ,ひつき,にっぷ
人数(にんずう) ; number of people ; [部屋(へや)|room]ごとの*[人数(にんずう)]を[入(い)れる|put in]。 ; You enter the number of people for each room. ; にんかず,じんすう,にんす ; ; にんず
空室(くうしつ) ; vacant room ; [連休(れんきゅう)|long weekend]は*[空室(くうしつ)]がほとんどない。 ; There are hardly any vacant rooms on the long weekend. ; くうへや,からしつ,くうじつ ; bed
予算(よさん) ; budget ; *[予算(よさん)]は[一泊(いっぱく)|one night][一万円(いちまんえん)|10,000 yen]までだ。 ; My budget is up to 10,000 yen a night. ; ようさん,よざん,よそん ; yen
絞(しぼ)り込(こ)む ; to narrow down ; [温泉(おんせん)|hot spring]のある[宿(やど)|inn]だけに*[絞(しぼ)り込(こ)んだ]。 ; I narrowed it down to inns with a hot spring. ; しばりこんだ,しぼりくんだ,こうりこんだ
評価(ひょうか) ; rating ; *[評価(ひょうか)]が[高(たか)い|high][順(じゅん)|order]に[並(なら)べる|line up]。 ; I sort them from the highest rating. ; ひょか,へいか,ひょうが ; star
最寄(もよ)り駅(えき) ; nearest station ; *[最寄(もよ)り駅(えき)]から[歩(ある)いて|on foot][五分(ごふん)|five minutes]です。 ; It is five minutes on foot from the nearest station. ; さいよりえき,もやりえき,もよりき ; train
送迎(そうげい) ; pick-up and drop-off ; [駅(えき)|station]まで[無料(むりょう)|free]の*[送迎(そうげい)]があります。 ; There is a free shuttle to and from the station. ; そうけい,おくりむかい,そうごう ; bus
禁煙(きんえん) ; non-smoking ; *[禁煙(きんえん)]の[部屋(へや)|room]をお願(ねが)いします。 ; A non-smoking room, please. ; きんねん,ぎんえん,きんけむり
予約(よやく) ; booking, reservation ; [確認(かくにん)|confirmation]のメールで*[予約(よやく)]の[番号(ばんごう)|number]を見(み)る。 ; I look for the booking number in the confirmation email. ; ようやく,よあく,よえき ; phone
`), story: tale('night | phone onsen | kaveh,alhaitham | Two cats looking at a phone late at night', '[完璧(かんぺき)|perfect]な[宿(やど)|inn]', [
  '[建築家(けんちくか)|the architect]は[夜中(よなか)|middle of the night]まで、[携帯(けいたい)|phone]で宿(やど)を検索(けんさく)していた。「[窓(まど)|window]の[形(かたち)|shape]が[美(うつく)しい|beautiful]宿(やど)がいい。評価(ひょうか)も[大事(だいじ)|important]だ！」',
  '[書記官(しょきかん)|the scribe]は[本(ほん)|book]から[目(め)|eyes]を[上(あ)げない|does not raise]。「予算(よさん)は？」「う…」。予算(よさん)で絞(しぼ)り込(こ)むと、[残(のこ)った|remained]のは[一軒(いっけん)|one (building)]だけだった。',
  '最寄(もよ)り駅(えき)から[二時間(にじかん)|two hours]、窓(まど)は[一(ひと)つ|one]。でも、写真(しゃしん)の[露天風呂(ろてんぶろ)|open-air bath]の[上(うえ)|above]には、[星(ほし)|stars]がいっぱい。建築家(けんちくか)は[静(しず)かに|quietly]「予約(よやく)」を[押(お)した|pressed]。',
], [
  ['[建築家(けんちくか)|the architect]は何(なに)を[大事(だいじ)|important]にしていましたか。', '[窓(まど)|window]の[形(かたち)|shape]と評価(ひょうか)', '[近(ちか)い|near][店(みせ)|shops]', '[広(ひろ)い|wide][駐車場(ちゅうしゃじょう)|car park]', '[静(しず)かな|quiet][図書館(としょかん)|library]', 'He cared about beautiful windows, and about the rating.'],
  ['予算(よさん)で絞(しぼ)り込(こ)むと、どうなりましたか。', 'Only one inn was left', 'Nothing was left', 'A hundred inns were left', 'The site closed', 'With his budget, just one inn remained.'],
  ['どうしてその宿(やど)に[決(き)めました|decided]か。', 'The open-air bath had a sky full of stars', 'It was next to the station', 'It had the most windows', 'His friend chose it', 'The photo showed the outdoor bath under the stars.'],
], ['[星空(ほしぞら)の露天風呂(ろてんぶろ)]', 'Postcard of a bath under the stars', 'onsen']) };

export const BOOK2 = { words: pack(`
素泊(すど)まり ; room only, no meals ; [外(そと)|outside]で食(た)べたいから、*[素泊(すど)まり]にした。 ; I want to eat out, so I chose room only. ; そどまり,すとまり,もとどまり
朝食付(ちょうしょくつ)き ; breakfast included ; *[朝食付(ちょうしょくつ)き]のプランを[選(えら)んだ|chose]。 ; I chose a plan with breakfast included. ; あさしょくつき,ちょうしょくふき,ちょうじきつき ; egg
二食付(にしょくつ)き ; breakfast and dinner included ; [旅館(りょかん)|traditional inn]は*[二食付(にしょくつ)き]が[多(おお)い|many]。 ; Many traditional inns include breakfast and dinner. ; ふたしょくつき,にじきつき,にしょくふき ; ryokan
和室(わしつ) ; Japanese-style room ; [畳(たたみ)|tatami]の*[和室(わしつ)]でごろごろしたい。 ; I want to laze about in a Japanese-style room with tatami. ; わへや,わじつ,かしつ ; tatami
洋室(ようしつ) ; Western-style room ; ベッドがいいので、*[洋室(ようしつ)]にします。 ; I prefer a bed, so I will take a Western-style room. ; ようへや,ようじつ,おうしつ ; bed
料金(りょうきん) ; charge, price ; [週末(しゅうまつ)|weekend]は*[料金(りょうきん)]が[高(たか)くなる|goes up]。 ; Prices go up at the weekend. ; りょきん,りょうかね,りょうぎん ; yen
税込(ぜいこ)み ; tax included ; [一泊(いっぱく)|one night]*[税込(ぜいこ)み][八千円(はっせんえん)|8,000 yen]です。 ; It is 8,000 yen a night, tax included. ; ぜいごみ,せいこみ,ぜいいりみ
支払(しはら)い ; payment ; *[支払(しはら)い]はカードでお願(ねが)いします。 ; I would like to pay by card. ; しばらい,ささえはらい,しふつい
現地(げんち) ; on site, at the place itself ; お[金(かね)|money]は*[現地(げんち)]で[払(はら)います|pay]。 ; You pay when you get there. ; けんち,げんじ,うつつち
取消料(とりけしりょう) ; cancellation fee ; [前日(ぜんじつ)|the day before]から*[取消料(とりけしりょう)]がかかる。 ; There is a cancellation fee from the day before. ; とりしょうりょう,しゅしょうりょう,とりげしりょう
変更(へんこう) ; change (to a plan) ; [到着(とうちゃく)|arrival]の[時間(じかん)|time]を*[変更(へんこう)]したい。 ; I would like to change my arrival time. ; へんごう,はんこう,へんきょう ; clock
確認(かくにん) ; checking, confirming ; [最後(さいご)に|finally]、[内容(ないよう)|details]を*[確認(かくにん)]してください。 ; Finally, please check the details. ; かくじん,かくみとめ,がくにん
`), story: tale('onsen | ryokan tatami | navia,wriothesley | Two cats arriving at an inn', 'たった[一文字(いちもじ)|one letter]', [
  '[会長(かいちょう)|the president]は[旅館(りょかん)|traditional inn]に着(つ)いて、[胸(むね)|chest]を[張(は)った|puffed out]。「二食付(にしょくつ)きの和室(わしつ)、[二名(にめい)|two people]よ！」[受付(うけつけ)|reception]の[猫(ねこ)|cat]は、[画面(がめん)|screen]を見(み)て[固(かた)まった|froze]。',
  '「お[客様(きゃくさま)|valued guest]、[十二名(じゅうにめい)|twelve people]で予約(よやく)されています…」。お[茶(ちゃ)|tea][好(ず)き|lover]の[友人(ゆうじん)|friend]が[低(ひく)い|low][声(こえ)|voice]で言(い)った。「だから確認(かくにん)しろと言(い)ったんだ」',
  '[廊下(ろうか)|corridor]には、もう[十二人分(じゅうににんぶん)|servings for twelve]の[夕食(ゆうしょく)|dinner]が[並(なら)んで|lined up]いた。会長(かいちょう)は[携帯(けいたい)|phone]を[出(だ)した|took out]。「変更(へんこう)は[要(い)らない|no need]わ。みんなを[呼(よ)ぶ|call]の！」',
], [
  ['[会長(かいちょう)|the president]は、どんな[部屋(へや)|room]を予約(よやく)しましたか。', '二食付(にしょくつ)きの和室(わしつ)', '素泊(すど)まりの洋室(ようしつ)', '朝食付(ちょうしょくつ)きの洋室(ようしつ)', '[窓(まど)|window]のない[部屋(へや)|room]', 'She booked a Japanese-style room with breakfast and dinner.'],
  ['何(なに)を[間違(まちが)えました|got wrong]か。', 'The number of guests', 'The date', 'The town', 'The price', 'She had booked for twelve people instead of two.'],
  ['[会長(かいちょう)|the president]は[最後(さいご)に|in the end]どうしましたか。', 'Invited everyone to join', 'Cancelled the booking', 'Ate twelve dinners herself', 'Went home', 'Rather than change the booking, she called all her friends.'],
], ['[旅館(りょかん)の下駄箱(げたばこ)の鍵(かぎ)]', 'Shoe locker key from the inn', 'locker']) };
