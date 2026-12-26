// Bible topics. Verses are the 口語訳 (1954/1955), copied exactly from the Japan Bible Society's own search page.
// Never change the wording. ／ marks a line break in the printed text.
import { w } from '../word.js';
const q = (prompt, right, wrong, english) => ({ prompt, english, choices: [right, ...wrong].map((c, i) => ({ [/[ぁ-んァ-ン一-龯]/.test(c) ? 'jp' : 'en']: c, right: i === 0 })) });
const v = (ref, text, english) => ({ ref, text, english });
const from = (ref, word) => ({ ...word, ref });
export const CREDIT = '『聖書 1954年、1955年改訳』©1954,1955,1975,1984,2002 日本聖書協会';

export const PEACE = { words: [
  from('詩篇 23:1', w('[牧者(ぼくしゃ)]', 'shepherd', '[主(しゅ)|the Lord]はわたしの*[牧者(ぼくしゃ)]であって、', 'The Lord is my shepherd,', 'ぼくじゃ,まきしゃ,ぼくし', 'crook')),
  from('ヨハネ 14:27', w('[平安(へいあん)]', 'peace (of heart)', 'わたしは*[平安(へいあん)]をあなたがたに[残(のこ)して行(い)く|leave behind]。', 'I leave you peace.', 'へいわ,ひらあん,びょうあん', 'dove')),
  from('詩篇 23:3', w('[魂(たましい)]', 'soul', '[主(しゅ)|the Lord]はわたしの*[魂(たましい)]をいきかえらせ、', 'He brings my soul back to life,', 'たまし,こころ,だましい')),
  from('詩篇 23:3', w('[導(みちび)く]', 'to guide, lead', 'わたしを[正(ただ)しい|right][道(みち)|path]に*[導(みちび)かれる]。', 'He leads me on the right path.', 'みちひかれる,まねかれる,ひかれる')),
  from('詩篇 23:4', w('[谷(たに)]', 'valley', 'たといわたしは[死(し)|death]の[陰(かげ)|shadow]の*[谷(たに)]を[歩(あゆ)む|walk]とも、', 'Even if I walk through the valley of the shadow of death,', 'だに,やま,さわ')),
  from('詩篇 23:4', w('[恐(おそ)れる]', 'to fear', 'わざわいを*[恐(おそ)れません]。', 'I fear no harm.', 'おぼれません,つかれません,おどれません')),
  from('詩篇 23:4', w('[慰(なぐさ)める]', 'to comfort', 'あなたのむちと、あなたのつえはわたしを*[慰(なぐさ)めます]。', 'Your rod and your staff comfort me.', 'なぐさみます,おさめます,いましめます')),
  from('マタイ 11:28', w('[重荷(おもに)]', 'heavy burden', 'すべて*[重荷(おもに)]を[負(お)うて|carry][苦労(くろう)|hardship]している[者(もの)|person]は、', 'All who struggle under a heavy burden,', 'おもみ,おもか,じゅうに')),
  from('マタイ 11:28', w('[休(やす)む]', 'to rest', 'あなたがたを*[休(やす)ませて]あげよう。', 'I will give you rest.', 'やすまぜて,すませて,なやませて')),
  from('ピリピ 4:6', w('[祈(いの)り]', 'prayer', '[感謝(かんしゃ)|thanks]をもって*[祈(いのり)]と[願(ねが)い|request]とをささげ、', 'Offer your prayers and requests with thanks,', 'ねがい,いわい,いかり')),
  from('ピリピ 4:6', w('[感謝(かんしゃ)]', 'thanks, gratitude', 'ただ、[事(こと)ごと|everything]に、*[感謝(かんしゃ)]をもって', 'In everything, with thanks,', 'かんしょ,げんしゃ,かんじゃ')),
  from('ピリピ 4:7', w('[守(まも)る]', 'to protect', 'キリスト・イエスにあって*[守(まも)る]であろう。', 'will guard you in Christ Jesus.', 'かたる,めぐる,さわる')),
], story: {
  type: 'story', art: 'peace', title: '[主(しゅ)|the Lord]はわたしの[牧者(ぼくしゃ)|shepherd]',
  verses: [
    v('詩篇 23:1', '[主(しゅ)|the Lord]はわたしの[牧者(ぼくしゃ)|shepherd]であって、／わたしには[乏(とぼ)しい|lacking]ことがない。', 'The Lord is my shepherd, so I lack nothing.'),
    v('詩篇 23:2', '[主(しゅ)|the Lord]はわたしを[緑(みどり)|green]の[牧場(まきば)|pasture]に[伏(ふ)させ|make lie down]、／いこいのみぎわに[伴(ともな)われる|accompany, lead]。', 'He lets me lie down in green pastures and leads me to restful waters.'),
    v('詩篇 23:3', '[主(しゅ)|the Lord]はわたしの[魂(たましい)|soul]をいきかえらせ、／み[名(な)|name]のためにわたしを[正(ただ)しい|right][道(みち)|path]に[導(みちび)かれる|lead]。', 'He revives my soul, and leads me on the right path for his name.'),
    v('詩篇 23:4', 'たといわたしは[死(し)|death]の[陰(かげ)|shadow]の[谷(たに)|valley]を[歩(あゆ)む|walk]とも、／わざわいを[恐(おそ)れません|do not fear]。あなたがわたしと[共(とも)|together]におられるからです。あなたのむちと、あなたのつえはわたしを[慰(なぐさ)めます|comfort]。', 'Even if I walk through the valley of the shadow of death, I fear no harm, because you are with me. Your rod and staff comfort me.'),
  ],
  questions: [
    q('この[詩(し)|poem]で、[主(しゅ)|the Lord]は[何(なに)|what]にたとえられていますか。', '[羊(ひつじ)]を[守(まも)る][人(ひと)]', ['[国(くに)]の[王(おう)]', '[病気(びょうき)]を[治(なお)す][人(ひと)]', '[道(みち)]を[作(つく)る][人(ひと)]'], 'The Lord is compared to a shepherd (牧者).'),
    q('どうして「わざわいを[恐(おそ)れません|do not fear]」と[言(い)って|say]いますか。', '[主(しゅ)]が[共(とも)]におられるから', ['[谷(たに)]が[明(あか)るい]から', '[自分(じぶん)]が[強(つよ)い]から', '[道(みち)]を[知(し)っている]から'], 'Because the Lord is with the speaker.'),
    q('「たとい～とも」は、どんな[意味(いみ)|meaning]ですか。', 'even if', ['because', 'as soon as', 'instead of'], 'たとい～とも is an older form of たとえ～ても, "even if".'),
  ] } };

