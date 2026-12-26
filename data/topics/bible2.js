// More Bible topics. Verses are the 口語訳 (1954/1955), copied exactly from the Japan Bible Society's own search page.
// Never change the wording. ／ marks a line break in the printed text. See the lesson skill's bible.md.
import { pack, passage } from '../pack.js';

/** pack, with the reference of each excerpt in front. */
const verses = (text) => text.trim().split('\n').map((row) => {
  const at = row.indexOf(';');
  return { ...pack(row.slice(at + 1))[0], ref: row.slice(0, at).trim() };
});

export const KEEPER = { words: verses(`
詩篇 121:1 ; 助(たす)け ; help ; わが*[助(たす)け]は、どこから[来(く)る|come]であろうか。 ; Where will my help come from? ; じょけ,だすけ,すけ ; heart
詩篇 121:1 ; 山(やま) ; mountain ; わたしは*[山(やま)]にむかって[目(め)|eyes]をあげる。 ; I raise my eyes to the mountains. ; やみ,やも,まや ; mountain
詩篇 121:2 ; 天(てん) ; heaven ; わが[助(たす)け|help]は、*[天(てん)]と[地(ち)|earth]を[造(つく)られた|made][主(しゅ)|the Lord]から[来(く)る|come]。 ; My help comes from the Lord, who made heaven and earth. ; でん,そら,たん ; cloud
詩篇 121:3 ; 足(あし) ; foot ; [主(しゅ)|the Lord]はあなたの*[足(あし)]の[動(うご)かされる|be moved]のをゆるされない。 ; He will not let your foot slip. ; あじ,たし,うで ; footprints
詩篇 121:3 ; 守(まも)る ; to protect, keep ; あなたを*[守(まも)る][者(もの)|one]はまどろむことがない。 ; The one who keeps you never dozes. ; もまる,しゅる,まわる ; shield
詩篇 121:4 ; 眠(ねむ)る ; to sleep ; まどろむこともなく、*[眠(ねむ)る]こともない。 ; He neither dozes nor sleeps. ; ねる,みんる,ねまる ; bed
詩篇 121:5 ; 陰(かげ) ; shade, shadow ; [主(しゅ)|the Lord]はあなたの[右(みぎ)の手(て)|right hand]をおおう*[陰(かげ)]である。 ; The Lord is the shade over your right hand. ; がけ,かけ,かべ ; tree
詩篇 121:6 ; 昼(ひる) ; daytime ; *[昼(ひる)]は[太陽(たいよう)|sun]があなたを[撃(う)つ|strike]ことなく、 ; The sun will not strike you by day, ; ちゅう,よる,びる ; sun
詩篇 121:6 ; 月(つき) ; moon ; [夜(よる)|night]は*[月(つき)]があなたを[撃(う)つ|strike]ことはない。 ; nor the moon by night. ; ほし,すき,づき ; moon
詩篇 121:7 ; 災(わざわい) ; disaster, harm ; すべての*[災(わざわい)]を[免(まぬか)れさせ|let escape]、 ; He keeps you clear of every harm, ; さい,わざおい,わさわい ; lightning
詩篇 121:7 ; 命(いのち) ; life ; またあなたの*[命(いのち)]を[守(まも)られる|protects]。 ; and he guards your life. ; めい,いのし,みこと ; flame
`), story: passage('dusk | mountain moon | traveller | A traveller looking up at the mountains', '[助(たす)け|help]はどこから', [
  ['詩篇 121:1', 'わたしは[山(やま)|mountain]にむかって[目(め)|eyes]をあげる。わが[助(たす)け|my help]は、どこから[来(く)る|come]であろうか。', 'I raise my eyes to the mountains. Where will my help come from?'],
  ['詩篇 121:2', 'わが[助(たす)け|help]は、[天(てん)|heaven]と[地(ち)|earth]を[造(つく)られた|made][主(しゅ)|the Lord]から[来(く)る|comes]。', 'My help comes from the Lord, who made heaven and earth.'],
  ['詩篇 121:3', '[主(しゅ)|the Lord]はあなたの[足(あし)|foot]の[動(うご)かされる|be moved]のをゆるされない。あなたを[守(まも)る|protect][者(もの)|one]はまどろむことがない。', 'He will not let your foot slip. The one who keeps you never dozes.'],
  ['詩篇 121:4', '[見(み)よ|look, behold]、イスラエルを[守(まも)る|protect][者(もの)|one]は／まどろむこともなく、[眠(ねむ)る|sleep]こともない。', 'See, the one who keeps Israel neither dozes nor sleeps.'],
  ['詩篇 121:5', '[主(しゅ)|the Lord]はあなたを[守(まも)る|protect][者(もの)|one]、／[主(しゅ)|the Lord]はあなたの[右(みぎ)|right]の[手(て)|hand]をおおう[陰(かげ)|shade]である。', 'The Lord is your keeper, the shade over your right hand.'],
  ['詩篇 121:6', '[昼(ひる)|daytime]は[太陽(たいよう)|sun]があなたを[撃(う)つ|strike]ことなく、／[夜(よる)|night]は[月(つき)|moon]があなたを[撃(う)つ|strike]ことはない。', 'The sun will not strike you by day, nor the moon by night.'],
  ['詩篇 121:7', '[主(しゅ)|the Lord]はあなたを[守(まも)って|protects]、すべての[災(わざわい)|harm]を[免(まぬか)れさせ|let escape]、／またあなたの[命(いのち)|life]を[守(まも)られる|protects]。', 'The Lord keeps you clear of every harm and guards your life.'],
  ['詩篇 121:8', '[主(しゅ)|the Lord]は[今(いま)|now]からとこしえに[至(いた)る|reach]まで、あなたの[出(で)る|go out]と[入(はい)る|come in]とを[守(まも)られる|will protect]であろう。', 'The Lord will watch over your going out and coming in, from now and for ever.'],
], [
  ['「どこから来(く)るであろうか」を、今(いま)の言葉(ことば)で言(い)うと？', 'どこから来(く)るだろうか', 'どこから来(き)たのか', 'どこへ行(い)くのか', 'どこにも来(こ)ない', '〜であろう is the older, formal form of 〜だろう.'],
  ['「まどろむことがない」とは、どういう意味(いみ)ですか。', 'He is always watching', 'He is often tired', 'He sleeps lightly', 'He comes only at night', 'まどろむ means to doze. The keeper never even nods off.'],
], ['旅人(たびびと)の山(やま)', 'The traveller\u2019s mountain', 'mountain']) };

