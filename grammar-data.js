const grammarData = [
    // 第1課
    {
        id: 1,
        lesson: 1,
        pattern: "[名詞] は [名詞 / 動詞辞書形 こと] です",
        meaning: {
            ja: "〜という意味です",
            en: "means / is called",
            zh: "意思是..."
        },
        connection: {
            ja: "名詞 + は + 名詞/動詞辞書形こと + です",
            en: "Noun + wa + Noun/Verb-dictionary form koto + desu",
            zh: "名词 + wa + 名词/动词字典形koto + desu"
        },
        usage: {
            ja: "言葉の意味や定義を説明する時に使います",
            en: "Used to explain the meaning or definition of a word",
            zh: "用于解释词语的意思或定义"
        },
        examples: [
            "「桜」は花のことです",
            "「寿司」は日本の料理のことです",
            "「勉強する」は学習することです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 2,
        lesson: 1,
        pattern: "[辞書形 / ない形] ようになります / くなります",
        meaning: {
            ja: "〜ようになる（変化）",
            en: "comes to / becomes (change)",
            zh: "变得..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + ようになります / い形容詞語幹 + くなります / な形容詞語幹 + になります",
            en: "Verb dictionary/nai form + you ni narimasu / I-adjective stem + ku narimasu / Na-adjective stem + ni narimasu",
            zh: "动词字典形/ない形 + you ni narimasu / 形容词词干 + ku narimasu / 形容词词干 + ni narimasu"
        },
        usage: {
            ja: "状態や能力の変化を表します",
            en: "Expresses change in state or ability",
            zh: "表示状态或能力的变化"
        },
        examples: [
            "日本語が話せるようになりました",
            "車が安くなりました",
            "元気になりました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 3,
        lesson: 1,
        pattern: "[文] が、[文]",
        meaning: {
            ja: "〜ですが",
            en: "but / however",
            zh: "但是..."
        },
        connection: {
            ja: "文 + が + 文",
            en: "Sentence + ga + Sentence",
            zh: "句子 + ga + 句子"
        },
        usage: {
            ja: "逆接の関係を表します",
            en: "Expresses contrastive relationship",
            zh: "表示转折关系"
        },
        examples: [
            "勉強しましたが、試験に落ちました",
            "雨が降っていますが、出かけます",
            "安いですが、質がいいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第2課
    {
        id: 4,
        lesson: 2,
        pattern: "動詞ば形",
        meaning: {
            ja: "〜すれば",
            en: "if (conditional)",
            zh: "如果..."
        },
        connection: {
            ja: "動詞ば形",
            en: "Verb ba form",
            zh: "动词ば形"
        },
        usage: {
            ja: "条件を表します",
            en: "Expresses condition",
            zh: "表示条件"
        },
        examples: [
            "雨が降れば、行きません",
            "時間があれば、来てください",
            "勉強すれば、合格できます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 5,
        lesson: 2,
        pattern: "[い形容詞] ければ",
        meaning: {
            ja: "い形容詞の条件形",
            en: "if (i-adjective conditional)",
            zh: "い形容词的条件形"
        },
        connection: {
            ja: "い形容詞語幹 + ければ",
            en: "I-adjective stem + kereba",
            zh: "い形容词词干 + kereba"
        },
        usage: {
            ja: "い形容詞の条件を表します",
            en: "Conditional form of i-adjectives",
            zh: "い形容词的条件形式"
        },
        examples: [
            "安ければ、買います",
            "よければ、使います",
            "忙しければ、来ません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 6,
        lesson: 2,
        pattern: "[名詞 / な形容詞] なら",
        meaning: {
            ja: "〜なら（条件）",
            en: "if (noun/na-adjective conditional)",
            zh: "如果是..."
        },
        connection: {
            ja: "名詞/な形容詞語幹 + なら",
            en: "Noun/Na-adjective stem + nara",
            zh: "名词/な形容词词干 + nara"
        },
        usage: {
            ja: "名詞やな形容詞の条件を表します",
            en: "Conditional form of nouns and na-adjectives",
            zh: "名词和な形容词的条件形式"
        },
        examples: [
            "雨なら、行きません",
            "暇なら、来てください",
            "静かなら、勉強できます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 7,
        lesson: 2,
        pattern: "[普通形] なら",
        meaning: {
            ja: "〜なら（話題）",
            en: "as for / speaking of",
            zh: "说到..."
        },
        connection: {
            ja: "普通形 + なら",
            en: "Plain form + nara",
            zh: "普通形 + nara"
        },
        usage: {
            ja: "話題を提示する時に使います",
            en: "Used to introduce a topic",
            zh: "用于引出话题"
        },
        examples: [
            "東京なら、行ったことがあります",
            "彼なら、できると思います",
            "明日なら、時間があります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 8,
        lesson: 2,
        pattern: "[動詞た形] らどうですか",
        meaning: {
            ja: "〜たらどうですか（提案）",
            en: "how about (suggestion)",
            zh: "...怎么样呢"
        },
        connection: {
            ja: "動詞た形 + らどうですか",
            en: "Verb ta form + ra dou desu ka",
            zh: "动词た形 + ra dou desu ka"
        },
        usage: {
            ja: "提案や勧めを表します",
            en: "Expresses suggestion or recommendation",
            zh: "表示提议或建议"
        },
        examples: [
            "医者に行ったらどうですか",
            "休んだらどうですか",
            "連絡してみたらどうですか"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 9,
        lesson: 2,
        pattern: "[疑問詞] [動詞た形] らいいですか",
        meaning: {
            ja: "〜たらいいですか（方法）",
            en: "what should I do (method)",
            zh: "...才好呢"
        },
        connection: {
            ja: "疑問詞 + 動詞た形 + らいいですか",
            en: "Question word + Verb ta form + ra ii desu ka",
            zh: "疑问词 + 动词た形 + ra ii desu ka"
        },
        usage: {
            ja: "方法や手段を尋ねる時に使います",
            en: "Asks about method or means",
            zh: "询问方法或手段"
        },
        examples: [
            "どうやって駅に行ったらいいですか",
            "何を食べたらいいですか",
            "どこで切符を買ったらいいですか"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第3課
    {
        id: 10,
        lesson: 3,
        pattern: "[名詞の / 普通形] とき",
        meaning: {
            ja: "〜とき（時間）",
            en: "when / at the time of",
            zh: "...的时候"
        },
        connection: {
            ja: "名詞の + とき / 普通形 + とき",
            en: "Noun no + toki / Plain form + toki",
            zh: "名词的 + toki / 普通形 + toki"
        },
        usage: {
            ja: "時間や状況を表します",
            en: "Expresses time or situation",
            zh: "表示时间或情况"
        },
        examples: [
            "学生の時、よく勉強しました",
            "日本に来た時、友達がいませんでした",
            "忙しい時、手伝ってください"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 11,
        lesson: 3,
        pattern: "[動詞て形] しまいます",
        meaning: {
            ja: "〜てしまう（完了・残念）",
            en: "completely / unfortunately",
            zh: "...完了/遗憾"
        },
        connection: {
            ja: "動詞て形 + しまいます",
            en: "Verb te form + shimaimasu",
            zh: "动词て形 + shimaimasu"
        },
        usage: {
            ja: "動作の完了や残念な気持ちを表します",
            en: "Expresses completion or regret",
            zh: "表示动作完成或遗憾的心情"
        },
        examples: [
            "宿題をしてしまいました",
            "財布を落としてしまいました",
            "食べてしまいました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 12,
        lesson: 3,
        pattern: "[動詞た形] ことがあります",
        meaning: {
            ja: "〜たことがある（経験）",
            en: "have ever done (experience)",
            zh: "曾经..."
        },
        connection: {
            ja: "動詞た形 + ことがあります",
            en: "Verb ta form + koto ga arimasu",
            zh: "动词た形 + koto ga arimasu"
        },
        usage: {
            ja: "経験を表します",
            en: "Expresses experience",
            zh: "表示经验"
        },
        examples: [
            "日本に行ったことがあります",
            "寿司を食べたことがあります",
            "富士山を見たことがあります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 13,
        lesson: 3,
        pattern: "[動詞ます形] ながら",
        meaning: {
            ja: "〜ながら（同時進行）",
            en: "while doing",
            zh: "一边...一边..."
        },
        connection: {
            ja: "動詞ます形 + ながら",
            en: "Verb masu form + nagara",
            zh: "动词ます形 + nagara"
        },
        usage: {
            ja: "二つの動作を同時に行うことを表します",
            en: "Expresses doing two actions simultaneously",
            zh: "表示同时进行两个动作"
        },
        examples: [
            "音楽を聞きながら勉強します",
            "歩きながら電話をします",
            "テレビを見ながらご飯を食べます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 14,
        lesson: 3,
        pattern: "[動詞て形] おきます",
        meaning: {
            ja: "〜ておく（準備）",
            en: "do in advance / keep in state",
            zh: "预先..."
        },
        connection: {
            ja: "動詞て形 + おきます",
            en: "Verb te form + okimasu",
            zh: "动词て形 + okimasu"
        },
        usage: {
            ja: "準備や状態の維持を表します",
            en: "Expresses preparation or maintaining state",
            zh: "表示准备或维持状态"
        },
        examples: [
            "予約しておきます",
            "電気をつけておきます",
            "勉強しておきます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 15,
        lesson: 3,
        pattern: "[動詞て形] しまって、すみません",
        meaning: {
            ja: "〜てしまって、すみません（謝罪）",
            en: "sorry for (regret)",
            zh: "对不起..."
        },
        connection: {
            ja: "動詞て形 + しまって、すみません",
            en: "Verb te form + shimatte, sumimasen",
            zh: "动词て形 + shimatte, sumimasen"
        },
        usage: {
            ja: "謝罪を表します",
            en: "Expresses apology",
            zh: "表示道歉"
        },
        examples: [
            "待たせてしまって、すみません",
            "遅れてしまって、すみません",
            "忘れてしまって、すみません"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第4課
    {
        id: 16,
        lesson: 4,
        pattern: "お [動詞ます形] になります",
        meaning: {
            ja: "お〜になります（尊敬）",
            en: "honorific form",
            zh: "尊敬形式"
        },
        connection: {
            ja: "お + 動詞ます形 + になります",
            en: "O + Verb masu form + ni narimasu",
            zh: "O + 动词ます形 + ni narimasu"
        },
        usage: {
            ja: "相手の動作を尊敬して表します",
            en: "Honorific expression for someone's action",
            zh: "尊敬地表达对方的动作"
        },
        examples: [
            "先生がお帰りになります",
            "社長がお書きになります",
            "お客様がお座りになります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 17,
        lesson: 4,
        pattern: "ご [名詞] になります",
        meaning: {
            ja: "ご〜になります（尊敬）",
            en: "honorific form",
            zh: "尊敬形式"
        },
        connection: {
            ja: "ご + 名詞 + になります",
            en: "Go + Noun + ni narimasu",
            zh: "Go + 名词 + ni narimasu"
        },
        usage: {
            ja: "漢字語の尊敬語です",
            en: "Honorific for Sino-Japanese words",
            zh: "汉语词的尊敬语"
        },
        examples: [
            "先生がご出席になります",
            "社長がご説明になります",
            "お客様がご注文になります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 18,
        lesson: 4,
        pattern: "お [名詞] / ご [名詞]",
        meaning: {
            ja: "お〜 / ご〜（尊敬）",
            en: "honorific prefix",
            zh: "尊敬前缀"
        },
        connection: {
            ja: "お + 和語 / ご + 漢語",
            en: "O + Japanese word / Go + Sino-Japanese word",
            zh: "O + 和语 / Go + 汉语词"
        },
        usage: {
            ja: "尊敬語の接頭辞です",
            en: "Honorific prefix",
            zh: "尊敬语前缀"
        },
        examples: [
            "お名前",
            "ご家族",
            "お仕事"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 19,
        lesson: 4,
        pattern: "お [動詞ます形] ください",
        meaning: {
            ja: "お〜ください（尊敬の依頼）",
            en: "please (honorific request)",
            zh: "请...（尊敬）"
        },
        connection: {
            ja: "お + 動詞ます形 + ください",
            en: "O + Verb masu form + kudasai",
            zh: "O + 动词ます形 + kudasai"
        },
        usage: {
            ja: "相手に尊敬して依頼します",
            en: "Polite request to someone",
            zh: "礼貌地请求对方"
        },
        examples: [
            "お入りください",
            "お座りください",
            "お待ちください"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 20,
        lesson: 4,
        pattern: "ご [名詞] ください",
        meaning: {
            ja: "ご〜ください（尊敬の依頼）",
            en: "please (honorific request)",
            zh: "请...（尊敬）"
        },
        connection: {
            ja: "ご + 名詞 + ください",
            en: "Go + Noun + kudasai",
            zh: "Go + 名词 + kudasai"
        },
        usage: {
            ja: "漢字語の尊敬依頼です",
            en: "Honorific request for Sino-Japanese words",
            zh: "汉语词的尊敬请求"
        },
        examples: [
            "ご確認ください",
            "ご連絡ください",
            "ご利用ください"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 21,
        lesson: 4,
        pattern: "尊敬語（特別な形）",
        meaning: {
            ja: "特別な尊敬語",
            en: "special honorific forms",
            zh: "特殊尊敬语"
        },
        connection: {
            ja: "特別な形",
            en: "Special forms",
            zh: "特殊形式"
        },
        usage: {
            ja: "特別な尊敬語の形です",
            en: "Special honorific verb forms",
            zh: "特殊的尊敬语动词形式"
        },
        examples: [
            "いらっしゃる（行く/来る/いる）",
            "なさる（する）",
            "おっしゃる（言う）"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 22,
        lesson: 4,
        pattern: "お [動詞ます形] します",
        meaning: {
            ja: "お〜します（謙譲）",
            en: "humble form",
            zh: "自谦形式"
        },
        connection: {
            ja: "お + 動詞ます形 + します",
            en: "O + Verb masu form + shimasu",
            zh: "O + 动词ます形 + shimasu"
        },
        usage: {
            ja: "自分の動作を謙譲して表します",
            en: "Humble expression for one's own action",
            zh: "谦虚地表达自己的动作"
        },
        examples: [
            "お待ちします",
            "お届けします",
            "お電話します"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 23,
        lesson: 4,
        pattern: "ご [名詞] します",
        meaning: {
            ja: "ご〜します（謙譲）",
            en: "humble form",
            zh: "自谦形式"
        },
        connection: {
            ja: "ご + 名詞 + します",
            en: "Go + Noun + shimasu",
            zh: "Go + 名词 + shimasu"
        },
        usage: {
            ja: "漢字語の謙譲語です",
            en: "Humble form for Sino-Japanese words",
            zh: "汉语词的自谦语"
        },
        examples: [
            "ご説明します",
            "ご案内します",
            "ご報告します"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 24,
        lesson: 4,
        pattern: "こちら／そちら／あちら／どちら",
        meaning: {
            ja: "こちら系の指示語",
            en: "this/that/which direction",
            zh: "这边/那边/哪边"
        },
        connection: {
            ja: "こちら／そちら／あちら／どちら",
            en: "Kochira / Sochira / Achira / Dochira",
            zh: "这边 / 那边 / 那边 / 哪边"
        },
        usage: {
            ja: "方向や場所を丁寧に表します",
            en: "Polite expressions for direction/place",
            zh: "礼貌地表示方向或地点"
        },
        examples: [
            "こちらは教室です",
            "そちらは図書館です",
            "どちらが駅ですか"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 25,
        lesson: 4,
        pattern: "謙譲語（特別な形）",
        meaning: {
            ja: "特別な謙譲語",
            en: "special humble forms",
            zh: "特殊自谦语"
        },
        connection: {
            ja: "特別な形",
            en: "Special forms",
            zh: "特殊形式"
        },
        usage: {
            ja: "特別な謙譲語の形です",
            en: "Special humble verb forms",
            zh: "特殊的自谦语动词形式"
        },
        examples: [
            "参る（行く）",
            "いたす（する）",
            "申す（言う）"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第5課
    {
        id: 26,
        lesson: 5,
        pattern: "[辞書形 / ない形] と",
        meaning: {
            ja: "〜と（条件・発見）",
            en: "when / if (conditional)",
            zh: "...的时候/如果"
        },
        connection: {
            ja: "動詞辞書形/ない形 + と",
            en: "Verb dictionary/nai form + to",
            zh: "动词字典形/ない形 + to"
        },
        usage: {
            ja: "条件や発見を表します",
            en: "Expresses condition or discovery",
            zh: "表示条件或发现"
        },
        examples: [
            "春になると、花が咲きます",
            "このボタンを押すと、動きます",
            "窓を開けると、涼しい風が入ってきました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 27,
        lesson: 5,
        pattern: "[名詞 / 辞書形 の] に使います",
        meaning: {
            ja: "〜に使う（用途）",
            en: "used for",
            zh: "用于..."
        },
        connection: {
            ja: "名詞/動詞辞書形の + に使います",
            en: "Noun/Verb dictionary form no + ni tsukaimasu",
            zh: "名词/动词字典形的 + ni tsukaimasu"
        },
        usage: {
            ja: "用途や目的を表します",
            en: "Expresses purpose or use",
            zh: "表示用途或目的"
        },
        examples: [
            "このナイフは肉を切るのに使います",
            "お金は旅行に使います",
            "この部屋は会議に使います"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 28,
        lesson: 5,
        pattern: "[名詞 / 辞書形 の] に [費用/時間] かかります",
        meaning: {
            ja: "〜にかかる（費用・時間）",
            en: "takes (cost/time)",
            zh: "花费..."
        },
        connection: {
            ja: "名詞/動詞辞書形の + に費用/時間 + かかります",
            en: "Noun/Verb dictionary form no + ni cost/time + kakarimasu",
            zh: "名词/动词字典形的 + ni 费用/时间 + kakarimasu"
        },
        usage: {
            ja: "費用や時間を表します",
            en: "Expresses cost or time",
            zh: "表示费用或时间"
        },
        examples: [
            "東京まで2時間かかります",
            "このパソコンは10万円かかりました",
            "日本語を勉強するのに時間がかかります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 29,
        lesson: 5,
        pattern: "[名詞 / 辞書形 の] に [便利/不便] です",
        meaning: {
            ja: "〜に便利/不便",
            en: "convenient/inconvenient for",
            zh: "对...方便/不方便"
        },
        connection: {
            ja: "名詞/動詞辞書形の + に便利/不便 + です",
            en: "Noun/Verb dictionary form no + ni convenient/inconvenient + desu",
            zh: "名词/动词字典形的 + ni 方便/不方便 + desu"
        },
        usage: {
            ja: "便利さや不便さを表します",
            en: "Expresses convenience or inconvenience",
            zh: "表示方便或不方便"
        },
        examples: [
            "この場所は買い物に便利です",
            "自転車は町の中で不便です",
            "この辞書は日本語を勉強するのに便利です"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 30,
        lesson: 5,
        pattern: "[動詞ます形] やすいです",
        meaning: {
            ja: "〜やすい（容易）",
            en: "easy to",
            zh: "容易..."
        },
        connection: {
            ja: "動詞ます形 + やすいです",
            en: "Verb masu form + yasui desu",
            zh: "动词ます形 + yasui desu"
        },
        usage: {
            ja: "容易さを表します",
            en: "Expresses ease",
            zh: "表示容易"
        },
        examples: [
            "この本は読みやすいです",
            "漢字は書きやすいです",
            "この場所は見つけやすいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 31,
        lesson: 5,
        pattern: "[動詞ます形] にくいです",
        meaning: {
            ja: "〜にくい（困難）",
            en: "hard to / difficult to",
            zh: "难以..."
        },
        connection: {
            ja: "動詞ます形 + にくいです",
            en: "Verb masu form + nikui desu",
            zh: "动词ます形 + nikui desu"
        },
        usage: {
            ja: "困難さを表します",
            en: "Expresses difficulty",
            zh: "表示困难"
        },
        examples: [
            "この漢字は書きにくいです",
            "この道は歩きにくいです",
            "日本語は話しにくいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 32,
        lesson: 5,
        pattern: "[動詞辞書形] と [名詞] があります",
        meaning: {
            ja: "〜と〜がある（列挙）",
            en: "there is A and B",
            zh: "有A和B"
        },
        connection: {
            ja: "動詞辞書形 + と + 名詞 + があります",
            en: "Verb dictionary form + to + Noun + ga arimasu",
            zh: "动词字典形 + to + 名词 + ga arimasu"
        },
        usage: {
            ja: "例を列挙します",
            en: "Lists examples",
            zh: "列举例子"
        },
        examples: [
            "飲み物とお菓子があります",
            "本とノートがあります",
            "机と椅子があります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 33,
        lesson: 5,
        pattern: "[名詞] ができます",
        meaning: {
            ja: "〜ができる（能力）",
            en: "can do (ability)",
            zh: "会..."
        },
        connection: {
            ja: "名詞 + ができます",
            en: "Noun + ga dekimasu",
            zh: "名词 + ga dekimasu"
        },
        usage: {
            ja: "能力や可能を表します",
            en: "Expresses ability or possibility",
            zh: "表示能力或可能"
        },
        examples: [
            "日本語ができます",
            "運転ができます",
            "料理ができます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 34,
        lesson: 5,
        pattern: "[動詞辞書形] ことができます",
        meaning: {
            ja: "〜ことができる（可能）",
            en: "can do (possibility)",
            zh: "能够..."
        },
        connection: {
            ja: "動詞辞書形 + ことができます",
            en: "Verb dictionary form + koto ga dekimasu",
            zh: "动词字典形 + koto ga dekimasu"
        },
        usage: {
            ja: "可能を表します",
            en: "Expresses possibility",
            zh: "表示可能"
        },
        examples: [
            "日本語を話すことができます",
            "ここで写真を撮ることができます",
            "このパソコンを使うことができます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 35,
        lesson: 5,
        pattern: "[名詞] や [名詞]",
        meaning: {
            ja: "〜や〜など（例示）",
            en: "A and B, etc.",
            zh: "A和B等"
        },
        connection: {
            ja: "名詞 + や + 名詞",
            en: "Noun + ya + Noun",
            zh: "名词 + ya + 名词"
        },
        usage: {
            ja: "例を列挙します",
            en: "Lists examples",
            zh: "列举例子"
        },
        examples: [
            "りんごやみかんを買いました",
            "東京や大阪に行きました",
            "本や雑誌を読みます"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第6課
    {
        id: 36,
        lesson: 6,
        pattern: "[辞書形 / ない形] つもりです",
        meaning: {
            ja: "〜つもりだ（意志）",
            en: "intend to / plan to",
            zh: "打算..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + つもりです",
            en: "Verb dictionary/nai form + tsumori desu",
            zh: "动词字典形/ない形 + tsumori desu"
        },
        usage: {
            ja: "意志や計画を表します",
            en: "Expresses intention or plan",
            zh: "表示意志或计划"
        },
        examples: [
            "来月日本に行くつもりです",
            "明日は早く起きるつもりです",
            "もうタバコを吸わないつもりです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 37,
        lesson: 6,
        pattern: "[名詞な/な形容詞な/普通形] のに",
        meaning: {
            ja: "〜のに（逆接・非難）",
            en: "even though / despite",
            zh: "虽然...但是..."
        },
        connection: {
            ja: "名詞な/な形容詞な/普通形 + のに",
            en: "Noun na/Na-adjective na/Plain form + noni",
            zh: "名词な/な形容词な/普通形 + noni"
        },
        usage: {
            ja: "逆接や非難を表します",
            en: "Expresses contrast or criticism",
            zh: "表示转折或责备"
        },
        examples: [
            "雨なのに、出かけました",
            "勉強したのに、試験に落ちました",
            "安いのに、買いません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 38,
        lesson: 6,
        pattern: "[名詞] ができます",
        meaning: {
            ja: "〜ができる（能力・可能）",
            en: "can do (ability/possibility)",
            zh: "会/能够..."
        },
        connection: {
            ja: "名詞 + ができます",
            en: "Noun + ga dekimasu",
            zh: "名词 + ga dekimasu"
        },
        usage: {
            ja: "能力や可能を表します",
            en: "Expresses ability or possibility",
            zh: "表示能力或可能"
        },
        examples: [
            "ピアノができます",
            "水泳ができます",
            "テニスができます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 39,
        lesson: 6,
        pattern: "[動詞辞書形] ことができます",
        meaning: {
            ja: "〜ことができる（可能）",
            en: "can do (possibility)",
            zh: "能够..."
        },
        connection: {
            ja: "動詞辞書形 + ことができます",
            en: "Verb dictionary form + koto ga dekimasu",
            zh: "动词字典形 + koto ga dekimasu"
        },
        usage: {
            ja: "可能を表します",
            en: "Expresses possibility",
            zh: "表示可能"
        },
        examples: [
            "ここで泳ぐことができます",
            "この店でカードを使うことができます",
            "このバスで駅に行くことができます"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第7課
    {
        id: 40,
        lesson: 7,
        pattern: "[名詞A] は [名詞B] より 〜",
        meaning: {
            ja: "AはBより〜（比較）",
            en: "A is more ... than B",
            zh: "A比B..."
        },
        connection: {
            ja: "名詞A + は + 名詞B + より + 形容詞",
            en: "Noun A + wa + Noun B + yori + Adjective",
            zh: "名词A + wa + 名词B + yori + 形容词"
        },
        usage: {
            ja: "比較を表します",
            en: "Expresses comparison",
            zh: "表示比较"
        },
        examples: [
            "東京は大阪より大きいです",
            "今日は昨日より暑いです",
            "この本はあの本より面白いです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 41,
        lesson: 7,
        pattern: "[名詞A] と [名詞B] と どちらが 〜か",
        meaning: {
            ja: "AとBとどちらが〜か（選択）",
            en: "which is more, A or B?",
            zh: "A和B哪个更..."
        },
        connection: {
            ja: "名詞A + と + 名詞B + と + どちらが + 形容詞 + か",
            en: "Noun A + to + Noun B + to + dochira ga + Adjective + ka",
            zh: "名词A + to + 名词B + to + dochira ga + 形容词 + ka"
        },
        usage: {
            ja: "選択を尋ねます",
            en: "Asks about choice",
            zh: "询问选择"
        },
        examples: [
            "コーヒーと紅茶とどちらが好きですか",
            "日本と中国とどちらが大きいですか",
            "電車とバスとどちらが便利ですか"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 42,
        lesson: 7,
        pattern: "[名詞A] より [名詞B] のほうが 〜",
        meaning: {
            ja: "AよりBのほうが〜（比較）",
            en: "B is more ... than A",
            zh: "B比A更..."
        },
        connection: {
            ja: "名詞A + より + 名詞B + のほうが + 形容詞",
            en: "Noun A + yori + Noun B + no hou ga + Adjective",
            zh: "名词A + yori + 名词B + no hou ga + 形容词"
        },
        usage: {
            ja: "比較を表します",
            en: "Expresses comparison",
            zh: "表示比较"
        },
        examples: [
            "東京より大阪のほうが美味しいです",
            "夏より秋のほうが好きです",
            "バスより電車のほうが速いです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 43,
        lesson: 7,
        pattern: "[名詞A] で [名詞B] が一番 〜",
        meaning: {
            ja: "Aの中でBが一番〜（最上級）",
            en: "B is the most ... among A",
            zh: "在A中B最..."
        },
        connection: {
            ja: "名詞A + で + 名詞B + が一番 + 形容詞",
            en: "Noun A + de + Noun B + ga ichiban + Adjective",
            zh: "名词A + de + 名词B + ga ichiban + 形容词"
        },
        usage: {
            ja: "最上級を表します",
            en: "Expresses superlative",
            zh: "表示最高级"
        },
        examples: [
            "日本で富士山が一番高いです",
            "このクラスで田中さんが一番背が高いです",
            "季節で春が一番好きです"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第8課
    {
        id: 44,
        lesson: 8,
        pattern: "[普通形] し、〜",
        meaning: {
            ja: "〜し、〜（列挙・理由）",
            en: "and / also (listing reasons)",
            zh: "...而且..."
        },
        connection: {
            ja: "普通形 + し、普通形 + し",
            en: "Plain form + shi, Plain form + shi",
            zh: "普通形 + shi, 普通形 + shi"
        },
        usage: {
            ja: "理由の列挙を表します",
            en: "Lists reasons",
            zh: "列举理由"
        },
        examples: [
            "この店は安いし、美味しいし、人気があります",
            "雨だし、風邪だし、行きません",
            "時間がないし、お金もないし、買えません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 45,
        lesson: 8,
        pattern: "[普通形] から",
        meaning: {
            ja: "〜から（理由）",
            en: "because / since",
            zh: "因为..."
        },
        connection: {
            ja: "普通形 + から",
            en: "Plain form + kara",
            zh: "普通形 + kara"
        },
        usage: {
            ja: "理由を表します",
            en: "Expresses reason",
            zh: "表示理由"
        },
        examples: [
            "疲れたから、休みます",
            "雨だから、傘を持って行きます",
            "安いから、買いました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 46,
        lesson: 8,
        pattern: "どうやって [動詞ます/ました] か",
        meaning: {
            ja: "どうやって〜か（方法）",
            en: "how to",
            zh: "如何..."
        },
        connection: {
            ja: "どうやって + 動詞ます/ました + か",
            en: "douyatte + Verb masu/mashita + ka",
            zh: "douyatte + 动词ます/ました + ka"
        },
        usage: {
            ja: "方法を尋ねます",
            en: "Asks about method",
            zh: "询问方法"
        },
        examples: [
            "どうやって駅に行きましたか",
            "どうやって日本語を勉強しますか",
            "どうやってこの料理を作りますか"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 47,
        lesson: 8,
        pattern: "[動詞て形] から",
        meaning: {
            ja: "〜てから（順序）",
            en: "after doing",
            zh: "...之后"
        },
        connection: {
            ja: "動詞て形 + から",
            en: "Verb te form + kara",
            zh: "动词て形 + kara"
        },
        usage: {
            ja: "順序を表します",
            en: "Expresses sequence",
            zh: "表示顺序"
        },
        examples: [
            "ご飯を食べてから、出かけます",
            "勉強してから、寝ます",
            "シャワーを浴びてから、寝ます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 48,
        lesson: 8,
        pattern: "動詞可能形",
        meaning: {
            ja: "可能形",
            en: "potential form",
            zh: "可能形"
        },
        connection: {
            ja: "動詞可能形",
            en: "Verb potential form",
            zh: "动词可能形"
        },
        usage: {
            ja: "可能を表します",
            en: "Expresses possibility",
            zh: "表示可能"
        },
        examples: [
            "行ける",
            "食べられる",
            "読める"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 49,
        lesson: 8,
        pattern: "[名詞] でいいですか",
        meaning: {
            ja: "〜でいいですか（許可）",
            en: "is ... okay?",
            zh: "...可以吗"
        },
        connection: {
            ja: "名詞 + でいいですか",
            en: "Noun + de ii desu ka",
            zh: "名词 + de ii desu ka"
        },
        usage: {
            ja: "許可を求めます",
            en: "Asks for permission",
            zh: "请求许可"
        },
        examples: [
            "ここで待っていていいですか",
            "このペンを使っていいですか",
            "写真を撮っていいですか"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 50,
        lesson: 8,
        pattern: "動詞可能形",
        meaning: {
            ja: "可能形（能力）",
            en: "potential form (ability)",
            zh: "可能形（能力）"
        },
        connection: {
            ja: "動詞可能形",
            en: "Verb potential form",
            zh: "动词可能形"
        },
        usage: {
            ja: "能力を表します",
            en: "Expresses ability",
            zh: "表示能力"
        },
        examples: [
            "日本語が話せる",
            "漢字が書ける",
            "車が運転できる"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 51,
        lesson: 8,
        pattern: "[疑問詞] でも",
        meaning: {
            ja: "〜でも（例示）",
            en: "anything / anyone",
            zh: "任何..."
        },
        connection: {
            ja: "疑問詞 + でも",
            en: "Question word + demo",
            zh: "疑问词 + demo"
        },
        usage: {
            ja: "例示を表します",
            en: "Expresses example",
            zh: "表示举例"
        },
        examples: [
            "何でも食べます",
            "どこでも行きます",
            "誰でも知っています"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第9課
    {
        id: 52,
        lesson: 9,
        pattern: "[名詞] が見えます",
        meaning: {
            ja: "〜が見える（自発）",
            en: "can see (spontaneous)",
            zh: "能看到..."
        },
        connection: {
            ja: "名詞 + が見えます",
            en: "Noun + ga miemasu",
            zh: "名词 + ga miemasu"
        },
        usage: {
            ja: "自然に見えることを表します",
            en: "Expresses spontaneous seeing",
            zh: "表示自然看到"
        },
        examples: [
            "山が見えます",
            "海が見えます",
            "星が見えます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 53,
        lesson: 9,
        pattern: "[名詞] が聞こえます",
        meaning: {
            ja: "〜が聞こえる（自発）",
            en: "can hear (spontaneous)",
            zh: "能听到..."
        },
        connection: {
            ja: "名詞 + が聞こえます",
            en: "Noun + ga kikoemasu",
            zh: "名词 + ga kikoemasu"
        },
        usage: {
            ja: "自然に聞こえることを表します",
            en: "Expresses spontaneous hearing",
            zh: "表示自然听到"
        },
        examples: [
            "音楽が聞こえます",
            "声が聞こえます",
            "鳥の声が聞こえます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 54,
        lesson: 9,
        pattern: "[動詞普通形] のが",
        meaning: {
            ja: "〜のが（対象）",
            en: "the thing of doing",
            zh: "...的事情"
        },
        connection: {
            ja: "動詞普通形 + のが",
            en: "Verb plain form + no ga",
            zh: "动词普通形 + no ga"
        },
        usage: {
            ja: "対象を表します",
            en: "Expresses object",
            zh: "表示对象"
        },
        examples: [
            "日本語を話すのが好きです",
            "早起きするのが苦手です",
            "料理を作るのが楽しいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 55,
        lesson: 9,
        pattern: "[動詞普通形] のを",
        meaning: {
            ja: "〜のを（対象）",
            en: "the act of doing",
            zh: "...的行为"
        },
        connection: {
            ja: "動詞普通形 + のを",
            en: "Verb plain form + no o",
            zh: "动词普通形 + no o"
        },
        usage: {
            ja: "対象を表します",
            en: "Expresses object",
            zh: "表示对象"
        },
        examples: [
            "日本語を話すのを忘れました",
            "朝ご飯を食べるのを忘れました",
            "宿題をするのを忘れました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 56,
        lesson: 9,
        pattern: "[動詞普通形] のは",
        meaning: {
            ja: "〜のは（主題）",
            en: "the fact that",
            zh: "...的事实"
        },
        connection: {
            ja: "動詞普通形 + のは",
            en: "Verb plain form + no wa",
            zh: "动词普通形 + no wa"
        },
        usage: {
            ja: "主題を表します",
            en: "Expresses topic",
            zh: "表示主题"
        },
        examples: [
            "日本語を話すのは難しいです",
            "この店で食べるのは高いです",
            "バスで行くのは時間がかかります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 57,
        lesson: 9,
        pattern: "[可能形] ようになります",
        meaning: {
            ja: "〜ようになる（能力の変化）",
            en: "becomes able to",
            zh: "变得能够..."
        },
        connection: {
            ja: "可能形 + ようになります",
            en: "Potential form + you ni narimasu",
            zh: "可能形 + you ni narimasu"
        },
        usage: {
            ja: "能力の変化を表します",
            en: "Expresses change in ability",
            zh: "表示能力的变化"
        },
        examples: [
            "日本語が話せるようになりました",
            "漢字が書けるようになりました",
            "車が運転できるようになりました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 58,
        lesson: 9,
        pattern: "[名詞] が [自動詞]",
        meaning: {
            ja: "〜が自動詞",
            en: "noun + intransitive verb",
            zh: "名词 + 自动词"
        },
        connection: {
            ja: "名詞 + が + 自動詞",
            en: "Noun + ga + Intransitive verb",
            zh: "名词 + ga + 自动词"
        },
        usage: {
            ja: "自然現象や状態を表します",
            en: "Expresses natural phenomena or state",
            zh: "表示自然现象或状态"
        },
        examples: [
            "ドアが開きます",
            "電気がつきます",
            "雨が降ります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 59,
        lesson: 9,
        pattern: "[名詞] が [自動詞ています]",
        meaning: {
            ja: "〜が自動詞ている（状態）",
            en: "noun + intransitive verb + teiru (state)",
            zh: "名词 + 自动词ている（状态）"
        },
        connection: {
            ja: "名詞 + が + 自動詞ています",
            en: "Noun + ga + Intransitive verb + teiru",
            zh: "名词 + ga + 自动词ている"
        },
        usage: {
            ja: "状態を表します",
            en: "Expresses state",
            zh: "表示状态"
        },
        examples: [
            "ドアが開いています",
            "電気がついています",
            "窓が開いています"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第10課
    {
        id: 60,
        lesson: 10,
        pattern: "[名詞の / 普通形] 場合",
        meaning: {
            ja: "〜場合（条件）",
            en: "in case of / if",
            zh: "如果...的情况"
        },
        connection: {
            ja: "名詞の/普通形 + 場合",
            en: "Noun no/Plain form + baai",
            zh: "名词的/普通形 + baai"
        },
        usage: {
            ja: "条件や状況を表します",
            en: "Expresses condition or situation",
            zh: "表示条件或情况"
        },
        examples: [
            "雨の場合、行きません",
            "時間がない場合、タクシーで行きます",
            "困った場合、電話してください"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 61,
        lesson: 10,
        pattern: "[名詞] のとおり（に）",
        meaning: {
            ja: "〜のとおり（通り）",
            en: "as / just as",
            zh: "按照..."
        },
        connection: {
            ja: "名詞 + のとおり（に）",
            en: "Noun + no toori (ni)",
            zh: "名词 + no toori (ni)"
        },
        usage: {
            ja: "通りや例示を表します",
            en: "Expresses following or example",
            zh: "表示按照或举例"
        },
        examples: [
            "説明のとおりにします",
            "計画のとおりに進みます",
            "地図のとおりに行きます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 62,
        lesson: 10,
        pattern: "[動詞た形] とおり（に）",
        meaning: {
            ja: "〜たとおり（通り）",
            en: "as (did)",
            zh: "按照（做了的）"
        },
        connection: {
            ja: "動詞た形 + とおり（に）",
            en: "Verb ta form + toori (ni)",
            zh: "动词た形 + toori (ni)"
        },
        usage: {
            ja: "通りを表します",
            en: "Expresses following",
            zh: "表示按照"
        },
        examples: [
            "言ったとおりにします",
            "教えたとおりにやります",
            "書いたとおりに作ります"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 63,
        lesson: 10,
        pattern: "[ない形] なければなりません",
        meaning: {
            ja: "〜なければならない（義務）",
            en: "must / have to",
            zh: "必须..."
        },
        connection: {
            ja: "動詞ない形 + なければなりません",
            en: "Verb nai form + nakereba narimasen",
            zh: "动词ない形 + nakereba narimasen"
        },
        usage: {
            ja: "義務を表します",
            en: "Expresses obligation",
            zh: "表示义务"
        },
        examples: [
            "勉強しなければなりません",
            "行かなければなりません",
            "早く起きなければなりません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 64,
        lesson: 10,
        pattern: "[動詞て形] きます",
        meaning: {
            ja: "〜てくる（変化・接近）",
            en: "comes to / approaches",
            zh: "...过来"
        },
        connection: {
            ja: "動詞て形 + きます",
            en: "Verb te form + kimasu",
            zh: "动词て形 + kimasu"
        },
        usage: {
            ja: "変化や接近を表します",
            en: "Expresses change or approach",
            zh: "表示变化或接近"
        },
        examples: [
            "雨が降ってきました",
            "友達が来てくれました",
            "日本語が上手になってきました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 65,
        lesson: 10,
        pattern: "[動詞て形] いきます",
        meaning: {
            ja: "〜ていく（変化・遠去）",
            en: "goes on / continues",
            zh: "...下去"
        },
        connection: {
            ja: "動詞て形 + いきます",
            en: "Verb te form + ikimasu",
            zh: "动词て形 + ikimasu"
        },
        usage: {
            ja: "変化や遠去を表します",
            en: "Expresses change or going away",
            zh: "表示变化或离去"
        },
        examples: [
            "これから勉強していきます",
            "日本語を勉強していきます",
            "子供が大きくなっていきます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 66,
        lesson: 10,
        pattern: "[動詞て形] きます",
        meaning: {
            ja: "〜てくる（行為の開始）",
            en: "start doing",
            zh: "开始..."
        },
        connection: {
            ja: "動詞て形 + きます",
            en: "Verb te form + kimasu",
            zh: "动词て形 + kimasu"
        },
        usage: {
            ja: "行為の開始を表します",
            en: "Expresses starting an action",
            zh: "表示开始动作"
        },
        examples: [
            "本を読んできました",
            "日本語を勉強してきました",
            "走ってきました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 67,
        lesson: 10,
        pattern: "[普通形] そうです",
        meaning: {
            ja: "〜そうだ（伝聞）",
            en: "I heard that",
            zh: "听说..."
        },
        connection: {
            ja: "普通形 + そうです",
            en: "Plain form + sou desu",
            zh: "普通形 + sou desu"
        },
        usage: {
            ja: "伝聞を表します",
            en: "Expresses hearsay",
            zh: "表示传闻"
        },
        examples: [
            "明日は雨だそうです",
            "彼は日本に行くそうです",
            "この店は美味しいそうです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 68,
        lesson: 10,
        pattern: "[普通形] らしいです",
        meaning: {
            ja: "〜らしい（推量）",
            en: "seems like / apparently",
            zh: "好像..."
        },
        connection: {
            ja: "普通形 + らしいです",
            en: "Plain form + rashii desu",
            zh: "普通形 + rashii desu"
        },
        usage: {
            ja: "推量を表します",
            en: "Expresses conjecture",
            zh: "表示推测"
        },
        examples: [
            "彼は学生らしいです",
            "明日は雨らしいです",
            "この店は美味しいらしいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 69,
        lesson: 10,
        pattern: "[普通形] と言っていました",
        meaning: {
            ja: "〜と言っていた（伝聞）",
            en: "said that",
            zh: "说..."
        },
        connection: {
            ja: "普通形 + と言っていました",
            en: "Plain form + to itte imashita",
            zh: "普通形 + to itte imashita"
        },
        usage: {
            ja: "伝聞を表します",
            en: "Expresses hearsay",
            zh: "表示传闻"
        },
        examples: [
            "彼は来ると言っていました",
            "明日は雨だと言っていました",
            "試験は難しいと言っていました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 70,
        lesson: 10,
        pattern: "[辞書形 / ない形] ように伝えてください",
        meaning: {
            ja: "〜ように伝えてください（依頼）",
            en: "please tell someone to",
            zh: "请告诉某人..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + ように伝えてください",
            en: "Verb dictionary/nai form + you ni tsutaete kudasai",
            zh: "动词字典形/ない形 + you ni tsutaete kudasai"
        },
        usage: {
            ja: "伝言を依頼します",
            en: "Requests to pass a message",
            zh: "请求传话"
        },
        examples: [
            "来るように伝えてください",
            "電話するように伝えてください",
            "待つように伝えてください"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 71,
        lesson: 10,
        pattern: "[辞書形 / ない形] ように言ってください",
        meaning: {
            ja: "〜ように言ってください（依頼）",
            en: "please tell someone to",
            zh: "请告诉某人..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + ように言ってください",
            en: "Verb dictionary/nai form + you ni itte kudasai",
            zh: "动词字典形/ない形 + you ni itte kudasai"
        },
        usage: {
            ja: "伝言を依頼します",
            en: "Requests to pass a message",
            zh: "请求传话"
        },
        examples: [
            "来るように言ってください",
            "勉強するように言ってください",
            "早く来るように言ってください"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第11課
    {
        id: 72,
        lesson: 11,
        pattern: "動詞命令形",
        meaning: {
            ja: "命令形",
            en: "imperative form",
            zh: "命令形"
        },
        connection: {
            ja: "動詞命令形",
            en: "Verb imperative form",
            zh: "动词命令形"
        },
        usage: {
            ja: "命令を表します",
            en: "Expresses command",
            zh: "表示命令"
        },
        examples: [
            "行け",
            "食べろ",
            "勉強しろ"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 73,
        lesson: 11,
        pattern: "動詞禁止形",
        meaning: {
            ja: "禁止形",
            en: "prohibitive form",
            zh: "禁止形"
        },
        connection: {
            ja: "動詞辞書形 + な",
            en: "Verb dictionary form + na",
            zh: "动词字典形 + na"
        },
        usage: {
            ja: "禁止を表します",
            en: "Expresses prohibition",
            zh: "表示禁止"
        },
        examples: [
            "行くな",
            "食べるな",
            "勉強するな"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 74,
        lesson: 11,
        pattern: "[動詞ます形] なさい",
        meaning: {
            ja: "〜なさい（命令）",
            en: "please do (mild command)",
            zh: "请做..."
        },
        connection: {
            ja: "動詞ます形 + なさい",
            en: "Verb masu form + nasai",
            zh: "动词ます形 + nasai"
        },
        usage: {
            ja: "比較的丁寧な命令です",
            en: "Relatively polite command",
            zh: "相对礼貌的命令"
        },
        examples: [
            "勉強しなさい",
            "早く来なさい",
            "静かにしなさい"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 75,
        lesson: 11,
        pattern: "[普通形] かもしれません",
        meaning: {
            ja: "〜かもしれない（推量）",
            en: "might / may",
            zh: "可能..."
        },
        connection: {
            ja: "普通形 + かもしれません",
            en: "Plain form + kamoshiremasen",
            zh: "普通形 + kamoshiremasen"
        },
        usage: {
            ja: "推量を表します",
            en: "Expresses conjecture",
            zh: "表示推测"
        },
        examples: [
            "明日は雨かもしれません",
            "彼は来るかもしれません",
            "試験は難しいかもしれません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 76,
        lesson: 11,
        pattern: "[名詞で / くて / て / なくて] も",
        meaning: {
            ja: "〜ても（譲歩）",
            en: "even if / even though",
            zh: "即使..."
        },
        connection: {
            ja: "名詞で/い形容詞くて/動詞て/ない形なくて + も",
            en: "Noun de/I-adjective kute/Verb te/Nai form nakute + mo",
            zh: "名词で/形容词くて/动词て/ない形なくて + mo"
        },
        usage: {
            ja: "譲歩を表します",
            en: "Expresses concession",
            zh: "表示让步"
        },
        examples: [
            "雨でも行きます",
            "忙しくても行きます",
            "疲れても行きます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 77,
        lesson: 11,
        pattern: "[普通形] でしょう",
        meaning: {
            ja: "〜でしょう（推量）",
            en: "probably / I think",
            zh: "大概..."
        },
        connection: {
            ja: "普通形 + でしょう",
            en: "Plain form + deshou",
            zh: "普通形 + deshou"
        },
        usage: {
            ja: "推量を表します",
            en: "Expresses conjecture",
            zh: "表示推测"
        },
        examples: [
            "明日は雨でしょう",
            "彼は来るでしょう",
            "試験は難しいでしょう"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 78,
        lesson: 11,
        pattern: "動詞受身形",
        meaning: {
            ja: "受身形",
            en: "passive form",
            zh: "被动形"
        },
        connection: {
            ja: "動詞受身形",
            en: "Verb passive form",
            zh: "动词被动形"
        },
        usage: {
            ja: "受身を表します",
            en: "Expresses passive",
            zh: "表示被动"
        },
        examples: [
            "雨に降られた",
            "先生に褒められた",
            "友達に招待された"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 79,
        lesson: 11,
        pattern: "動詞受身形",
        meaning: {
            ja: "受身形（迷惑）",
            en: "passive form (annoying)",
            zh: "被动形（受害）"
        },
        connection: {
            ja: "動詞受身形",
            en: "Verb passive form",
            zh: "动词被动形"
        },
        usage: {
            ja: "迷惑受身を表します",
            en: "Expresses annoying passive",
            zh: "表示受害被动"
        },
        examples: [
            "雨に降られて困った",
            "隣の人に騒がれて眠れなかった",
            "子供に泣かれて頭が痛い"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第12課
    {
        id: 80,
        lesson: 12,
        pattern: "[動詞て形] おきます",
        meaning: {
            ja: "〜ておく（準備・結果）",
            en: "do in advance / leave in state",
            zh: "预先.../保持..."
        },
        connection: {
            ja: "動詞て形 + おきます",
            en: "Verb te form + okimasu",
            zh: "动词て形 + okimasu"
        },
        usage: {
            ja: "準備や結果の状態を表します",
            en: "Expresses preparation or resulting state",
            zh: "表示准备或结果状态"
        },
        examples: [
            "電気をつけておきます",
            "窓を開けておきます",
            "予約しておきます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 81,
        lesson: 12,
        pattern: "[名詞の / 普通形] はずです",
        meaning: {
            ja: "〜はずだ（推測）",
            en: "should be / must be",
            zh: "应该..."
        },
        connection: {
            ja: "名詞の/普通形 + はずです",
            en: "Noun no/Plain form + hazu desu",
            zh: "名词的/普通形 + hazu desu"
        },
        usage: {
            ja: "推測を表します",
            en: "Expresses conjecture",
            zh: "表示推测"
        },
        examples: [
            "彼は来るはずです",
            "明日は晴れるはずです",
            "この本は面白いはずです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 82,
        lesson: 12,
        pattern: "[動詞て形] あります",
        meaning: {
            ja: "〜てある（状態）",
            en: "is done (state)",
            zh: "...着（状态）"
        },
        connection: {
            ja: "動詞て形 + あります",
            en: "Verb te form + arimasu",
            zh: "动词て形 + arimasu"
        },
        usage: {
            ja: "状態を表します",
            en: "Expresses state",
            zh: "表示状态"
        },
        examples: [
            "電気がつけてあります",
            "窓が開けてあります",
            "予約してあります"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第13課
    {
        id: 83,
        lesson: 13,
        pattern: "[い形容詞] そうです",
        meaning: {
            ja: "〜そうだ（様態）",
            en: "looks like / seems",
            zh: "看起来..."
        },
        connection: {
            ja: "い形容詞語幹 + そうです",
            en: "I-adjective stem + sou desu",
            zh: "形容词词干 + sou desu"
        },
        usage: {
            ja: "様態を表します",
            en: "Expresses appearance",
            zh: "表示样子"
        },
        examples: [
            "この料理は美味しおうです",
            "雨が降りそうですね",
            "彼は元気そうですね"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 84,
        lesson: 13,
        pattern: "[名詞] に [名詞]",
        meaning: {
            ja: "〜に〜（対象）",
            en: "noun to noun",
            zh: "名词对名词"
        },
        connection: {
            ja: "名詞 + に + 名詞",
            en: "Noun + ni + Noun",
            zh: "名词 + ni + 名词"
        },
        usage: {
            ja: "対象を表します",
            en: "Expresses object",
            zh: "表示对象"
        },
        examples: [
            "友達にプレゼント",
            "先生に手紙",
            "家族に電話"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 85,
        lesson: 13,
        pattern: "[辞書形 / ない形] ようにします",
        meaning: {
            ja: "〜ようにする（努力）",
            en: "try to / make an effort to",
            zh: "努力..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + ようにします",
            en: "Verb dictionary/nai form + you ni shimasu",
            zh: "动词字典形/ない形 + you ni shimasu"
        },
        usage: {
            ja: "努力や習慣を表します",
            en: "Expresses effort or habit",
            zh: "表示努力或习惯"
        },
        examples: [
            "毎日勉強するようにします",
            "タバコを吸わないようにします",
            "早く寝るようにします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 86,
        lesson: 13,
        pattern: "[普通形] ようです / みたいです",
        meaning: {
            ja: "〜ようだ／みたいだ（推量）",
            en: "seems like / looks like",
            zh: "好像..."
        },
        connection: {
            ja: "普通形 + ようです / 名詞 + みたいです",
            en: "Plain form + you desu / Noun + mitai desu",
            zh: "普通形 + you desu / 名词 + mitai desu"
        },
        usage: {
            ja: "推量を表します",
            en: "Expresses conjecture",
            zh: "表示推测"
        },
        examples: [
            "彼は日本人のようです",
            "雨が降るようです",
            "この店は美味しいみたいです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 87,
        lesson: 13,
        pattern: "[動詞た形] ばかりです",
        meaning: {
            ja: "〜たばかり（完了）",
            en: "just did",
            zh: "刚刚..."
        },
        connection: {
            ja: "動詞た形 + ばかりです",
            en: "Verb ta form + bakari desu",
            zh: "动词た形 + bakari desu"
        },
        usage: {
            ja: "完了を表します",
            en: "Expresses completion",
            zh: "表示完成"
        },
        examples: [
            "日本に来たばかりです",
            "食べたばかりです",
            "買ったばかりです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 88,
        lesson: 13,
        pattern: "[辞書形 / た形 / ている] ところです",
        meaning: {
            ja: "〜ところだ（直前・直後・進行）",
            en: "just about to / just did / doing",
            zh: "正要.../刚刚.../正在..."
        },
        connection: {
            ja: "辞書形/た形/ている + ところです",
            en: "Dictionary form/ta form/teiru + tokoro desu",
            zh: "字典形/た形/ている + tokoro desu"
        },
        usage: {
            ja: "直前・直後・進行を表します",
            en: "Expresses about to, just did, or doing",
            zh: "表示正要、刚刚或正在"
        },
        examples: [
            "出かけるところです",
            "食べたところです",
            "勉強しているところです"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第14課
    {
        id: 89,
        lesson: 14,
        pattern: "[辞書形 / ない形] ことにします",
        meaning: {
            ja: "〜ことにする（決定）",
            en: "decide to",
            zh: "决定..."
        },
        connection: {
            ja: "動詞辞書形/ない形 + ことにします",
            en: "Verb dictionary/nai form + koto ni shimasu",
            zh: "动词字典形/ない形 + koto ni shimasu"
        },
        usage: {
            ja: "決定を表します",
            en: "Expresses decision",
            zh: "表示决定"
        },
        examples: [
            "日本に行くことにします",
            "タバコを吸わないことにします",
            "毎日運動することにします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 90,
        lesson: 14,
        pattern: "[な形容詞] にします",
        meaning: {
            ja: "〜にする（選択）",
            en: "choose to make",
            zh: "选择..."
        },
        connection: {
            ja: "な形容詞語幹 + にします",
            en: "Na-adjective stem + ni shimasu",
            zh: "な形容词词干 + ni shimasu"
        },
        usage: {
            ja: "選択を表します",
            en: "Expresses choice",
            zh: "表示选择"
        },
        examples: [
            "静かにします",
            "きれいにします",
            "便利にします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 91,
        lesson: 14,
        pattern: "[い形容詞] くします",
        meaning: {
            ja: "〜くする（変化）",
            en: "make (change state)",
            zh: "使...变得..."
        },
        connection: {
            ja: "い形容詞語幹 + くします",
            en: "I-adjective stem + ku shimasu",
            zh: "形容词词干 + ku shimasu"
        },
        usage: {
            ja: "変化を表します",
            en: "Expresses change",
            zh: "表示变化"
        },
        examples: [
            "部屋を明るくします",
            "音を小さくします",
            "部屋を広くします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 92,
        lesson: 14,
        pattern: "[動詞ます形] そうです",
        meaning: {
            ja: "〜そうだ（伝聞）",
            en: "I heard that",
            zh: "听说..."
        },
        connection: {
            ja: "動詞ます形 + そうです",
            en: "Verb masu form + sou desu",
            zh: "动词ます形 + sou desu"
        },
        usage: {
            ja: "伝聞を表します",
            en: "Expresses hearsay",
            zh: "表示传闻"
        },
        examples: [
            "明日は雨だそうです",
            "彼は来るそうです",
            "試験は難しいそうです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 93,
        lesson: 14,
        pattern: "[名詞] のまま",
        meaning: {
            ja: "〜のまま（状態維持）",
            en: "as it is / without changing",
            zh: "保持原样"
        },
        connection: {
            ja: "名詞 + のまま",
            en: "Noun + no mama",
            zh: "名词 + no mama"
        },
        usage: {
            ja: "状態の維持を表します",
            en: "Expresses maintaining state",
            zh: "表示保持状态"
        },
        examples: [
            "靴のまま入ります",
            "服のまま寝ます",
            "そのまま使います"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 94,
        lesson: 14,
        pattern: "[動詞た形] まま",
        meaning: {
            ja: "〜たまま（状態維持）",
            en: "as it is / without changing",
            zh: "保持原样"
        },
        connection: {
            ja: "動詞た形 + まま",
            en: "Verb ta form + mama",
            zh: "动词た形 + mama"
        },
        usage: {
            ja: "状態の維持を表します",
            en: "Expresses maintaining state",
            zh: "表示保持状态"
        },
        examples: [
            "開けたままにします",
            "座ったまま話します",
            "着たまま寝ます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 95,
        lesson: 14,
        pattern: "[名詞] というのは [名詞] のことです",
        meaning: {
            ja: "〜というのは〜のことだ（定義）",
            en: "... means ...",
            zh: "...意思是..."
        },
        connection: {
            ja: "名詞 + というのは + 名詞 + のことです",
            en: "Noun + to iu no wa + Noun + no koto desu",
            zh: "名词 + to iu no wa + 名词 + no koto desu"
        },
        usage: {
            ja: "定義を表します",
            en: "Expresses definition",
            zh: "表示定义"
        },
        examples: [
            "「桜」というのは花のことです",
            "「寿司」というのは日本料理のことです",
            "「勉強」というのは学習のことです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 96,
        lesson: 14,
        pattern: "[名詞] というのは [辞書形 こと] です",
        meaning: {
            ja: "〜というのは〜ことだ（定義）",
            en: "... means to ...",
            zh: "...意思是..."
        },
        connection: {
            ja: "名詞 + というのは + 動詞辞書形こと + です",
            en: "Noun + to iu no wa + Verb dictionary form koto + desu",
            zh: "名词 + to iu no wa + 动词字典形koto + desu"
        },
        usage: {
            ja: "定義を表します",
            en: "Expresses definition",
            zh: "表示定义"
        },
        examples: [
            "「運転」というのは車を運転することです",
            "「料理」というは食事を作ることです",
            "「旅行」というは遠くへ行くことです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 97,
        lesson: 14,
        pattern: "[名詞] というのは〜という意味です",
        meaning: {
            ja: "〜というのは〜という意味だ（定義）",
            en: "... means ...",
            zh: "...意思是..."
        },
        connection: {
            ja: "名詞 + というのは + 文 + という意味です",
            en: "Noun + to iu no wa + Sentence + to iu imi desu",
            zh: "名词 + to iu no wa + 句子 + to iu imi desu"
        },
        usage: {
            ja: "定義を表します",
            en: "Expresses definition",
            zh: "表示定义"
        },
        examples: [
            "「桜」というのは日本の花という意味です",
            "「寿司」というは日本料理という意味です",
            "「勉強」というは学習という意味です"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 98,
        lesson: 14,
        pattern: "[辞書形 / ない形 / 普通形] と",
        meaning: {
            ja: "〜と（引用）",
            en: "that (quotation)",
            zh: "说..."
        },
        connection: {
            ja: "辞書形/ない形/普通形 + と",
            en: "Dictionary form/nai form/plain form + to",
            zh: "字典形/ない形/普通形 + to"
        },
        usage: {
            ja: "引用を表します",
            en: "Expresses quotation",
            zh: "表示引用"
        },
        examples: [
            "彼は来ると言いました",
            "明日は雨だと言いました",
            "試験は難しいと言いました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 99,
        lesson: 14,
        pattern: "[動詞て形]、〜",
        meaning: {
            ja: "〜て、〜（順序）",
            en: "do this, then that",
            zh: "...然后..."
        },
        connection: {
            ja: "動詞て形 + 、動詞",
            en: "Verb te form + , Verb",
            zh: "动词て形 + 、动词"
        },
        usage: {
            ja: "順序を表します",
            en: "Expresses sequence",
            zh: "表示顺序"
        },
        examples: [
            "起きて、顔を洗います",
            "勉強して、寝ます",
            "食べて、出かけます"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第15課
    {
        id: 100,
        lesson: 15,
        pattern: "動詞使役形",
        meaning: {
            ja: "使役形",
            en: "causative form",
            zh: "使役形"
        },
        connection: {
            ja: "動詞使役形",
            en: "Verb causative form",
            zh: "动词使役形"
        },
        usage: {
            ja: "使役を表します",
            en: "Expresses causation",
            zh: "表示使役"
        },
        examples: [
            "子供に勉強させる",
            "弟に部屋を掃除させる",
            "学生に本を読ませる"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 101,
        lesson: 15,
        pattern: "動詞使役形",
        meaning: {
            ja: "使役形（許可）",
            en: "causative form (permission)",
            zh: "使役形（许可）"
        },
        connection: {
            ja: "動詞使役形",
            en: "Verb causative form",
            zh: "动词使役形"
        },
        usage: {
            ja: "許可を表します",
            en: "Expresses permission",
            zh: "表示许可"
        },
        examples: [
            "子供を遊ばせる",
            "弟を外に行かせる",
            "学生を休ませる"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 102,
        lesson: 15,
        pattern: "[動詞ば形] ほど",
        meaning: {
            ja: "〜ば〜ほど（比例）",
            en: "the more ... the more ...",
            zh: "越...越..."
        },
        connection: {
            ja: "動詞ば形 + ほど + 形容詞",
            en: "Verb ba form + hodo + Adjective",
            zh: "动词ば形 + hodo + 形容词"
        },
        usage: {
            ja: "比例を表します",
            en: "Expresses proportion",
            zh: "表示比例"
        },
        examples: [
            "勉強すればするほど上手になります",
            "食べれば食べるほど美味しいです",
            "見れば見るほど面白いです"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 103,
        lesson: 15,
        pattern: "[名詞] のために",
        meaning: {
            ja: "〜のために（目的）",
            en: "for the sake of / for",
            zh: "为了..."
        },
        connection: {
            ja: "名詞 + のために",
            en: "Noun + no tame ni",
            zh: "名词 + no tame ni"
        },
        usage: {
            ja: "目的を表します",
            en: "Expresses purpose",
            zh: "表示目的"
        },
        examples: [
            "家族のために働きます",
            "勉強のために日本に行きます",
            "健康のために運動します"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 104,
        lesson: 15,
        pattern: "[動詞辞書形] ために",
        meaning: {
            ja: "〜ために（目的）",
            en: "in order to",
            zh: "为了..."
        },
        connection: {
            ja: "動詞辞書形 + ために",
            en: "Verb dictionary form + tame ni",
            zh: "动词字典形 + tame ni"
        },
        usage: {
            ja: "目的を表します",
            en: "Expresses purpose",
            zh: "表示目的"
        },
        examples: [
            "日本語を勉強するために来ました",
            "料理を作るために買い物に行きます",
            "試験に合格するために勉強します"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第16課
    {
        id: 105,
        lesson: 16,
        pattern: "[無意志辞書形 / 可能形] ように",
        meaning: {
            ja: "〜ように（目的）",
            en: "in order to / so that",
            zh: "为了..."
        },
        connection: {
            ja: "無意志動詞辞書形/可能形 + ように",
            en: "Non-volitional verb dictionary form/Potential form + you ni",
            zh: "无意志动词字典形/可能形 + you ni"
        },
        usage: {
            ja: "目的を表します",
            en: "Expresses purpose",
            zh: "表示目的"
        },
        examples: [
            "見えるように座ります",
            "聞こえるように大声で話します",
            "分かるように説明します"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 106,
        lesson: 16,
        pattern: "[動詞ない形] ように",
        meaning: {
            ja: "〜ないように（目的）",
            en: "so as not to",
            zh: "为了不..."
        },
        connection: {
            ja: "動詞ない形 + ように",
            en: "Verb nai form + you ni",
            zh: "动词ない形 + you ni"
        },
        usage: {
            ja: "否定の目的を表します",
            en: "Expresses negative purpose",
            zh: "表示否定的目的"
        },
        examples: [
            "遅れないように早く起きます",
            "忘れないようにメモします",
            "間違えないように注意します"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 107,
        lesson: 16,
        pattern: "[疑問詞] か",
        meaning: {
            ja: "〜か（不確定）",
            en: "some / any",
            zh: "某个..."
        },
        connection: {
            ja: "疑問詞 + か",
            en: "Question word + ka",
            zh: "疑问词 + ka"
        },
        usage: {
            ja: "不確定を表します",
            en: "Expresses uncertainty",
            zh: "表示不确定"
        },
        examples: [
            "誰か来ました",
            "何か食べます",
            "どこか行きます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 108,
        lesson: 16,
        pattern: "[普通形] かどうか",
        meaning: {
            ja: "〜かどうか（不確定）",
            en: "whether or not",
            zh: "是否..."
        },
        connection: {
            ja: "普通形 + かどうか",
            en: "Plain form + ka dou ka",
            zh: "普通形 + ka dou ka"
        },
        usage: {
            ja: "不確定を表します",
            en: "Expresses uncertainty",
            zh: "表示不确定"
        },
        examples: [
            "行くかどうか分かりません",
            "美味しいかどうか知りません",
            "雨が降るかどうか分かりません"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 109,
        lesson: 16,
        pattern: "[い形容詞] く [動詞]",
        meaning: {
            ja: "〜くする（変化）",
            en: "make ... (change state)",
            zh: "使...变得..."
        },
        connection: {
            ja: "い形容詞語幹 + く + 動詞",
            en: "I-adjective stem + ku + Verb",
            zh: "形容词词干 + ku + 动词"
        },
        usage: {
            ja: "変化を表します",
            en: "Expresses change",
            zh: "表示变化"
        },
        examples: [
            "部屋を明るくします",
            "音を小さくします",
            "部屋を広くします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 110,
        lesson: 16,
        pattern: "[な形容詞] に [動詞]",
        meaning: {
            ja: "〜にする（変化）",
            en: "make ... (change state)",
            zh: "使...变得..."
        },
        connection: {
            ja: "な形容詞語幹 + に + 動詞",
            en: "Na-adjective stem + ni + Verb",
            zh: "な形容词词干 + ni + 动词"
        },
        usage: {
            ja: "変化を表します",
            en: "Expresses change",
            zh: "表示变化"
        },
        examples: [
            "部屋をきれいにします",
            "静かにします",
            "便利にします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 111,
        lesson: 16,
        pattern: "[名詞] で",
        meaning: {
            ja: "〜で（手段）",
            en: "by / with",
            zh: "用..."
        },
        connection: {
            ja: "名詞 + で",
            en: "Noun + de",
            zh: "名词 + de"
        },
        usage: {
            ja: "手段を表します",
            en: "Expresses means",
            zh: "表示手段"
        },
        examples: [
            "バスで行きます",
            "日本語で話します",
            "箸で食べます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 112,
        lesson: 16,
        pattern: "[名詞] しか [否定]",
        meaning: {
            ja: "〜しか〜ない（限定）",
            en: "only",
            zh: "只..."
        },
        connection: {
            ja: "名詞 + しか + 否定",
            en: "Noun + shika + Negative",
            zh: "名词 + shika + 否定"
        },
        usage: {
            ja: "限定を表します",
            en: "Expresses limitation",
            zh: "表示限定"
        },
        examples: [
            "水しかありません",
            "日本語しか話せません",
            "100円しかありません"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第17課
    {
        id: 113,
        lesson: 17,
        pattern: "[動詞ない形] で",
        meaning: {
            ja: "〜ないで（禁止）",
            en: "without doing",
            zh: "不..."
        },
        connection: {
            ja: "動詞ない形 + で",
            en: "Verb nai form + de",
            zh: "动词ない形 + de"
        },
        usage: {
            ja: "禁止を表します",
            en: "Expresses prohibition",
            zh: "表示禁止"
        },
        examples: [
            "傘を持たないで行きます",
            "勉強しないで遊びます",
            "食べないで寝ます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 114,
        lesson: 17,
        pattern: "[動詞て形]、〜",
        meaning: {
            ja: "〜て、〜（原因・理由）",
            en: "because of ...",
            zh: "因为..."
        },
        connection: {
            ja: "動詞て形 + 、文",
            en: "Verb te form + , Sentence",
            zh: "动词て形 + 、句子"
        },
        usage: {
            ja: "原因・理由を表します",
            en: "Expresses cause/reason",
            zh: "表示原因/理由"
        },
        examples: [
            "遅れて、怒られました",
            "勉強して、成績が上がりました",
            "運動して、体が丈夫になりました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 115,
        lesson: 17,
        pattern: "[ます形 / 形容詞] すぎます",
        meaning: {
            ja: "〜すぎる（過度）",
            en: "too much / too",
            zh: "太..."
        },
        connection: {
            ja: "動詞ます形/形容詞語幹 + すぎます",
            en: "Verb masu form/Adjective stem + sugimasu",
            zh: "动词ます形/形容词词干 + sugimasu"
        },
        usage: {
            ja: "過度を表します",
            en: "Expresses excess",
            zh: "表示过度"
        },
        examples: [
            "食べすぎます",
            "高すぎます",
            "忙しすぎます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 116,
        lesson: 17,
        pattern: "[におい/音/声/味] がします",
        meaning: {
            ja: "〜がする（感覚）",
            en: "smells / sounds / tastes",
            zh: "有...气味/声音/味道"
        },
        connection: {
            ja: "におい/音/声/味 + がします",
            en: "Smell/Sound/Voice/Taste + ga shimasu",
            zh: "气味/声音/味道 + ga shimasu"
        },
        usage: {
            ja: "感覚を表します",
            en: "Expresses sensation",
            zh: "表示感觉"
        },
        examples: [
            "いい匂いがします",
            "音がします",
            "甘い味がします"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 117,
        lesson: 17,
        pattern: "[動詞て形] いきます",
        meaning: {
            ja: "〜ていく（去っていく）",
            en: "go away",
            zh: "离去..."
        },
        connection: {
            ja: "動詞て形 + いきます",
            en: "Verb te form + ikimasu",
            zh: "动词て形 + ikimasu"
        },
        usage: {
            ja: "遠去を表します",
            en: "Expresses going away",
            zh: "表示离去"
        },
        examples: [
            "鳥が飛んでいきました",
            "船が遠ざかっていきました",
            "友達が帰っていきました"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 118,
        lesson: 17,
        pattern: "[動詞て形] きます",
        meaning: {
            ja: "〜てくる（やってくる）",
            en: "come",
            zh: "过来..."
        },
        connection: {
            ja: "動詞て形 + きます",
            en: "Verb te form + kimasu",
            zh: "动词て形 + kimasu"
        },
        usage: {
            ja: "接近を表します",
            en: "Expresses approach",
            zh: "表示接近"
        },
        examples: [
            "友達が来てきました",
            "車が走ってきました",
            "猫が走ってきました"
        ],
        videoParams: null,
        pdfPath: null
    },
    // 第18課
    {
        id: 119,
        lesson: 18,
        pattern: "尊敬語・謙譲語・丁寧語",
        meaning: {
            ja: "敬語の種類",
            en: "types of honorifics",
            zh: "敬语的种类"
        },
        connection: {
            ja: "尊敬語・謙譲語・丁寧語",
            en: "Sonkeigo/Kenjougo/Teineigo",
            zh: "尊敬语/自谦语/礼貌语"
        },
        usage: {
            ja: "敬語の種類を表します",
            en: "Types of honorific expressions",
            zh: "敬语的种类"
        },
        examples: [
            "尊敬語：相手を尊敬する",
            "謙譲語：自分を謙遜する",
            "丁寧語：丁寧に話す"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 120,
        lesson: 18,
        pattern: "敬語の授受表現",
        meaning: {
            ja: "敬語の授受表現",
            en: "honorific giving/receiving",
            zh: "敬语的授受表达"
        },
        connection: {
            ja: "お〜くださいます / さしあげます",
            en: "O... kudasaimasu / sashiagemasu",
            zh: "O... kudasaimasu / sashiagemasu"
        },
        usage: {
            ja: "敬語の授受を表します",
            en: "Honorific giving/receiving",
            zh: "敬语的授受"
        },
        examples: [
            "お待ちくださいます",
            "お書きさしあげます",
            "ご説明くださいます"
        ],
        videoParams: null,
        pdfPath: null
    },
    {
        id: 121,
        lesson: 18,
        pattern: "動詞受身形（尊敬）",
        meaning: {
            ja: "受身形（尊敬）",
            en: "passive form (honorific)",
            zh: "被动形（尊敬）"
        },
        connection: {
            ja: "動詞受身形",
            en: "Verb passive form",
            zh: "动词被动形"
        },
        usage: {
            ja: "尊敬の受身を表します",
            en: "Honorific passive",
            zh: "尊敬的被动"
        },
        examples: [
            "先生に来られました",
            "社長に書かれました",
            "お客様に見られました"
        ],
        videoParams: null,
        pdfPath: null
    }
];
