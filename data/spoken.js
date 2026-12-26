// Words a voice tends to misread when it is given the kanji, so it is given the kana for these and the kanji for everything else.
// Found by having a dictionary-based reader guess every sentence in the app. Kana alone would lose the natural rise and fall.
export const AS_KANA = `
主(しゅ) 御使(みつかい) 御名(みな) 御国(みくに) 救主(すくいぬし) 情深(なさけぶか) 災(わざわい) 免(まぬか) 照(てら) 退(ど)け 祈(いのり) 義(ぎ) 代(よ) 印(しるし) 杯(さかずき)
薬師(くすし) 公子(こうし) 妃(きさき) 海月(くらげ) 塵歌壺(じんかこ) 七天神像(しちてんしんぞう) 甘味処(かんみどころ) 茶館(ちゃかん) 展望所(てんぼうしょ) 風車(かざぐるま) 風車菊(かざぐるまぎく)
辛(から) 辛(つら) 一辛(いちから) 十辛(じゅっから) 米(こめ) 丼(どんぶり) 綿(めん) 紅葉(もみじ) 札(ふだ) 金(きん) 牧場(まきば) 木(き)の葉(は) 故郷(こきょう) 寂(さび)
一日(いちにち) 一日中(いちにちじゅう) 明日(あした) 一行(いちぎょう) 十(とお) 何(なん) 何(なに) 角(かど) 後(あと) た方(かた) 幼(おさ)な子(ご) 幼(おさ) 羊飼(ひつじかい) 狩人(かりゅうど) 入(い)っ
空(から) 空(あ)い 空(す)い 空(す)く 開(あ)い 開(ひら)い 入(はい)れ 抱(だ)い
`.trim().split(/\s+/);
/** Written another way for the voice. */
export const INSTEAD = [['十分(じゅっぷん)', '10分'], ['十分前(じゅっぷんまえ)', '10分前'], ['十分後(じゅっぷんご)', '10分後']];