export const PRAYER = { words: verses(`
マタイ 6:9 ; 祈(いの)る ; to pray ; だから、あなたがたはこう*[祈(いの)りなさい]、 ; So, pray like this: ; きりなさい,いかりなさい,いなりなさい ; candle
マタイ 6:9 ; 父(ちち) ; father ; [天(てん)|heaven]にいますわれらの*[父(ちち)]よ、 ; Our Father in heaven, ; とう,はは,じち ; heart
マタイ 6:9 ; 御名(みな) ; (God's) name ; *[御名(みな)]があがめられますように。 ; may your name be honoured. ; おな,ごめい,みめい ; scroll
マタイ 6:10 ; 御国(みくに) ; (God's) kingdom ; *[御国(みくに)]がきますように。 ; May your kingdom come. ; おくに,ごこく,みこく ; crown
マタイ 6:10 ; 行(おこな)う ; to carry out, do ; みこころが[天(てん)|heaven]に*[行(おこな)われる]とおり、 ; Just as your will is done in heaven, ; いわれる,いかわれる,ぎょうわれる
マタイ 6:10 ; 地(ち) ; earth, ground ; *[地(ち)]にも[行(おこな)われます|be done]ように。 ; may it be done on earth too. ; しち,ちい,し ; sprout
マタイ 6:11 ; 食物(しょくもつ) ; food ; わたしたちの[日(ひ)ごと|daily]の*[食物(しょくもつ)]を、 ; Our food for each day, ; しょくぶつ,たべもの,じきもつ ; bread
マタイ 6:12 ; 負債(ふさい) ; debt ; わたしたちの*[負債(ふさい)]をもおゆるしください。 ; Forgive us our debts, too. ; ふせき,ぶさい,まけさい ; yen
マタイ 6:13 ; 試(こころ)み ; trial, temptation ; わたしたちを*[試(こころ)み]に[会(あ)わせないで|do not let us meet]、 ; Do not bring us into temptation, ; ためみ,しみ,こころよみ
マタイ 6:13 ; 救(すく)う ; to save, rescue ; [悪(あ)しき|evil][者(もの)|one]からお*[救(すく)い]ください。 ; Save us from the evil one. ; きゅうい,すい,たすい ; crook
`), story: passage('night | candle bread | white | A cat sitting quietly by a candle', '[主(しゅ)の祈(いの)り|the Lord\u2019s Prayer]', [
  ['マタイ 6:9', 'だから、あなたがたはこう[祈(いの)りなさい|pray]、／[天(てん)|heaven]にいますわれらの[父(ちち)|father]よ、／[御名(みな)|your name]があがめられますように。', 'So, pray like this: Our Father in heaven, may your name be honoured.'],
  ['マタイ 6:10', '[御国(みくに)|your kingdom]がきますように。みこころが[天(てん)|heaven]に[行(おこな)われる|is done]とおり、／[地(ち)|earth]にも[行(おこな)われます|be done]ように。', 'May your kingdom come. Just as your will is done in heaven, may it be done on earth too.'],
  ['マタイ 6:11', 'わたしたちの[日(ひ)|day]ごとの[食物(しょくもつ)|food]を、／きょうもお[与(あた)え|give]ください。', 'Give us our daily food today as well.'],
  ['マタイ 6:12', 'わたしたちに[負債(ふさい)|debt]のある[者(もの)|person]をゆるしましたように、／わたしたちの[負債(ふさい)|debt]をもおゆるしください。', 'Forgive us our debts, as we have forgiven those who owe us.'],
  ['マタイ 6:13', 'わたしたちを[試(こころ)み|temptation]に[会(あ)わせないで|do not let us meet]、／[悪(あ)しき|evil][者(もの)|one]からお[救(すく)い|save]ください。', 'Do not bring us into temptation, but save us from the evil one.'],
], [
  ['「きますように」の「〜ように」は、何(なに)を表(あらわ)しますか。', 'A wish or prayer', 'A comparison', 'A refusal', 'A past habit', '〜ますように at the end of a sentence is a wish. You also see it on Star Festival papers.'],
  ['毎日(まいにち)、何(なに)をくださいと祈(いの)っていますか。', '食物(しょくもつ)', 'お金(かね)', '力(ちから)', '服(ふく)', 'The prayer asks for each day\u2019s food.'],
], ['祈(いの)りのろうそく', 'A prayer candle', 'candle']) };

