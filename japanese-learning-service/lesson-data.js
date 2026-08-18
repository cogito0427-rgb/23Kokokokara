const lessonData = [
    {
        lesson: "準備段階",
        title: "ひらがな・教室の言葉",
        days: [
            {
                day: 1,
                categories: {
                    verbs: [
                        { text: "とります（出席を〜）", reading: "とります（しゅっせきを〜）", en: "take (attendance)", zh: "記錄（出席）" },
                        { text: "聞きます（○○さんに〜）", reading: "ききます（○○さんに〜）", en: "ask (someone)", zh: "詢問（某人）" },
                        { text: "します（テストを〜）", reading: "します（テストを〜）", en: "do (take a test)", zh: "做（考試）" },
                        { text: "集めます（テストを〜）", reading: "あつめます（テストを〜）", en: "collect (tests)", zh: "收集（考試）" },
                        { text: "始めます（授業を〜）", reading: "はじめます（じゅぎょうを〜）", en: "start (class)", zh: "開始（上課）" },
                        { text: "終わります（授業を〜）", reading: "おわります（じゅぎょうを〜）", en: "end (class)", zh: "結束（下課）" },
                        { text: "あります（宿題が〜）", reading: "あります（しゅくだいが〜）", en: "there is (homework)", zh: "有（作業）" }
                    ],
                    expressions: [
                        { text: "休憩しましょう", reading: "きゅうけいしましょう", en: "Let's take a break", zh: "讓我們休息一下吧" },
                        { text: "ゆっくり言ってください", reading: "ゆっくりいってください", en: "Please speak slowly", zh: "請說慢一點" },
                        { text: "もう一度言ってください", reading: "もういちどいってください", en: "Please say it again", zh: "請再說一次" },
                        { text: "もう一度お願いします", reading: "もういちどおねがいします", en: "Please do it again", zh: "請再做一次" },
                        { text: "また来週（明日）", reading: "またらいしゅう（あした）", en: "See you next week (tomorrow)", zh: "下週（明天）見" },
                        { text: "おはようございます", reading: "おはようございます", en: "Good morning", zh: "早安" },
                        { text: "こんにちは", reading: "こんにちは", en: "Good afternoon", zh: "你好" },
                        { text: "こんばんは", reading: "こんばんは", en: "Good evening", zh: "晚安" },
                        { text: "おやすみなさい", reading: "おやすみなさい", en: "Good night", zh: "晚安（睡覺前）" },
                        { text: "さようなら", reading: "さようなら", en: "Goodbye", zh: "再見" },
                        { text: "ありがとうございます", reading: "ありがとうございます", en: "Thank you very much", zh: "非常謝謝" },
                        { text: "すみません", reading: "すみません", en: "Excuse me / I'm sorry", zh: "不好意思／對不起" },
                        { text: "失礼します", reading: "しつれいします", en: "Excuse me (entering/leaving)", zh: "失禮了" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 1,
        title: "はじめまして",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["001「は〜です」", "002「の（所属）」", "003「〜から来ました」", "004「〜ですか」"],
                    nouns: [
                        { text: "私", reading: "わたし", en: "I / me", zh: "我" },
                        { text: "先生", reading: "せんせい", en: "teacher", zh: "老師" },
                        { text: "学生", reading: "がくせい", en: "student", zh: "學生" },
                        { text: "大学生", reading: "だいがくせい", en: "university student", zh: "大學生" },
                        { text: "留学生", reading: "りゅうがくせい", en: "international student", zh: "留學生" },
                        { text: "社員/会社員", reading: "しゃいん/かいしゃいん", en: "employee / company employee", zh: "員工／公司職員" },
                        { text: "銀行員", reading: "ぎんこういん", en: "bank employee", zh: "銀行職員" },
                        { text: "エンジニア", reading: "えんじにあ", en: "engineer", zh: "工程師" },
                        { text: "学校", reading: "がっこう", en: "school", zh: "學校" },
                        { text: "大学", reading: "だいがく", en: "university", zh: "大學" },
                        { text: "自己紹介", reading: "じこしょうかい", en: "self-introduction", zh: "自我介紹" }
                    ],
                    expressions: [
                        { text: "はじめまして", reading: "はじめまして", en: "Nice to meet you", zh: "初次見面" },
                        { text: "どうぞよろしくお願いします", reading: "どうぞよろしくおねがいします", en: "Please treat me well / Nice to meet you", zh: "請多關照" },
                        { text: "来ました", reading: "きました", en: "came", zh: "來了" },
                        { text: "はい", reading: "はい", en: "yes", zh: "是" },
                        { text: "いいえ", reading: "いいえ", en: "no", zh: "不" },
                        { text: "00さん", reading: "00さん", en: "Mr./Ms. 00", zh: "00先生／小姐" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["005「誰 / どなた ですか」", "006「も」", "007「〜月〜日です」"],
                    nouns: [
                        { text: "友達", reading: "ともだち", en: "friend", zh: "朋友" },
                        { text: "誰", reading: "だれ", en: "who", zh: "誰" },
                        { text: "どなた", reading: "どなた", en: "who (polite)", zh: "哪位（禮貌）" },
                        { text: "晴れ", reading: "はれ", en: "sunny", zh: "晴天" },
                        { text: "雨", reading: "あめ", en: "rain", zh: "雨" },
                        { text: "雪", reading: "ゆき", en: "snow", zh: "雪" },
                        { text: "曇り", reading: "くもり", en: "cloudy", zh: "陰天" },
                        { text: "天気", reading: "てんき", en: "weather", zh: "天氣" },
                        { text: "誕生日", reading: "たんじょうび", en: "birthday", zh: "生日" },
                        { text: "1月〜12月", reading: "いちがつ〜じゅうにがつ", en: "January to December", zh: "1月〜12月" },
                        { text: "何月", reading: "なんがつ", en: "what month", zh: "幾月" },
                        { text: "1日〜31日", reading: "ついたち〜さんじゅういちにち", en: "1st to 31st", zh: "1日〜31日" },
                        { text: "何日", reading: "なんにち", en: "what day", zh: "幾日" }
                    ],
                    expressions: [
                        { text: "あの人", reading: "あのひと", en: "that person", zh: "那個人" },
                        { text: "そうですか", reading: "そうですか", en: "I see / Is that so?", zh: "原來如此／是嗎" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["008「お国はどちらですか」", "009「[時間]に[場所]へ来ました」"],
                    nouns: [
                        { text: "会社", reading: "かいしゃ", en: "company", zh: "公司" },
                        { text: "ヤンゴン", reading: "ヤンゴン", en: "Yangon", zh: "仰光" },
                        { text: "ハノイ", reading: "ハノイ", en: "Hanoi", zh: "河內" },
                        { text: "ジャカルタ", reading: "ジャカルタ", en: "Jakarta", zh: "雅加達" },
                        { text: "台北", reading: "たいぺい", en: "Taipei", zh: "台北" },
                        { text: "高雄", reading: "たかお", en: "Kaohsiung", zh: "高雄" },
                        { text: "台中", reading: "たいちゅう", en: "Taichung", zh: "台中" },
                        { text: "東京", reading: "とうきょう", en: "Tokyo", zh: "東京" },
                        { text: "大阪", reading: "おおさか", en: "Osaka", zh: "大阪" },
                        { text: "どちら", reading: "どちら", en: "which (polite)", zh: "哪裡（禮貌）" },
                        { text: "今週", reading: "こんしゅう", en: "this week", zh: "本週" },
                        { text: "来週", reading: "らいしゅう", en: "next week", zh: "下週" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["010「場所へ行きます/来ます」", "011「移動の確認（か）」"],
                    nouns: [
                        { text: "デパート", reading: "デパート", en: "department store", zh: "百貨公司" },
                        { text: "カフェ", reading: "カフェ", en: "cafe", zh: "咖啡廳" },
                        { text: "銀行", reading: "ぎんこう", en: "bank", zh: "銀行" },
                        { text: "コンビニ", reading: "コンビニ", en: "convenience store", zh: "便利商店" },
                        { text: "本屋", reading: "ほんや", en: "bookstore", zh: "書店" },
                        { text: "郵便局", reading: "ゆうびんきょく", en: "post office", zh: "郵局" },
                        { text: "スーパー", reading: "スーパー", en: "supermarket", zh: "超市" },
                        { text: "公園", reading: "こうえん", en: "park", zh: "公園" },
                        { text: "図書館", reading: "としょかん", en: "library", zh: "圖書館" },
                        { text: "美術館", reading: "びじゅつかん", en: "art museum", zh: "美術館" },
                        { text: "映画館", reading: "えいがかん", en: "movie theater", zh: "電影院" },
                        { text: "新宿", reading: "しんじゅく", en: "Shinjuku", zh: "新宿" },
                        { text: "どこ", reading: "どこ", en: "where", zh: "哪裡" },
                        { text: "今年", reading: "ことし", en: "this year", zh: "今年" },
                        { text: "来年", reading: "らいねん", en: "next year", zh: "明年" },
                        { text: "再来年", reading: "さらいねん", en: "year after next", zh: "後年" },
                        { text: "去年", reading: "きょねん", en: "last year", zh: "去年" },
                        { text: "一昨年", reading: "おととし", en: "year before last", zh: "前年" },
                        { text: "毎年", reading: "まいとし", en: "every year", zh: "每年" }
                    ],
                    verbs: [
                        { text: "いきます", reading: "いきます", en: "go", zh: "去" },
                        { text: "きます", reading: "きます", en: "come", zh: "來" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 2,
        title: "買い物",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["012「〜円です」", "013「これ/それ/あれ/どれ」"],
                    nouns: [
                        { text: "1〜10", reading: "いち〜じゅう", en: "1 to 10", zh: "1〜10" },
                        { text: "ひゃく(100)", reading: "ひゃく", en: "hundred (100)", zh: "百(100)" },
                        { text: "せん(1000)", reading: "せん", en: "thousand (1000)", zh: "千(1000)" },
                        { text: "いちまん(10000)", reading: "いちまん", en: "ten thousand (10000)", zh: "一萬(10000)" },
                        { text: "〜円", reading: "〜えん", en: "~ yen", zh: "〜日元" },
                        { text: "お金", reading: "おかね", en: "money", zh: "錢" },
                        { text: "いくら", reading: "いくら", en: "how much", zh: "多少錢" },
                        { text: "これ", reading: "これ", en: "this", zh: "這個" },
                        { text: "それ", reading: "それ", en: "that", zh: "那個" },
                        { text: "あれ", reading: "あれ", en: "that (over there)", zh: "那個（遠處）" },
                        { text: "どれ", reading: "どれ", en: "which one", zh: "哪一個" },
                        { text: "ハンバーガー", reading: "ハンバーガー", en: "hamburger", zh: "漢堡" },
                        { text: "ポテト", reading: "ポテト", en: "french fries", zh: "薯條" },
                        { text: "コロッケ", reading: "コロッケ", en: "croquette", zh: "可樂餅" },
                        { text: "りんご", reading: "りんご", en: "apple", zh: "蘋果" },
                        { text: "ケーキ", reading: "ケーキ", en: "cake", zh: "蛋糕" },
                        { text: "パイ", reading: "パイ", en: "pie", zh: "派" },
                        { text: "コーヒー", reading: "コーヒー", en: "coffee", zh: "咖啡" },
                        { text: "シャツ", reading: "シャツ", en: "shirt", zh: "襯衫" },
                        { text: "テレビ", reading: "テレビ", en: "TV", zh: "電視" },
                        { text: "車", reading: "くるま", en: "car", zh: "車" },
                        { text: "ボール", reading: "ボール", en: "ball", zh: "球" },
                        { text: "何", reading: "なに", en: "what", zh: "什麼" },
                        { text: "店員", reading: "てんいん", en: "store clerk", zh: "店員" }
                    ],
                    expressions: [
                        { text: "いらっしゃいませ", reading: "いらっしゃいませ", en: "Welcome (to a store)", zh: "歡迎光臨" },
                        { text: "全部で", reading: "ぜんぶで", en: "in total", zh: "總共" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["014「〜つです」", "015「〜をください」", "016「と（並列）」", "017「この/その/あの/どの」"],
                    nouns: [
                        { text: "朝", reading: "あさ", en: "morning", zh: "早上" },
                        { text: "昼", reading: "ひる", en: "noon / afternoon", zh: "中午／下午" },
                        { text: "晩", reading: "ばん", en: "evening", zh: "晚上" },
                        { text: "夜", reading: "よる", en: "night", zh: "夜晚" },
                        { text: "漢字", reading: "かんじ", en: "kanji", zh: "漢字" },
                        { text: "平仮名", reading: "ひらがな", en: "hiragana", zh: "平假名" },
                        { text: "片仮名", reading: "かたかな", en: "katakana", zh: "片假名" },
                        { text: "名前", reading: "なまえ", en: "name", zh: "名字" },
                        { text: "今日", reading: "きょう", en: "today", zh: "今天" },
                        { text: "明日", reading: "あした", en: "tomorrow", zh: "明天" },
                        { text: "明後日", reading: "あさって", en: "day after tomorrow", zh: "後天" },
                        { text: "昨日", reading: "きのう", en: "yesterday", zh: "昨天" },
                        { text: "一昨日", reading: "おととい", en: "day before yesterday", zh: "前天" },
                        { text: "毎日", reading: "まいにち", en: "every day", zh: "每天" },
                        { text: "今", reading: "いま", en: "now", zh: "現在" },
                        { text: "何時", reading: "なんじ", en: "what time", zh: "幾點" },
                        { text: "何日", reading: "なんにち", en: "what day", zh: "幾日" },
                        { text: "いつ", reading: "いつ", en: "when", zh: "什麼時候" },
                        { text: "国", reading: "くに", en: "country", zh: "國家" },
                        { text: "日本", reading: "にほん", en: "Japan", zh: "日本" },
                        { text: "台湾", reading: "たいわん", en: "Taiwan", zh: "台灣" },
                        { text: "韓国", reading: "かんこく", en: "Korea", zh: "韓國" },
                        { text: "中国", reading: "ちゅうごく", en: "China", zh: "中國" },
                        { text: "アメリカ", reading: "アメリカ", en: "America", zh: "美國" },
                        { text: "ベトナム", reading: "ベトナム", en: "Vietnam", zh: "越南" },
                        { text: "ミャンマー", reading: "ミャンマー", en: "Myanmar", zh: "緬甸" },
                        { text: "インドネシア", reading: "インドネシア", en: "Indonesia", zh: "印尼" },
                        { text: "〜語", reading: "〜ご", en: "~ language", zh: "〜語" },
                        { text: "月曜日〜日曜日", reading: "げつようび〜にちようび", en: "Monday to Sunday", zh: "週一至週日" },
                        { text: "何曜日", reading: "なんようび", en: "what day of the week", zh: "星期幾" },
                        { text: "教科書", reading: "きょうかしょ", en: "textbook", zh: "教科書" },
                        { text: "言葉", reading: "ことば", en: "word / language", zh: "單詞／語言" },
                        { text: "問題", reading: "もんだい", en: "problem / question", zh: "問題" },
                        { text: "練習", reading: "れんしゅう", en: "practice", zh: "練習" },
                        { text: "出席", reading: "しゅっせき", en: "attendance", zh: "出席" },
                        { text: "テスト", reading: "テスト", en: "test", zh: "考試" },
                        { text: "休憩", reading: "きゅうけい", en: "break", zh: "休息" },
                        { text: "授業", reading: "じゅぎょう", en: "class", zh: "上課" },
                        { text: "宿題", reading: "しゅくだい", en: "homework", zh: "作業" },
                        { text: "質問", reading: "しつもん", en: "question", zh: "提問" }
                    ],
                    expressions: [
                        { text: "〜でお願いします", reading: "〜でおねがいします", en: "Please give me ~", zh: "請給我〜" },
                        { text: "それから", reading: "それから", en: "and then", zh: "然後" },
                        { text: "この", reading: "この", en: "this", zh: "這個" },
                        { text: "その", reading: "その", en: "that", zh: "那個" },
                        { text: "あの", reading: "あの", en: "that (over there)", zh: "那個（遠處）" },
                        { text: "どの", reading: "どの", en: "which", zh: "哪個" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["018「どこ/どちらですか」", "019「あります/います（所在）」", "020「位置（右、後ろなど）」"],
                    nouns: [
                        { text: "本", reading: "ほん", en: "book", zh: "書" },
                        { text: "鞄", reading: "かばん", en: "bag", zh: "包包" },
                        { text: "傘", reading: "かさ", en: "umbrella", zh: "雨傘" },
                        { text: "パソコン", reading: "パソコン", en: "computer", zh: "電腦" },
                        { text: "パン", reading: "パン", en: "bread", zh: "麵包" },
                        { text: "みかん", reading: "みかん", en: "mandarin orange", zh: "橘子" },
                        { text: "チョコレート", reading: "チョコレート", en: "chocolate", zh: "巧克力" },
                        { text: "チーズケーキ", reading: "チーズケーキ", en: "cheesecake", zh: "起司蛋糕" },
                        { text: "ジュース", reading: "ジュース", en: "juice", zh: "果汁" },
                        { text: "水", reading: "みず", en: "water", zh: "水" },
                        { text: "食品", reading: "しょくひん", en: "food", zh: "食品" },
                        { text: "果物", reading: "くだもの", en: "fruit", zh: "水果" },
                        { text: "野菜", reading: "やさい", en: "vegetables", zh: "蔬菜" },
                        { text: "時計", reading: "とけい", en: "watch / clock", zh: "手錶／時鐘" },
                        { text: "眼鏡", reading: "めがね", en: "glasses", zh: "眼鏡" },
                        { text: "帽子", reading: "ぼうし", en: "hat", zh: "帽子" },
                        { text: "靴", reading: "くつ", en: "shoes", zh: "鞋子" },
                        { text: "物", reading: "もの", en: "thing", zh: "東西" },
                        { text: "階段", reading: "かいだん", en: "stairs", zh: "樓梯" },
                        { text: "エレベーター", reading: "エレベーター", en: "elevator", zh: "電梯" },
                        { text: "トイレ", reading: "トイレ", en: "toilet / restroom", zh: "廁所" },
                        { text: "駐車場", reading: "ちゅうしゃじょう", en: "parking lot", zh: "停車場" },
                        { text: "地下", reading: "ちか", en: "basement", zh: "地下" },
                        { text: "売り場", reading: "うりば", en: "counter / sales area", zh: "賣場" },
                        { text: "〜売り場", reading: "〜うりば", en: "~ counter", zh: "〜賣場" },
                        { text: "右", reading: "みぎ", en: "right", zh: "右邊" },
                        { text: "左", reading: "ひだり", en: "left", zh: "左邊" },
                        { text: "隣", reading: "となり", en: "next to", zh: "旁邊" },
                        { text: "前", reading: "まえ", en: "front", zh: "前面" },
                        { text: "後ろ", reading: "うしろ", en: "back", zh: "後面" },
                        { text: "上", reading: "うえ", en: "above / on", zh: "上面／上面" },
                        { text: "下", reading: "した", en: "below / under", zh: "下面／下面" },
                        { text: "中", reading: "なか", en: "inside", zh: "裡面" },
                        { text: "外", reading: "そと", en: "outside", zh: "外面" },
                        { text: "向かい", reading: "むかい", en: "across from", zh: "對面" },
                        { text: "教室", reading: "きょうしつ", en: "classroom", zh: "教室" },
                        { text: "部屋", reading: "へや", en: "room", zh: "房間" },
                        { text: "家", reading: "いえ", en: "house / home", zh: "房子／家" },
                        { text: "建物", reading: "たてもの", en: "building", zh: "建築物" },
                        { text: "寺", reading: "てら", en: "temple", zh: "寺廟" }
                    ],
                    verbs: [
                        { text: "あります", reading: "あります", en: "there is (inanimate)", zh: "有（無生物）" },
                        { text: "います", reading: "います", en: "there is (animate)", zh: "有（生物）" }
                    ],
                    counters: [
                        { text: "〜かい / 〜がい（階）", reading: "〜かい / 〜がい（かい）", en: "~ floors", zh: "〜層" },
                        { text: "なんがい", reading: "なんがい", en: "how many floors", zh: "幾層" }
                    ],
                    expressions: [
                        { text: "分かりました", reading: "わかりました", en: "I understand", zh: "我明白了" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["021「い形容詞の現在形」", "022「い形容詞＋名詞」", "023「い形容詞＋の（代名詞）」"],
                    nouns: [
                        { text: "春", reading: "はる", en: "spring", zh: "春天" },
                        { text: "夏", reading: "なつ", en: "summer", zh: "夏天" },
                        { text: "秋", reading: "あき", en: "autumn", zh: "秋天" },
                        { text: "冬", reading: "ふゆ", en: "winter", zh: "冬天" },
                        { text: "季節", reading: "きせつ", en: "season", zh: "季節" },
                        { text: "赤", reading: "あか", en: "red", zh: "紅色" },
                        { text: "青", reading: "あお", en: "blue", zh: "藍色" },
                        { text: "白", reading: "しろ", en: "white", zh: "白色" },
                        { text: "黒", reading: "くろ", en: "black", zh: "黑色" }
                    ],
                    iAdjectives: [
                        { text: "おもしろい", reading: "おもしろい", en: "interesting", zh: "有趣" },
                        { text: "つまらない", reading: "つまらない", en: "boring", zh: "無聊" },
                        { text: "おもい", reading: "おもい", en: "heavy", zh: "重" },
                        { text: "かるい", reading: "かるい", en: "light", zh: "輕" },
                        { text: "たかい", reading: "たかい", en: "expensive", zh: "貴" },
                        { text: "やすい", reading: "やすい", en: "cheap", zh: "便宜" },
                        { text: "おおきい", reading: "おおきい", en: "big", zh: "大" },
                        { text: "ちいさい", reading: "ちいさい", en: "small", zh: "小" },
                        { text: "いい", reading: "いい", en: "good", zh: "好" },
                        { text: "わるい", reading: "わるい", en: "bad", zh: "壞" }
                    ],
                    expressions: [
                        { text: "見せてください", reading: "みせてください", en: "Please show me", zh: "請給我看" },
                        { text: "どうぞ", reading: "どうぞ", en: "Here you go / Please", zh: "請／給你" },
                        { text: "どうですか", reading: "どうですか", en: "How is it?", zh: "怎麼樣？" },
                        { text: "ちょうどいいです", reading: "ちょうどいいです", en: "It's just right", zh: "剛好" },
                        { text: "これをください", reading: "これをください", en: "I'll take this", zh: "我要這個" },
                        { text: "少し", reading: "すこし", en: "a little", zh: "一點點" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 3,
        title: "でかける",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["024「[手段]で行きます」", "025「今、何時ですか」", "026「[人]と」"],
                    nouns: [
                        { text: "バイク", reading: "バイク", en: "motorcycle", zh: "機車" },
                        { text: "バス", reading: "バス", en: "bus", zh: "公車" },
                        { text: "地下鉄", reading: "ちかてつ", en: "subway", zh: "地鐵" },
                        { text: "電車", reading: "でんしゃ", en: "train", zh: "電車" },
                        { text: "自転車", reading: "じてんしゃ", en: "bicycle", zh: "自行車" },
                        { text: "乗り物", reading: "のりもの", en: "vehicle", zh: "交通工具" },
                        { text: "普通", reading: "ふつう", en: "local train", zh: "普通車" },
                        { text: "急行", reading: "きゅうこう", en: "express train", zh: "急行列車" },
                        { text: "特急", reading: "とっきゅう", en: "limited express", zh: "特急列車" },
                        { text: "新幹線", reading: "しんかんせん", en: "Shinkansen", zh: "新幹線" }
                    ],
                    counters: [
                        { text: "〜じ", reading: "〜じ", en: "~ o'clock", zh: "〜點" },
                        { text: "〜ふん", reading: "〜ふん", en: "~ minutes", zh: "〜分" },
                        { text: "〜ぱん", reading: "〜ぱん", en: "~ minutes (half)", zh: "〜半（半點）" },
                        { text: "なんじ", reading: "なんじ", en: "what time", zh: "幾點" },
                        { text: "なんぷん", reading: "なんぷん", en: "how many minutes", zh: "幾分" }
                    ],
                    expressions: [
                        { text: "歩いて", reading: "あるいて", en: "on foot / walking", zh: "走路" },
                        { text: "一人で", reading: "ひとりで", en: "alone", zh: "一個人" },
                        { text: "いいですね", reading: "いいですね", en: "That's nice", zh: "真好啊" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["027「[場所]に[名詞]がいます/あります」", "028「の（詳細）」", "029「[時間]に」"],
                    nouns: [
                        { text: "男の人", reading: "おとこのひと", en: "man", zh: "男人" },
                        { text: "女の人", reading: "おんなのひと", en: "woman", zh: "女人" },
                        { text: "子供", reading: "こども", en: "child", zh: "小孩" },
                        { text: "犬", reading: "いぬ", en: "dog", zh: "狗" },
                        { text: "猫", reading: "ねこ", en: "cat", zh: "貓" },
                        { text: "机", reading: "つくえ", en: "desk", zh: "桌子" },
                        { text: "椅子", reading: "いす", en: "chair", zh: "椅子" },
                        { text: "ベッド", reading: "ベッド", en: "bed", zh: "床" },
                        { text: "窓", reading: "まど", en: "window", zh: "窗戶" },
                        { text: "ドア", reading: "ドア", en: "door", zh: "門" }
                    ],
                    verbs: [
                        { text: "おきます", reading: "おきます", en: "wake up / get up", zh: "起床" },
                        { text: "ねます", reading: "ねます", en: "go to sleep", zh: "睡覺" }
                    ],
                    counters: [
                        { text: "〜にん（人）", reading: "〜にん（にん）", en: "~ people", zh: "〜人" },
                        { text: "〜ひき（匹）", reading: "〜ひき（ひき）", en: "~ animals (small)", zh: "〜隻（小動物）" },
                        { text: "なんにん", reading: "なんにん", en: "how many people", zh: "幾人" },
                        { text: "なんびき", reading: "なんびき", en: "how many animals", zh: "幾隻" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["030「〜から〜まで」", "031「[費用・時間]かかります」"],
                    nouns: [
                        { text: "タクシー", reading: "タクシー", en: "taxi", zh: "計程車" },
                        { text: "船", reading: "ふね", en: "ship / boat", zh: "船" },
                        { text: "飛行機", reading: "ひこうき", en: "airplane", zh: "飛機" },
                        { text: "駅", reading: "えき", en: "station", zh: "車站" },
                        { text: "空港", reading: "くうこう", en: "airport", zh: "機場" },
                        { text: "博物館", reading: "はくぶつかん", en: "museum", zh: "博物館" },
                        { text: "神社", reading: "じんじゃ", en: "shrine", zh: "神社" },
                        { text: "京都", reading: "きょうと", en: "Kyoto", zh: "京都" },
                        { text: "旅行", reading: "りょこう", en: "travel", zh: "旅行" }
                    ],
                    verbs: [
                        { text: "のります", reading: "のります", en: "get on (vehicle)", zh: "搭乘（交通工具）" },
                        { text: "おります", reading: "おります", en: "get off (vehicle)", zh: "下車" },
                        { text: "かかります", reading: "かかります", en: "take (time/money)", zh: "花費（時間／金錢）" },
                        { text: "あるきます", reading: "あるきます", en: "walk", zh: "走路" },
                        { text: "はしります", reading: "はしります", en: "run", zh: "跑步" }
                    ],
                    counters: [
                        { text: "〜じかん（時間）", reading: "〜じかん（じかん）", en: "~ hours", zh: "〜小時" },
                        { text: "なんじかん", reading: "なんじかん", en: "how many hours", zh: "幾小時" }
                    ],
                    expressions: [
                        { text: "どれぐらい / どのぐらい", reading: "どれぐらい / どのぐらい", en: "how much / how long", zh: "多少／多久" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 4,
        title: "生活",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["032「〜を[動詞]」", "033「時間から時間まで」"],
                    nouns: [
                        { text: "映画", reading: "えいが", en: "movie", zh: "電影" },
                        { text: "手紙", reading: "てがみ", en: "letter", zh: "信" },
                        { text: "写真", reading: "しゃしん", en: "photo", zh: "照片" },
                        { text: "雑誌", reading: "ざっし", en: "magazine", zh: "雜誌" },
                        { text: "新聞", reading: "しんぶん", en: "newspaper", zh: "報紙" },
                        { text: "朝ご飯", reading: "あさごはん", en: "breakfast", zh: "早餐" },
                        { text: "昼ご飯", reading: "ひるごはん", en: "lunch", zh: "午餐" },
                        { text: "晩ご飯", reading: "ばんごはん", en: "dinner", zh: "晚餐" },
                        { text: "ラーメン", reading: "ラーメン", en: "ramen", zh: "拉麵" },
                        { text: "おにぎり", reading: "おにぎり", en: "rice ball", zh: "飯糰" },
                        { text: "小籠包", reading: "しょうろんぽう", en: "xiaolongbao", zh: "小籠包" }
                    ],
                    verbs: [
                        { text: "たべます", reading: "たべます", en: "eat", zh: "吃" },
                        { text: "のみます", reading: "のみます", en: "drink", zh: "喝" },
                        { text: "かきます", reading: "かきます", en: "write", zh: "寫" },
                        { text: "よみます", reading: "よみます", en: "read", zh: "讀" },
                        { text: "みます", reading: "みます", en: "watch / see", zh: "看／觀看" },
                        { text: "とります", reading: "とります", en: "take (photo)", zh: "拍（照片）" },
                        { text: "かいます", reading: "かいます", en: "buy", zh: "買" },
                        { text: "やすみます", reading: "やすみます", en: "rest / take a break", zh: "休息" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["034「何をしますか」", "035「誰が[動詞]か」"],
                    nouns: [
                        { text: "母/お母さん", reading: "はは/おかあさん", en: "mother", zh: "母親／媽媽" },
                        { text: "父/お父さん", reading: "ちち/おとうさん", en: "father", zh: "父親／爸爸" },
                        { text: "両親", reading: "りょうしん", en: "parents", zh: "雙親" },
                        { text: "洋服", reading: "ようふく", en: "Western clothes", zh: "西裝" },
                        { text: "今朝", reading: "けさ", en: "this morning", zh: "今天早上" },
                        { text: "今晩", reading: "こんばん", en: "tonight", zh: "今晚" },
                        { text: "毎朝", reading: "まいあさ", en: "every morning", zh: "每天早上" },
                        { text: "毎晩", reading: "まいばん", en: "every night", zh: "每天晚上" },
                        { text: "野球", reading: "やきゅう", en: "baseball", zh: "棒球" },
                        { text: "サッカー", reading: "サッカー", en: "soccer", zh: "足球" },
                        { text: "テニス", reading: "テニス", en: "tennis", zh: "網球" },
                        { text: "スポーツ", reading: "スポーツ", en: "sports", zh: "運動" },
                        { text: "運転", reading: "うんてん", en: "driving", zh: "駕駛" },
                        { text: "宿題", reading: "しゅくだい", en: "homework", zh: "作業" },
                        { text: "勉強", reading: "べんきょう", en: "study", zh: "學習" },
                        { text: "仕事", reading: "しごと", en: "work", zh: "工作" },
                        { text: "買い物", reading: "かいもの", en: "shopping", zh: "購物" },
                        { text: "電話", reading: "でんわ", en: "phone call", zh: "電話" }
                    ],
                    verbs: [
                        { text: "します", reading: "します", en: "do", zh: "做" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 5,
        title: "食事をする",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["036「〜ませんか / 〜ましょう」", "037「[ます形]に行きます」", "038「なに/どこ/だれ/いつ か」"],
                    nouns: [
                        { text: "お茶", reading: "おちゃ", en: "tea", zh: "茶" },
                        { text: "サンドイッチ", reading: "サンドイッチ", en: "sandwich", zh: "三明治" },
                        { text: "中華料理", reading: "ちゅうかりょうり", en: "Chinese cuisine", zh: "中華料理" },
                        { text: "カラオケ", reading: "カラオケ", en: "karaoke", zh: "卡拉OK" },
                        { text: "居酒屋", reading: "いざかや", en: "izakaya (Japanese pub)", zh: "居酒屋" },
                        { text: "店", reading: "みせ", en: "shop / store", zh: "店" },
                        { text: "桜", reading: "さくら", en: "cherry blossom", zh: "櫻花" },
                        { text: "昨夜", reading: "ゆうべ", en: "last night", zh: "昨晚" },
                        { text: "今月", reading: "こんげつ", en: "this month", zh: "本月" },
                        { text: "来月", reading: "らいげつ", en: "next month", zh: "下月" },
                        { text: "再来月", reading: "さらいげつ", en: "month after next", zh: "後月" },
                        { text: "先月", reading: "せんげつ", en: "last month", zh: "上月" },
                        { text: "先々月", reading: "せんせんげつ", en: "month before last", zh: "前月" },
                        { text: "毎月", reading: "まいつき", en: "every month", zh: "每月" },
                        { text: "花見", reading: "はなみ", en: "cherry blossom viewing", zh: "賞花" },
                        { text: "食事", reading: "しょくじ", en: "meal", zh: "用餐" }
                    ],
                    verbs: [
                        { text: "あそびます", reading: "あそびます", en: "play / hang out", zh: "玩／聚會" },
                        { text: "あいます", reading: "あいます", en: "meet", zh: "見面" }
                    ],
                    expressions: [
                        { text: "お腹が空きます", reading: "おなかがすきます", en: "get hungry", zh: "肚子餓" },
                        { text: "喉が渇きます", reading: "のどがかわきます", en: "get thirsty", zh: "口渴" },
                        { text: "一緒に", reading: "いっしょに", en: "together", zh: "一起" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["039「〜にします（決定）」", "040「[場所]で[動詞]」"],
                    nouns: [
                        { text: "飲み物", reading: "のみもの", en: "drink", zh: "飲料" },
                        { text: "紅茶", reading: "こうちゃ", en: "black tea", zh: "紅茶" },
                        { text: "食べ物", reading: "たべもの", en: "food", zh: "食物" },
                        { text: "チャーハン", reading: "チャーハン", en: "fried rice", zh: "炒飯" },
                        { text: "天ぷら", reading: "てんぷら", en: "tempura", zh: "天婦羅" },
                        { text: "納豆", reading: "なっとう", en: "natto (fermented soybeans)", zh: "納豆" },
                        { text: "肉", reading: "にく", en: "meat", zh: "肉" },
                        { text: "牛肉", reading: "ぎゅうにく", en: "beef", zh: "牛肉" },
                        { text: "豚肉", reading: "ぶたにく", en: "pork", zh: "豬肉" },
                        { text: "鶏肉", reading: "とりにく", en: "chicken", zh: "雞肉" },
                        { text: "魚", reading: "さかな", en: "fish", zh: "魚" },
                        { text: "たばこ", reading: "たばこ", en: "cigarette", zh: "香菸" },
                        { text: "荷物", reading: "にもつ", en: "luggage / baggage", zh: "行李" },
                        { text: "レストラン", reading: "レストラン", en: "restaurant", zh: "餐廳" },
                        { text: "会議", reading: "かいぎ", en: "meeting", zh: "會議" },
                        { text: "コピー", reading: "コピー", en: "copy", zh: "影印" },
                        { text: "待ち合わせ", reading: "まちあわせ", en: "meeting place / appointment", zh: "約會地點／約定" },
                        { text: "デート", reading: "デート", en: "date", zh: "約會" },
                        { text: "田舎", reading: "いなか", en: "countryside", zh: "鄉下" },
                        { text: "都会", reading: "とかい", en: "city", zh: "都市" },
                        { text: "浅草", reading: "あさくさ", en: "Asakusa", zh: "淺草" },
                        { text: "雷門", reading: "かみなりもん", en: "Kaminarimon (Thunder Gate)", zh: "雷門" },
                        { text: "パーティー", reading: "パーティー", en: "party", zh: "派對" },
                        { text: "試験", reading: "しけん", en: "exam", zh: "考試" },
                        { text: "約束", reading: "やくそく", en: "promise", zh: "約定" }
                    ],
                    verbs: [
                        { text: "およぎます", reading: "およぎます", en: "swim", zh: "游泳" },
                        { text: "すいます", reading: "すいます", en: "smoke", zh: "抽菸" },
                        { text: "おくります", reading: "おくります", en: "send / give", zh: "送／給" },
                        { text: "まちます", reading: "まちます", en: "wait", zh: "等待" }
                    ],
                    expressions: [
                        { text: "時々", reading: "ときどき", en: "sometimes", zh: "有時候" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["041「〜がほしいです」", "042「[ます形]たいです」", "043「でも」"],
                    nouns: [
                        { text: "スープ", reading: "スープ", en: "soup", zh: "湯" },
                        { text: "カレー", reading: "カレー", en: "curry", zh: "咖哩" },
                        { text: "餃子", reading: "ぎょうざ", en: "dumplings", zh: "餃子" },
                        { text: "苺", reading: "いちご", en: "strawberry", zh: "草莓" },
                        { text: "レモン", reading: "レモン", en: "lemon", zh: "檸檬" },
                        { text: "味", reading: "あじ", en: "taste / flavor", zh: "味道" },
                        { text: "カメラ", reading: "カメラ", en: "camera", zh: "相機" },
                        { text: "スマートフォン(スマホ)", reading: "スマートフォン(スマホ)", en: "smartphone", zh: "智慧型手機" },
                        { text: "休み", reading: "やすみ", en: "day off / break", zh: "休假／休息" }
                    ],
                    iAdjectives: [
                        { text: "おいしい", reading: "おいしい", en: "delicious", zh: "好吃" },
                        { text: "からい", reading: "からい", en: "spicy / hot", zh: "辣" },
                        { text: "あまい", reading: "あまい", en: "sweet", zh: "甜" },
                        { text: "すっぱい", reading: "すっぱい", en: "sour", zh: "酸" },
                        { text: "にがい", reading: "にがい", en: "bitter", zh: "苦" },
                        { text: "こい", reading: "こい", en: "strong (flavor)", zh: "濃" },
                        { text: "うすい", reading: "うすい", en: "weak / light (flavor)", zh: "淡" },
                        { text: "ほしい", reading: "ほしい", en: "want", zh: "想要" }
                    ],
                    expressions: [
                        { text: "お待たせいたしました", reading: "おまたせいたしました", en: "Sorry to have kept you waiting", zh: "讓您久等了" },
                        { text: "いただきます", reading: "いただきます", en: "Thank you for the meal (before eating)", zh: "我開動了（吃飯前）" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 6,
        title: "予定したことを話す",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["044「な形容詞の現在形」", "045「どんな / な形容詞＋名詞」", "046「[行事]があります」"],
                    nouns: [
                        { text: "お菓子", reading: "おかし", en: "sweets / snacks", zh: "點心／零食" },
                        { text: "夜市", reading: "よいち", en: "night market", zh: "夜市" },
                        { text: "町", reading: "まち", en: "town", zh: "城鎮" },
                        { text: "結婚式", reading: "けっこんしき", en: "wedding ceremony", zh: "婚禮" },
                        { text: "遠足", reading: "えんそく", en: "excursion / field trip", zh: "遠足" },
                        { text: "お祭り", reading: "おまつり", en: "festival", zh: "祭典" },
                        { text: "予定", reading: "よてい", en: "plan / schedule", zh: "預定" },
                        { text: "用事", reading: "ようじ", en: "business / matter to attend to", zh: "事情" }
                    ],
                    iAdjectives: [
                        { text: "あたらしい", reading: "あたらしい", en: "new", zh: "新" },
                        { text: "ふるい", reading: "ふるい", en: "old", zh: "舊" },
                        { text: "きたない", reading: "きたない", en: "dirty", zh: "髒" },
                        { text: "いそがしい", reading: "いそがしい", en: "busy", zh: "忙" }
                    ],
                    naAdjectives: [
                        { text: "にぎやか", reading: "にぎやか", en: "lively / bustling", zh: "熱鬧" },
                        { text: "しずか", reading: "しずか", en: "quiet", zh: "安靜" },
                        { text: "べんり", reading: "べんり", en: "convenient", zh: "方便" },
                        { text: "ふべん", reading: "ふべん", en: "inconvenient", zh: "不方便" },
                        { text: "すき", reading: "すき", en: "like", zh: "喜歡" },
                        { text: "きらい", reading: "きらい", en: "hate / dislike", zh: "討厭" },
                        { text: "きれい", reading: "きれい", en: "beautiful / clean", zh: "美麗／乾淨" },
                        { text: "ひま", reading: "ひま", en: "free (time)", zh: "有空" },
                        { text: "しんせつ", reading: "しんせつ", en: "kind", zh: "親切" },
                        { text: "かんたん", reading: "かんたん", en: "easy / simple", zh: "簡單" },
                        { text: "ゆうめい", reading: "ゆうめい", en: "famous", zh: "有名" }
                    ],
                    expressions: [
                        { text: "どんな", reading: "どんな", en: "what kind of", zh: "什麼樣的" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["047「い形容詞過去形」", "048「な形容詞過去形」", "049「名詞過去形」", "050「〜はどうでしたか」"],
                    nouns: [
                        { text: "休日", reading: "きゅうじつ", en: "holiday / day off", zh: "假日" },
                        { text: "富士山", reading: "ふじさん", en: "Mt. Fuji", zh: "富士山" },
                        { text: "抹茶", reading: "まっちゃ", en: "matcha", zh: "抹茶" },
                        { text: "生活", reading: "せいかつ", en: "life", zh: "生活" },
                        { text: "テスト", reading: "テスト", en: "test", zh: "考試" },
                        { text: "スピーチ", reading: "スピーチ", en: "speech", zh: "演講" },
                        { text: "引っ越し", reading: "ひっこし", en: "moving", zh: "搬家" }
                    ],
                    iAdjectives: [
                        { text: "むずかしい", reading: "むずかしい", en: "difficult", zh: "困難" },
                        { text: "やさしい", reading: "やさしい", en: "easy / kind", zh: "簡單／親切" },
                        { text: "たのしい", reading: "たのしい", en: "fun / enjoyable", zh: "有趣" }
                    ],
                    naAdjectives: [
                        { text: "じょうず", reading: "じょうず", en: "good at / skillful", zh: "擅長" },
                        { text: "へた", reading: "へた", en: "bad at / clumsy", zh: "不擅長" },
                        { text: "げんき", reading: "げんき", en: "healthy / energetic", zh: "健康" },
                        { text: "らく", reading: "らく", en: "easy / comfortable", zh: "輕鬆" },
                        { text: "たいへん", reading: "たいへん", en: "tough / hard", zh: "辛苦" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["051「〜から（理由）」", "052「どうして〜か」", "053「何/どこ/誰も〜ない」", "054「とても/少し/あまり/ぜんぜん」"],
                    nouns: [
                        { text: "エアコン", reading: "エアコン", en: "air conditioner", zh: "冷氣" },
                        { text: "砂糖", reading: "さとう", en: "sugar", zh: "糖" },
                        { text: "塩", reading: "しお", en: "salt", zh: "鹽" },
                        { text: "醤油", reading: "しょうゆ", en: "soy sauce", zh: "醬油" },
                        { text: "風邪", reading: "かぜ", en: "cold (illness)", zh: "感冒" },
                        { text: "試合", reading: "しあい", en: "match / game", zh: "比賽" },
                        { text: "質問", reading: "しつもん", en: "question", zh: "提問" }
                    ],
                    verbs: [
                        { text: "つけます", reading: "つけます", en: "turn on", zh: "打開" },
                        { text: "けします", reading: "けします", en: "turn off", zh: "關掉" },
                        { text: "いれます", reading: "いれます", en: "put in / add", zh: "放入／加入" },
                        { text: "だします", reading: "だします", en: "take out / send", zh: "拿出／寄送" },
                        { text: "でかけます", reading: "でかけます", en: "go out", zh: "出門" },
                        { text: "かえります", reading: "かえります", en: "return / go home", zh: "回家" }
                    ],
                    iAdjectives: [
                        { text: "ちかい", reading: "ちかい", en: "near", zh: "近" },
                        { text: "とおい", reading: "とおい", en: "far", zh: "遠" }
                    ],
                    naAdjectives: [
                        { text: "いろいろ", reading: "いろいろ", en: "various", zh: "各種" }
                    ],
                    expressions: [
                        { text: "とても", reading: "とても", en: "very", zh: "非常" },
                        { text: "あまり", reading: "あまり", en: "not very (with negative)", zh: "不太（接否定）" },
                        { text: "全然", reading: "ぜんぜん", en: "not at all (with negative)", zh: "完全不（接否定）" },
                        { text: "どうして", reading: "どうして", en: "why", zh: "為什麼" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 7,
        title: "友達と話す",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["055「い形普通形」", "056「な形普通形」", "057「名詞普通形」", "058「どう？」"],
                    nouns: [
                        { text: "家族", reading: "かぞく", en: "family", zh: "家人" },
                        { text: "兄弟", reading: "きょうだい", en: "siblings", zh: "兄弟姊妹" },
                        { text: "兄/お兄さん", reading: "あに/おにいさん", en: "older brother", zh: "哥哥" },
                        { text: "弟", reading: "おとうと", en: "younger brother", zh: "弟弟" },
                        { text: "姉/お姉さん", reading: "あね/おねえさん", en: "older sister", zh: "姐姐" },
                        { text: "妹", reading: "いもうと", en: "younger sister", zh: "妹妹" },
                        { text: "花", reading: "はな", en: "flower", zh: "花" }
                    ],
                    iAdjectives: [
                        { text: "たかい", reading: "たかい", en: "high / tall", zh: "高" },
                        { text: "ひくい", reading: "ひくい", en: "low / short", zh: "低" },
                        { text: "あたたかい", reading: "あたたかい", en: "warm", zh: "溫暖" },
                        { text: "あぶない", reading: "あぶない", en: "dangerous", zh: "危險" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["059「い形過去普通形」", "060「な形過去普通形」", "061「名詞過去普通形」", "062「どうだった？」"],
                    nouns: [
                        { text: "母の日", reading: "ははのひ", en: "Mother's Day", zh: "母親節" },
                        { text: "歌", reading: "うた", en: "song", zh: "歌" },
                        { text: "花火", reading: "はなび", en: "fireworks", zh: "煙火" },
                        { text: "コンサート", reading: "コンサート", en: "concert", zh: "演唱會" },
                        { text: "選手", reading: "せんしゅ", en: "player / athlete", zh: "選手" },
                        { text: "お客さん", reading: "おきゃくさん", en: "guest / customer", zh: "客人" }
                    ],
                    iAdjectives: [
                        { text: "ひろい", reading: "ひろい", en: "wide / spacious", zh: "寬廣" },
                        { text: "せまい", reading: "せまい", en: "narrow / small", zh: "狹窄" },
                        { text: "はやい", reading: "はやい", en: "fast / early", zh: "快／早" },
                        { text: "おそい", reading: "おそい", en: "slow / late", zh: "慢／晚" },
                        { text: "つよい", reading: "つよい", en: "strong", zh: "強" },
                        { text: "よわい", reading: "よわい", en: "weak", zh: "弱" },
                        { text: "おおい", reading: "おおい", en: "many / much", zh: "多" },
                        { text: "すくない", reading: "すくない", en: "few / little", zh: "少" }
                    ],
                    naAdjectives: [
                        { text: "だいじょうぶ", reading: "だいじょうぶ", en: "okay / fine", zh: "沒問題" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["063「動詞辞書形」"],
                    nouns: [
                        { text: "祖父/おじいさん", reading: "そふ/おじいさん", en: "grandfather", zh: "祖父／爺爺" },
                        { text: "祖母/おばあさん", reading: "そぼ/おばあさん", en: "grandmother", zh: "祖母／奶奶" },
                        { text: "祖父母", reading: "そふぼ", en: "grandparents", zh: "祖父母" },
                        { text: "いとこ", reading: "いとこ", en: "cousin", zh: "表兄弟姊妹" },
                        { text: "夫", reading: "おっと", en: "husband", zh: "丈夫" },
                        { text: "妻", reading: "つま", en: "wife", zh: "妻子" },
                        { text: "夏休み", reading: "なつやすみ", en: "summer vacation", zh: "暑假" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["064「動詞ない形」", "065「動詞ない形？（勧誘）」", "066「普通形から」"],
                    nouns: [
                        { text: "台風", reading: "たいふう", en: "typhoon", zh: "颱風" },
                        { text: "花火大会", reading: "はなびたいかい", en: "fireworks festival", zh: "煙火大會" }
                    ],
                    verbs: [
                        { text: "わかります", reading: "わかります", en: "understand", zh: "明白" }
                    ],
                    iAdjectives: [
                        { text: "いたい", reading: "いたい", en: "painful / hurt", zh: "痛" }
                    ],
                    expressions: [
                        { text: "これから", reading: "これから", en: "from now on", zh: "從現在開始" },
                        { text: "そろそろ", reading: "そろそろ", en: "soon / about to", zh: "快要" },
                        { text: "ちょっと", reading: "ちょっと", en: "a little / briefly", zh: "一下" },
                        { text: "後で", reading: "あとで", en: "later", zh: "之後" }
                    ]
                }
            },
            {
                day: 5,
                categories: {
                    grammar: ["067「動詞た形」"],
                    nouns: [
                        { text: "ドラマ", reading: "ドラマ", en: "drama / TV series", zh: "連續劇" },
                        { text: "掃除", reading: "そうじ", en: "cleaning", zh: "打掃" },
                        { text: "洗濯", reading: "せんたく", en: "laundry / washing", zh: "洗衣服" }
                    ],
                    verbs: [
                        { text: "かちます", reading: "かちます", en: "win", zh: "贏" },
                        { text: "まけます", reading: "まけます", en: "lose", zh: "輸" }
                    ],
                    expressions: [
                        { text: "もうすぐ", reading: "もうすぐ", en: "very soon", zh: "馬上" },
                        { text: "すぐに", reading: "すぐに", en: "immediately / right away", zh: "立刻" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 8,
        title: "注意や指示を聞く",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["068「動詞て形」", "069「〜てください」", "070「〜までに」"],
                    nouns: [
                        { text: "電気", reading: "でんき", en: "electricity / light", zh: "電／燈光" },
                        { text: "作文", reading: "さくぶん", en: "composition / essay", zh: "作文" },
                        { text: "場所", reading: "ばしょ", en: "place", zh: "場所" },
                        { text: "住所", reading: "じゅうしょ", en: "address", zh: "地址" },
                        { text: "貸出カード", reading: "かしだしかーど", en: "library card", zh: "借書卡" }
                    ],
                    verbs: [
                        { text: "あけます", reading: "あけます", en: "open", zh: "打開" },
                        { text: "しめます", reading: "しめます", en: "close", zh: "關閉" },
                        { text: "はなします", reading: "はなします", en: "speak / talk", zh: "說話" },
                        { text: "よびます", reading: "よびます", en: "call", zh: "呼叫" },
                        { text: "かります", reading: "かります", en: "borrow", zh: "借" },
                        { text: "かします", reading: "かします", en: "lend", zh: "借出" },
                        { text: "かえします", reading: "かえします", en: "return", zh: "歸還" },
                        { text: "みせます", reading: "みせます", en: "show", zh: "展示" },
                        { text: "ひろいます", reading: "ひろいます", en: "pick up", zh: "撿起" }
                    ],
                    expressions: [
                        { text: "ゆっくり", reading: "ゆっくり", en: "slowly", zh: "慢慢地" },
                        { text: "初めて", reading: "はじめて", en: "for the first time", zh: "第一次" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["071「〜ないでください」"],
                    nouns: [
                        { text: "ゴミ", reading: "ゴミ", en: "trash / garbage", zh: "垃圾" },
                        { text: "ノート", reading: "ノート", en: "notebook", zh: "筆記本" },
                        { text: "ペン", reading: "ペン", en: "pen", zh: "原子筆" },
                        { text: "鉛筆", reading: "えんぴつ", en: "pencil", zh: "鉛筆" },
                        { text: "携帯電話", reading: "けいたいでんわ", en: "mobile phone", zh: "手機" }
                    ],
                    verbs: [
                        { text: "はいります", reading: "はいります", en: "enter", zh: "進入" },
                        { text: "でます", reading: "でます", en: "exit / go out", zh: "出去" },
                        { text: "さわります", reading: "さわります", en: "touch", zh: "觸摸" },
                        { text: "つかいます", reading: "つかいます", en: "use", zh: "使用" },
                        { text: "うごきます", reading: "うごきます", en: "move", zh: "移動" },
                        { text: "すてます", reading: "すてます", en: "throw away", zh: "丟棄" },
                        { text: "わすれます", reading: "わすれます", en: "forget", zh: "忘記" }
                    ],
                    naAdjectives: [
                        { text: "しんぱい", reading: "しんぱい", en: "worried / worry", zh: "擔心" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["072「〜てはいけません」", "073「〜てもいいです」", "074「[手段]で[動詞]」"],
                    nouns: [
                        { text: "ニュース", reading: "ニュース", en: "news", zh: "新聞" },
                        { text: "ラジオ", reading: "ラジオ", en: "radio", zh: "收音機" },
                        { text: "音楽", reading: "おんがく", en: "music", zh: "音樂" },
                        { text: "はさみ", reading: "はさみ", en: "scissors", zh: "剪刀" },
                        { text: "紙", reading: "かみ", en: "paper", zh: "紙" },
                        { text: "シャープペンシル", reading: "シャープペンシル", en: "mechanical pencil", zh: "自動鉛筆" },
                        { text: "消しゴム", reading: "けしごむ", en: "eraser", zh: "橡皮擦" },
                        { text: "お箸", reading: "おはし", en: "chopsticks", zh: "筷子" }
                    ],
                    verbs: [
                        { text: "おきます（置く）", reading: "おきます", en: "put / place", zh: "放" },
                        { text: "とめます", reading: "とめます", en: "stop", zh: "停止" },
                        { text: "すわります", reading: "すわります", en: "sit", zh: "坐" },
                        { text: "たちます", reading: "たちます", en: "stand", zh: "站" },
                        { text: "ききます", reading: "ききます", en: "listen", zh: "聽" },
                        { text: "きります", reading: "きります", en: "cut", zh: "切" },
                        { text: "いいます", reading: "いいます", en: "say", zh: "說" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["075「〜ています（進行・状態）」", "076「もう〜 / まだ〜」"],
                    nouns: [
                        { text: "パスポート", reading: "パスポート", en: "passport", zh: "護照" },
                        { text: "カード", reading: "カード", en: "card", zh: "卡片" },
                        { text: "プレゼント", reading: "プレゼント", en: "present / gift", zh: "禮物" },
                        { text: "説明", reading: "せつめい", en: "explanation", zh: "說明" },
                        { text: "準備", reading: "じゅんび", en: "preparation", zh: "準備" },
                        { text: "料理", reading: "りょうり", en: "cooking / dish", zh: "料理／菜" }
                    ],
                    verbs: [
                        { text: "おぼえます", reading: "おぼえます", en: "memorize / remember", zh: "記住" },
                        { text: "かんがえます", reading: "かんがえます", en: "think", zh: "思考" },
                        { text: "さがします", reading: "さがします", en: "look for / search", zh: "尋找" },
                        { text: "つくります", reading: "つくります", en: "make / create", zh: "製作" },
                        { text: "ききます（先生に）", reading: "ききます", en: "ask (teacher)", zh: "詢問（老師）" }
                    ],
                    expressions: [
                        { text: "楽しみです", reading: "たのしみです", en: "looking forward to", zh: "期待" },
                        { text: "そうですね", reading: "そうですね", en: "I see / That's right", zh: "是啊／是這樣啊" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 9,
        title: "人や町を紹介する",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["077「〜ています（着用）」", "078「〜ている[名詞]」"],
                    nouns: [
                        { text: "腕時計", reading: "うでどけい", en: "wristwatch", zh: "手錶" },
                        { text: "着物", reading: "きもの", en: "kimono", zh: "和服" },
                        { text: "Tシャツ", reading: "Tシャツ", en: "T-shirt", zh: "T恤" },
                        { text: "ズボン", reading: "ズボン", en: "pants / trousers", zh: "褲子" },
                        { text: "スカート", reading: "スカート", en: "skirt", zh: "裙子" },
                        { text: "スーツ", reading: "スーツ", en: "suit", zh: "西裝" },
                        { text: "コンタクトレンズ", reading: "コンタクトレンズ", en: "contact lenses", zh: "隱形眼鏡" },
                        { text: "授業", reading: "じゅぎょう", en: "class", zh: "上課" }
                    ],
                    verbs: [
                        { text: "きます（着る）", reading: "きます", en: "put on (upper body)", zh: "穿（上半身）" },
                        { text: "はきます", reading: "はきます", en: "put on (lower body)", zh: "穿（下半身）" },
                        { text: "ぬぎます", reading: "ぬぎます", en: "take off (clothes)", zh: "脫（衣服）" },
                        { text: "つけます", reading: "つけます", en: "put on (accessories)", zh: "戴（配件）" },
                        { text: "かけます", reading: "かけます", en: "put on (glasses)", zh: "戴（眼鏡）" },
                        { text: "かぶります", reading: "かぶります", en: "put on (hat)", zh: "戴（帽子）" },
                        { text: "します（ネクタイを）", reading: "します", en: "put on (tie)", zh: "戴（領帶）" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["079「〜ています（習慣・住所等）」", "080「[動詞普通形]名詞（連体修飾）」", "081「〜くて / 〜で（並列）」"],
                    nouns: [
                        { text: "病院", reading: "びょういん", en: "hospital", zh: "醫院" },
                        { text: "高校", reading: "こうこう", en: "high school", zh: "高中" },
                        { text: "服", reading: "ふく", en: "clothes", zh: "衣服" },
                        { text: "結婚", reading: "けっこん", en: "marriage", zh: "結婚" }
                    ],
                    verbs: [
                        { text: "すみます", reading: "すみます", en: "live (in a place)", zh: "居住" },
                        { text: "はたらきます", reading: "はたらきます", en: "work", zh: "工作" },
                        { text: "おしえます", reading: "おしえます", en: "teach", zh: "教" },
                        { text: "うります", reading: "うります", en: "sell", zh: "賣" },
                        { text: "しります", reading: "しります", en: "know (a person/place)", zh: "認識（人／地方）" }
                    ],
                    iAdjectives: [
                        { text: "あかるい", reading: "あかるい", en: "bright", zh: "明亮" },
                        { text: "くらい", reading: "くらい", en: "dark", zh: "暗" },
                        { text: "かわいい", reading: "かわいい", en: "cute", zh: "可愛" },
                        { text: "やさしい", reading: "やさしい", en: "kind / gentle", zh: "溫柔" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 10,
        title: "プレゼント",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["082「N1はN2が形容詞です」", "083「〜が（逆接）」", "084「〜と思います」"],
                    nouns: [
                        { text: "顔", reading: "かお", en: "face", zh: "臉" },
                        { text: "目", reading: "め", en: "eyes", zh: "眼睛" },
                        { text: "口", reading: "くち", en: "mouth", zh: "嘴巴" },
                        { text: "鼻", reading: "はな", en: "nose", zh: "鼻子" },
                        { text: "耳", reading: "みみ", en: "ears", zh: "耳朵" },
                        { text: "頭", reading: "あたま", en: "head", zh: "頭" },
                        { text: "髪", reading: "かみ", en: "hair", zh: "頭髮" },
                        { text: "体", reading: "からだ", en: "body", zh: "身體" },
                        { text: "背", reading: "せ", en: "back", zh: "背部" },
                        { text: "足", reading: "あし", en: "legs / feet", zh: "腳" },
                        { text: "手", reading: "て", en: "hands", zh: "手" }
                    ],
                    verbs: [
                        { text: "ふります", reading: "ふります", en: "fall (rain/snow)", zh: "下（雨／雪）" },
                        { text: "おもいます", reading: "おもいます", en: "think", zh: "認為" },
                        { text: "おくれます", reading: "おくれます", en: "be late", zh: "遲到" }
                    ],
                    iAdjectives: [
                        { text: "(せが)たかい", reading: "(せが)たかい", en: "tall", zh: "高" },
                        { text: "ながい", reading: "ながい", en: "long", zh: "長" },
                        { text: "みじかい", reading: "みじかい", en: "short", zh: "短" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["085「〜にあげます」", "086「〜にもらいます」", "087「〜ましょうか（相談）」"],
                    nouns: [
                        { text: "年賀状", reading: "ねんがじょう", en: "New Year's card", zh: "年賀卡" },
                        { text: "財布", reading: "さいふ", en: "wallet", zh: "錢包" },
                        { text: "お皿", reading: "おさら", en: "plate", zh: "盤子" },
                        { text: "コップ", reading: "コップ", en: "cup", zh: "杯子" },
                        { text: "クッキー", reading: "クッキー", en: "cookie", zh: "餅乾" }
                    ],
                    verbs: [
                        { text: "あげます", reading: "あげます", en: "give", zh: "給" },
                        { text: "もらいます", reading: "もらいます", en: "receive", zh: "收到" }
                    ],
                    counters: [
                        { text: "〜ほん（本）", reading: "〜ほん（ほん）", en: "~ (long thin objects)", zh: "〜（長細物體）" },
                        { text: "〜さつ（冊）", reading: "〜さつ（さつ）", en: "~ (bound volumes)", zh: "〜（冊）" },
                        { text: "〜まい（枚）", reading: "〜まい（まい）", en: "~ (flat objects)", zh: "〜（扁平物體）" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["088「〜てもらいます」", "089「〜てあげます」"],
                    nouns: [
                        { text: "遊園地", reading: "ゆうえんち", en: "amusement park", zh: "遊樂園" },
                        { text: "水族館", reading: "すいぞくかん", en: "aquarium", zh: "水族館" },
                        { text: "薬", reading: "くすり", en: "medicine", zh: "藥" },
                        { text: "案内", reading: "あんない", en: "guidance / guide", zh: "導覽" },
                        { text: "予約", reading: "よやく", en: "reservation", zh: "預約" }
                    ],
                    verbs: [
                        { text: "のみます（薬を）", reading: "のみます", en: "take (medicine)", zh: "吃（藥）" },
                        { text: "もちます", reading: "もちます", en: "hold / carry", zh: "拿／提" },
                        { text: "てつだいます", reading: "てつだいます", en: "help", zh: "幫忙" },
                        { text: "きめます", reading: "きめます", en: "decide", zh: "決定" },
                        { text: "なおします", reading: "なおします", en: "fix / repair", zh: "修理" },
                        { text: "つれていきます/きます", reading: "つれていきます/きます", en: "take (someone) / bring (someone)", zh: "帶（某人）去／來" },
                        { text: "もっていきます/きます", reading: "もっていきます/きます", en: "take (something) / bring (something)", zh: "帶（某物）去／來" }
                    ],
                    iAdjectives: [
                        { text: "ねむい", reading: "ねむい", en: "sleepy", zh: "想睡" },
                        { text: "うれしい", reading: "うれしい", en: "happy / glad", zh: "高興" },
                        { text: "かなしい", reading: "かなしい", en: "sad", zh: "悲傷" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 11,
        title: "手伝う",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["090「〜ましょうか（手伝い）」", "091「て/くて/で（原因）」"],
                    nouns: [
                        { text: "そば", reading: "そば", en: "nearby / side", zh: "附近／旁邊" },
                        { text: "ピアノ", reading: "ピアノ", en: "piano", zh: "鋼琴" },
                        { text: "ギター", reading: "ギター", en: "guitar", zh: "吉他" },
                        { text: "アンケート", reading: "アンケート", en: "questionnaire", zh: "問卷" },
                        { text: "電池", reading: "でんち", en: "battery", zh: "電池" },
                        { text: "修理", reading: "しゅうり", en: "repair", zh: "修理" }
                    ],
                    verbs: [
                        { text: "ひきます（弾く）", reading: "ひきます", en: "play (instrument)", zh: "彈（樂器）" },
                        { text: "おわります", reading: "おわります", en: "finish / end", zh: "結束" },
                        { text: "つかれます", reading: "つかれます", en: "get tired", zh: "累" },
                        { text: "かえます（換える）", reading: "かえます", en: "change / exchange", zh: "更換" },
                        { text: "あつめます", reading: "あつめます", en: "collect", zh: "收集" },
                        { text: "たすかります", reading: "たすかります", en: "be saved / be helped", zh: "得救／被幫助" }
                    ],
                    expressions: [
                        { text: "たくさん", reading: "たくさん", en: "a lot / many", zh: "很多" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["092「〜がくれます」", "093「〜が〜てくれます」"],
                    nouns: [
                        { text: "チケット", reading: "チケット", en: "ticket", zh: "票" },
                        { text: "クラスメイト", reading: "クラスメイト", en: "classmate", zh: "同學" },
                        { text: "東京スカイツリー", reading: "とうきょうスカイツリー", en: "Tokyo Skytree", zh: "東京晴空塔" },
                        { text: "弁当", reading: "べんとう", en: "bento / boxed lunch", zh: "便當" },
                        { text: "同僚", reading: "どうりょう", en: "colleague", zh: "同事" },
                        { text: "今度", reading: "こんど", en: "next time / this time", zh: "下次／這次" }
                    ],
                    verbs: [
                        { text: "くれます", reading: "くれます", en: "give (to me)", zh: "給（我）" },
                        { text: "だします", reading: "だします", en: "send / hand in", zh: "寄送／提交" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 12,
        title: "お願いする",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["094「〜てもらえませんか/いただけませんか」", "095「[ます形]方」", "096「て形、〜（順序）」"],
                    nouns: [
                        { text: "先輩", reading: "せんぱい", en: "senior", zh: "前輩" },
                        { text: "後輩", reading: "こうはい", en: "junior", zh: "後輩" },
                        { text: "インターネット", reading: "インターネット", en: "internet", zh: "網際網路" },
                        { text: "書類", reading: "しょるい", en: "documents", zh: "文件" },
                        { text: "機械", reading: "きかい", en: "machine", zh: "機器" },
                        { text: "コピー機", reading: "コピーき", en: "copy machine", zh: "影印機" },
                        { text: "ATM", reading: "ATM", en: "ATM", zh: "自動提款機" },
                        { text: "暗証番号", reading: "あんしょうばんごう", en: "PIN number", zh: "密碼" },
                        { text: "キャッシュカード", reading: "キャッシュカード", en: "cash card", zh: "現金卡" },
                        { text: "クレジットカード", reading: "クレジットカード", en: "credit card", zh: "信用卡" },
                        { text: "お湯", reading: "おゆ", en: "hot water", zh: "熱水" },
                        { text: "シャワー", reading: "シャワー", en: "shower", zh: "淋浴" },
                        { text: "高速バス", reading: "こうそくバス", en: "highway bus", zh: "高速公路巴士" },
                        { text: "河口湖", reading: "かわぐちこ", en: "Lake Kawaguchi", zh: "河口湖" },
                        { text: "卵", reading: "たまご", en: "egg", zh: "蛋" },
                        { text: "完成", reading: "かんせい", en: "completion", zh: "完成" }
                    ],
                    verbs: [
                        { text: "あらいます", reading: "あらいます", en: "wash", zh: "洗" },
                        { text: "あびます（シャワーを）", reading: "あびます", en: "take (a shower)", zh: "洗（淋浴）" },
                        { text: "とります（取る）", reading: "とります", en: "take / get", zh: "拿／取" },
                        { text: "しらべます", reading: "しらべます", en: "investigate / check", zh: "調查" },
                        { text: "はらいます", reading: "はらいます", en: "pay", zh: "支付" },
                        { text: "いためます", reading: "いためます", en: "fry", zh: "炒" }
                    ],
                    expressions: [
                        { text: "お金をおろします", reading: "おかねをおろします", en: "withdraw money", zh: "提款" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["097「名詞の前に」", "098「[辞書形]前に」", "099「〜てみます」"],
                    nouns: [
                        { text: "お土産", reading: "おみやげ", en: "souvenir", zh: "紀念品" },
                        { text: "資料", reading: "しりょう", en: "materials / data", zh: "資料" },
                        { text: "歯", reading: "は", en: "tooth / teeth", zh: "牙齒" },
                        { text: "ノック", reading: "ノック", en: "knock", zh: "敲門" },
                        { text: "予習", reading: "よしゅう", en: "preview", zh: "預習" },
                        { text: "復習", reading: "ふくしゅう", en: "review", zh: "複習" }
                    ],
                    verbs: [
                        { text: "さそいます", reading: "さそいます", en: "invite", zh: "邀請" },
                        { text: "みがきます", reading: "みがきます", en: "brush (teeth)", zh: "刷（牙）" },
                        { text: "はじめます", reading: "はじめます", en: "start / begin", zh: "開始" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["100「〜ので」", "101「〜なくてもいいですか」"],
                    nouns: [
                        { text: "熱", reading: "ねつ", en: "fever", zh: "發燒" },
                        { text: "運動", reading: "うんどう", en: "exercise", zh: "運動" }
                    ],
                    verbs: [
                        { text: "いそぎます", reading: "いそぎます", en: "hurry", zh: "趕快" },
                        { text: "なおります", reading: "なおります", en: "get better / heal", zh: "好轉／痊癒" }
                    ],
                    iAdjectives: [
                        { text: "うるさい", reading: "うるさい", en: "noisy", zh: "吵" }
                    ],
                    expressions: [
                        { text: "いつも", reading: "いつも", en: "always", zh: "總是" },
                        { text: "よく", reading: "よく", en: "often / well", zh: "經常／好" },
                        { text: "たまに", reading: "たまに", en: "sometimes / occasionally", zh: "偶爾" },
                        { text: "気をつけてください", reading: "きをつけてください", en: "Please be careful", zh: "請小心" },
                        { text: "お大事に", reading: "おだいじに", en: "Get well soon", zh: "早日康復" }
                    ]
                }
            }
        ]
    },
    {
        lesson: 13,
        title: "休みの過ごし方",
        days: [
            {
                day: 1,
                categories: {
                    grammar: ["102「〜んです」", "103「どうして〜んですか」"],
                    nouns: [
                        { text: "靴下", reading: "くつした", en: "socks", zh: "襪子" },
                        { text: "牛乳", reading: "ぎゅうにゅう", en: "milk", zh: "牛奶" },
                        { text: "ドーナツ", reading: "ドーナツ", en: "donut", zh: "甜甜圈" },
                        { text: "プリン", reading: "プリン", en: "pudding", zh: "布丁" },
                        { text: "アイスクリーム", reading: "アイスクリーム", en: "ice cream", zh: "冰淇淋" },
                        { text: "残業", reading: "ざんぎょう", en: "overtime work", zh: "加班" },
                        { text: "出張", reading: "しゅっちょう", en: "business trip", zh: "出差" }
                    ],
                    verbs: [
                        { text: "ひきます（風邪を）", reading: "ひきます", en: "catch (a cold)", zh: "感冒" },
                        { text: "かけます（電話を）", reading: "かけます", en: "make (a phone call)", zh: "打（電話）" },
                        { text: "でます（電話に）", reading: "でます", en: "answer (phone)", zh: "接（電話）" },
                        { text: "ころびます", reading: "ころびます", en: "fall down", zh: "跌倒" }
                    ],
                    expressions: [
                        { text: "どうしたんですか", reading: "どうしたんですか", en: "What happened?", zh: "怎麼了？" }
                    ]
                }
            },
            {
                day: 2,
                categories: {
                    grammar: ["104「〜たら（完了後）」", "105「もし〜たら」"],
                    nouns: [
                        { text: "〜億", reading: "〜おく", en: "~ hundred million", zh: "〜億" },
                        { text: "宝くじ", reading: "たからくじ", en: "lottery ticket", zh: "彩票" },
                        { text: "DVD", reading: "DVD", en: "DVD", zh: "DVD" },
                        { text: "保険証", reading: "ほけんしょう", en: "insurance card", zh: "保險證" },
                        { text: "ラーメン屋", reading: "ラーメンや", en: "ramen shop", zh: "拉麵店" },
                        { text: "ほか", reading: "ほか", en: "other / besides", zh: "其他" },
                        { text: "人気", reading: "にんき", en: "popularity", zh: "人氣" },
                        { text: "卒業", reading: "そつぎょう", en: "graduation", zh: "畢業" }
                    ],
                    verbs: [
                        { text: "つきます", reading: "つきます", en: "arrive / turn on", zh: "到達／開啟" },
                        { text: "まにあいます", reading: "まにあいます", en: "be in time / catch", zh: "趕上" },
                        { text: "あたります", reading: "あたります", en: "hit / win (lottery)", zh: "中（獎）" }
                    ],
                    iAdjectives: [
                        { text: "あつい（熱い）", reading: "あつい", en: "hot (temperature)", zh: "熱（溫度）" },
                        { text: "つめたい", reading: "つめたい", en: "cold", zh: "冷" }
                    ],
                    expressions: [
                        { text: "もし", reading: "もし", en: "if", zh: "如果" }
                    ]
                }
            },
            {
                day: 3,
                categories: {
                    grammar: ["106「〜たり〜たりします」", "107「名詞の後で」", "108「動詞た形の後で」", "109「名詞か名詞」"],
                    nouns: [
                        { text: "現金", reading: "げんきん", en: "cash", zh: "現金" },
                        { text: "ハンカチ", reading: "ハンカチ", en: "handkerchief", zh: "手帕" },
                        { text: "道", reading: "みち", en: "road / way", zh: "路" },
                        { text: "橋", reading: "はし", en: "bridge", zh: "橋" },
                        { text: "横断歩道", reading: "おうだんほどう", en: "crosswalk", zh: "斑馬線" },
                        { text: "動物園", reading: "どうぶつえん", en: "zoo", zh: "動物園" },
                        { text: "上野", reading: "うえの", en: "Ueno", zh: "上野" }
                    ],
                    verbs: [
                        { text: "わたります", reading: "わたります", en: "cross", zh: "過" },
                        { text: "まがります", reading: "まがります", en: "turn", zh: "轉彎" },
                        { text: "がんばります", reading: "がんばります", en: "do one's best / try hard", zh: "努力" },
                        { text: "おもいだします", reading: "おもいだします", en: "remember / recall", zh: "想起" }
                    ]
                }
            },
            {
                day: 4,
                categories: {
                    grammar: ["110「動詞意向形」", "111「意向形と思います」"],
                    nouns: [
                        { text: "デザート", reading: "デザート", en: "dessert", zh: "甜點" }
                    ],
                    verbs: [
                        { text: "やめます", reading: "やめます", en: "stop / quit", zh: "停止／放棄" },
                        { text: "とまります", reading: "とまります", en: "stop (vehicle)", zh: "停下（車輛）" },
                        { text: "のぼります", reading: "のぼります", en: "climb / go up", zh: "爬／登上" },
                        { text: "ならいます", reading: "ならいます", en: "learn", zh: "學習" }
                    ]
                }
            },
            {
                day: 5,
                categories: {
                    grammar: ["112〜113「〜ほうがいいです」", "114〜116「〜くなります/なります」"],
                    nouns: [
                        { text: "医者", reading: "いしゃ", en: "doctor", zh: "醫生" },
                        { text: "セール", reading: "セール", en: "sale", zh: "特賣" },
                        { text: "週末", reading: "しゅうまつ", en: "weekend", zh: "週末" },
                        { text: "上着", reading: "うわぎ", en: "outer garment / jacket", zh: "外套" },
                        { text: "横浜", reading: "よこはま", en: "Yokohama", zh: "橫濱" },
                        { text: "中華街", reading: "ちゅうかがい", en: "Chinatown", zh: "中華街" }
                    ],
                    verbs: [
                        { text: "かえます", reading: "かえます", en: "change", zh: "改變" },
                        { text: "なります", reading: "なります", en: "become", zh: "變成" }
                    ],
                    naAdjectives: [
                        { text: "しあわせ", reading: "しあわせ", en: "happy", zh: "幸福" }
                    ]
                }
            }
        ]
    }
];