export const LOVE = { words: [
  from('Ⅰヨハネ 4:7', w('[愛(あい)]', 'love', '*[愛(あい)]は、[神(かみ)|God]から[出(で)た|came from]ものなのである。', 'Love comes from God.', 'あえ,おもい,めぐみ', 'heart')),
  from('ヨハネ 3:16', w('[永遠(えいえん)]', 'eternal, eternity', '*[永遠(えいえん)]の[命(いのち)|life]を[得(え)る|gain]ためである。', 'so that they may have eternal life.', 'えいおん,えんえい,ながとお')),
  from('ヨハネ 3:16', w('[命(いのち)]', 'life', '[永遠(えいえん)|eternal]の*[命(いのち)]を[得(え)る|gain]ためである。', 'so that they may have eternal life.', 'いぬち,いのり,いのし')),
  from('ヨハネ 3:16', w('[滅(ほろ)びる]', 'to perish', 'ひとりも*[滅(ほろ)びないで]、', 'so that not one may perish,', 'ほころびないで,のびないで,おろびないで')),
  from('ヨハネ 3:16', w('[信(しん)じる]', 'to believe', '[御子(みこ)|the Son]を*[信(しん)じる][者(もの)|person]が', 'those who believe in the Son', 'しんしる,かんじる,めいじる')),
  from('Ⅰコリント 13:4', w('[寛容(かんよう)]', 'patient, tolerant', '[愛(あい)|love]は*[寛容(かんよう)]であり、', 'Love is patient,', 'かんよ,げんよう,かんゆう')),
  from('Ⅰコリント 13:4', w('[情深(なさけぶか)い]', 'kind, compassionate', '[愛(あい)|love]は*[情深(なさけぶか)い]。', 'Love is kind.', 'じょうふかい,おもいぶかい,こころぶかい')),
  from('Ⅰコリント 13:4', w('[誇(ほこ)る]', 'to boast', '[愛(あい)|love]は[高(たか)ぶらない|is not proud]、*[誇(ほこ)らない]。', 'Love is not proud and does not boast.', 'ほごらない,おこらない,のこらない')),
  from('Ⅰコリント 13:6', w('[真理(しんり)]', 'truth', '[不義(ふぎ)|wrongdoing]を[喜(よろこ)ばないで|not rejoice in]*[真理(しんり)]を[喜(よろこ)ぶ|rejoice in]。', 'It takes no joy in wrongdoing, but rejoices in the truth.', 'しんりん,まり,しんに')),
  from('Ⅰコリント 13:7', w('[耐(た)える]', 'to endure', 'すべてを*[耐(た)える]。', 'It endures everything.', 'たいる,さえる,こたえる')),
  from('Ⅰコリント 13:13', w('[信仰(しんこう)]', 'faith', 'いつまでも[存続(そんぞく)|continue to exist]するものは、*[信仰(しんこう)]と[希望(きぼう)|hope]と[愛(あい)|love]と、この[三(みっ)つ|three]である。', 'The things that last forever are these three: faith, hope and love.', 'しんきょう,しんごう,しんよう')),
  from('Ⅰコリント 13:13', w('[希望(きぼう)]', 'hope', 'いつまでも[存続(そんぞく)|continue to exist]するものは、[信仰(しんこう)|faith]と*[希望(きぼう)]と[愛(あい)|love]と、この[三(みっ)つ|three]である。', 'The things that last forever are these three: faith, hope and love.', 'きほう,きもう,けぼう', 'shine')),
], story: {
  type: 'story', art: 'love', title: '[愛(あい)|love]は[寛容(かんよう)|patient]であり',
  verses: [
    v('Ⅰコリント 13:4', '[愛(あい)|love]は[寛容(かんよう)|patient]であり、[愛(あい)|love]は[情深(なさけぶか)い|kind]。また、ねたむことをしない。[愛(あい)|love]は[高(たか)ぶらない|is not proud]、[誇(ほこ)らない|does not boast]。', 'Love is patient and kind. It does not envy. It is not proud and does not boast.'),
    v('Ⅰコリント 13:5', '[不作法(ぶさほう)|bad manners]をしない、[自分(じぶん)|oneself]の[利益(りえき)|benefit]を[求(もと)めない|does not seek]、いらだたない、[恨(うら)み|grudge]をいだかない。', 'It is not rude, does not seek its own benefit, is not irritable, and holds no grudges.'),
    v('Ⅰコリント 13:6', '[不義(ふぎ)|wrongdoing]を[喜(よろこ)ばないで|not rejoice in][真理(しんり)|truth]を[喜(よろこ)ぶ|rejoice in]。', 'It takes no joy in wrongdoing, but rejoices in the truth.'),
    v('Ⅰコリント 13:7', 'そして、すべてを[忍(しの)び|bear]、すべてを[信(しん)じ|believe]、すべてを[望(のぞ)み|hope]、すべてを[耐(た)える|endure]。', 'It bears all things, believes all things, hopes all things, endures all things.'),
    v('Ⅰコリント 13:13', 'このように、いつまでも[存続(そんぞく)|continue to exist]するものは、[信仰(しんこう)|faith]と[希望(きぼう)|hope]と[愛(あい)|love]と、この[三(みっ)つ|three]である。このうちで[最(もっと)も|most][大(おお)いなる|great]ものは、[愛(あい)|love]である。', 'So these three last forever: faith, hope and love. And the greatest of them is love.'),
  ],
  questions: [
    q('[愛(あい)|love]は、どんなものだと[書(か)いて|written]ありますか。', '[寛容(かんよう)]で、[情深(なさけぶか)い]', ['[自分(じぶん)]の[利益(りえき)]を[求(もと)める]', 'すぐにいらだつ', '[人(ひと)]をねたむ'], 'Love is patient and kind.'),
    q('[三(みっ)つ|three]のうちで、[最(もっと)も|most][大(おお)いなる|great]ものは[何(なに)|what]ですか。', '[愛(あい)]', ['[信仰(しんこう)]', '[希望(きぼう)]', '[真理(しんり)]'], 'The greatest is love.'),
    q('「[恨(うら)み|grudge]をいだかない」は、どんな[意味(いみ)|meaning]ですか。', 'does not hold a grudge', ['does not tell lies', 'does not give up', 'does not show off'], '恨みをいだく: to hold a grudge.'),
  ] } };