export const BLESSED = { words: verses(`
マタイ 5:3 ; 貧(まず)しい ; poor ; こころの*[貧(まず)しい][人(ひと)たち|people]は、さいわいである、 ; Blessed are the poor in spirit, ; とぼしい,びんしい,まぶしい
マタイ 5:3 ; 天国(てんごく) ; kingdom of heaven ; *[天国(てんごく)]は[彼(かれ)ら|they]のものである。 ; the kingdom of heaven is theirs. ; てんごう,あまくに,でんごく ; cloud
マタイ 5:4 ; 悲(かな)しむ ; to grieve ; *[悲(かな)しんで]いる[人(ひと)たち|people]は、さいわいである、 ; Blessed are those who grieve, ; ひしんで,くるしんで,たのしんで ; tear
マタイ 5:4 ; 慰(なぐさ)める ; to comfort ; [彼(かれ)ら|they]は*[慰(なぐさ)められる]であろう。 ; they will be comforted. ; いめられる,なぐられる,なくさめられる ; heart
マタイ 5:5 ; 柔和(にゅうわ) ; gentle, meek ; *[柔和(にゅうわ)]な[人(ひと)たち|people]は、さいわいである、 ; Blessed are the gentle, ; じゅうわ,にゅわ,やわわ ; sheep
マタイ 5:6 ; 義(ぎ) ; righteousness ; *[義(ぎ)]に[飢(う)え|hunger]かわいている[人(ひと)たち|people]は、さいわいである、 ; Blessed are those who hunger and thirst for what is right, ; き,よし,げ ; scale
マタイ 5:8 ; 清(きよ)い ; pure, clean ; [心(こころ)|heart]の*[清(きよ)い][人(ひと)たち|people]は、さいわいである、 ; Blessed are the pure in heart, ; せいい,ぎよい,きよらい ; shine
マタイ 5:8 ; 神(かみ) ; God ; [彼(かれ)ら|they]は*[神(かみ)]を[見(み)る|see]であろう。 ; they will see God. ; かに,がみ,かも ; shine
マタイ 5:9 ; 平和(へいわ) ; peace ; *[平和(へいわ)]をつくり[出(だ)す|bring about][人(ひと)たち|people]は、さいわいである、 ; Blessed are the peacemakers, ; びょうわ,へわ,ひらわ ; dove
マタイ 5:9 ; 呼(よ)ぶ ; to call ; [彼(かれ)ら|they]は[神(かみ)の子(こ)|children of God]と*[呼(よ)ばれる]であろう。 ; they will be called children of God. ; こばれる,よまれる,えらばれる ; bell
`), story: passage('day | dove mountain | white,ginger,grey | Cats gathered on a hillside', 'さいわいである', [
  ['マタイ 5:3', '「こころの[貧(まず)しい|poor][人(ひと)|people]たちは、さいわいである、／[天国(てんごく)|kingdom of heaven]は[彼(かれ)ら|they]のものである。', 'Blessed are the poor in spirit: the kingdom of heaven is theirs.'],
  ['マタイ 5:4', '[悲(かな)しんで|grieving]いる[人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]は[慰(なぐさ)められる|be comforted]であろう。', 'Blessed are those who grieve: they will be comforted.'],
  ['マタイ 5:5', '[柔和(にゅうわ)|gentle]な[人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]は[地(ち)|earth]を[受(う)けつぐ|inherit]であろう。', 'Blessed are the gentle: they will inherit the earth.'],
  ['マタイ 5:6', '[義(ぎ)|righteousness]に[飢(う)え|hunger]かわいている[人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]は[飽(あ)き足(た)りる|be filled]ようになるであろう。', 'Blessed are those who hunger and thirst for what is right: they will be filled.'],
  ['マタイ 5:7', 'あわれみ[深(ぶか)い|full of][人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]はあわれみを[受(う)ける|receive]であろう。', 'Blessed are the merciful: they will receive mercy.'],
  ['マタイ 5:8', '[心(こころ)|heart]の[清(きよ)い|pure][人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]は[神(かみ)|God]を[見(み)る|see]であろう。', 'Blessed are the pure in heart: they will see God.'],
  ['マタイ 5:9', '[平和(へいわ)|peace]をつくり[出(だ)す|bring about][人(ひと)|people]たちは、さいわいである、／[彼(かれ)ら|they]は[神(かみ)|God]の[子(こ)|child]と[呼(よ)ばれる|be called]であろう。', 'Blessed are the peacemakers: they will be called children of God.'],
], [
  ['悲(かな)しんでいる人(ひと)たちは、どうなりますか。', '慰(なぐさ)められる', '地(ち)を受(う)けつぐ', '神(かみ)を見(み)る', '笑(わら)われる', 'Those who grieve will be comforted.'],
  ['神(かみ)の子(こ)と呼(よ)ばれるのは、誰(だれ)ですか。', 'Peacemakers', 'The rich', 'The strong', 'The wise', '平和をつくり出す人たち means people who bring about peace.'],
], ['平和(へいわ)の鳩(はと)', 'The dove of peace', 'dove']) };

