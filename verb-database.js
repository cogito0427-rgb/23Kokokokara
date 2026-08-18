// 日本語動詞データベース - N5～N1レベル
const verbDatabase = {
    N5: [
        // 一段動詞
        {
            kanji: "食べる",
            reading: "たべる",
            type: "一段動詞",
            forms: {
                te: "たべて",
                ta: "たべた",
                dictionary: "たべる",
                potential: "たべられる",
                passive: "たべられる",
                causative: "たべさせる",
                causativePassive: "たべさせられる"
            }
        },
        {
            kanji: "見る",
            reading: "みる",
            type: "一段動詞",
            forms: {
                te: "みて",
                ta: "みた",
                dictionary: "みる",
                potential: "みられる",
                passive: "みられる",
                causative: "みさせる",
                causativePassive: "みさせられる"
            }
        },
        {
            kanji: "起きる",
            reading: "おきる",
            type: "一段動詞",
            forms: {
                te: "おきて",
                ta: "おきた",
                dictionary: "おきる",
                potential: "おきられる",
                passive: "おきられる",
                causative: "おきさせる",
                causativePassive: "おきさせられる"
            }
        },
        {
            kanji: "寝る",
            reading: "ねる",
            type: "一段動詞",
            forms: {
                te: "ねて",
                ta: "ねた",
                dictionary: "ねる",
                potential: "ねられる",
                passive: "ねられる",
                causative: "ねさせる",
                causativePassive: "ねさせられる"
            }
        },
        // 五段動詞
        {
            kanji: "行く",
            reading: "いく",
            type: "五段動詞",
            forms: {
                te: "いって",
                ta: "いった",
                dictionary: "いく",
                potential: "いける",
                passive: "いかれる",
                causative: "いかせる",
                causativePassive: "いかせられる"
            }
        },
        {
            kanji: "書く",
            reading: "かく",
            type: "五段動詞",
            forms: {
                te: "かいて",
                ta: "かいた",
                dictionary: "かく",
                potential: "かける",
                passive: "かかれる",
                causative: "かかせる",
                causativePassive: "かかせられる"
            }
        },
        {
            kanji: "話す",
            reading: "はなす",
            type: "五段動詞",
            forms: {
                te: "はなして",
                ta: "はなした",
                dictionary: "はなす",
                potential: "はなせる",
                passive: "はなされる",
                causative: "はなさせる",
                causativePassive: "はなさせられる"
            }
        },
        {
            kanji: "待つ",
            reading: "まつ",
            type: "五段動詞",
            forms: {
                te: "まって",
                ta: "まった",
                dictionary: "まつ",
                potential: "まてる",
                passive: "またれる",
                causative: "またせる",
                causativePassive: "またせられる"
            }
        },
        {
            kanji: "飲む",
            reading: "のむ",
            type: "五段動詞",
            forms: {
                te: "のんで",
                ta: "のんだ",
                dictionary: "のむ",
                potential: "のめる",
                passive: "のまれる",
                causative: "のませる",
                causativePassive: "のませられる"
            }
        },
        {
            kanji: "買う",
            reading: "かう",
            type: "五段動詞",
            forms: {
                te: "かって",
                ta: "かった",
                dictionary: "かう",
                potential: "かえる",
                passive: "かわれる",
                causative: "かわせる",
                causativePassive: "かわせられる"
            }
        },
        // 不規則動詞
        {
            kanji: "する",
            reading: "する",
            type: "不規 則動詞",
            forms: {
                te: "して",
                ta: "した",
                dictionary: "する",
                potential: "できる",
                passive: "される",
                causative: "させる",
                causativePassive: "させられる"
            }
        },
        {
            kanji: "来る",
            reading: "くる",
            type: "不規 則動詞",
            forms: {
                te: "きて",
                ta: "きた",
                dictionary: "くる",
                potential: "こられる",
                passive: "こられる",
                causative: "こさせる",
                causativePassive: "こさせられる"
            }
        }
    ],
    N4: [
        {
            kanji: "働く",
            reading: "はたらく",
            type: "五段動詞",
            forms: {
                te: "はたらいて",
                ta: "はたらいた",
                dictionary: "はたらく",
                potential: "はたらける",
                passive: "はたらかれる",
                causative: "はたらかせる",
                causativePassive: "はたらかせられる"
            }
        },
        {
            kanji: "勉強する",
            reading: "べんきょうする",
            type: "不規 則動詞",
            forms: {
                te: "べんきょうして",
                ta: "べんきょうした",
                dictionary: "べんきょうする",
                potential: "べんきょうできる",
                passive: "べんきょうされる",
                causative: "べんきょうさせる",
                causativePassive: "べんきょうさせられる"
            }
        },
        {
            kanji: "教える",
            reading: "おしえる",
            type: "一段動詞",
            forms: {
                te: "おしえて",
                ta: "おしえた",
                dictionary: "おしえる",
                potential: "おしえられる",
                passive: "おしえられる",
                causative: "おしえさせる",
                causativePassive: "おしえさせられる"
            }
        },
        {
            kanji: "習う",
            reading: "ならう",
            type: "五段動詞",
            forms: {
                te: "ならって",
                ta: "ならった",
                dictionary: "ならう",
                potential: "ならえる",
                passive: "ならわれる",
                causative: "ならわせる",
                causativePassive: "ならわせられる"
            }
        },
        {
            kanji: "遊ぶ",
            reading: "あそぶ",
            type: "五段動詞",
            forms: {
                te: "あそんで",
                ta: "あそんだ",
                dictionary: "あそぶ",
                potential: "あそべる",
                passive: "あそばれる",
                causative: "あそばせる",
                causativePassive: "あそばせられる"
            }
        },
        {
            kanji: "歌う",
            reading: "うたう",
            type: "五段動詞",
            forms: {
                te: "うたって",
                ta: "うたった",
                dictionary: "うたう",
                potential: "うたえる",
                passive: "うたわれる",
                causative: "うたわせる",
                causativePassive: "うたわせられる"
            }
        },
        {
            kanji: "走る",
            reading: "はしる",
            type: "五段動詞",
            forms: {
                te: "はしって",
                ta: "はしった",
                dictionary: "はしる",
                potential: "はしれる",
                passive: "はしられる",
                causative: "はしらせる",
                causativePassive: "はしらせられる"
            }
        },
        {
            kanji: "入る",
            reading: "はいる",
            type: "五段動詞",
            forms: {
                te: "はいって",
                ta: "はいった",
                dictionary: "はいる",
                potential: "はいれる",
                passive: "はいられる",
                causative: "はいらせる",
                causativePassive: "はいらせられる"
            }
        },
        {
            kanji: "出る",
            reading: "でる",
            type: "一段動詞",
            forms: {
                te: "でて",
                ta: "でた",
                dictionary: "でる",
                potential: "でられる",
                passive: "でられる",
                causative: "でさせる",
                causativePassive: "でさせられる"
            }
        },
        {
            kanji: "帰る",
            reading: "かえる",
            type: "五段動詞",
            forms: {
                te: "かえって",
                ta: "かえった",
                dictionary: "かえる",
                potential: "かえる",
                passive: "かえられる",
                causative: "かえらせる",
                causativePassive: "かえらせられる"
            }
        },
        {
            kanji: "聞く",
            reading: "きく",
            type: "五段動詞",
            forms: {
                te: "きいて",
                ta: "きいた",
                dictionary: "きく",
                potential: "きける",
                passive: "きかれる",
                causative: "きかせる",
                causativePassive: "きかせられる"
            }
        },
        {
            kanji: "答える",
            reading: "こたえる",
            type: "一段動詞",
            forms: {
                te: "こたえて",
                ta: "こたえた",
                dictionary: "こたえる",
                potential: "こたえられる",
                passive: "こたえられる",
                causative: "こたえさせる",
                causativePassive: "こたえさせられる"
            }
        }
    ],
    N3: [
        {
            kanji: "考える",
            reading: "かんがえる",
            type: "一段動詞",
            forms: {
                te: "かんがえて",
                ta: "かんがえた",
                dictionary: "かんがえる",
                potential: "かんがえられる",
                passive: "かんがえられる",
                causative: "かんがえさせる",
                causativePassive: "かんがえさせられる"
            }
        },
        {
            kanji: "決める",
            reading: "きめる",
            type: "一段動詞",
            forms: {
                te: "きめて",
                ta: "きめた",
                dictionary: "きめる",
                potential: "きめられる",
                passive: "きめられる",
                causative: "きめさせる",
                causativePassive: "きめさせられる"
            }
        },
        {
            kanji: "続ける",
            reading: "つづける",
            type: "一段動詞",
            forms: {
                te: "つづけて",
                ta: "つづけた",
                dictionary: "つづける",
                potential: "つづけられる",
                passive: "つづけられる",
                causative: "つづけさせる",
                causativePassive: "つづけさせられる"
            }
        },
        {
            kanji: "始める",
            reading: "はじめる",
            type: "一段動詞",
            forms: {
                te: "はじめて",
                ta: "はじめた",
                dictionary: "はじめる",
                potential: "はじめられる",
                passive: "はじめられる",
                causative: "はじめさせる",
                causativePassive: "はじめさせられる"
            }
        },
        {
            kanji: "忘れる",
            reading: "わすれる",
            type: "一段動詞",
            forms: {
                te: "わすれて",
                ta: "わすれた",
                dictionary: "わすれる",
                potential: "わすれられる",
                passive: "わすれられる",
                causative: "わすれさせる",
                causativePassive: "わすれさせられる"
            }
        },
        {
            kanji: "伝える",
            reading: "つたえる",
            type: "一段動詞",
            forms: {
                te: "つたえて",
                ta: "つたえた",
                dictionary: "つたえる",
                potential: "つたえられる",
                passive: "つたえられる",
                causative: "つたえさせる",
                causativePassive: "つたえさせられる"
            }
        },
        {
            kanji: "集める",
            reading: "あつめる",
            type: "一段動詞",
            forms: {
                te: "あつめて",
                ta: "あつめた",
                dictionary: "あつめる",
                potential: "あつめられる",
                passive: "あつめられる",
                causative: "あつめさせる",
                causativePassive: "あつめさせられる"
            }
        },
        {
            kanji: "調べる",
            reading: "しらべる",
            type: "一段動詞",
            forms: {
                te: "しらべて",
                ta: "しらべた",
                dictionary: "しらべる",
                potential: "しらべられる",
                passive: "しらべられる",
                causative: "しらべさせる",
                causativePassive: "しらべさせられる"
            }
        },
        {
            kanji: "片付ける",
            reading: "かたづける",
            type: "一段動詞",
            forms: {
                te: "かたづけて",
                ta: "かたづけた",
                dictionary: "かたづける",
                potential: "かたづけられる",
                passive: "かたづけられる",
                causative: "かたづけさせる",
                causativePassive: "かたづけさせられる"
            }
        },
        {
            kanji: "頑張る",
            reading: "がんばる",
            type: "五段動詞",
            forms: {
                te: "がんばって",
                ta: "がんばった",
                dictionary: "がんばる",
                potential: "がんばれる",
                passive: "がんばられる",
                causative: "がんばらせる",
                causativePassive: "がんばらせられる"
            }
        },
        {
            kanji: "手伝う",
            reading: "てつだう",
            type: "五段動詞",
            forms: {
                te: "てつだって",
                ta: "てつだった",
                dictionary: "てつだう",
                potential: "てつだえる",
                passive: "てつだわれる",
                causative: "てつだわせる",
                causativePassive: "てつだわせられる"
            }
        },
        {
            kanji: "成功する",
            reading: "せいこうする",
            type: "不規 則動詞",
            forms: {
                te: "せいこうして",
                ta: "せいこうした",
                dictionary: "せいこうする",
                potential: "せいこうできる",
                passive: "せいこうされる",
                causative: "せいこうさせる",
                causativePassive: "せいこうさせられる"
            }
        }
    ],
    N2: [
        {
            kanji: "含める",
            reading: "ふくめる",
            type: "一段動詞",
            forms: {
                te: "ふくめて",
                ta: "ふくめた",
                dictionary: "ふくめる",
                potential: "ふくめられる",
                passive: "ふくめられる",
                causative: "ふくめさせる",
                causativePassive: "ふくめさせられる"
            }
        },
        {
            kanji: "求める",
            reading: "もとめる",
            type: "一段動詞",
            forms: {
                te: "もとめて",
                ta: "もとめた",
                dictionary: "もとめる",
                potential: "もとめられる",
                passive: "もとめられる",
                causative: "もとめさせる",
                causativePassive: "もとめさせられる"
            }
        },
        {
            kanji: "認める",
            reading: "みとめる",
            type: "一段動詞",
            forms: {
                te: "みとめて",
                ta: "みとめた",
                dictionary: "みとめる",
                potential: "みとめられる",
                passive: "みとめられる",
                causative: "みとめさせる",
                causativePassive: "みとめさせられる"
            }
        },
        {
            kanji: "改善する",
            reading: "かいぜんする",
            type: "不規 則動詞",
            forms: {
                te: "かいぜんして",
                ta: "かいぜんした",
                dictionary: "かいぜんする",
                potential: "かいぜんできる",
                passive: "かいぜんされる",
                causative: "かいぜんさせる",
                causativePassive: "かいぜんさせられる"
            }
        },
        {
            kanji: "達成する",
            reading: "たっせいする",
            type: "不規 則動詞",
            forms: {
                te: "たっせいして",
                ta: "たっせいした",
                dictionary: "たっせいする",
                potential: "たっせいできる",
                passive: "たっせいされる",
                causative: "たっせいさせる",
                causativePassive: "たっせいさせられる"
            }
        },
        {
            kanji: "提案する",
            reading: "ていあんする",
            type: "不規 則動詞",
            forms: {
                te: "ていあんして",
                ta: "ていあんした",
                dictionary: "ていあんする",
                potential: "ていあんできる",
                passive: "ていあんされる",
                causative: "ていあんさせる",
                causativePassive: "ていあんさせられる"
            }
        },
        {
            kanji: "確認する",
            reading: "かくにんする",
            type: "不規 則動詞",
            forms: {
                te: "かくにんして",
                ta: "かくにんした",
                dictionary: "かくにんする",
                potential: "かくにんできる",
                passive: "かくにんされる",
                causative: "かくにんさせる",
                causativePassive: "かくにんさせられる"
            }
        },
        {
            kanji: "対応する",
            reading: "たいおうする",
            type: "不規 則動詞",
            forms: {
                te: "たいおうして",
                ta: "たいおうした",
                dictionary: "たいおうする",
                potential: "たいおうできる",
                passive: "たいおうされる",
                causative: "たいおうさせる",
                causativePassive: "たいおうさせられる"
            }
        },
        {
            kanji: "抱える",
            reading: "かかえる",
            type: "一段動詞",
            forms: {
                te: "かかえて",
                ta: "かかえた",
                dictionary: "かかえる",
                potential: "かかえられる",
                passive: "かかえられる",
                causative: "かかえさせる",
                causativePassive: "かかえさせられる"
            }
        },
        {
            kanji: "促す",
            reading: "うながす",
            type: "五段動詞",
            forms: {
                te: "うながして",
                ta: "うながした",
                dictionary: "うながす",
                potential: "うながせる",
                passive: "うながされる",
                causative: "うながさせる",
                causativePassive: "うながさせられる"
            }
        },
        {
            kanji: "試みる",
            reading: "こころみる",
            type: "一段動詞",
            forms: {
                te: "こころみて",
                ta: "こころみた",
                dictionary: "こころみる",
                potential: "こころみられる",
                passive: "こころみられる",
                causative: "こころみさせる",
                causativePassive: "こころみさせられる"
            }
        },
        {
            kanji: "締める",
            reading: "しめる",
            type: "一段動詞",
            forms: {
                te: "しめて",
                ta: "しめた",
                dictionary: "しめる",
                potential: "しめられる",
                passive: "しめられる",
                causative: "しめさせる",
                causativePassive: "しめさせられる"
            }
        }
    ],
    N1: [
        {
            kanji: "及ぼす",
            reading: "およぼす",
            type: "五段動詞",
            forms: {
                te: "およぼして",
                ta: "およぼした",
                dictionary: "およぼす",
                potential: "およぼせる",
                passive: "およぼされる",
                causative: "およぼさせる",
                causativePassive: "およぼさせられる"
            }
        },
        {
            kanji: "免れる",
            reading: "まぬがれる",
            type: "一段動詞",
            forms: {
                te: "まぬがれて",
                ta: "まぬがれた",
                dictionary: "まぬがれる",
                potential: "まぬがれられる",
                passive: "まぬがれられる",
                causative: "まぬがれさせる",
                causativePassive: "まぬがれさせられる"
            }
        },
        {
            kanji: "遮る",
            reading: "さえぎる",
            type: "五段動詞",
            forms: {
                te: "さえぎって",
                ta: "さえぎった",
                dictionary: "さえぎる",
                potential: "さえぎれる",
                passive: "さえぎられる",
                causative: "さえぎらせる",
                causativePassive: "さえぎらせられる"
            }
        },
        {
            kanji: "阻む",
            reading: "はばむ",
            type: "五段動詞",
            forms: {
                te: "はばんで",
                ta: "はばんだ",
                dictionary: "はばむ",
                potential: "はばめる",
                passive: "はばまれる",
                causative: "はばませる",
                causativePassive: "はばませられる"
            }
        },
        {
            kanji: "貢献する",
            reading: "こうけんする",
            type: "不規 則動詞",
            forms: {
                te: "こうけんして",
                ta: "こうけんした",
                dictionary: "こうけんする",
                potential: "こうけんできる",
                passive: "こうけんされる",
                causative: "こうけんさせる",
                causativePassive: "こうけんさせられる"
            }
        },
        {
            kanji: "展開する",
            reading: "てんかいする",
            type: "不規 則動詞",
            forms: {
                te: "てんかいして",
                ta: "てんかいした",
                dictionary: "てんかいする",
                potential: "てんかいできる",
                passive: "てんかいされる",
                causative: "てんかいさせる",
                causativePassive: "てんかいさせられる"
            }
        },
        {
            kanji: "実現する",
            reading: "じつげんする",
            type: "不規 則動詞",
            forms: {
                te: "じつげんして",
                ta: "じつげんした",
                dictionary: "じつげんする",
                potential: "じつげんできる",
                passive: "じつげんされる",
                causative: "じつげんさせる",
                causativePassive: "じつげんさせられる"
            }
        },
        {
            kanji: "伴う",
            reading: "ともなう",
            type: "五段動詞",
            forms: {
                te: "ともなって",
                ta: "ともなった",
                dictionary: "ともなう",
                potential: "ともなえる",
                passive: "ともなわれる",
                causative: "ともなわせる",
                causativePassive: "ともなわせられる"
            }
        },
        {
            kanji: "及ぶ",
            reading: "およぶ",
            type: "五段動詞",
            forms: {
                te: "およんで",
                ta: "およんだ",
                dictionary: "およぶ",
                potential: "およべる",
                passive: "およばれる",
                causative: "およばせる",
                causativePassive: "およばせられる"
            }
        },
        {
            kanji: "解する",
            reading: "かいする",
            type: "不規 則動詞",
            forms: {
                te: "かいして",
                ta: "かいした",
                dictionary: "かいする",
                potential: "かいできる",
                passive: "かいされる",
                causative: "かいさせる",
                causativePassive: "かいさせられる"
            }
        },
        {
            kanji: "凌ぐ",
            reading: "しのぐ",
            type: "五段動詞",
            forms: {
                te: "しのいで",
                ta: "しのいだ",
                dictionary: "しのぐ",
                potential: "しのげる",
                passive: "しのがれる",
                causative: "しのがせる",
                causativePassive: "しのがせられる"
            }
        },
        {
            kanji: "逸する",
            reading: "いつする",
            type: "不規 則動詞",
            forms: {
                te: "いつして",
                ta: "いつした",
                dictionary: "いつする",
                potential: "いつできる",
                passive: "いつされる",
                causative: "いつさせる",
                causativePassive: "いつさせられる"
            }
        }
    ]
};

// 形態の日本語名
const formNames = {
    te: "て形",
    ta: "た形",
    dictionary: "辞書形",
    potential: "可能形",
    passive: "受身形",
    causative: "使役形",
    causativePassive: "使役受身形"
};