export const STRENGTH = { words: [
  from('イザヤ 40:31', w('[翼(つばさ)]', 'wings', 'わしのように*[翼(つばさ)]をはって、のぼることができる。', 'They can rise with wings like eagles.', 'つばめ,つぱさ,うばさ', 'wings')),
  from('イザヤ 40:31', w('[力(ちから)]', 'strength, power', 'しかし[主(しゅ)|the Lord]を[待(ま)ち望(のぞ)む|wait for with hope][者(もの)|person]は[新(あら)たなる|new]*[力(ちから)]を[得(え)|gain]、', 'But those who wait for the Lord gain new strength,', 'ちかな,ちがら,かたな')),
  from('イザヤ 40:31', w('[疲(つか)れる]', 'to get tired', '[走(はし)っても|even if running]*[疲(つか)れる]ことなく、', 'They run and do not grow tired,', 'たおれる,つがれる,はなれる')),
  from('イザヤ 41:10', w('[助(たす)ける]', 'to help', 'わたしはあなたを[強(つよ)く|strong]し、あなたを*[助(たす)け]、', 'I will strengthen you and help you,', 'たずけ,さずけ,あずけ')),
  from('イザヤ 41:10', w('[勝利(しょうり)]', 'victory', 'わが*[勝利(しょうり)]の[右(みぎ)|right]の[手(て)|hand]をもって、', 'with my victorious right hand,', 'しょり,かつり,しょうりょ', 'trophy')),
  from('ヨシュア 1:9', w('[命(めい)じる]', 'to command', 'わたしはあなたに*[命(めい)じた]ではないか。', 'Have I not commanded you?', 'いのちじた,めんじた,かんじた')),
  from('ヨシュア 1:9', w('[雄々(おお)しい]', 'brave, courageous', '[強(つよ)く|strong]、また*[雄々(おお)しく]あれ。', 'Be strong and courageous.', 'ゆうゆうしく,おしく,めめしく')),
  from('ヨシュア 1:9', w('[共(とも)に]', 'together with', 'あなたの[神(かみ)|God]、[主(しゅ)|the Lord]が*[共(とも)に]おられるゆえ、', 'because the Lord your God is with you,', 'どもに,きょうに,まれに')),
  from('エレミヤ 29:11', w('[計画(けいかく)]', 'plan', 'わたしがあなたがたに[対(たい)して|towards]いだいている*[計画(けいかく)]はわたしが[知(し)っている|know]。', 'I know the plans I have for you.', 'けいが,けいかき,けっかく')),
  from('エレミヤ 29:11', w('[将来(しょうらい)]', 'future', 'あなたがたに*[将来(しょうらい)]を[与(あた)え|give]、', 'to give you a future,', 'しょらい,しょうらん,みらい')),
  from('エレミヤ 29:11', w('[与(あた)える]', 'to give', '[希望(きぼう)|hope]を*[与(あた)えよう]とするものである。', 'to give you hope.', 'かなえよう,おしえよう,つたえよう')),
  from('エレミヤ 29:11', w('[災(わざわい)]', 'disaster, harm', 'それは*[災(わざわい)]を[与(あた)えよう|try to give]というのではなく、', 'They are not plans to bring disaster,', 'わざはい,さいわい,まじわい')),
], story: {
  type: 'story', art: 'strength', title: '[新(あら)たなる|new][力(ちから)|strength]',
  verses: [
    v('イザヤ 41:10', '[恐(おそ)れてはならない|do not fear]、わたしはあなたと[共(とも)に|together with]いる。[驚(おどろ)いてはならない|do not be dismayed]、わたしはあなたの[神(かみ)|God]である。わたしはあなたを[強(つよ)く|strong]し、あなたを[助(たす)け|help]、／わが[勝利(しょうり)|victory]の[右(みぎ)|right]の[手(て)|hand]をもって、あなたをささえる。', "Don't be afraid, I am with you. Don't be dismayed, I am your God. I will strengthen you and help you, and hold you up with my victorious right hand."),
    v('イザヤ 40:31', 'しかし[主(しゅ)|the Lord]を[待(ま)ち望(のぞ)む|wait for with hope][者(もの)|person]は[新(あら)たなる|new][力(ちから)|strength]を[得(え)|gain]、／わしのように[翼(つばさ)|wings]をはって、のぼることができる。[走(はし)っても|even if running][疲(つか)れる|get tired]ことなく、／[歩(ある)いても|even if walking][弱(よわ)る|weaken]ことはない。', 'But those who wait for the Lord gain new strength and rise with wings like eagles. They run and do not tire, walk and do not weaken.'),
    v('ピリピ 4:13', 'わたしを[強(つよ)く|strong]して[下(くだ)さる|(kindly) do]かたによって、[何事(なにごと)|anything]でもすることができる。', 'Through the one who makes me strong, I can do anything.'),
  ],
  questions: [
    q('どうして[恐(おそ)れて|fear]はならないのですか。', '[神(かみ)]が[共(とも)に]いるから', ['[敵(てき)]がいないから', '[夜(よる)]が[明(あ)けた]から', '[一人(ひとり)]で[強(つよ)い]から'], 'Because God is with you.'),
    q('[主(しゅ)|the Lord]を[待(ま)ち望(のぞ)む|wait for with hope][者(もの)|person]は、どうなりますか。', '[新(あら)たなる][力(ちから)]を[得(え)る]', ['すぐに[疲(つか)れる]', '[翼(つばさ)]を[失(うしな)う]', '[早(はや)く][走(はし)れなく]なる'], 'They gain new strength.'),
    q('「～てはならない」は、どんな[意味(いみ)|meaning]ですか。', 'must not', ['do not need to', 'would like to', 'have already'], '～てはならない is a firm, formal "must not".'),
  ] } };