export const EASTER = { words: verses(`
ルカ 24:1 ; 週(しゅう) ; week ; *[週(しゅう)]の[初(はじ)めの日(ひ)|first day]、 ; On the first day of the week, ; じゅう,まわり,しゅ ; clock
ルカ 24:1 ; 夜明(よあ)け ; daybreak ; *[夜明(よあ)け][前(まえ)|before]に、 ; before daybreak, ; やめい,よるあけ,やあけ ; sunrise
ルカ 24:1 ; 香料(こうりょう) ; spices ; [用意(ようい)|prepare]しておいた*[香料(こうりょう)]を[携(たずさ)えて|carry]、 ; carrying the spices they had prepared, ; かおりょう,こうりゅう,ごうりょう ; potion
ルカ 24:1 ; 墓(はか) ; tomb ; [用意(ようい)|prepare]しておいた[香料(こうりょう)|spices]を[携(たずさ)えて|carry]、*[墓(はか)]に[行(い)った|went]。 ; they went to the tomb with the spices they had prepared. ; ぼ,ばか,はが ; openTomb
ルカ 24:2 ; 石(いし) ; stone ; *[石(いし)]が[墓(はか)|tomb]からころがしてあるので、 ; the stone had been rolled away from the tomb, ; いそ,いわ,いじ ; rock
ルカ 24:4 ; 途方(とほう)にくれる ; to be at a loss ; そのため*[途方(とほう)にくれて]いると、 ; While they were at a loss about this, ; とかたにくれて,どほうにくれて,みちかたにくれて
ルカ 24:4 ; 輝(かがや)く ; to shine ; *[輝(かがや)いた][衣(ころも)|robes]を[着(き)た|wearing]ふたりの[者(もの)|persons]が、 ; two figures in shining robes ; きらいた,ひかいた,かがいた ; shine
ルカ 24:4 ; 現(あらわ)れる ; to appear ; [彼(かれ)ら|they]に*[現(あらわ)れた]。 ; appeared to them. ; げんれた,うまれた,あふれた ; angel
ルカ 24:5 ; 驚(おどろ)く ; to be startled ; [女(おんな)たち|the women]は*[驚(おどろ)き][恐(おそ)れて|afraid]、 ; The women were startled and afraid, ; きょうき,おとろき,あどろき
ルカ 24:5 ; 顔(かお) ; face ; *[顔(かお)]を[地(ち)|ground]に[伏(ふ)せて|lower]いると、 ; as they bowed their faces to the ground, ; がん,かほ,かい ; mask
ルカ 24:6 ; 思(おも)い出(だ)す ; to remember ; お[話(はな)し|talk]になったことを*[思(おも)い出(だ)しなさい]。 ; Remember what he told you. ; しいだしなさい,おもいでしなさい,おぼいだしなさい ; sprout
`), story: passage('dusk | openTomb sunrise | white,calico | Two cats at an open tomb at sunrise', '[夜明(よあ)け|daybreak]の[墓(はか)|tomb]', [
  ['ルカ 24:1', '[週(しゅう)|week]の[初(はじ)め|beginning]の[日(ひ)|day]、[夜明(よあ)け|daybreak][前(まえ)|before]に、[女(おんな)|women]たちは[用意(ようい)|prepare]しておいた[香料(こうりょう)|spices]を[携(たずさ)えて|carrying]、[墓(はか)|tomb]に[行(い)った|went]。', 'On the first day of the week, before daybreak, the women went to the tomb with the spices they had prepared.'],
  ['ルカ 24:2', 'ところが、[石(いし)|stone]が[墓(はか)|tomb]からころがしてあるので、', 'But the stone had been rolled away from the tomb,'],
  ['ルカ 24:3', '[中(なか)|inside]にはいってみると、[主(しゅ)|the Lord]イエスのからだが[見当(みあた)らなかった|was not to be found]。', 'and when they went in, they did not find the body of the Lord Jesus.'],
  ['ルカ 24:4', 'そのため[途方(とほう)|(at a) loss]にくれていると、[見(み)よ|behold]、[輝(かがや)いた|shining][衣(ころも)|robes]を[着(き)た|wearing]ふたりの[者(もの)|persons]が、[彼(かれ)ら|they]に[現(あらわ)れた|appeared]。', 'While they were at a loss, two figures in shining robes appeared to them.'],
  ['ルカ 24:5', '[女(おんな)|women]たちは[驚(おどろ)き|startled][恐(おそ)れて|afraid]、[顔(かお)|face]を[地(ち)|ground]に[伏(ふ)せて|lower]いると、このふたりの[者(もの)|persons]が[言(い)った|said]、「あなたがたは、なぜ[生(い)きた|living][方(かた)|person]を[死人(しにん)|the dead]の[中(なか)|among]にたずねているのか。', 'The women were afraid and bowed their faces to the ground. The two said, "Why are you looking for the living among the dead?'],
  ['ルカ 24:6', 'そのかたは、ここにはおられない。よみがえられたのだ。まだガリラヤにおられたとき、あなたがたにお[話(はな)し|talk]になったことを[思(おも)い出(だ)しなさい|remember]。', 'He is not here. He has risen. Remember what he told you while he was still in Galilee.'],
], [
  ['石(いし)は、どうなっていましたか。', 'It had been rolled away', 'It was broken', 'It was too heavy to move', 'It was shining', 'ころがしてある: the stone had already been rolled aside.'],
  ['「おられない」は、どんな言葉(ことば)ですか。', 'A respectful form of いない', 'A rude form of いない', 'The past of いる', 'A command', 'おられる is a respectful way to say いる, used here for Jesus.'],
], ['朝(あさ)の墓(はか)', 'The open tomb at dawn', 'openTomb']) };

