const lessonData = [
    {
        lesson: 1,
        title: "第1課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "001：[名詞] は [名詞 / 動詞辞書形 こと] です",
                        "002：[辞書形 / ない形] ようになります / くなります",
                        "003：[名詞 / 形容詞 / 動詞] が、...（逆接）"
                    ],
                    nouns: [
                        { text: "趣味", reading: "しゅみ", en: "hobby", zh: "愛好" },
                        { text: "目標", reading: "もくひょう", en: "goal", zh: "目標" },
                        { text: "夢", reading: "ゆめ", en: "dream", zh: "夢想" },
                        { text: "将来", reading: "しょうらい", en: "future", zh: "將來" },
                        { text: "研究者", reading: "けんきゅうしゃ", en: "researcher", zh: "研究員" },
                        { text: "弁護士", reading: "べんごし", en: "lawyer", zh: "律師" },
                        { text: "主婦", reading: "しゅふ", en: "housewife", zh: "家庭主婦" },
                        { text: "自分", reading: "じぶん", en: "self", zh: "自己" },
                        { text: "読書", reading: "どくしょ", en: "reading", zh: "閱讀" },
                        { text: "字", reading: "じ", en: "character", zh: "字" },
                        { text: "絵", reading: "え", en: "picture / drawing", zh: "畫" },
                        { text: "最初", reading: "さいしょ", en: "beginning / first", zh: "最初" },
                        { text: "合格(します)", reading: "ごうかく(します)", en: "pass (exam)", zh: "合格（考試）" }
                    ],
                    verbs: [
                        { text: "描きます", reading: "えがきます", en: "draw", zh: "畫" },
                        { text: "変わります", reading: "かわります", en: "change", zh: "改變" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 2,
        title: "第2課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "004：動詞ば形（条件形）",
                        "005：[い形容詞] ければ",
                        "006：[名詞 / な形容詞] なら"
                    ],
                    nouns: [
                        { text: "事務所", reading: "じむしょ", en: "office", zh: "辦公室" },
                        { text: "お手洗い", reading: "おてあらい", en: "restroom / toilet", zh: "洗手間" },
                        { text: "ケーキ屋", reading: "ケーキや", en: "cake shop", zh: "蛋糕店" },
                        { text: "秋葉原", reading: "あきはばら", en: "Akihabara", zh: "秋葉原" },
                        { text: "本棚", reading: "ほんだな", en: "bookshelf", zh: "書架" },
                        { text: "手帳", reading: "てちょう", en: "planner / notebook", zh: "手帳" },
                        { text: "バーベキュー", reading: "バーベキュー", en: "barbecue", zh: "烤肉" },
                        { text: "履歴書", reading: "りれきしょ", en: "resume / CV", zh: "履歷" },
                        { text: "社長", reading: "しゃちょう", en: "president (company)", zh: "社長" },
                        { text: "方法", reading: "ほうほう", en: "method / way", zh: "方法" },
                        { text: "釣り(します)", reading: "つり(します)", en: "fishing", zh: "釣魚" }
                    ],
                    verbs: [
                        { text: "合います", reading: "あいます", en: "fit / match", zh: "合適" },
                        { text: "片づけます", reading: "かたづけます", en: "tidy up / clean up", zh: "整理" },
                        { text: "見つけます", reading: "みつけます", en: "find", zh: "找到" }
                    ],
                    iAdjectives: [
                        { text: "寂しい", reading: "さびしい", en: "lonely", zh: "寂寞" },
                        { text: "気分がいい", reading: "きぶんがいい", en: "feel good", zh: "感覺良好" },
                        { text: "気分が悪い", reading: "きぶんがわるい", en: "feel bad / sick", zh: "感覺不舒服" }
                    ],
                    naAdjectives: [
                        { text: "駄目", reading: "だめ", en: "no good / not allowed", zh: "不行" }
                    ],
                    expressions: [
                        { text: "(時間)頃", reading: "(じかん)ごろ", en: "around (time)", zh: "〜左右（時間）" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "007：[普通形] なら",
                        "008：[動詞た形] らどうですか（提案）",
                        "009：[疑問詞] [動詞た形] らいいですか（助言・指示の要請）"
                    ],
                    nouns: [
                        { text: "薬局", reading: "やっきょく", en: "pharmacy / drugstore", zh: "藥局" },
                        { text: "近く", reading: "ちかく", en: "nearby", zh: "附近" },
                        { text: "例文", reading: "れいぶん", en: "example sentence", zh: "例句" },
                        { text: "お好み焼き", reading: "おこのみやき", en: "okonomiyaki", zh: "大阪燒" },
                        { text: "海鮮丼", reading: "かいせんどん", en: "seafood rice bowl", zh: "海鮮蓋飯" },
                        { text: "メモ(します)", reading: "メモ(します)", en: "memo / note", zh: "筆記" },
                        { text: "相談(します)", reading: "そうだん(します)", en: "consultation / discuss", zh: "商量" },
                        { text: "貯金(します)", reading: "ちょきん(します)", en: "savings", zh: "存款" },
                        { text: "ダイエット", reading: "ダイエット", en: "diet", zh: "減肥" }
                    ],
                    verbs: [
                        { text: "やります", reading: "やります", en: "do / work on", zh: "做" },
                        { text: "上げます", reading: "あげます", en: "raise / increase", zh: "提高" },
                        { text: "下げます", reading: "さげます", en: "lower / decrease", zh: "降低" },
                        { text: "痩せます", reading: "やせます", en: "lose weight", zh: "減肥" },
                        { text: "太ります", reading: "ふとります", en: "gain weight", zh: "變胖" },
                        { text: "違います", reading: "ちがいます", en: "be different / be wrong", zh: "不同／錯誤" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 3,
        title: "第3課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["010：[普通形] とき"],
                    nouns: [
                        { text: "交番", reading: "こうばん", en: "police box", zh: "派出所" },
                        { text: "信号", reading: "しんごう", en: "traffic light / signal", zh: "紅綠燈" },
                        { text: "イギリス", reading: "イギリス", en: "UK / Britain", zh: "英國" },
                        { text: "デザイン", reading: "デザイン", en: "design", zh: "設計" },
                        { text: "邪魔(します)", reading: "じゃま(します)", en: "disturbance / bother", zh: "打擾" }
                    ],
                    verbs: [
                        { text: "困ります", reading: "こまります", en: "be in trouble / be worried", zh: "困擾" },
                        { text: "驚きます", reading: "おどろきます", en: "be surprised", zh: "驚訝" },
                        { text: "選びます", reading: "えらびます", en: "choose / select", zh: "選擇" },
                        { text: "間違えます", reading: "まちがえます", en: "make a mistake", zh: "犯錯" },
                        { text: "通います", reading: "かよいます", en: "commute / go regularly", zh: "通勤" },
                        { text: "落とします", reading: "おとします", en: "drop", zh: "掉落" },
                        { text: "(事故に)あいます", reading: "(じこに)あいます", en: "have (an accident)", zh: "遇到（事故）" }
                    ],
                    iAdjectives: [
                        { text: "怖い", reading: "こわい", en: "scary", zh: "可怕" },
                        { text: "恥ずかしい", reading: "はずかしい", en: "embarrassing / shy", zh: "害羞" }
                    ],
                    naAdjectives: [
                        { text: "必要", reading: "ひつよう", en: "necessary", zh: "必要" },
                        { text: "邪魔", reading: "じゃま", en: "in the way", zh: "妨礙" }
                    ],
                    expressions: [
                        { text: "さっき", reading: "さっき", en: "a little while ago", zh: "剛才" },
                        { text: "え？", reading: "え？", en: "huh?", zh: "啊？" },
                        { text: "あれ？", reading: "あれ？", en: "hmm?", zh: "咦？" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "011：[動詞て形] しまいます（完了）",
                        "012：[動詞た形] ことがあります（経験）"
                    ],
                    nouns: [
                        { text: "馬", reading: "うま", en: "horse", zh: "馬" },
                        { text: "冷蔵庫", reading: "れいぞうこ", en: "refrigerator", zh: "冰箱" },
                        { text: "テーブル", reading: "テーブル", en: "table", zh: "桌子" },
                        { text: "全員", reading: "ぜんいん", en: "everyone / all members", zh: "全員" },
                        { text: "嘘", reading: "うそ", en: "lie", zh: "謊言" },
                        { text: "入院(します)", reading: "にゅういん(します)", en: "hospitalization", zh: "住院" },
                        { text: "退院(します)", reading: "たいいん(します)", en: "discharge from hospital", zh: "出院" },
                        { text: "休憩(します)", reading: "きゅうけい(します)", en: "break / rest", zh: "休息" }
                    ],
                    verbs: [
                        { text: "やみます", reading: "やみます", en: "stop (raining etc.)", zh: "停止（雨等）" },
                        { text: "拭きます", reading: "ふきます", en: "wipe", zh: "擦" },
                        { text: "(休みを)とります", reading: "(やすみを)とります", en: "take (a day off)", zh: "請（假）" },
                        { text: "(嘘を)つきます", reading: "(うそを)つきます", en: "tell (a lie)", zh: "說（謊）" }
                    ],
                    iAdjectives: [
                        { text: "珍しい", reading: "めずらしい", en: "rare / unusual", zh: "稀有" },
                        { text: "ひどい", reading: "ひどい", en: "terrible / severe", zh: "嚴重" }
                    ],
                    expressions: [
                        { text: "だけ", reading: "だけ", en: "only", zh: "只有" },
                        { text: "お先にどうぞ", reading: "おさきにどうぞ", en: "After you / Go ahead", zh: "請先" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "013：[動詞ます形] ながら",
                        "014：[動詞て形] しまいます（遺憾・後悔）",
                        "015：[動詞て形] しまって、すみません"
                    ],
                    nouns: [
                        { text: "文法", reading: "ぶんぽう", en: "grammar", zh: "文法" },
                        { text: "単語", reading: "たんご", en: "vocabulary / word", zh: "單詞" },
                        { text: "店長", reading: "てんちょう", en: " store manager", zh: "店長" },
                        { text: "鍵", reading: "かぎ", en: "key", zh: "鑰匙" },
                        { text: "ボタン", reading: "ボタン", en: "button", zh: "按鈕" },
                        { text: "花瓶", reading: "かびん", en: "vase", zh: "花瓶" },
                        { text: "マウス", reading: "マウス", en: "mouse", zh: "滑鼠" },
                        { text: "キーボード", reading: "キーボード", en: "keyboard", zh: "鍵盤" },
                        { text: "USB", reading: "USB", en: "USB", zh: "USB" },
                        { text: "けんか(します)", reading: "けんか(します)", en: "quarrel / fight", zh: "吵架" },
                        { text: "けが(します)", reading: "けが(します)", en: "injury", zh: "受傷" }
                    ],
                    verbs: [
                        { text: "壊れます", reading: "こわれます", en: "break (intransitive)", zh: "壞掉" },
                        { text: "壊します", reading: "こわします", en: "break (transitive)", zh: "弄壞" },
                        { text: "割ります", reading: "わります", en: "break / smash", zh: "打破" },
                        { text: "汚れます", reading: "よごれます", en: "get dirty", zh: "弄髒" },
                        { text: "外れます", reading: "はずれます", en: "come off / be off", zh: "脫落" },
                        { text: "別れます", reading: "わかれます", en: "separate / break up", zh: "分開／分手" },
                        { text: "騒ぎます", reading: "さわぎます", en: "make noise / riot", zh: "吵鬧" },
                        { text: "笑います", reading: "わらいます", en: "laugh", zh: "笑" },
                        { text: "泣きます", reading: "なきます", en: "cry", zh: "哭" }
                    ],
                    expressions: [
                        { text: "気にしないでください", reading: "きにしないでください", en: "Please don't worry about it", zh: "請不要在意" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 4,
        title: "第4課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["016〜020：尊敬語（お〜になります、お〜ください等）"],
                    nouns: [
                        { text: "息子", reading: "むすこ", en: "son", zh: "兒子" },
                        { text: "娘", reading: "むすめ", en: "daughter", zh: "女兒" },
                        { text: "人数", reading: "にんずう", en: "number of people", zh: "人數" },
                        { text: "メニュー", reading: "メニュー", en: "menu", zh: "菜單" },
                        { text: "出発(します)", reading: "しゅっぱつ(します)", en: "departure", zh: "出發" },
                        { text: "到着(します)", reading: "とうちゃく(します)", en: "arrival", zh: "到達" },
                        { text: "利用(します)", reading: "りよう(します)", en: "use / utilization", zh: "利用" },
                        { text: "注意(します)", reading: "ちゅうい(します)", en: "caution / attention", zh: "注意" },
                        { text: "遠慮(します)", reading: "えんりょ(します)", en: "refraining from", zh: "客氣" }
                    ],
                    counters: [
                        { text: "人の数え方（一名〜十名、何名）", reading: "ひとのかぞえかた（いちめい〜じゅうめい、なんめい）", en: "Counting people (1-10 people, how many people)", zh: "人的數法（一名〜十名、幾名）" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["021：尊敬語（特別な形：いらっしゃいます、召し上がります等）"],
                    nouns: [
                        { text: "部長", reading: "ぶちょう", en: "department manager", zh: "部長" },
                        { text: "朝食", reading: "ちょうしょく", en: "breakfast", zh: "早餐" },
                        { text: "レポート", reading: "レポート", en: "report", zh: "報告" },
                        { text: "タイプ", reading: "タイプ", en: "type", zh: "類型" },
                        { text: "シングル", reading: "シングル", en: "single (room)", zh: "單人房" },
                        { text: "ダブル", reading: "ダブル", en: "double (room)", zh: "雙人房" },
                        { text: "フロント", reading: "フロント", en: "front desk", zh: "櫃檯" },
                        { text: "〜泊", reading: "〜はく", en: "~ nights stay", zh: "〜晚" },
                        { text: "チェックイン(します)", reading: "チェックイン(します)", en: "check in", zh: "入住" }
                    ],
                    expressions: [
                        { text: "〜付き", reading: "〜つき", en: "with / including", zh: "附帶" },
                        { text: "ご存じ", reading: "ごぞんじ", en: "knowing (honorific)", zh: "知道（敬語）" },
                        { text: "かしこまりました", reading: "かしこまりました", en: "Certainly / Understood", zh: "明白了" },
                        { text: "でいらっしゃいます", reading: "でいらっしゃいます", en: "is (honorific)", zh: "是（敬語）" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "022〜023：謙譲語（お/ご〜します）",
                        "024：こちら / そちら / あちら / どちら（丁寧な指示）"
                    ],
                    nouns: [
                        { text: "電話番号", reading: "でんわばんごう", en: "phone number", zh: "電話號碼" },
                        { text: "番号", reading: "ばんごう", en: "number", zh: "號碼" },
                        { text: "伝言", reading: "でんごん", en: "message", zh: "留言" },
                        { text: "ロビー", reading: "ロビー", en: "lobby", zh: "大廳" },
                        { text: "エスカレーター", reading: "エスカレーター", en: "escalator", zh: "電扶梯" },
                        { text: "カタログ", reading: "カタログ", en: "catalog", zh: "目錄" },
                        { text: "パンフレット", reading: "パンフレット", en: "pamphlet", zh: "小冊子" },
                        { text: "チラシ", reading: "チラシ", en: "flyer", zh: "傳單" },
                        { text: "少々", reading: "しょうしょう", en: "a little / please", zh: "少許" },
                        { text: "チェックアウト(します)", reading: "チェックアウト(します)", en: "check out", zh: "退房" }
                    ],
                    naAdjectives: [
                        { text: "様々", reading: "さまざま", en: "various", zh: "各種" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["025：謙譲語（特別な形：参ります、いただきます等）"],
                    nouns: [
                        { text: "旅行会社", reading: "りょこうがいしゃ", en: "travel agency", zh: "旅行社" },
                        { text: "交流会", reading: "こうりゅうかい", en: "exchange meeting / networking event", zh: "交流會" },
                        { text: "件", reading: "けん", en: "matter / case", zh: "事情" },
                        { text: "右手", reading: "みぎて", en: "right hand", zh: "右手" }
                    ],
                    expressions: [
                        { text: "もちろん", reading: "もちろん", en: "of course", zh: "當然" },
                        { text: "こちらこそ", reading: "こちらこそ", en: "the pleasure is mine / likewise", zh: "彼此彼此" },
                        { text: "でございます", reading: "でございます", en: "is (polite)", zh: "是（禮貌）" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 5,
        title: "第5課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "026：[辞書形 / ない形] と",
                        "027〜029：用途・費用・評価（〜に使います、〜に便利です等）"
                    ],
                    nouns: [
                        { text: "氷", reading: "こおり", en: "ice", zh: "冰" },
                        { text: "速達", reading: "そくたつ", en: "express delivery", zh: "快遞" },
                        { text: "画面", reading: "がめん", en: "screen", zh: "畫面" },
                        { text: "アプリ", reading: "アプリ", en: "app / application", zh: "應用程式" },
                        { text: "スイッチ", reading: "スイッチ", en: "switch", zh: "開關" },
                        { text: "レバー", reading: "レバー", en: "lever", zh: "槓桿" },
                        { text: "包丁", reading: "ほうちょう", en: "kitchen knife", zh: "菜刀" },
                        { text: "フライパン", reading: "フライパン", en: "frying pan", zh: "平底鍋" },
                        { text: "泡だて器", reading: "あわだてき", en: "whisk", zh: "打蛋器" },
                        { text: "ジューサー", reading: "ジューサー", en: "juicer", zh: "榨汁機" },
                        { text: "ドリンク", reading: "ドリンク", en: "drink", zh: "飲料" }
                    ],
                    expressions: [
                        { text: "まず", reading: "まず", en: "first", zh: "首先" },
                        { text: "次に", reading: "つぎに", en: "next", zh: "接下來" },
                        { text: "最後に", reading: "さいごに", en: "finally / last", zh: "最後" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "030：[動詞ます形] やすいです",
                        "031：[動詞ます形] にくいです",
                        "032：[動詞辞書形] と [名詞] があります（確定条件による存在）"
                    ],
                    nouns: [
                        { text: "交差点", reading: "こうさてん", en: "intersection", zh: "十字路口" },
                        { text: "角", reading: "かど", en: "corner", zh: "轉角" },
                        { text: "地図", reading: "ちず", en: "map", zh: "地圖" },
                        { text: "工場", reading: "こうじょう", en: "factory", zh: "工廠" },
                        { text: "文房具", reading: "ぶんぼうぐ", en: "stationery", zh: "文具" },
                        { text: "カッター", reading: "カッター", en: "cutter / utility knife", zh: "美工刀" },
                        { text: "ホッチキス", reading: "ホッチキス", en: "stapler", zh: "訂書機" },
                        { text: "定規", reading: "じょうぎ", en: "ruler", zh: "尺" },
                        { text: "紅葉", reading: "もみじ", en: "autumn leaves / maple", zh: "紅葉" },
                        { text: "箱根", reading: "はこね", en: "Hakone", zh: "箱根" },
                        { text: "タブレット", reading: "タブレット", en: "tablet", zh: "平板電腦" },
                        { text: "発音(します)", reading: "はつおん(します)", en: "pronunciation", zh: "發音" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "033：[名詞] ができます",
                        "034：[動詞辞書形] ことができます",
                        "035：[名詞] や [名詞]"
                    ],
                    nouns: [
                        { text: "ゴルフ", reading: "ゴルフ", en: "golf", zh: "高爾夫" },
                        { text: "スキー", reading: "スキー", en: "skiing", zh: "滑雪" },
                        { text: "クラシック", reading: "クラシック", en: "classic", zh: "古典" },
                        { text: "ジャズ", reading: "ジャズ", en: "jazz", zh: "爵士樂" },
                        { text: "歌舞伎", reading: "かぶき", en: "Kabuki", zh: "歌舞伎" },
                        { text: "給料", reading: "きゅうりょう", en: "salary", zh: "薪資" },
                        { text: "お風呂", reading: "おふろ", en: "bath", zh: "洗澡" },
                        { text: "連休", reading: "れんきゅう", en: "consecutive holidays", zh: "連休" },
                        { text: "本当", reading: "ほんとう", en: "true / really", zh: "真的" }
                    ],
                    counters: [
                        { text: "年齢の数え方（一歳〜十歳、二十歳、何歳）", reading: "ねんれいのかぞえかた（いっさい〜じゅっさい、はたち、なんさい）", en: "Counting age (1-10 years old, 20 years old, how old)", zh: "年齡數法（一歲〜十歲、二十歲、幾歲）" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 6,
        title: "第6課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "036：[辞書形 / ない形] つもりです",
                        "037：[普通形] のに",
                        "038〜039：能力・可能（再掲）"
                    ],
                    nouns: [
                        { text: "のど", reading: "のど", en: "throat", zh: "喉嚨" },
                        { text: "お腹", reading: "おなか", en: "stomach / belly", zh: "肚子" },
                        { text: "フランス", reading: "フランス", en: "France", zh: "法國" },
                        { text: "経済", reading: "けいざい", en: "economics", zh: "經濟" },
                        { text: "名刺", reading: "めいし", en: "business card", zh: "名片" },
                        { text: "免許", reading: "めんきょ", en: "license / permit", zh: "執照" },
                        { text: "焼肉", reading: "やきにく", en: "yakiniku / BBQ", zh: "烤肉" },
                        { text: "会話", reading: "かいわ", en: "conversation", zh: "會話" },
                        { text: "操作(します)", reading: "そうさ(します)", en: "operation", zh: "操作" }
                    ],
                    iAdjectives: [
                        { text: "若い", reading: "わかい", en: "young", zh: "年輕" }
                    ],
                    naAdjectives: [
                        { text: "特別", reading: "とくべつ", en: "special", zh: "特別" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 7,
        title: "第7課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["040〜043：比較（〜より、〜のほうが、一番〜）"],
                    nouns: [
                        { text: "漫画", reading: "まんが", en: "manga / comic", zh: "漫畫" },
                        { text: "小説", reading: "しょうせつ", en: "novel", zh: "小說" },
                        { text: "アニメ", reading: "アニメ", en: "anime", zh: "動畫" },
                        { text: "番組", reading: "ばんぐみ", en: "TV program", zh: "節目" },
                        { text: "世界", reading: "せかい", en: "world", zh: "世界" },
                        { text: "インド", reading: "インド", en: "India", zh: "印度" },
                        { text: "バドミントン", reading: "バドミントン", en: "badminton", zh: "羽毛球" },
                        { text: "和食", reading: "わしょく", en: "Japanese food", zh: "日式料理" },
                        { text: "洋食", reading: "ようしょく", en: "Western food", zh: "西式料理" },
                        { text: "同じ", reading: "おなじ", en: "same", zh: "相同" }
                    ],
                    iAdjectives: [
                        { text: "硬い", reading: "かたい", en: "hard", zh: "硬" },
                        { text: "柔らかい", reading: "やわらかい", en: "soft", zh: "軟" },
                        { text: "深い", reading: "ふかい", en: "deep", zh: "深" },
                        { text: "浅い", reading: "あさい", en: "shallow", zh: "淺" },
                        { text: "詳しい", reading: "くわしい", en: "detailed", zh: "詳細" },
                        { text: "美しい", reading: "うつくしい", en: "beautiful", zh: "美麗" },
                        { text: "素晴らしい", reading: "すばらしい", en: "wonderful", zh: "精彩" }
                    ],
                    naAdjectives: [
                        { text: "まじめ", reading: "まじめ", en: "serious", zh: "認真" },
                        { text: "嫌", reading: "きらい", en: "dislike", zh: "討厭" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 8,
        title: "第8課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "044：[普通形] し、〜（並列・理由の列挙）",
                        "045：[普通形] から（理由）",
                        "046：どうやって",
                        "047：[動詞て形] から"
                    ],
                    nouns: [
                        { text: "文化", reading: "ぶんか", en: "culture", zh: "文化" },
                        { text: "物価", reading: "ぶっか", en: "prices", zh: "物價" },
                        { text: "不動産屋", reading: "ふどうさんや", en: "real estate agent", zh: "房地產仲介" },
                        { text: "家賃", reading: "やちん", en: "rent", zh: "房租" },
                        { text: "ペット", reading: "ペット", en: "pet", zh: "寵物" },
                        { text: "改札", reading: "かいさつ", en: "ticket gate", zh: "驗票口" },
                        { text: "ホーム", reading: "ホーム", en: "platform", zh: "月台" },
                        { text: "定期券", reading: "ていきけん", en: "commuter pass", zh: "定期票" },
                        { text: "踏切", reading: "ふみきり", en: "railroad crossing", zh: "平交道" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "048：動詞可能形の作り方",
                        "049：[名詞] でいいですか"
                    ],
                    nouns: [
                        { text: "マンション", reading: "マンション", en: "apartment / condominium", zh: "公寓" },
                        { text: "航空便", reading: "こうくうびん", en: "airmail", zh: "航空信" },
                        { text: "船便", reading: "ふなびん", en: "surface mail / sea mail", zh: "船運" },
                        { text: "切手", reading: "きって", en: "stamp", zh: "郵票" },
                        { text: "封筒", reading: "ふうとう", en: "envelope", zh: "信封" },
                        { text: "書留", reading: "かきとめ", en: "registered mail", zh: "掛號信" },
                        { text: "宅配便", reading: "たくはいびん", en: "delivery service", zh: "宅配" },
                        { text: "見学(します)", reading: "けんがく(します)", en: "visit / tour", zh: "參觀" },
                        { text: "申し込み(します)", reading: "もうしこみ(します)", en: "application / registration", zh: "申請" },
                        { text: "挨拶(します)", reading: "あいさつ(します)", en: "greeting", zh: "問候" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "050：可能形（能力の表示）",
                        "051：[疑問詞] でも"
                    ],
                    nouns: [
                        { text: "バスケットボール", reading: "バスケットボール", en: "basketball", zh: "籃球" },
                        { text: "折り紙", reading: "おりがみ", en: "origami", zh: "摺紙" },
                        { text: "親子丼", reading: "おやこどん", en: "oyakodon (chicken and egg rice bowl)", zh: "親子丼" },
                        { text: "都合", reading: "つごう", en: "circumstances / convenience", zh: "情況／方便" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 9,
        title: "第9課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "052：〜が見えます",
                        "053：〜が聞こえます",
                        "054〜056：動詞句の名詞化（〜のが/のを/のは）"
                    ],
                    nouns: [
                        { text: "景色", reading: "けしき", en: "scenery / view", zh: "景色" },
                        { text: "夜景", reading: "やけい", en: "night view", zh: "夜景" },
                        { text: "音", reading: "おと", en: "sound", zh: "聲音" },
                        { text: "声", reading: "こえ", en: "voice", zh: "聲音（人聲）" },
                        { text: "鳴き声", reading: "なきごえ", en: "animal cry / call", zh: "鳴叫聲" },
                        { text: "鳥", reading: "とり", en: "bird", zh: "鳥" },
                        { text: "応援(します)", reading: "おうえん(します)", en: "cheering / support", zh: "應援" }
                    ],
                    expressions: [
                        { text: "気持ちがいい", reading: "きもちがいい", en: "feels good", zh: "感覺舒服" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "057：〜ようになります",
                        "058：[名詞] が [自動詞]",
                        "059：[名詞] が [動詞ています（自動詞）]"
                    ],
                    nouns: [
                        { text: "なす", reading: "なす", en: "eggplant", zh: "茄子" },
                        { text: "カーテン", reading: "カーテン", en: "curtain", zh: "窗簾" },
                        { text: "カレンダー", reading: "カレンダー", en: "calendar", zh: "日曆" },
                        { text: "故障(します)", reading: "こしょう(します)", en: "breakdown / malfunction", zh: "故障" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 10,
        title: "第10課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "060：[普通形] 場合",
                        "061：[名詞] のとおり（に）",
                        "062：[動詞た形] とおり（に）"
                    ],
                    nouns: [
                        { text: "地震", reading: "じしん", en: "earthquake", zh: "地震" },
                        { text: "事故", reading: "じこ", en: "accident", zh: "事故" },
                        { text: "警察", reading: "けいさつ", en: "police", zh: "警察" },
                        { text: "身分証", reading: "みぶんしょう", en: "ID card", zh: "身分證" },
                        { text: "ビザ", reading: "ビザ", en: "visa", zh: "簽證" },
                        { text: "レシピ", reading: "レシピ", en: "recipe", zh: "食譜" },
                        { text: "マニュアル", reading: "マニュアル", en: "manual", zh: "手冊" },
                        { text: "見本", reading: "みほん", en: "sample", zh: "樣本" },
                        { text: "説明書", reading: "せつめいしょ", en: "instruction manual", zh: "說明書" },
                        { text: "天気予報", reading: "てんきよほう", en: "weather forecast", zh: "天氣預報" }
                    ],
                    counters: [
                        { text: "期間の数え方（一か月〜十か月、何か月）", reading: "きかんのかぞえかた（いっかげつ〜じゅっかげつ、なんかげつ）", en: "Counting duration (1-10 months, how many months)", zh: "期間數法（一個月〜十個月、幾個月）" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "063：[ない形] なければなりません",
                        "064：[動詞て形] きます（動作後の戻り・開始）",
                        "065：[動詞て形] いきます（離脱・継続）",
                        "066：[動詞て形] きます（往復・接近）"
                    ],
                    nouns: [
                        { text: "課外活動", reading: "かがいかつどう", en: "extracurricular activities", zh: "課外活動" },
                        { text: "山登り", reading: "やまのぼり", en: "mountain climbing", zh: "登山" },
                        { text: "日焼け止め", reading: "ひやけどめ", en: "sunscreen", zh: "防曬霜" },
                        { text: "歯医者", reading: "はいしゃ", en: "dentist", zh: "牙醫" },
                        { text: "世話(します)", reading: "せわ(します)", en: "care / look after", zh: "照顧" },
                        { text: "集合(します)", reading: "しゅうごう(します)", en: "gathering / assembly", zh: "集合" }
                    ],
                    naAdjectives: [
                        { text: "一生懸命", reading: "いっしょうけんめい", en: "hard / with all one's might", zh: "拼命" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "067：[普通形] そうです（伝聞）",
                        "068：[普通形] らしいです",
                        "069：[普通形] と言っていました",
                        "070〜071：〜ように伝えてください / 言ってください"
                    ],
                    nouns: [
                        { text: "証明写真", reading: "しょうめいしゃしん", en: "ID photo", zh: "證件照" },
                        { text: "噂", reading: "うわさ", en: "rumor", zh: "謠言" },
                        { text: "幽霊", reading: "ゆうれい", en: "ghost", zh: "幽靈" },
                        { text: "折り返し", reading: "おりかえし", en: "return (call/message)", zh: "回覆" },
                        { text: "離婚(します)", reading: "りこん(します)", en: "divorce", zh: "離婚" },
                        { text: "優勝(します)", reading: "ゆうしょう(します)", en: "winning / championship", zh: "優勝" },
                        { text: "キャンセル(します)", reading: "キャンセル(します)", en: "cancel", zh: "取消" }
                    ],
                    expressions: [
                        { text: "きちんと", reading: "きちんと", en: "properly / neatly", zh: "好好地" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 11,
        title: "第11課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "072：動詞命令形",
                        "073：動詞禁止形",
                        "074：[動詞ます形] なさい"
                    ],
                    nouns: [
                        { text: "チャイム", reading: "チャイム", en: "chime", zh: "鈴聲" },
                        { text: "ライト", reading: "ライト", en: "light", zh: "燈光" },
                        { text: "チーム", reading: "チーム", en: "team", zh: "隊伍" },
                        { text: "アウト", reading: "アウト", en: "out", zh: "出局" },
                        { text: "決勝", reading: "けっしょう", en: "final match", zh: "決賽" },
                        { text: "進入禁止", reading: "しんにゅうきんし", en: "no entry", zh: "禁止進入" }
                    ],
                    naAdjectives: [
                        { text: "絶対", reading: "ぜったい", en: "absolutely", zh: "絕對" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "075：[普通形] かもしれません",
                        "076：[条件形 / て形] も（逆接）"
                    ],
                    nouns: [
                        { text: "球場", reading: "きゅうじょう", en: "stadium / ballpark", zh: "球場" },
                        { text: "ドーム", reading: "ドーム", en: "dome", zh: "巨蛋" },
                        { text: "席", reading: "せき", en: "seat", zh: "座位" },
                        { text: "電源", reading: "でんげん", en: "power source", zh: "電源" },
                        { text: "びっくり(します)", reading: "びっくり(します)", en: "surprise", zh: "驚訝" },
                        { text: "安心(します)", reading: "あんしん(します)", en: "relief / feel at ease", zh: "安心" },
                        { text: "緊張(します)", reading: "きんちょう(します)", en: "nervous / tension", zh: "緊張" }
                    ],
                    counters: [
                        { text: "回数の数え方（一回〜十回、何回）", reading: "かいすうのかぞえかた（いっかい〜じゅっかい、なんかい）", en: "Counting times (1-10 times, how many times)", zh: "次數數法（一次〜十次、幾次）" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "077：[普通形] でしょう",
                        "078：動詞受身形の作り方"
                    ],
                    nouns: [
                        { text: "展覧会", reading: "てんらんかい", en: "exhibition", zh: "展覽會" },
                        { text: "セーター", reading: "セーター", en: "sweater", zh: "毛衣" },
                        { text: "マフラー", reading: "マフラー", en: "scarf", zh: "圍巾" },
                        { text: "手袋", reading: "てぶくろ", en: "gloves", zh: "手套" },
                        { text: "失敗(します)", reading: "しっぱい(します)", en: "failure / fail", zh: "失敗" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["079：動詞受身形の用法（被害・社会的受身等）"],
                    nouns: [
                        { text: "オリンピック", reading: "オリンピック", en: "Olympics", zh: "奧運" },
                        { text: "電球", reading: "でんきゅう", en: "light bulb", zh: "燈泡" },
                        { text: "泥棒", reading: "どろぼう", en: "thief", zh: "小偷" },
                        { text: "満員電車", reading: "まんいんでんしゃ", en: "crowded train", zh: "擁擠的電車" },
                        { text: "ハイヒール", reading: "ハイヒール", en: "high heels", zh: "高跟鞋" },
                        { text: "輸出(します)", reading: "ゆしゅつ(します)", en: "export", zh: "出口" },
                        { text: "輸入(します)", reading: "ゆにゅう(します)", en: "import", zh: "進口" },
                        { text: "発明(します)", reading: "はつめい(します)", en: "invention / invent", zh: "發明" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 12,
        title: "第12課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "080：[動詞て形] おきます",
                        "081：[普通形] はずです",
                        "082：[動詞て形] あります"
                    ],
                    nouns: [
                        { text: "彼氏", reading: "かれし", en: "boyfriend", zh: "男朋友" },
                        { text: "彼女", reading: "かのじょ", en: "girlfriend", zh: "女朋友" },
                        { text: "空", reading: "そら", en: "sky", zh: "天空" },
                        { text: "壁", reading: "かべ", en: "wall", zh: "牆壁" },
                        { text: "ポスター", reading: "ポスター", en: "poster", zh: "海報" },
                        { text: "リモコン", reading: "リモコン", en: "remote control", zh: "遙控器" },
                        { text: "クリスマスツリー", reading: "クリスマスツリー", en: "Christmas tree", zh: "聖誕樹" },
                        { text: "原稿", reading: "げんこう", en: "draft / manuscript", zh: "草稿" },
                        { text: "スライド", reading: "スライド", en: "slide", zh: "投影片" },
                        { text: "発表(します)", reading: "はっぴょう(します)", en: "presentation / announce", zh: "發表" },
                        { text: "成功(します)", reading: "せいこう(します)", en: "success / succeed", zh: "成功" }
                    ],
                    iAdjectives: [
                        { text: "細かい(お金)", reading: "こまかい(おかね)", en: "small change (money)", zh: "零錢" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 13,
        title: "第13課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "083：[い形容詞] そうです（様態）",
                        "084：[名詞] に [名詞]（頻度）",
                        "085：[辞書形 / ない形] ようにします"
                    ],
                    nouns: [
                        { text: "美容院", reading: "びよういん", en: "beauty salon", zh: "美容院" },
                        { text: "捻挫(します)", reading: "ねんざ(します)", en: "sprain", zh: "扭傷" },
                        { text: "注射(します)", reading: "ちゅうしゃ(します)", en: "injection / shot", zh: "注射" },
                        { text: "点滴(します)", reading: "てんてき(します)", en: "IV drip", zh: "點滴" }
                    ],
                    counters: [
                        { text: "期間の数え方（一週間〜十週間、何週間）", reading: "きかんのかぞえかた（いっしゅうかん〜じゅっしゅうかん、なんしゅうかん）", en: "Counting duration (1-10 weeks, how many weeks)", zh: "期間數法（一週〜十週、幾週）" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "086：[普通形] ようです / みたいです",
                        "087：[動詞た形] ばかりです",
                        "088：[辞書形 / た形 / ている] ところです"
                    ],
                    nouns: [
                        { text: "咳", reading: "せき", en: "cough", zh: "咳嗽" },
                        { text: "留守", reading: "るす", en: "absence / not at home", zh: "不在" },
                        { text: "入社(します)", reading: "にゅうしゃ(します)", en: "joining a company", zh: "入職" }
                    ],
                    expressions: [
                        { text: "もしもし", reading: "もしもし", en: "hello (on phone)", zh: "喂（電話）" },
                        { text: "後で", reading: "あとで", en: "later", zh: "之後" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 14,
        title: "第14課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "089：[辞書形 / ない形] ことにします",
                        "090〜091：[な形] にします / [い形] くします"
                    ],
                    nouns: [
                        { text: "思い出", reading: "おもいで", en: "memory / reminiscence", zh: "回憶" },
                        { text: "ファイル", reading: "ファイル", en: "file", zh: "檔案" },
                        { text: "クリップ", reading: "クリップ", en: "clip", zh: "夾子" },
                        { text: "奈良", reading: "なら", en: "Nara", zh: "奈良" }
                    ],
                    iAdjectives: [
                        { text: "太い", reading: "ふとい", en: "thick", zh: "粗" },
                        { text: "細い", reading: "ほそい", en: "thin", zh: "細" },
                        { text: "厚い", reading: "あつい", en: "thick", zh: "厚" },
                        { text: "薄い", reading: "うすい", en: "thin", zh: "薄" }
                    ],
                    naAdjectives: [
                        { text: "丁寧", reading: "ていねい", en: "polite", zh: "禮貌" },
                        { text: "素敵", reading: "すてき", en: "wonderful / lovely", zh: "精彩" },
                        { text: "大切", reading: "たいせつ", en: "important / precious", zh: "重要" },
                        { text: "無駄", reading: "むだ", en: "wasteful", zh: "浪費" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "092：[動詞ます形] そうです（兆候）",
                        "093〜094：[名詞] のまま / [動詞た形] まま"
                    ],
                    nouns: [
                        { text: "生", reading: "なま", en: "raw", zh: "生的" },
                        { text: "ひも", reading: "ひも", en: "string / cord", zh: "繩子" },
                        { text: "ガソリン", reading: "ガソリン", en: "gasoline", zh: "汽油" },
                        { text: "ガイドブック", reading: "ガイドブック", en: "guidebook", zh: "旅遊指南" },
                        { text: "渋滞(します)", reading: "じゅうたい(します)", en: "traffic jam", zh: "交通堵塞" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "095〜097：というのは〜（定義・意味）",
                        "098：[普通形] と（確定条件・自然の理）",
                        "099：[動詞て形]、〜（手段・原因）"
                    ],
                    nouns: [
                        { text: "パジャマ", reading: "パジャマ", en: "pajamas", zh: "睡衣" },
                        { text: "ハイキング", reading: "ハイキング", en: "hiking", zh: "徒步旅行" },
                        { text: "汗", reading: "あせ", en: "sweat", zh: "汗" },
                        { text: "ラッシュ", reading: "ラッシュ", en: "rush hour", zh: "尖峰時段" },
                        { text: "サラリーマン", reading: "サラリーマン", en: "office worker / salaryman", zh: "上班族" },
                        { text: "独身", reading: "どくしん", en: "single / unmarried", zh: "單身" },
                        { text: "金持ち", reading: "かねもち", en: "rich person", zh: "有錢人" },
                        { text: "成人式", reading: "せいじんしき", en: "Coming of Age Day ceremony", zh: "成人式" },
                        { text: "式", reading: "しき", en: "ceremony", zh: "典禮" },
                        { text: "葉書", reading: "はがき", en: "postcard", zh: "明信片" },
                        { text: "年賀状", reading: "ねんがじょう", en: "New Year's card", zh: "年賀卡" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 15,
        title: "第15課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["100：動詞使役形の作り方"],
                    nouns: [
                        { text: "健康", reading: "けんこう", en: "health", zh: "健康" },
                        { text: "小学校", reading: "しょうがっこう", en: "elementary school", zh: "小學" },
                        { text: "中学校", reading: "ちゅうがっこう", en: "junior high school", zh: "中學" },
                        { text: "小学生", reading: "しょうがくせい", en: "elementary school student", zh: "小學生" },
                        { text: "中学生", reading: "ちゅうがくせい", en: "junior high school student", zh: "中學生" },
                        { text: "高校生", reading: "こうこうせい", en: "high school student", zh: "高中生" },
                        { text: "本社", reading: "ほんしゃ", en: "head office", zh: "總公司" },
                        { text: "支社", reading: "ししゃ", en: "branch office", zh: "分公司" },
                        { text: "ロボット", reading: "ロボット", en: "robot", zh: "機器人" },
                        { text: "外国", reading: "がいこく", en: "foreign country", zh: "外國" },
                        { text: "転勤(します)", reading: "てんきん(します)", en: "transfer (job)", zh: "調職" },
                        { text: "省略", reading: "しょうりゃく", en: "omission", zh: "省略" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "101：動詞使役形の用法（許可・放任）",
                        "102：[動詞ば形] ほど"
                    ],
                    nouns: [
                        { text: "上司", reading: "じょうし", en: "boss / superior", zh: "上司" },
                        { text: "部下", reading: "ぶか", en: "subordinate", zh: "部下" },
                        { text: "東", reading: "ひがし", en: "east", zh: "東" },
                        { text: "西", reading: "にし", en: "west", zh: "西" },
                        { text: "南", reading: "みなみ", en: "south", zh: "南" },
                        { text: "北", reading: "きた", en: "north", zh: "北" },
                        { text: "研究(します)", reading: "けんきゅう(します)", en: "research", zh: "研究" },
                        { text: "チャレンジ(します)", reading: "チャレンジ(します)", en: "challenge", zh: "挑戰" }
                    ],
                    iAdjectives: [
                        { text: "偉い", reading: "えらい", en: "great / important", zh: "偉大" }
                    ],
                    naAdjectives: [
                        { text: "熱心", reading: "ねっしん", en: "enthusiastic / diligent", zh: "熱心" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["103〜104：[名詞] のために / [動詞辞書形] ために"],
                    nouns: [
                        { text: "懐中電灯", reading: "かいちゅうでんとう", en: "flashlight", zh: "手電筒" },
                        { text: "米", reading: "こめ", en: "rice", zh: "米" },
                        { text: "インスタントラーメン", reading: "インスタントラーメン", en: "instant ramen", zh: "方便麵" },
                        { text: "上達(します)", reading: "じょうたつ(します)", en: "improvement / progress", zh: "進步" },
                        { text: "経験(します)", reading: "けいけん(します)", en: "experience", zh: "經驗" },
                        { text: "リサイクル(します)", reading: "リサイクル(します)", en: "recycle", zh: "回收" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 16,
        title: "第16課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "105：[無意志辞書形 / 可能形] ように",
                        "106：[動詞ない形] ように"
                    ],
                    nouns: [
                        { text: "目覚まし時計", reading: "めざましどけい", en: "alarm clock", zh: "鬧鐘" },
                        { text: "アラーム", reading: "アラーム", en: "alarm", zh: "警報" },
                        { text: "海鮮", reading: "かいせん", en: "seafood", zh: "海鮮" },
                        { text: "寝坊(します)", reading: "ねぼう(します)", en: "oversleep", zh: "睡過頭" },
                        { text: "確認(します)", reading: "かくにん(します)", en: "confirmation / confirm", zh: "確認" },
                        { text: "がっかり(します)", reading: "がっかり(します)", en: "disappointed", zh: "失望" },
                        { text: "火傷(します)", reading: "やけど(します)", en: "burn", zh: "燙傷" }
                    ],
                    iAdjectives: [
                        { text: "正しい", reading: "ただしい", en: "correct", zh: "正確" }
                    ],
                    naAdjectives: [
                        { text: "得意", reading: "とくい", en: "good at", zh: "擅長" },
                        { text: "苦手", reading: "にがて", en: "not good at", zh: "不擅長" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "107：[疑問詞] か",
                        "108：[普通形] かどうか"
                    ],
                    nouns: [
                        { text: "大学院", reading: "だいがくいん", en: "graduate school", zh: "研究所" },
                        { text: "大学院生", reading: "だいがくいんせい", en: "graduate student", zh: "研究生" },
                        { text: "ストロー", reading: "ストロー", en: "straw", zh: "吸管" },
                        { text: "ろうそく", reading: "ろうそく", en: "candle", zh: "蠟燭" },
                        { text: "イベント", reading: "イベント", en: "event", zh: "活動" },
                        { text: "渋谷", reading: "しぶや", en: "Shibuya", zh: "澀谷" },
                        { text: "賛成(します)", reading: "さんせい(します)", en: "agree", zh: "贊成" },
                        { text: "反対(します)", reading: "はんたい(します)", en: "oppose", zh: "反對" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: [
                        "109〜110：[形容詞] ＋動詞（副詞的用法）",
                        "111：[名詞] で（原因）",
                        "112：[名詞] しか [動詞否定]"
                    ],
                    nouns: [
                        { text: "インフルエンザ", reading: "インフルエンザ", en: "influenza / flu", zh: "流感" },
                        { text: "ストレス", reading: "ストレス", en: "stress", zh: "壓力" },
                        { text: "火事", reading: "かじ", en: "fire", zh: "火災" },
                        { text: "雷", reading: "かみなり", en: "thunder", zh: "雷" },
                        { text: "ボート", reading: "ボート", en: "boat", zh: "船" },
                        { text: "運動会", reading: "うんどうかい", en: "sports day", zh: "運動會" },
                        { text: "延期(します)", reading: "えんき(します)", en: "postponement / postpone", zh: "延期" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 17,
        title: "第17課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "113：[動詞ない形] で",
                        "114：[動詞て形]、〜（付帯状況）",
                        "115：[ます形 / 形容詞] すぎます"
                    ],
                    nouns: [
                        { text: "刺身", reading: "さしみ", en: "sashimi", zh: "生魚片" },
                        { text: "わさび", reading: "わさび", en: "wasabi", zh: "芥末" },
                        { text: "ソース", reading: "ソース", en: "sauce", zh: "醬汁" },
                        { text: "ドレッシング", reading: "ドレッシング", en: "dressing", zh: "沙拉醬" },
                        { text: "ケチャップ", reading: "ケチャップ", en: "ketchup", zh: "番茄醬" },
                        { text: "味噌", reading: "みそ", en: "miso", zh: "味噌" },
                        { text: "化粧(します)", reading: "けしょう(します)", en: "makeup", zh: "化妝" }
                    ],
                    naAdjectives: [
                        { text: "安全", reading: "あんぜん", en: "safe", zh: "安全" }
                    ],
                    expressions: [
                        { text: "仕方がない", reading: "しかたがない", en: "can't be helped / no choice", zh: "沒辦法" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: [
                        "116：におい / 音 / 声 / 味 がします",
                        "117：[動詞て形] いきます（未来へ）",
                        "118：[動詞て形] きます（過去から現在）"
                    ],
                    nouns: [
                        { text: "体重", reading: "たいじゅう", en: "body weight", zh: "體重" },
                        { text: "におい", reading: "におい", en: "smell / odor", zh: "氣味" },
                        { text: "温度", reading: "おんど", en: "temperature", zh: "溫度" },
                        { text: "管理会社", reading: "かんりがいしゃ", en: "management company", zh: "管理公司" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 18,
        title: "第18課",
        days: [
            {
                day: 1,
                categories: {
                    grammar: [
                        "119：敬語対応関係",
                        "120：敬語の授受表現（差し上げます、いただきます等）",
                        "121：動詞受身形（尊敬の用法）"
                    ],
                    nouns: [
                        { text: "報告書", reading: "ほうこくしょ", en: "report", zh: "報告書" },
                        { text: "お礼(します)", reading: "おれい(します)", en: "thanks / gratitude", zh: "謝意" },
                        { text: "感謝(します)", reading: "かんしゃ(します)", en: "gratitude / thank", zh: "感謝" },
                        { text: "出勤(します)", reading: "しゅっきん(します)", en: "going to work", zh: "上班" },
                        { text: "返事(します)", reading: "へんじ(します)", en: "reply / response", zh: "回覆" },
                        { text: "注文(します)", reading: "ちゅうもん(します)", en: "order", zh: "點餐" },
                        { text: "出席(します)", reading: "しゅっせき(します)", en: "attendance / attend", zh: "出席" },
                        { text: "紹介(します)", reading: "しょうかい(します)", en: "introduction / introduce", zh: "介紹" },
                        { text: "入学(します)", reading: "にゅうがく(します)", en: "entering school", zh: "入學" }
                    ],
                    expressions: [
                        { text: "ぜひ", reading: "ぜひ", en: "by all means / certainly", zh: "一定" },
                        { text: "先生方", reading: "せんせいがた", en: "teachers (plural honorific)", zh: "老師們（敬語）" },
                        { text: "お世話になりました", reading: "おせわになりました", en: "Thank you for your care", zh: "受您照顧了" }
                    ]
                }
            }
        ]
    }
];