export const NATIVITY = { words: [
  from('ルカ 2:8', w('[羊(ひつじ)]', 'sheep', '[野宿(のじゅく)|sleeping outdoors]しながら*[羊(ひつじ)]の[群(む)れ|flock]の[番(ばん)|watch]をしていた。', 'They were sleeping outdoors, keeping watch over their flock of sheep.', 'やぎ,ひづじ,ようじ', 'sheep')),
  from('ルカ 2:9', w('[御使(みつかい)]', 'angel', 'すると[主(しゅ)|the Lord]の*[御使(みつかい)]が[現(あらわ)れ|appear]、', 'Then an angel of the Lord appeared,', 'みつかえ,ごし,みつがい', 'angel')),
  from('ルカ 2:9', w('[栄光(えいこう)]', 'glory', '[主(しゅ)|the Lord]の*[栄光(えいこう)]が[彼(かれ)ら|them]をめぐり[照(てら)した|shone]ので、', 'and the glory of the Lord shone around them,', 'えいごう,さかひかり,えこう', 'shine')),
  from('ルカ 2:12', w('[飼葉(かいば)おけ]', 'manger', '[布(ぬの)|cloth]にくるまって*[飼葉(かいば)おけ]の[中(なか)|inside]に[寝(ね)かして|lay down]あるのを[見(み)る|see]であろう。', 'You will see him wrapped in cloth and lying in a manger.', 'しようおけ,かいはおけ,しばおけ', 'manger')),
  from('ルカ 2:14', w('[平和(へいわ)]', 'peace', 'み[心(こころ)|will, heart]にかなう[人々(ひとびと)|people]に*[平和(へいわ)]があるように', 'may there be peace to the people who please him', 'へいは,びょうわ,へわ', 'dove')),
  from('ルカ 2:8', w('[野宿(のじゅく)]', 'sleeping outdoors', '[羊飼(ひつじかい)|shepherd]たちが[夜(よる)|night]、*[野宿(のじゅく)]しながら', 'Shepherds, sleeping outdoors at night,', 'のしゅく,やしゅく,のやど')),
  from('ルカ 2:8', w('[群(む)れ]', 'flock, herd', '[羊(ひつじ)|sheep]の*[群(む)れ]の[番(ばん)|watch]をしていた。', 'They were watching over their flock of sheep.', 'ぐんれ,くれ,もれ')),
  from('ルカ 2:9', w('[現(あらわ)れる]', 'to appear', '[主(しゅ)|the Lord]の[御使(みつかい)|angel]が*[現(あらわ)れ]、', 'An angel of the Lord appeared,', 'あわられ,うまれ,げんれ')),
  from('ルカ 2:10', w('[民(たみ)]', 'the people', 'すべての*[民(たみ)]に[与(あた)えられる|be given][大(おお)きな|great][喜(よろこ)び|joy]を、', 'great joy that is given to all the people', 'たに,だみ,かみ')),
  from('ルカ 2:10', w('[喜(よろこ)び]', 'joy', '[大(おお)きな|great]*[喜(よろこ)び]を、あなたがたに[伝(つた)える|tell]。', 'I bring you news of great joy.', 'ようこび,さけび,ほころび')),
  from('ルカ 2:11', w('[救主(すくいぬし)]', 'Saviour', 'あなたがたのために*[救主(すくいぬし)]がお[生(うま)れ|be born]になった。', 'A Saviour has been born for you.', 'きゅうしゅ,すくいしゅ,すいぬし')),
  from('ルカ 2:13', w('[天(てん)]', 'heaven', 'おびただしい*[天(てん)]の[軍勢(ぐんぜい)|army, host]が[現(あらわ)れ|appear]、', 'A vast army of heaven appeared,', 'でん,そら,てい')),
], story: {
  type: 'story', art: 'nativity', title: '[羊飼(ひつじかい)|shepherd]たちの[夜(よる)|night]',
  verses: [
    v('ルカ 2:8', 'さて、この[地方(ちほう)|region]で[羊飼(ひつじかい)|shepherd]たちが[夜(よる)|night]、[野宿(のじゅく)|sleeping outdoors]しながら[羊(ひつじ)|sheep]の[群(む)れ|flock]の[番(ばん)|watch]をしていた。', 'In that region, shepherds were sleeping outdoors at night, watching over their flock.'),
    v('ルカ 2:9', 'すると[主(しゅ)|the Lord]の[御使(みつかい)|angel]が[現(あらわ)れ|appear]、[主(しゅ)|the Lord]の[栄光(えいこう)|glory]が[彼(かれ)ら|them]をめぐり[照(てら)した|shone]ので、[彼(かれ)ら|they]は[非常(ひじょう)に|extremely][恐(おそ)れた|were afraid]。', "An angel of the Lord appeared and the Lord's glory shone around them, and they were terrified."),
    v('ルカ 2:10', '[御使(みつかい)|angel]は[言(い)った|said]、「[恐(おそ)れるな|do not be afraid]。[見(み)よ|look]、すべての[民(たみ)|people]に[与(あた)えられる|be given][大(おお)きな|great][喜(よろこ)び|joy]を、あなたがたに[伝(つた)える|tell]。', 'The angel said, "Don\'t be afraid. Look, I bring you news of great joy for all the people.'),
    v('ルカ 2:11', 'きょうダビデの[町(まち)|town]に、あなたがたのために[救主(すくいぬし)|Saviour]がお[生(うま)れ|be born]になった。このかたこそ[主(しゅ)|Lord]なるキリストである。', 'Today, in the town of David, a Saviour has been born for you. He is Christ the Lord.'),
    v('ルカ 2:12', 'あなたがたは、[幼(おさ)な子(ご)|infant]が[布(ぬの)|cloth]にくるまって[飼葉(かいば)おけ|manger]の[中(なか)|inside]に[寝(ね)かして|lay down]あるのを[見(み)る|see]であろう。それが、あなたがたに[与(あた)えられる|be given]しるしである」。', 'You will see a baby wrapped in cloth and lying in a manger. That is the sign given to you."'),
    v('ルカ 2:13', 'するとたちまち、おびただしい[天(てん)|heaven]の[軍勢(ぐんぜい)|army, host]が[現(あらわ)れ|appear]、[御使(みつかい)|angel]と[一緒(いっしょ)に|together]なって[神(かみ)|God]をさんびして[言(い)った|said]、', 'Suddenly a vast army of heaven appeared with the angel, praising God and saying,'),
    v('ルカ 2:14', '「いと[高(たか)き|high]ところでは、[神(かみ)|God]に[栄光(えいこう)|glory]があるように、／[地(ち)|earth]の[上(うえ)|on]では、み[心(こころ)|will, heart]にかなう[人々(ひとびと)|people]に[平和(へいわ)|peace]があるように」。', '"Glory to God in the highest, and on earth, peace to the people who please him."'),
  ],
  questions: [
    q('[羊飼(ひつじかい)|shepherd]たちは、[夜(よる)|night]に[何(なに)|what]をしていましたか。', '[羊(ひつじ)]の[番(ばん)]をしていた', ['[町(まち)]で[寝(ね)ていた]', '[星(ほし)]を[数(かぞ)えていた]', '[歌(うた)]を[歌(うた)っていた]'], 'They were watching over their sheep.'),
    q('「しるし」は、[何(なに)|what]ですか。', '[飼葉(かいば)おけ]の[中(なか)]の[幼(おさ)な子(ご)]', ['[空(そら)]の[大(おお)きな][星(ほし)]', '[羊(ひつじ)]の[群(む)れ]', '[金(きん)]の[王冠(おうかん)]'], 'The sign was the baby lying in the manger.'),
    q('「[恐(おそ)れるな]」は、どんな[意味(いみ)|meaning]ですか。', 'do not be afraid', ['do not go away', 'do not tell anyone', 'do not wake up'], 'Verb + な is a strong "don\'t": 恐れるな, "do not be afraid".'),
  ] } };

