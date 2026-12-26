// Topic: food and cafés.
export const LESSON = [
  {
    type: 'picture',
    word: '[急須(きゅうす)|teapot]',
    meaning: 'Japanese teapot',
    text: '[お客(きゃく)さん|customer]のために、*[急須(きゅうす)|teapot]で[お茶(ちゃ)|tea]を[入(い)れた|made (tea)]。',
    english: 'I made tea in a teapot for the customer.',
    choices: [
      { icon: 'yakan', label: '[やかん]', note: 'kettle' },
      { icon: 'kyusu', label: '[急須(きゅうす)]', note: 'teapot', right: true },
      { icon: 'yunomi', label: '[湯(ゆ)のみ]', note: 'tea cup' },
      { icon: 'chawan', label: '[茶(ちゃ)わん]', note: 'tea bowl' },
    ],
  },
  {
    type: 'meaning',
    word: '[控(ひか)えめ|modest, restrained]',
    meaning: 'modest, not too strong',
    picture: 'slice',
    text: '[この店(みせ)|this shop]のケーキは[甘(あま)さ|sweetness]が*[控(ひか)えめ|modest, restrained]で、[食(た)べやすい|easy to eat]。',
    english: "This shop's cakes aren't too sweet, so they're easy to eat.",
    choices: [
      { en: 'stronger than usual' },
      { en: 'modest, not too strong', right: true },
      { en: 'artificial' },
      { en: 'different every day' },
    ],
  },
  {
    type: 'reading',
    word: '[湯気(ゆげ)|steam]',
    meaning: 'steam (from something hot)',
    picture: 'steaming',
    text: '*[湯気(ゆげ)|steam]が[立(た)っている|is rising]お[抹茶(まっちゃ)|matcha]を、ゆっくり[飲(の)んだ|drank]。',
    english: 'I slowly drank the steaming matcha.',
    choices: [{ jp: 'ゆき' }, { jp: 'とうき' }, { jp: 'ゆげ', right: true }, { jp: 'ゆうき' }],
  },
  {
    type: 'typing',
    word: '[香(かお)り|smell, aroma]',
    meaning: 'nice smell, aroma',
    picture: 'bread',
    text: '[朝(あさ)|morning]、カフェに[入(はい)る|enter]と、[焼(や)きたて|freshly baked]の[パン|bread]の*[香(かお)り|smell, aroma]がした。',
    english: 'When I went into the café in the morning, it smelled of freshly baked bread.',
    answer: 'かおり',
  },
  {
    type: 'gap',
    word: '[予約(よやく)|reservation]',
    meaning: 'reservation, booking',
    picture: 'cake',
    text: '[人気(にんき)|popular]のケーキだから、[早(はや)めに|early]*[予約(よやく)|reservation]しておいたほうがいい。',
    english: "It's a popular cake, so you'd better reserve one early.",
    choices: [
      { jp: '[修理(しゅうり)]', note: 'repair' },
      { jp: '[約束(やくそく)]', note: 'promise' },
      { jp: '[失敗(しっぱい)]', note: 'failure' },
      { jp: '[予約(よやく)]', note: 'reservation', right: true },
    ],
  },
  {
    type: 'story',
    art: 'cafe',
    title: '[雪(ゆき)|snow]の[夜(よる)|night]のお[客(きゃく)さん|customer, guest]',
    paragraphs: [
      '[雪(ゆき)|snow]が[静(しず)かに|quietly][降(ふ)る|fall][夜(よる)|night]、[猫(ねこ)|cat]のカフェに[小(ちい)さな|small]お[客(きゃく)さん|customer, guest]が[来(き)た|came]。[真(ま)っ白(しろ)な|pure white][子猫(こねこ)|kitten]だった。',
      '「[温(あたた)かい|warm]ものをください。でも、お[金(かね)|money]がありません。」[子猫(こねこ)|kitten]は[恥(は)ずかしそうに|looking embarrassed][言(い)った|said]。',
      '[店長(てんちょう)|shop manager]の[三毛猫(みけねこ)|calico cat]は[少(すこ)し|a little][考(かんが)えて|thought, and]、[湯気(ゆげ)|steam]の[立(た)つ|rise][抹茶(まっちゃ)|matcha]ミルクを[出(だ)した|served]。[甘(あま)い|sweet][香(かお)り|aroma]がした。「[代(か)わりに|in return]、[歌(うた)|song]を[一(ひと)つ|one][聞(き)かせてくれる|let me hear]？」',
      '[子猫(こねこ)|kitten]が[歌(うた)い始(はじ)める|start singing]と、[窓(まど)|window]の[外(そと)|outside]の[雪(ゆき)|snow]が[星(ほし)|star]のように[光(ひか)り出(だ)した|began to shine]。[客(きゃく)|customers]はみんな、[思(おも)わず|(see question 3)][手(て)|hand]を[止(と)めた|stopped]。',
      '[翌朝(よくあさ)|the next morning]、[子猫(こねこ)|kitten]の[姿(すがた)|figure, sight of]はなかった。テーブルの[上(うえ)|on top]には、[溶(と)けない|does not melt][雪(ゆき)|snow]の[結晶(けっしょう)|crystal]が[一(ひと)つ|one][残(のこ)されていた|had been left]。',
    ],
    questions: [
      {
        prompt: '[子猫(こねこ)|kitten]は、どうして[恥(は)ずかしそう|looking embarrassed]でしたか。',
        choices: [
          { jp: '[歌(うた)]が[下手(へた)]だったから' }, { jp: 'お[金(かね)]がなかったから', right: true },
          { jp: '[店(みせ)]が[込(こ)んでいた]から' }, { jp: '[寒(さむ)くて][震(ふる)えていた]から' },
        ],
        english: 'The kitten was embarrassed because it had no money.',
      },
      {
        prompt: '[店長(てんちょう)|shop manager]は、[子猫(こねこ)|kitten]に[何(なに)|what]を[頼(たの)みましたか|asked for]。',
        choices: [
          { jp: '[店(みせ)]を[手伝(てつだ)う]こと' }, { jp: '[雪(ゆき)]を[片(かた)づける]こと' },
          { jp: '[歌(うた)]を[歌(うた)う]こと', right: true }, { jp: '[翌朝(よくあさ)]また[来(く)る]こと' },
        ],
        english: 'The manager asked the kitten to sing a song.',
      },
      {
        prompt: '「[思(おも)わず][手(て)|hand]を[止(と)めた|stopped]」の「[思(おも)わず]」は、どんな[意味(いみ)|meaning]ですか。',
        choices: [
          { en: 'without meaning to', right: true }, { en: 'as they had planned' }, { en: 'unwillingly' }, { en: 'one after another' },
        ],
        english: '思わず: you do something before you realise it.',
      },
    ],
  },
];