export const CREATION = { words: verses(`
創世記 1:1 ; 創造(そうぞう) ; creation ; はじめに[神(かみ)|God]は[天(てん)|heaven]と[地(ち)|earth]とを*[創造(そうぞう)]された。 ; In the beginning God created heaven and earth. ; そうそう,ぞうぞう,つくぞう ; star
創世記 1:2 ; 形(かたち) ; form, shape ; [地(ち)|earth]は*[形(かたち)]なく、むなしく、 ; The earth had no form and was empty, ; がたち,かだち,かたな
創世記 1:2 ; 淵(ふち) ; the deep, abyss ; やみが*[淵(ふち)]のおもてにあり、 ; darkness lay over the deep, ; ぶち,えん,ふし ; wave
創世記 1:2 ; 霊(れい) ; spirit ; [神(かみ)|God]の*[霊(れい)]が[水(みず)|water]のおもてをおおっていた。 ; the spirit of God covered the waters. ; れん,れ,えい ; wind
創世記 1:2 ; 水(みず) ; water ; [神(かみ)|God]の[霊(れい)|spirit]が*[水(みず)]のおもてをおおっていた。 ; the spirit of God covered the waters. ; むず,みす,みつ ; wave
創世記 1:3 ; 光(ひかり) ; light ; [神(かみ)|God]は「*[光(ひかり)]あれ」と[言(い)われた|said]。 ; God said, "Let there be light." ; こう,ひがり,ひかげ ; shine
創世記 1:4 ; 良(よ)い ; good ; [神(かみ)|God]はその[光(ひかり)|light]を[見(み)て|saw]、*[良(よ)し]とされた。 ; God saw the light and called it good. ; りょうし,いし,やし ; smile
創世記 1:4 ; 分(わ)ける ; to divide ; [神(かみ)|God]はその[光(ひかり)|light]とやみとを*[分(わ)けられた]。 ; God divided the light from the darkness. ; ふんけられた,ぶけられた,さけられた ; scale
創世記 1:5 ; 夜(よる) ; night ; やみを*[夜(よる)]と[名(な)づけられた|named]。 ; He named the darkness night. ; ひる,よろ,やる ; moon
創世記 1:5 ; 夕(ゆう) ; evening ; *[夕(ゆう)]となり、また[朝(あさ)|morning]となった。 ; Evening came, and then morning. ; せき,ゆ,た ; sunrise
創世記 1:5 ; 第一日(だいいちにち) ; the first day ; *[第一日(だいいちにち)]である。 ; It was the first day. ; だいついたち,だいいっぴ,たいいちにち ; sun
`), story: passage('night | star wave shine | spirit | Light breaking over dark water', '「[光(ひかり)|light]あれ」', [
  ['創世記 1:1', 'はじめに[神(かみ)|God]は[天(てん)|heaven]と[地(ち)|earth]とを[創造(そうぞう)|creation]された。', 'In the beginning God created heaven and earth.'],
  ['創世記 1:2', '[地(ち)|earth]は[形(かたち)|form]なく、むなしく、やみが[淵(ふち)|the deep]のおもてにあり、[神(かみ)|God]の[霊(れい)|spirit]が[水(みず)|water]のおもてをおおっていた。', 'The earth had no form and was empty. Darkness lay over the deep, and the spirit of God covered the waters.'],
  ['創世記 1:3', '[神(かみ)|God]は「[光(ひかり)|light]あれ」と[言(い)われた|said]。すると[光(ひかり)|light]があった。', 'God said, "Let there be light." And there was light.'],
  ['創世記 1:4', '[神(かみ)|God]はその[光(ひかり)|light]を[見(み)て|saw]、[良(よ)し|good]とされた。[神(かみ)|God]はその[光(ひかり)|light]とやみとを[分(わ)けられた|divided]。', 'God saw the light and called it good. He divided the light from the darkness.'],
  ['創世記 1:5', '[神(かみ)|God]は[光(ひかり)|light]を[昼(ひる)|day]と[名(な)づけ|named]、やみを[夜(よる)|night]と[名(な)づけられた|named]。[夕(ゆう)|evening]となり、また[朝(あさ)|morning]となった。[第一日(だいいちにち)|the first day]である。', 'God named the light day and the darkness night. Evening came, and then morning: the first day.'],
], [
  ['「光(ひかり)あれ」は、今(いま)の言葉(ことば)でどういう意味(いみ)ですか。', 'Let there be light', 'There was light', 'Is there any light?', 'There is no light', 'あれ is the command form of ある, "to be".'],
  ['神(かみ)は、やみを何(なん)と名(な)づけましたか。', '夜(よる)', '昼(ひる)', '夕(ゆう)', '朝(あさ)', 'Darkness was named night, and light was named day.'],
], ['初(はじ)めての光(ひかり)', 'The first light', 'shine']) };