export const WORSHIP = { words: [
  w('[賛美(さんび)]', 'praise', '[教会(きょうかい)|church]で、みんなと*[賛美(さんび)]の[歌(うた)|song]を[歌(うた)う|sing]。', 'At church, I sing songs of praise with everyone.', 'さんぴ,ざんび,さんみ', 'harp'),
  w('[十字架(じゅうじか)]', 'cross', '[教会(きょうかい)|church]の[屋根(やね)|roof]に[白(しろ)い|white]*[十字架(じゅうじか)]が[見(み)える|can be seen]。', "You can see a white cross on the church's roof.", 'じゅうじが,とおじか,じゅじか', 'cross'),
  from('詩篇 100:4', w('[門(もん)]', 'gate', '[感謝(かんしゃ)|thanks]しつつ、その*[門(もん)]に[入(い)り|enter]、', 'Enter his gates with thanks,', 'かべ,ぼん,むん', 'gate')),
  from('詩篇 100:5', w('[主(しゅ)]', 'the Lord', '*[主(しゅ)]は[恵(めぐ)み|grace]ふかく、', 'The Lord is full of grace,', 'じゅ,しょ,しゅん')),
  from('詩篇 100:5', w('[恵(めぐ)み]', 'grace, blessing', '[主(しゅ)|the Lord]は*[恵(めぐ)み]ふかく、', 'The Lord is full of grace,', 'けいみ,めくみ,たのみ')),
  from('詩篇 100:2', w('[仕(つか)える]', 'to serve', '[喜(よろこ)び|joy]をもって[主(しゅ)|the Lord]に*[仕(つか)えよ]。', 'Serve the Lord with joy.', 'しえよ,とらえよ,つたえよ')),
  from('詩篇 100:1', w('[全地(ぜんち)]', 'all the earth', '*[全地(ぜんち)]よ、[主(しゅ)|the Lord]にむかって[喜(よろこ)ばしき|joyful][声(こえ)|voice]をあげよ。', 'All the earth, raise a joyful voice to the Lord.', 'ぜんじ,ぜんぢ,ぜんど')),
  from('詩篇 100:3', w('[造(つく)る]', 'to create', 'われらを*[造(つく)られた]ものは[主(しゅ)|the Lord]であって、', 'It is the Lord who made us,', 'ぞうられた,かたられた,おくられた')),
  from('詩篇 150:6', w('[息(いき)]', 'breath', '*[息(いき)]のあるすべてのものに[主(しゅ)|the Lord]をほめたたえさせよ。', 'Let everything that has breath praise the Lord.', 'いけ,いぎ,ゆき')),
  w('[救(すく)い]', 'salvation', '「*[救(すく)い]」は、[賛美(さんび)|praise]の[歌(うた)|song]によく[出(で)てくる|come up][言葉(ことば)|word]だ。', 'Salvation is a word that often comes up in worship songs.', 'きゅうい,すぐい,つくい'),
  w('[礼拝(れいはい)]', 'worship service', '[日曜日(にちようび)|Sunday]の[朝(あさ)|morning]、[家族(かぞく)|family]で*[礼拝(れいはい)]に[行(い)く|go]。', 'On Sunday mornings, my family goes to the worship service.', 'れいぱい,れいばい,れはい'),
  w('[歌詞(かし)]', 'lyrics', '*[歌詞(かし)]の[意味(いみ)|meaning]が[分(わ)かる|understand]と、[歌(うた)|song]がもっと[好(す)き|like]になる。', 'When you understand the lyrics, you love the song even more.', 'うたし,かじ,がし'),
], story: {
  type: 'story', art: 'worship', title: '[全地(ぜんち)|all the earth]よ、[喜(よろこ)びの|joyful][声(こえ)|voice]を',
  verses: [
    v('詩篇 100:1', '[全地(ぜんち)|all the earth]よ、[主(しゅ)|the Lord]にむかって[喜(よろこ)ばしき|joyful][声(こえ)|voice]をあげよ。', 'All the earth, raise a joyful voice to the Lord.'),
    v('詩篇 100:2', '[喜(よろこ)び|joy]をもって[主(しゅ)|the Lord]に[仕(つか)えよ|serve]。[歌(うた)いつつ|while singing]、そのみ[前(まえ)|presence]にきたれ。', 'Serve the Lord with joy. Come into his presence singing.'),
    v('詩篇 100:3', '[主(しゅ)|the Lord]こそ[神(かみ)|God]であることを[知(し)れ|know]。われらを[造(つく)られた|made]ものは[主(しゅ)|the Lord]であって、／われらは[主(しゅ)|the Lord]のものである。われらはその[民(たみ)|people]、その[牧(まき)|pasture]の[羊(ひつじ)|sheep]である。', 'Know that the Lord is God. He made us and we are his. We are his people, the sheep of his pasture.'),
    v('詩篇 100:4', '[感謝(かんしゃ)|thanks]しつつ、その[門(もん)|gate]に[入(い)り|enter]、／ほめたたえつつ、その[大庭(おおにわ)|courts]に[入(い)れ|enter]。[主(しゅ)|the Lord]に[感謝(かんしゃ)|thanks]し、そのみ[名(な)|name]をほめまつれ。', 'Enter his gates with thanks and his courts with praise. Thank the Lord and praise his name.'),
    v('詩篇 100:5', '[主(しゅ)|the Lord]は[恵(めぐ)み|grace]ふかく、そのいつくしみはかぎりなく、／そのまことはよろず[代(よ)|generation]に[及(およ)ぶ|reach]からである。', 'For the Lord is full of grace, his love has no end, and his faithfulness reaches all generations.'),
  ],
  questions: [
    q('どのように[主(しゅ)|the Lord]に[仕(つか)えよ|serve]と[書(か)いて|written]ありますか。', '[喜(よろこ)び]をもって', ['[静(しず)かに][泣(な)きながら]', '[一人(ひとり)]で', '[恐(おそ)れながら]'], 'With joy.'),
    q('われらは、[何(なに)|what]にたとえられていますか。', '[羊(ひつじ)]', ['[門(もん)]', '[歌(うた)]', '[鳥(とり)]'], "We are compared to sheep in the Lord's pasture."),
    q('「[歌(うた)いつつ]」は、どんな[意味(いみ)|meaning]ですか。', 'while singing', ['after singing', 'without singing', 'in order to sing'], '～つつ is a literary way to say ～ながら, "while doing".'),
  ] } };
