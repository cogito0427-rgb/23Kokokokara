// 初級Ⅰ 文法データ（全101項目）
const grammarData = [
    // 第1課：自己紹介・日付・移動・時制
    {
        id: 1,
        lesson: 1,
        pattern: "[名詞] は [名詞] です",
        meaning: {
            ja: "AはBです（AはBである）。これは日本語の最も基本的な文型で、主語AがBであることを述べるために使用します。例えば、「私は学生です」は「私＝学生」という事実を表します。",
            en: "A is B (A equals B). This is the most basic sentence pattern in Japanese, used to state that subject A is B. For example, '私は学生です' means 'I am a student', expressing the fact that 'I = student'.",
            zh: "A是B（A等於B）。這是日語中最基本的句型，用於陳述主語A是B。例如，「私は学生です」意思是「我是學生」，表達「我＝學生」這一事實。"
        },
        connection: {
            ja: "名詞＋は＋名詞＋です。主語にあたる名詞の後ろに助詞「は」を置き、述語にあたる名詞の後ろに「です」を置きます。",
            en: "Noun + wa + Noun + desu. Place the particle 'は' after the noun representing the subject, and 'です' after the noun representing the predicate.",
            zh: "名詞＋は＋名詞＋です。在表示主語的名詞後面放置助詞「は」，在表示謂語的名詞後面放置「です」。"
        },
        usage: {
            ja: "基本文型。自己紹介、物の説明、事実の陳述など、最も広く使用される文型です。丁寧な会話で必ず使用される「です」は、現在形の肯定文を表します。",
            en: "Basic sentence pattern. This is the most widely used pattern for self-introductions, describing objects, stating facts, etc. The polite 'です' used in formal conversation indicates present affirmative sentences.",
            zh: "基本句型。這是自我介紹、描述事物、陳述事實等最廣泛使用的句型。在禮貌對話中必用的「です」表示現在肯定句。"
        },
        examples: [
            "私は学生です。",
            "田中さんは会社員です。",
            "これは本です。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 6, 
            unitIndex: 0
        },
        pdfPath: ''
    },
    {
        id: 2,
        lesson: 1,
        pattern: "[名詞] は [名詞] の [名詞] です",
        meaning: {
            ja: "AはBのCです（AはBの所有物である）。この文型は、AがBに属しているCであることを表します。助詞「の」は所有関係を示し、「BのC」は「Bが所有しているC」や「Bに関連するC」を意味します。",
            en: "A is B's C (A belongs to B). This sentence pattern indicates that A is C which belongs to B. The particle 'の' shows possession, and 'BのC' means 'C owned by B' or 'C related to B'.",
            zh: "A是B的C（A属于B）。這个句型表示A是属于B的C。助词「の」表示所有关系，「BのC」意思是「B拥有的C」或「与B相关的C」。"
        },
        connection: {
            ja: "名詞＋は＋名詞＋の＋名詞＋です。所有を表す「の」を2つの名詞の間に置きます。",
            en: "Noun + wa + Noun + no + Noun + desu. Place the possession particle 'の' between the two nouns.",
            zh: "名词＋は＋名词＋の＋名词＋です。在两个名词之间放置表示所有的「の」。"
        },
        usage: {
            ja: "所有表現。人や物の所有関係、所属、関係性を表すために使用します。家族関係、職業、所属組織などを説明する際によく使われます。",
            en: "Possession. Used to express ownership, belonging, or relationships between people or objects. Commonly used when explaining family relationships, occupations, affiliations, etc.",
            zh: "所有表达。用于表示人或物的所有关系、归属、关联性。常用于说明家庭关系、职业、所属组织等。"
        },
        examples: [
            "これは私の本です。",
            "田中さんは日本の会社員です。",
            "あれは山田さんの車です。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 1 }
    },
    {
        id: 3,
        lesson: 1,
        pattern: "[名詞] は [場所] から来ました",
        meaning: {
            ja: "AはBから来ました（AはB出身です）。この文型は、人や物がどこから来たか、どこ出身であるかを表します。助詞「から」は起点を示し、「来ました」は過去の移動を表します。",
            en: "A came from B (A is from B). This sentence pattern indicates where a person or object came from or where they originated. The particle 'から' shows the starting point, and '来ました' indicates past movement.",
            zh: "A来自B（A是B出身）。這个句型表示人或物从哪里来，或者哪里出身。助词「から」表示起点，「来ました」表示过去的移动。"
        },
        connection: {
            ja: "名詞＋は＋場所＋から＋来ました。場所を表す名詞の後ろに起点を示す「から」を置き、動詞「来ました」で移動を表します。",
            en: "Noun + wa + Place + kara + kimashita. Place the starting point particle 'から' after the noun representing place, and use the verb '来ました' to indicate movement.",
            zh: "名词＋は＋场所＋から＋来ました。在表示场所的名词后面放置表示起点的「から」，用动词「来ました」表示移动。"
        },
        usage: {
            ja: "出身表現。自己紹介や、人や物の由来を説明する際に使用します。国、都市、学校などの出身地や、物の産地を表すのに適しています。",
            en: "Origin. Used when introducing oneself or explaining the origin of people or objects. Suitable for expressing birthplace such as countries, cities, schools, or the origin of objects.",
            zh: "出身表达。用于自我介紹或说明人或物的来源。适合表示国家、城市、学校等出生地，或物品的产地。"
        },
        examples: [
            "私は日本から来ました。",
            "田中さんは北海道から来ました。",
            "彼女はアメリカから来ました。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 3 }
    },
    {
        id: 4,
        lesson: 1,
        pattern: "[名詞] は [名詞] ですか",
        meaning: {
            ja: "AはBですか？（疑問文）。この文型は、AがBであるかどうかを尋ねるために使用します。文の最後に「か」を置くことで、疑問文になります。答えは「はい、そうです」または「いいえ、そうではありません」になります。",
            en: "Is A B? (Question). This sentence pattern is used to ask whether A is B or not. By placing 'か' at the end of the sentence, it becomes a question. The answer is either 'はい、そうです' (Yes, that's right) or 'いいえ、そうではありません' (No, that's not right).",
            zh: "A是B吗？（疑问句）。這个句型用于询问A是否是B。在句末放置「か」就变成疑问句。回答是「はい、そうです」（是的，是這样）或「いいえ、そうではありません」（不，不是這样）。"
        },
        connection: {
            ja: "名詞＋は＋名詞＋です＋か。文の最後に疑問を表す「か」を置きます。",
            en: "Noun + wa + Noun + desu + ka. Place the question particle 'か' at the end of the sentence.",
            zh: "名词＋は＋名词＋です＋か。在句末放置表示疑问的「か」。"
        },
        usage: {
            ja: "疑問文。情報を確認したり、相手に質問したりする際に使用します。丁寧な会話で最も基本的な質問の形です。",
            en: "Question. Used to confirm information or ask questions to others. This is the most basic form of questioning in polite conversation.",
            zh: "疑问句。用于确认信息或向對方提问。這是禮貌對話中最基本的提问形式。"
        },
        examples: [
            "あなたは学生ですか。",
            "これは本ですか。",
            "田中さんは会社員ですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 4 }
    },
    {
        id: 5,
        lesson: 1,
        pattern: "誰 / どなた ですか",
        meaning: {
            ja: "誰ですか／どなたですか（人物の特定）。この文型は、人物を特定するために使用します。「誰」はカジュアルな表現で、「どなた」は丁寧な表現です。相手や状況に応じて使い分けます。",
            en: "Who is this? (Identifying a person). This sentence pattern is used to identify a person. '誰' is a casual expression, while 'どなた' is a polite expression. Choose according to the person and situation.",
            zh: "是谁／哪位（人物特定）。這个句型用于确定人物。「誰」是 casual 表达，「どなた」是禮貌表达。根据對方和情况选择使用。"
        },
        connection: {
            ja: "誰／どなた＋です。疑問詞の後ろに「です」を置きます。",
            en: "Dare/Donata + desu. Place 'です' after the interrogative pronoun.",
            zh: "誰／哪位＋です。在疑问词后面放置「です」。"
        },
        usage: {
            ja: "人物の特定。知らない人や、名前を忘れた人について尋ねる際に使用します。ビジネスやフォーマルな場では「どなた」を使用します。",
            en: "Identifying a person. Used when asking about someone you don't know or whose name you've forgotten. Use 'どなた' in business or formal situations.",
            zh: "人物特定。用于询问不认识的人或忘记名字的人。在商务或正式场合使用「どなた」。"
        },
        examples: [
            "あの人は誰ですか。",
            "そちらはどなたですか。",
            "田中さんはどなたですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 5 }
    },
    {
        id: 6,
        lesson: 1,
        pattern: "[名詞] は [名詞] です / [名詞] も [名詞] です",
        meaning: {
            ja: "AはBです／CもBです（主題と添加）。この文型は、AがBであることを述べ、さらにCもBであることを追加します。「も」は「もまた」という意味で、同様の性質を持つものを追加する際に使用します。",
            en: "A is B / C is also B (Topic and addition). This sentence pattern states that A is B, and additionally that C is also B. 'も' means 'also' and is used to add something with similar properties.",
            zh: "A是B／C也是B（主题和添加）。這个句型陳述A是B，并且进一步说明C也是B。「も」意思是「也」，用于添加具有相同性质的事物。"
        },
        connection: {
            ja: "名詞＋は＋名詞＋です／名詞＋も＋名詞＋です。追加する名詞の後ろに「も」を置きます。",
            en: "Noun + wa + Noun + desu / Noun + mo + Noun + desu. Place 'も' after the noun being added.",
            zh: "名词＋は＋名词＋です／名词＋も＋名词＋です。在要添加的名词后面放置「も」。"
        },
        usage: {
            ja: "主題と添加。同じカテゴリーに属する複数の項目を列举する際に使用します。「は」で主題を提示し、「も」で同様の項目を追加します。",
            en: "Topic and addition. Used when listing multiple items belonging to the same category. Present the topic with 'は' and add similar items with 'も'.",
            zh: "主题和添加。用于列举属于同一类别的多个项目。用「は」提出主题，用「も」添加类似项目。"
        },
        examples: [
            "私は学生です。田中さんも学生です。",
            "これは本です。それも本です。",
            "田中さんは会社員です。私も会社員です。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 6 }
    },
    {
        id: 7,
        lesson: 1,
        pattern: "[名詞] は ～月 〜日 です",
        meaning: {
            ja: "日付・誕生日。この文型は、特定の日付や誕生日を表すために使用します。「～月～日」の形式で日付を指定し、「です」で現在の状態を表します。",
            en: "Date / Birthday. This sentence pattern is used to express specific dates or birthdays. Specify the date in the format '~月~日' and use 'です' to indicate the current state.",
            zh: "日期・生日。這个句型用于表示特定的日期或生日。用「～月～日」的格式指定日期，用「です」表示当前状态。"
        },
        connection: {
            ja: "名詞＋は＋～月＋～日＋です。日付を表す言葉の後ろに「です」を置きます。",
            en: "Noun + wa + ~Month + ~Day + desu. Place 'です' after the date expression.",
            zh: "名词＋は＋～月＋～日＋です。在表示日期的词语后面放置「です」。"
        },
        usage: {
            ja: "日付表現。誕生日、予定日、記念日など、特定の日付を伝える際に使用します。カレンダーやスケジュールの確認にも使われます。",
            en: "Date expression. Used when conveying specific dates such as birthdays, scheduled days, anniversaries, etc. Also used for checking calendars and schedules.",
            zh: "日期表达。用于传达生日、预定日、纪念日等特定日期。也用于检查日历和日程。"
        },
        examples: [
            "私の誕生日は5月10日です。",
            "今日は7月28日です。",
            "会議は12月25日です。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 7 }
    },
    {
        id: 8,
        lesson: 1,
        pattern: "お国は どこ / どちら ですか",
        meaning: {
            ja: "出身・所在の丁寧な尋ね方。この文型は、相手の出身国や所在地を丁寧に尋ねるために使用します。「お国」は敬語表現で、「どこ」はカジュアル、「どちら」は丁寧です。",
            en: "Polite way to ask about origin/location. This sentence pattern is used to politely ask about someone's country of origin or current location. 'お国' is an honorific expression, 'どこ' is casual, and 'どちら' is polite.",
            zh: "询问出身・所在地的禮貌方式。這个句型用于禮貌地询问對方的出身国或所在地。「お国」是敬语表达，「どこ」是 casual，「どちら」是禮貌。"
        },
        connection: {
            ja: "お国＋は＋どこ／どちら＋ですか。敬語の「お国」の後ろに「は」を置き、疑問詞で尋ねます。",
            en: "Okuni + wa + doko/dochira + desu ka. Place 'は' after the honorific 'お国' and ask with an interrogative word.",
            zh: "お国＋は＋どこ／どちら＋ですか。在敬语「お国」后面放置「は」，用疑问词提问。"
        },
        usage: {
            ja: "出身・所在。初対面の人や、ビジネスの場で相手の背景を知りたい際に使用します。丁寧な表現として「どちら」を優先的に使用します。",
            en: "Origin/Location. Used when wanting to know someone's background in first-time meetings or business situations. Preferably use 'どちら' as a polite expression.",
            zh: "出身・所在地。在初次见面或商务场合想要了解對方背景时使用。作为禮貌表达优先使用「どちら」。"
        },
        examples: [
            "お国はどこですか。",
            "お国はどちらですか。",
            "田中さんのお国はどちらですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 8 }
    },
    {
        id: 9,
        lesson: 1,
        pattern: "[時間] に [場所] へ 来ました",
        meaning: {
            ja: "特定の時間における移動。この文型は、特定の時間に特定の場所へ移動したことを表します。「に」は時間を指定し、「へ」は移動の方向を示します。",
            en: "Movement at a specific time. This sentence pattern indicates movement to a specific place at a specific time. 'に' specifies the time, and 'へ' shows the direction of movement.",
            zh: "特定时间的移动。這个句型表示在特定时间移动到特定地点。「に」指定时间，「へ」表示移动方向。"
        },
        connection: {
            ja: "時間＋に＋場所＋へ＋来ました。時間の後ろに「に」、場所の後ろに「へ」を置きます。",
            en: "Time + ni + Place + e + kimashita. Place 'に' after time and 'へ' after place.",
            zh: "时间＋に＋场所＋へ＋来ました。在时间后面放置「に」，在场所后面放置「へ」。"
        },
        usage: {
            ja: "移動表現。過去の移動を時間と場所の両方を指定して表す際に使用します。スケジュールの確認や行動の報告に使われます。",
            en: "Movement expression. Used when expressing past movement by specifying both time and place. Used for confirming schedules or reporting actions.",
            zh: "移动表达。用于通过指定时间和地点来表达过去的移动。用于确认日程或报告行动。"
        },
        examples: [
            "3時に学校へ来ました。",
            "朝8時に会社へ来ました。",
            "昨日の夜、家へ来ました。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 9 }
    },
    {
        id: 10,
        lesson: 1,
        pattern: "[場所] へ 行きます / 来ます",
        meaning: {
            ja: "場所への移動。この文型は、特定の場所へ移動することを表します。「行きます」は話し手から離れる移動、「来ます」は話し手に近づく移動を表します。",
            en: "Movement to a place. This sentence pattern indicates movement to a specific place. '行きます' expresses movement away from the speaker, while '来ます' expresses movement toward the speaker.",
            zh: "向地点的移动。這个句型表示向特定地点移动。「行きます」表示离开说話者的移动，「来ます」表示接近说話者的移动。"
        },
        connection: {
            ja: "場所＋へ＋行きます／来ます。場所の後ろに方向を示す「へ」を置きます。",
            en: "Place + e + ikimasu/kimasu. Place the direction particle 'へ' after the place.",
            zh: "场所＋へ＋行きます／来ます。在场所后面放置表示方向的「へ」。"
        },
        usage: {
            ja: "移動表現。目的地を指定して移動を表す際に使用します。「行きます」と「来ます」は移動の方向によって使い分けます。",
            en: "Movement expression. Used when expressing movement by specifying the destination. Choose between '行きます' and '来ます' based on the direction of movement.",
            zh: "移动表达。用于通过指定目的地来表达移动。根据移动方向选择使用「行きます」和「来ます」。"
        },
        examples: [
            "学校へ行きます。",
            "日本へ来ます。",
            "東京へ行きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 1, unitIndex: 10 }
    },
    {
        id: 11,
        lesson: 1,
        pattern: "～ます / ません / ました / ませんでした",
        meaning: {
            ja: "動詞の時制。これは動詞の丁寧形の活用で、現在肯定・現在否定・過去肯定・過去否定の4つの形があります。「ます」は現在肯定、「ません」は現在否定、「ました」は過去肯定、「ませんでした」は過去否定を表します。",
            en: "Verb tense. This is the polite conjugation of verbs, with four forms: present affirmative, present negative, past affirmative, and past negative. 'ます' indicates present affirmative, 'ません' indicates present negative, 'ました' indicates past affirmative, and 'ませんでした' indicates past negative.",
            zh: "动词时态。這是动词的禮貌语活用，有現在肯定、現在否定、过去肯定、过去否定4种形式。「ます」表示現在肯定，「ません」表示現在否定，「ました」表示过去肯定，「ませんでした」表示过去否定。"
        },
        connection: {
            ja: "動詞ます形＋ます／ません／ました／ませんでした。動詞の語幹に各活用語尾を付けます。",
            en: "Verb stem + masu/masen/mashita/masen deshita. Attach each conjugation ending to the verb stem.",
            zh: "动词词干＋ます／ません／ました／ませんでした。在动词词干上附加各活用词尾。"
        },
        usage: {
            ja: "時制表現。丁寧な会話で動詞の活用を行う際に使用します。現在と過去、肯定と否定の組み合わせで様々な状況を表現できます。",
            en: "Tense expression. Used when conjugating verbs in polite conversation. Various situations can be expressed through combinations of present/past and affirmative/negative.",
            zh: "时态表达。在禮貌對話中进行动词活用时使用。通过現在/过去和肯定/否定的组合可以表达各种情况。"
        },
        examples: [
            "毎日学校へ行きます。昨日は行きませんでした。",
            "朝ごはんを食べます。昨日は食べませんでした。",
            "毎晩勉強します。先週は勉強しませんでした。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 2 }
    },
    // 第2課：買い物・所在・形容詞の基本
    {
        id: 12,
        lesson: 2,
        pattern: "～円 です / 全部で ～円 です",
        meaning: {
            ja: "価格の表現。この文型は、物の価格や合計金額を表すために使用します。「～円」で単価を表し、「全部で～円」で合計金額を表します。",
            en: "Price expression. This sentence pattern is used to express the price of items or the total amount. '~円' expresses the unit price, while '全部で～円' expresses the total amount.",
            zh: "价格表达。這个句型用于表示物品的价格或总金额。「～円」表示单价，「全部で～円」表示总金额。"
        },
        connection: {
            ja: "名詞＋は＋～円＋です／全部で＋～円＋です。金額の後ろに「です」を置きます。",
            en: "Noun + wa + ~Yen + desu / Zenbu de + ~Yen + desu. Place 'です' after the amount.",
            zh: "名词＋は＋～円＋です／全部で＋～円＋です。在金额后面放置「です」。"
        },
        usage: {
            ja: "価格表現。買い物や支払いの際に価格を伝えるために使用します。単価と合計金額を区別して表現できます。",
            en: "Price expression. Used when conveying prices during shopping or payments. Can distinguish between unit price and total amount.",
            zh: "价格表达。用于在购物或支付时传达价格。可以区分单价和总金额。"
        },
        examples: [
            "これは100円です。",
            "全部で500円です。",
            "その本は2000円です。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 0 }
    },
    {
        id: 13,
        lesson: 2,
        pattern: "これ / それ / あれ / どれ",
        meaning: {
            ja: "指示代名詞。これらは物を指し示す言葉です。「これ」は話し手に近い物、「それ」は聞き手に近い物、「あれ」は両方から遠い物を指します。「どれ」は疑問形で、どの物かを尋ねます。",
            en: "Demonstrative pronouns. These are words that point to objects. 'これ' refers to objects near the speaker, 'それ' refers to objects near the listener, and 'あれ' refers to objects far from both. 'どれ' is the question form, asking which object.",
            zh: "指示代词。這些是指示物品的词语。「これ」指说話者附近的物品，「それ」指听話者附近的物品，「あれ」指离两者都远的物品。「どれ」是疑问形式，询问哪个物品。"
        },
        connection: {
            ja: "これ／それ／あれ／どれ＋です。指示代名詞の後ろに「です」を置きます。",
            en: "Kore/Sore/Are/Dore + desu. Place 'です' after the demonstrative pronoun.",
            zh: "これ／それ／あれ／どれ＋です。在指示代词后面放置「です」。"
        },
        usage: {
            ja: "指示語。物を指し示したり、特定の物について尋ねたりする際に使用します。距離関係によって使い分けます。",
            en: "Demonstrative. Used when pointing to objects or asking about specific objects. Choose according to distance relationship.",
            zh: "指示语。用于指示物品或询问特定物品。根据距离关系选择使用。"
        },
        examples: [
            "これは本です。",
            "それはペンです。",
            "あれは時計です。",
            "どれが好きですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 2 },
        pdfPath: 'pdf/初級1_2-1-2_これそれあれです　どれですか　これそれあれは何ですか.pdf'
    },
    {
        id: 14,
        lesson: 2,
        pattern: "～つ です",
        meaning: {
            ja: "物の数え方。これは汎用的な物の数え方で、小さな物や形状が不特定の物を数える際に使用します。「～つ」は助数詞で、1つ、2つ、3つ...と数えます。",
            en: "Counting objects. This is a general way of counting objects, used when counting small objects or objects with unspecified shapes. '~つ' is a counter, counting as 1つ, 2つ, 3つ, etc.",
            zh: "物品的数法。這是通用的物品数法，用于数小物品或形状不特定的物品。「～つ」是助数词，按1つ、2つ、3つ...计数。"
        },
        connection: {
            ja: "名詞＋は＋～つ＋です／あります。数の後ろに「です」や「あります」を置きます。",
            en: "Noun + wa + ~tsu + desu/arimasu. Place 'です' or 'あります' after the number.",
            zh: "名词＋は＋～つ＋です／あります。在数字后面放置「です」或「あります」。"
        },
        usage: {
            ja: "数量表現。物の数量を表す際に使用します。特に小さな物や、特定の助数詞がない物を数えるのに適しています。",
            en: "Quantity expression. Used when expressing the quantity of objects. Particularly suitable for counting small objects or objects without specific counters.",
            zh: "数量表达。用于表示物品的数量。特别适合数小物品或没有特定助数词的物品。"
        },
        examples: [
            "りんごは3つです。",
            "本は2つあります。",
            "鉛筆は5つです。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 3 }
    },
    {
        id: 15,
        lesson: 2,
        pattern: "[名詞] を （～つ） ください",
        meaning: {
            ja: "注文・依頼。この文型は、物を注文したり、何かを頼んだりする際に使用します。「を」は目的語を示し、「ください」は丁寧な依頼を表します。数量を指定することもできます。",
            en: "Order/Request. This sentence pattern is used when ordering items or requesting something. 'を' indicates the object, and 'ください' expresses a polite request. You can also specify the quantity.",
            zh: "订购・请求。這个句型用于订购物品或请求某事。「を」表示宾语，「ください」表示禮貌的请求。也可以指定数量。"
        },
        connection: {
            ja: "名詞＋を＋（～つ）＋ください。目的語の後ろに「を」、文の最後に「ください」を置きます。",
            en: "Noun + o + (~tsu) + kudasai. Place 'を' after the object and 'ください' at the end of the sentence.",
            zh: "名词＋を＋（～つ）＋ください。在宾语后面放置「を」，在句末放置「ください」。"
        },
        usage: {
            ja: "依頼。買い物や注文、何かをお願いする際に使用します。丁寧な表現として広く使われます。",
            en: "Request. Used when shopping, ordering, or asking for something. Widely used as a polite expression.",
            zh: "请求。用于购物、订购或请求某事。作为禮貌表达廣泛使用。"
        },
        examples: [
            "水をください。",
            "りんごを3つください。",
            "この本をください。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 4 }
    },
    {
        id: 16,
        lesson: 2,
        pattern: "[名詞] と [名詞] を ください",
        meaning: {
            ja: "複数の注文。この文型は、複数の物を同時に注文する際に使用します。「と」は並列を示し、複数の項目を接続します。",
            en: "Multiple orders. This sentence pattern is used when ordering multiple items at the same time. 'と' indicates parallelism and connects multiple items.",
            zh: "多个订购。這个句型用于同时订购多个物品。「と」表示并列，连接多个项目。"
        },
        connection: {
            ja: "名詞＋と＋名詞＋を＋ください。「と」で複数の名詞を接続します。",
            en: "Noun + to + Noun + o + kudasai. Connect multiple nouns with 'と'.",
            zh: "名词＋と＋名词＋を＋ください。用「と」连接多个名词。"
        },
        usage: {
            ja: "依頼。複数の物を同時に注文したり、頼んだりする際に使用します。リストアップする際に便利です。",
            en: "Request. Used when ordering or requesting multiple items at the same time. Convenient when listing items.",
            zh: "请求。用于同时订购或请求多个物品。在列举项目时很方便。"
        },
        examples: [
            "水とコーヒーをください。",
            "りんごとみかんをください。",
            "本とペンをください。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 5 }
    },
    {
        id: 17,
        lesson: 2,
        pattern: "この / その / あの / どの [名詞]",
        meaning: {
            ja: "指示詞＋名詞。これらは名詞を修飾する指示語です。「この」は話し手に近い物、「その」は聞き手に近い物、「あの」は両方から遠い物を指します。「どの」は疑問形です。",
            en: "Demonstrative + Noun. These are demonstratives that modify nouns. 'この' refers to objects near the speaker, 'その' refers to objects near the listener, and 'あの' refers to objects far from both. 'どの' is the question form.",
            zh: "指示词＋名词。這些是修饰名词的指示语。「この」指说話者附近的物品，「その」指听話者附近的物品，「あの」指离两者都远的物品。「どの」是疑问形式。"
        },
        connection: {
            ja: "この／その／あの／どの＋名詞。指示詞の後ろに名詞を置きます。",
            en: "Kono/Sono/Ano/Dono + Noun. Place the noun after the demonstrative.",
            zh: "この／その／あの／どの＋名词。在指示词后面放置名词。"
        },
        usage: {
            ja: "指示語。特定の名詞を指し示したり、どの名詞かを尋ねたりする際に使用します。距離関係によって使い分けます。",
            en: "Demonstrative. Used when pointing to specific nouns or asking which noun. Choose according to distance relationship.",
            zh: "指示语。用于指示特定名词或询问哪个名词。根据距离关系选择使用。"
        },
        examples: [
            "この本は私のです。",
            "そのペンは田中さんのです。",
            "あの建物は学校です。",
            "どの本が好きですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 6 }
    },
    {
        id: 18,
        lesson: 2,
        pattern: "[名詞] は どこ / どちら ですか",
        meaning: {
            ja: "場所の質問。この文型は、物や人がどこにあるか、どこにいるかを尋ねるために使用します。「どこ」はカジュアル、「どちら」は丁寧な表現です。",
            en: "Question about location. This sentence pattern is used to ask where something or someone is. 'どこ' is casual, while 'どちら' is polite.",
            zh: "地点提问。這个句型用于询问物品或人在哪里。「どこ」是 casual，「どちら」是禮貌。"
        },
        connection: {
            ja: "名詞＋は＋どこ／どちら＋ですか。場所を尋ねる疑問詞を使用します。",
            en: "Noun + wa + doko/dochira + desu ka. Use interrogative words to ask about location.",
            zh: "名词＋は＋どこ／どちら＋ですか。使用询问地点的疑问词。"
        },
        usage: {
            ja: "場所表現。物や人の所在を尋ねる際に使用します。迷った時や、人を探す時に便利です。",
            en: "Location expression. Used when asking about the location of objects or people. Convenient when lost or looking for someone.",
            zh: "地点表达。用于询问物品或人的所在。迷路或找人时很方便。"
        },
        examples: [
            "トイレはどこですか。",
            "駅はどちらですか。",
            "田中さんはどこですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 7 }
    },
    {
        id: 19,
        lesson: 2,
        pattern: "[名詞] は [場所] に います / あります",
        meaning: {
            ja: "存在の表現。この文型は、物や人がどこに存在するかを表します。「います」は生き物（人、動物）、「あります」は無生物（物）に使用します。",
            en: "Existence expression. This sentence pattern indicates where something or someone exists. 'います' is used for living things (people, animals), while 'あります' is used for inanimate objects.",
            zh: "存在表达。這个句型表示物品或人存在于哪里。「います」用于生物（人、动物），「あります」用于无生物（物品）。"
        },
        connection: {
            ja: "名詞＋は＋場所＋に＋います／あります。生き物には「います」、物には「あります」を使います。",
            en: "Noun + wa + Place + ni + imasu/arimasu. Use 'います' for living things and 'あります' for objects.",
            zh: "名词＋は＋场所＋に＋います／あります。生物用「います」，物品用「あります」。"
        },
        usage: {
            ja: "存在表現。物や人の所在を説明する際に使用します。「います」と「あります」は対象によって使い分けます。",
            en: "Existence expression. Used when explaining the location of objects or people. Choose between 'います' and 'あります' based on the object.",
            zh: "存在表达。用于说明物品或人的所在。根据對象选择使用「います」和「あります」。"
        },
        examples: [
            "猫は部屋にいます。",
            "本は机の上にあります。",
            "田中さんは教室にいます。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 8 }
    },
    {
        id: 20,
        lesson: 2,
        pattern: "[名詞] は [名詞] の [名詞] です",
        meaning: {
            ja: "位置関係。この文型は、物や人の位置関係を表すために使用します。「の」は位置関係を示し、「上、下、中、近く」などの位置詞と共に使われます。",
            en: "Positional relationship. This sentence pattern is used to express the positional relationship of objects or people. 'の' indicates positional relationship and is used together with position words like '上, 下, 中, 近く'.",
            zh: "位置关系。這个句型用于表示物品或人的位置关系。「の」表示位置关系，与「上、下、中、近く」等位置词一起使用。"
        },
        connection: {
            ja: "名詞＋は＋名詞＋の＋位置詞＋に＋います／あります。位置詞の後ろに「に」を置きます。",
            en: "Noun + wa + Noun + no + Position word + ni + imasu/arimasu. Place 'に' after the position word.",
            zh: "名词＋は＋名词＋の＋位置词＋に＋います／あります。在位置词后面放置「に」。"
        },
        usage: {
            ja: "位置関係。物や人がどこにあるか、どのような位置関係にあるかを説明する際に使用します。",
            en: "Positional relationship. Used when explaining where objects or people are or their positional relationship.",
            zh: "位置关系。用于说明物品或人在哪里，或处于什么样的位置关系。"
        },
        examples: [
            "猫はテーブルの下にいます。",
            "本は箱の中にあります。",
            "学校は駅の近くにあります。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 9 }
    },
    {
        id: 21,
        lesson: 2,
        pattern: "[い形容詞] です / くないです",
        meaning: {
            ja: "い形容詞の肯定・否定。これはい形容詞の丁寧形の活用で、「です」は現在肯定、「くないです」は現在否定を表します。い形容詞の語尾「い」を「くない」に変えて否定を作ります。",
            en: "I-adjective affirmative/negative. This is the polite conjugation of i-adjectives, where 'です' indicates present affirmative and 'くないです' indicates present negative. Change the i-adjective ending 'い' to 'くない' to form the negative.",
            zh: "い形容词肯定・否定。這是い形容词的禮貌语活用，「です」表示現在肯定，「くないです」表示現在否定。将い形容词词尾「い」变为「くない」构成否定。"
        },
        connection: {
            ja: "い形容詞＋です／い形容詞（い→くない）＋です。語尾を変化させて活用します。",
            en: "I-adjective + desu / I-adjective (i→kunai) + desu. Conjugate by changing the ending.",
            zh: "い形容词＋です／い形容词（い→くない）＋です。通过变化词尾进行活用。"
        },
        usage: {
            ja: "形容詞。物や人の性質、状態を表す際に使用します。肯定と否定で状況を説明できます。",
            en: "Adjective. Used when expressing the qualities or states of objects or people. Can explain situations with affirmative and negative.",
            zh: "形容词。用于表示物品或人的性质、状态。可以用肯定和否定说明情况。"
        },
        examples: [
            "この部屋は広いです。",
            "この部屋は広くないです。",
            "天気はいいです。",
            "天気はよくないです。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 10 }
    },
    {
        id: 22,
        lesson: 2,
        pattern: "[い形容詞] [名詞]",
        meaning: {
            ja: "名詞修飾。この文型は、い形容詞で名詞を修飾するために使用します。い形容詞はそのままの形で名詞の前に置き、名詞の性質や特徴を表します。",
            en: "Noun modification. This sentence pattern is used to modify nouns with i-adjectives. Place the i-adjective in its original form before the noun to express the noun's qualities or characteristics.",
            zh: "名词修饰。這个句型用于用い形容词修饰名词。い形容词保持原形放在名词前面，表示名词的性质或特征。"
        },
        connection: {
            ja: "い形容詞＋名詞。い形容詞を名詞の前に置きます。",
            en: "I-adjective + Noun. Place the i-adjective before the noun.",
            zh: "い形容词＋名词。将い形容词放在名词前面。"
        },
        usage: {
            ja: "名詞修飾。物や人の性質、特徴を詳しく説明する際に使用します。より具体的な表現が可能になります。",
            en: "Noun modification. Used when explaining the qualities or characteristics of objects or people in detail. Allows for more specific expressions.",
            zh: "名词修饰。用于详细说明物品或人的性质、特征。可以更具体地表达。"
        },
        examples: [
            "新しい本を買いました。",
            "高い車を見ました。",
            "大きい部屋に住んでいます。"
        ],
        videoParams: { classId: 321, chapterIndex: 2, unitIndex: 11 }
    },
    {
        id: 23,
        lesson: 2,
        pattern: "[い形容詞] の",
        meaning: {
            ja: "名詞の代用。この文型は、い形容詞で名詞を代用するために使用します。「の」は名詞を代わりに表し、文脈から理解できる名詞を省略できます。",
            en: "Noun substitution. This sentence pattern is used to substitute nouns with i-adjectives. 'の' represents the noun instead, allowing omission of nouns understood from context.",
            zh: "名词代用。這个句型用于用い形容词代用名词。「の」代替名词，可以省略从语境中理解的名词。"
        },
        connection: {
            ja: "い形容詞＋の。い形容詞の後ろに「の」を置きます。",
            en: "I-adjective + no. Place 'の' after the i-adjective.",
            zh: "い形容词＋の。在い形容词后面放置「の」。"
        },
        usage: {
            ja: "名詞の代用。文脈から明らかな名詞を省略し、い形容詞だけで物を指す際に使用します。会話でよく使われます。",
            en: "Noun substitution. Used when pointing to objects with only i-adjectives by omitting nouns that are clear from context. Commonly used in conversation.",
            zh: "名词代用。用于省略语境中明显的名词，只用い形容词指代物品。在對話中常用。"
        },
        examples: [
            "赤いのが好きです。",
            "大きいのが欲しいです。",
            "新しいのがあります。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 2, 
            unitIndex: 12
        },
        pdfPath: 'pdf/初級1_2-4-3_ 【い形容詞】の_修正.pdf'
    },
    // 第3課：時間・手段・存在・期間
    {
        id: 24,
        lesson: 3,
        pattern: "[名詞] で 行きます / 来ます",
        meaning: {
            ja: "交通手段。この文型は、移動の手段を表すために使用します。「で」は手段や方法を示し、バス、電車、車などの交通手段と共に使われます。",
            en: "Means of transportation. This sentence pattern is used to express the means of movement. 'で' indicates means or method and is used together with transportation means like bus, train, car, etc.",
            zh: "交通手段。這个句型用于表示移动的手段。「で」表示手段或方法，与巴士、电车、汽车等交通手段一起使用。"
        },
        connection: {
            ja: "交通手段＋で＋行きます／来ます。交通手段の後ろに「で」を置きます。",
            en: "Transportation + de + ikimasu/kimasu. Place 'で' after the transportation means.",
            zh: "交通手段＋で＋行きます／来ます。在交通手段后面放置「で」。"
        },
        usage: {
            ja: "手段。移動の方法を説明する際に使用します。どのような交通手段を使って移動したかを表します。",
            en: "Means. Used when explaining the method of movement. Expresses which transportation means was used for movement.",
            zh: "手段。用于说明移动的方法。表示使用了什么交通手段进行移动。"
        },
        examples: [
            "バスで行きます。",
            "電車で来ます。",
            "車で学校へ行きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 1 }
    },
    {
        id: 25,
        lesson: 3,
        pattern: "今、何時ですか / ～時です",
        meaning: {
            ja: "時刻の表現。この文型は、現在の時刻や特定の時刻を表すために使用します。「何時ですか」で時刻を尋ね、「～時です」で時刻を答えます。",
            en: "Time expression. This sentence pattern is used to express the current time or a specific time. Use '何時ですか' to ask the time and '～時です' to answer the time.",
            zh: "时刻表达。這个句型用于表示当前时间或特定时间。用「何時ですか」询问时间，用「～時です」回答时间。"
        },
        connection: {
            ja: "今、何時ですか／～時です。時刻を表す言葉を使います。",
            en: "Ima, nanji desu ka / ~ji desu. Use words expressing time.",
            zh: "今、何時ですか／～時です。使用表示时间的词语。"
        },
        usage: {
            ja: "時間表現。現在の時刻を尋ねたり、予定の時刻を伝えたりする際に使用します。日常会話で頻繁に使われます。",
            en: "Time expression. Used when asking the current time or conveying a scheduled time. Frequently used in daily conversation.",
            zh: "时间表达。用于询问当前时间或传达预定时间。在日常對話中频繁使用。"
        },
        examples: [
            "今、何時ですか。3時15分です。",
            "今、3時です。",
            "会議は5時です。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 2 }
    },
    {
        id: 26,
        lesson: 3,
        pattern: "[名詞] と 動詞",
        meaning: {
            ja: "同行者。この文型は、誰と一緒に行動するかを表すために使用します。「と」は共同行為を示し、一緒に行動する人を指定します。",
            en: "Companion. This sentence pattern is used to express who you are acting together with. 'と' indicates joint action and specifies the person you are acting together with.",
            zh: "同行者。這个句型用于表示和谁一起行动。「と」表示共同行动，指定一起行动的人。"
        },
        connection: {
            ja: "名詞＋と＋動詞。同行者の後ろに「と」を置きます。",
            en: "Noun + to + Verb. Place 'と' after the companion.",
            zh: "名词＋と＋动词。在同行者后面放置「と」。"
        },
        usage: {
            ja: "同行者。誰と一緒に行動するかを説明する際に使用します。友人、家族、同僚などとの行動を表します。",
            en: "Companion. Used when explaining who you are acting together with. Expresses actions with friends, family, colleagues, etc.",
            zh: "同行者。用于说明和谁一起行动。表示与朋友、家人、同事等的行动。"
        },
        examples: [
            "友達と行きます。",
            "田中さんと来ます。",
            "家族と買い物に行きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 3 }
    },
    {
        id: 27,
        lesson: 3,
        pattern: "[場所] に [名詞] が います / あります",
        meaning: {
            ja: "所在。この文型は、特定の場所に何がいるか、何があるかを表します。「が」は存在を示し、「います」は生き物、「あります」は無生物に使用します。",
            en: "Location. This sentence pattern indicates what or who exists in a specific place. 'が' indicates existence, 'います' is used for living things, and 'あります' is used for inanimate objects.",
            zh: "所在。這个句型表示特定地点有什么人或什么物品。「が」表示存在，「います」用于生物，「あります」用于无生物。"
        },
        connection: {
            ja: "場所＋に＋名詞＋が＋います／あります。場所の後ろに「に」、主語の後ろに「が」を置きます。",
            en: "Place + ni + Noun + ga + imasu/arimasu. Place 'に' after place and 'が' after subject.",
            zh: "地点＋に＋名词＋が＋います／あります。在地点后面放置「に」，在主语后面放置「が」。"
        },
        usage: {
            ja: "存在表現。特定の場所に何が存在するかを説明する際に使用します。「います」と「あります」は対象によって使い分けます。",
            en: "Existence expression. Used when explaining what exists in a specific place. Choose between 'います' and 'あります' based on the object.",
            zh: "存在表达。用于说明特定地点存在什么。根据對象选择使用「います」和「あります」。"
        },
        examples: [
            "部屋に猫がいます。とても可愛いです。",
            "庭に花があります。とてもきれいです。",
            "教室に学生がいます。勉強しています。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 4 }
    },
    {
        id: 28,
        lesson: 3,
        pattern: "[名詞] の [名詞]",
        meaning: {
            ja: "所属・詳細。この文型は、名詞の所属関係や詳細情報を表すために使用します。「の」は所有や所属、関係性を示し、最初の名詞が2番目の名詞とどのような関係にあるかを表します。",
            en: "Affiliation/Details. This sentence pattern is used to express the affiliation or detailed information of nouns. 'の' indicates ownership, affiliation, or relationship, expressing how the first noun relates to the second noun.",
            zh: "所属・详细。這个句型用于表示名词的所属关系或详细信息。「の」表示所有、所属或关系，表示第一个名词与第二个名词的关系。"
        },
        connection: {
            ja: "名詞＋の＋名詞。2つの名詞の間に「の」を置きます。",
            en: "Noun + no + Noun. Place 'の' between the two nouns.",
            zh: "名词＋の＋名词。在两个名词之间放置「の」。"
        },
        usage: {
            ja: "所属・詳細。組織、人物、物の所属関係や詳細を説明する際に使用します。会社、学校、家族などの関係を表します。",
            en: "Affiliation/Details. Used when explaining the affiliation or details of organizations, people, or objects. Expresses relationships such as companies, schools, families, etc.",
            zh: "所属・详细。用于说明组织、人物、物品的所属关系或详细信息。表示公司、学校、家庭等关系。"
        },
        examples: [
            "日本の会社で働いています。とても良い会社です。",
            "田中さんの本を借りました。とても面白いです。",
            "学校の先生です。日本語を教えています。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 5 }
    },
    {
        id: 29,
        lesson: 3,
        pattern: "[時間] に 動詞",
        meaning: {
            ja: "時間の表現。この文型は、特定の時間に行動することを表すために使用します。「に」は時間を指定し、動詞でその時間に行う行動を表します。",
            en: "Time expression. This sentence pattern is used to express performing an action at a specific time. 'に' specifies the time, and the verb expresses the action performed at that time.",
            zh: "时间表达。這个句型用于表示在特定时间进行行动。「に」指定时间，动词表示在该时间进行的行动。"
        },
        connection: {
            ja: "時間＋に＋動詞。時間の後ろに「に」を置きます。",
            en: "Time + ni + Verb. Place 'に' after the time.",
            zh: "时间＋に＋动词。在时间后面放置「に」。"
        },
        usage: {
            ja: "時間表現。特定の時間に行う予定や習慣的な行動を表す際に使用します。スケジュールや日常のルーチンを説明できます。",
            en: "Time expression. Used when expressing scheduled actions or habitual actions performed at specific times. Can explain schedules or daily routines.",
            zh: "时间表达。用于表示在特定时间进行的预定行动或习惯性行动。可以说明日程或日常惯例。"
        },
        examples: [
            "7時に起きます。",
            "12時に食べます。",
            "10時に寝ます。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 6 }
    },
    {
        id: 30,
        lesson: 3,
        pattern: "[場所] から [場所] まで [時間/金額] かかります",
        meaning: {
            ja: "移動にかかる時間・金額。この文型は、ある場所から別の場所まで移動するのにかかる時間や金額を表すために使用します。「から」は起点、「まで」は終点、「かかります」は所要を表します。",
            en: "Time/cost required for movement. This sentence pattern is used to express the time or cost required to move from one place to another. 'から' indicates the starting point, 'まで' indicates the destination, and 'かかります' expresses the requirement.",
            zh: "移动所需的时间・金额。這个句型用于表示从一个地点移动到另一个地点所需的时间或金额。「から」表示起点，「まで」表示终点，「かかります」表示所需。"
        },
        connection: {
            ja: "場所＋から＋場所＋まで＋時間／金額＋かかります。起点と終点を指定します。",
            en: "Place + kara + Place + made + Time/Cost + kakarimasu. Specify the starting point and destination.",
            zh: "地点＋から＋地点＋まで＋时间／金额＋かかります。指定起点和终点。"
        },
        usage: {
            ja: "移動表現。移動にかかる時間や金額を説明する際に使用します。旅行や通勤の計画に役立ちます。",
            en: "Movement expression. Used when explaining the time or cost required for movement. Useful for planning trips or commutes.",
            zh: "移动表达。用于说明移动所需的时间或金额。對旅行或通勤计划很有帮助。"
        },
        examples: [
            "東京から大阪まで2時間かかります。",
            "家から駅まで30分かかります。",
            "東京から京都まで5000円かかります。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 7 },
        pdfPath: 'pdf/初級1_4-1-2【時間】から【時間】まで_0707★（確認待ち）.pdf'
    },
    {
        id: 31,
        lesson: 3,
        pattern: "[場所] から [場所] まで 動詞",
        meaning: {
            ja: "移動の範囲。この文型は、ある場所から別の場所まで移動することを表すために使用します。「から」は起点、「まで」は終点を示し、移動の範囲を表します。",
            en: "Range of movement. This sentence pattern is used to express moving from one place to another. 'から' indicates the starting point, 'まで' indicates the destination, expressing the range of movement.",
            zh: "移动范围。這个句型用于表示从一个地点移动到另一个地点。「から」表示起点，「まで」表示终点，表示移动范围。"
        },
        connection: {
            ja: "場所＋から＋場所＋まで＋動詞。起点と終点を指定します。",
            en: "Place + kara + Place + made + Verb. Specify the starting point and destination.",
            zh: "地点＋から＋地点＋まで＋动词。指定起点和终点。"
        },
        usage: {
            ja: "移動表現。移動の範囲やルートを説明する際に使用します。旅行計画や移動の説明に便利です。",
            en: "Movement expression. Used when explaining the range or route of movement. Convenient for travel planning or explaining movement.",
            zh: "移动表达。用于说明移动范围或路线。對旅行计划或移动说明很方便。"
        },
        examples: [
            "東京から大阪まで行きます。",
            "家から駅まで歩きます。",
            "日本から中国まで飛びます。"
        ],
        videoParams: { classId: 321, chapterIndex: 3, unitIndex: 8 }
    },
    // 第4課：動作の対象と主体
    {
        id: 32,
        lesson: 4,
        pattern: "[名詞] を 動詞",
        meaning: {
            ja: "目的語。この文型は、動作の対象を表すために使用します。「を」は目的語を示す助詞で、動詞の前に置かれる名詞が動作の対象であることを表します。",
            en: "Object. This sentence pattern is used to express the object of an action. 'を' is the particle indicating the object, expressing that the noun placed before the verb is the object of the action.",
            zh: "宾语。這个句型用于表示动作的對象。「を」是表示宾语的助词，表示放在动词前面的名词是动作的對象。"
        },
        connection: {
            ja: "名詞＋を＋動詞。目的語の後ろに「を」を置きます。",
            en: "Noun + o + Verb. Place 'を' after the object.",
            zh: "名词＋を＋动词。在宾语后面放置「を」。"
        },
        usage: {
            ja: "格助詞（を）。動作の対象を指定する際に使用します。食べる、飲む、読む、見るなどの動詞と共に使われます。",
            en: "Particle (を). Used when specifying the object of an action. Used together with verbs like eat, drink, read, watch, etc.",
            zh: "格助词（を）。用于指定动作的對象。与吃、喝、读、看等动词一起使用。"
        },
        examples: [
            "本を読みます。",
            "ご飯を食べます。",
            "日本語を勉強します。"
        ],
        videoParams: { classId: 321, chapterIndex: 4, unitIndex: 1 }
    },
    {
        id: 33,
        lesson: 4,
        pattern: "[時間] から [時間] まで",
        meaning: {
            ja: "期間の表現。この文型は、ある時間から別の時間までの期間を表すために使用します。「から」は開始時、「まで」は終了時を示し、期間の範囲を表します。",
            en: "Period expression. This sentence pattern is used to express the period from one time to another. 'から' indicates the start time, 'まで' indicates the end time, expressing the range of the period.",
            zh: "期间表达。這个句型用于表示从一个时间到另一个时间的期间。「から」表示开始时间，「まで」表示结束时间，表示期间范围。"
        },
        connection: {
            ja: "時間＋から＋時間＋まで。開始時と終了時を指定します。",
            en: "Time + kara + Time + made. Specify the start time and end time.",
            zh: "时间＋から＋时间＋まで。指定开始时间和结束时间。"
        },
        usage: {
            ja: "格助詞（から〜まで）。期間や範囲を指定する際に使用します。勤務時間、学校の時間、習慣的な行動などを表します。",
            en: "Particle (から〜まで). Used when specifying periods or ranges. Expresses work hours, school hours, habitual actions, etc.",
            zh: "格助词（から〜まで）。用于指定期间或范围。表示工作时间、上学时间、习惯性行动等。"
        },
        examples: [
            "9時から5時まで働きます。",
            "月曜日から金曜日まで学校に行きます。",
            "朝から夜まで勉強します。"
        ],
        videoParams: { classId: 321, chapterIndex: 4, unitIndex: 2 }
    },
    {
        id: 34,
        lesson: 4,
        pattern: "何をしますか",
        meaning: {
            ja: "動作の質問。この文型は、何をするかを尋ねるために使用します。「何」は不定の対象を示し、「を」で目的語を表し、「しますか」で丁寧に尋ねます。",
            en: "Question about action. This sentence pattern is used to ask what someone will do. '何' indicates an indefinite object, 'を' expresses the object, and 'しますか' asks politely.",
            zh: "动作提问。這个句型用于询问要做什么。「何」表示不确定的對象，「を」表示宾语，「しますか」禮貌地询问。"
        },
        connection: {
            ja: "何＋を＋しますか。不定の対象を尋ねます。",
            en: "Nani + o + shimasu ka. Ask about an indefinite object.",
            zh: "何＋を＋しますか。询问不确定的對象。"
        },
        usage: {
            ja: "疑問文。予定や行動について尋ねる際に使用します。相手の予定を知りたい時に便利です。",
            en: "Question. Used when asking about plans or actions. Convenient when wanting to know someone's plans.",
            zh: "疑问句。用于询问预定或行动。想要了解對方预定的时候很方便。"
        },
        examples: [
            "日曜日に何をしますか。",
            "今日何をしますか。",
            "明日何をしますか。"
        ],
        videoParams: { classId: 321, chapterIndex: 4, unitIndex: 3 }
    },
    {
        id: 35,
        lesson: 4,
        pattern: "誰が 動詞ますか",
        meaning: {
            ja: "主体の特定。この文型は、誰がその動作を行うかを尋ねるために使用します。「誰」は不定の主体を示し、「が」は主語を表し、「ますか」で丁寧に尋ねます。",
            en: "Identifying the subject. This sentence pattern is used to ask who performs the action. '誰' indicates an indefinite subject, 'が' expresses the subject, and 'ますか' asks politely.",
            zh: "主体特定。這个句型用于询问谁进行该动作。「誰」表示不确定的主体，「が」表示主语，「ますか」禮貌地询问。"
        },
        connection: {
            ja: "誰＋が＋動詞ますか。不定の主体を尋ねます。",
            en: "Dare + ga + Verb masu ka. Ask about an indefinite subject.",
            zh: "誰＋が＋动词ますか。询问不确定的主体。"
        },
        usage: {
            ja: "格助詞（が）。動作の主体を特定する際に使用します。誰がその行動をしたかを知りたい時に使われます。",
            en: "Particle (が). Used when identifying the subject of an action. Used when wanting to know who performed the action.",
            zh: "格助词（が）。用于确定动作的主体。想要知道谁进行了该行动时使用。"
        },
        examples: [
            "誰が来ますか。",
            "誰が食べましたか。",
            "誰が日本語を勉強しますか。"
        ],
        videoParams: { classId: 321, chapterIndex: 4, unitIndex: 4 }
    },
    // 第5課：提案・目的・希望
    {
        id: 36,
        lesson: 5,
        pattern: "～ませんか / ～ましょう",
        meaning: {
            ja: "勧誘・提案。この文型は、相手に何かを提案したり、一緒に行動することを勧めたりするために使用します。「ませんか」は丁寧な提案、「ましょう」は積極的な提案を表します。",
            en: "Invitation/Proposal. This sentence pattern is used to propose something to someone or suggest doing something together. 'ませんか' expresses a polite proposal, while 'ましょう' expresses an active proposal.",
            zh: "邀请・提议。這个句型用于向對方提议某事，或建议一起行动。「ませんか」表示禮貌的提议，「ましょう」表示积极的提议。"
        },
        connection: {
            ja: "動詞ます形＋ませんか／ましょう。動詞のます形に活用語尾を付けます。",
            en: "Verb masu form + masen ka/mashou. Attach conjugation endings to the verb masu form.",
            zh: "动词ます形＋ませんか／ましょう。在动词ます形上附加活用词尾。"
        },
        usage: {
            ja: "勧誘・提案。相手に何かを提案したり、一緒に行動することを勧めたりする際に使用します。友人や同僚との会話でよく使われます。",
            en: "Invitation/Proposal. Used when proposing something to someone or suggesting doing something together. Commonly used in conversations with friends or colleagues.",
            zh: "邀请・提议。用于向對方提议某事或建议一起行动。在与朋友或同事的對話中常用。"
        },
        examples: [
            "映画を見ませんか。",
            "一緒に食べましょう。",
            "公園へ行きませんか。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 5, 
            unitIndex: 1
        },
    },
    {
        id: 37,
        lesson: 5,
        pattern: "[動詞ます形] に 行きます / 来ます",
        meaning: {
            ja: "目的。この文型は、ある目的のために移動することを表すために使用します。「に」は目的を示し、動詞のます形で目的の行動を表します。",
            en: "Purpose. This sentence pattern is used to express moving for a specific purpose. 'に' indicates the purpose, and the verb masu form expresses the purposeful action.",
            zh: "目的。這个句型用于表示为了某个目的而移动。「に」表示目的，动词ます形表示目的行动。"
        },
        connection: {
            ja: "動詞ます形＋に＋行きます／来ます。目的の動詞の後ろに「に」を置きます。",
            en: "Verb masu form + ni + ikimasu/kimasu. Place 'に' after the purpose verb.",
            zh: "动词ます形＋に＋行きます／来ます。在目的动词后面放置「に」。"
        },
        usage: {
            ja: "目的。移動の目的を説明する際に使用します。何のためにどこへ行くかを表します。",
            en: "Purpose. Used when explaining the purpose of movement. Expresses where you are going and for what purpose.",
            zh: "目的。用于说明移动的目的。表示为了什么去哪里。"
        },
        examples: [
            "映画を見に行きます。",
            "買い物に来ます。",
            "勉強しに行きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 5, unitIndex: 2 }
    },
    {
        id: 38,
        lesson: 5,
        pattern: "なに / どこ / だれ / いつ か",
        meaning: {
            ja: "不確定事項。この文型は、不特定の何か、どこか、誰か、いつかを表すために使用します。「か」は不確定を示し、具体的に指定しないことを表します。",
            en: "Indefinite items. This sentence pattern is used to express something, somewhere, someone, or sometime indefinite. 'か' indicates indefiniteness, expressing that something is not specifically specified.",
            zh: "不确定事项。這个句型用于表示不确定的某物、某地、某人、某时。「か」表示不确定，表示没有具体指定。"
        },
        connection: {
            ja: "何／どこ／誰／いつ＋か。疑問詞の後ろに「か」を置きます。",
            en: "Nani/Doko/Dare/Itsuka + ka. Place 'か' after the interrogative word.",
            zh: "何／どこ／谁／いつ＋か。在疑问词后面放置「か」。"
        },
        usage: {
            ja: "不確定事項。具体的に指定しない不特定の事項を表す際に使用します。柔らかな表現として使われます。",
            en: "Indefinite items. Used when expressing indefinite items that are not specifically specified. Used as a soft expression.",
            zh: "不确定事项。用于表示没有具体指定的不确定事项。作为柔和的表达使用。"
        },
        examples: [
            "何か食べますか。",
            "どこか行きましたか。",
            "誰か来ましたか。",
            "いつか行きましょう。"
        ],
        videoParams: { classId: 321, chapterIndex: 5, unitIndex: 3 }
    },
    {
        id: 39,
        lesson: 5,
        pattern: "[名詞] に します",
        meaning: {
            ja: "決定・選択。この文型は、何かを決定したり選択したりするために使用します。「に」は決定や選択を示し、「します」は決定の行動を表します。",
            en: "Decision/Selection. This sentence pattern is used to decide or choose something. 'に' indicates decision or selection, and 'します' expresses the action of deciding.",
            zh: "决定・选择。這个句型用于决定或选择某事。「に」表示决定或选择，「します」表示决定的行动。"
        },
        connection: {
            ja: "名詞＋に＋します。選択する名詞の後ろに「に」を置きます。",
            en: "Noun + ni + shimasu. Place 'に' after the noun being chosen.",
            zh: "名词＋に＋します。在要选择的名词后面放置「に」。"
        },
        usage: {
            ja: "決定。注文や選択を決める際に使用します。レストランでの注文や、何かを選ぶ時に使われます。",
            en: "Decision. Used when deciding on orders or selections. Used when ordering at restaurants or choosing something.",
            zh: "决定。用于决定订单或选择。在餐厅点餐或选择某物时使用。"
        },
        examples: [
            "これにします。",
            "コーヒーにします。",
            "水にします。"
        ],
        videoParams: { classId: 321, chapterIndex: 5, unitIndex: 4 }
    },
    {
        id: 40,
        lesson: 5,
        pattern: "[場所] で 動詞",
        meaning: {
            ja: "動作の場所。この文型は、動作を行う場所を表すために使用します。「で」は動作の場所を示し、どこでその動作を行うかを表します。",
            en: "Place of action. This sentence pattern is used to express where an action is performed. 'で' indicates the place of action, expressing where the action is performed.",
            zh: "动作地点。這个句型用于表示进行动作的地点。「で」表示动作地点，表示在哪里进行该动作。"
        },
        connection: {
            ja: "場所＋で＋動詞。場所の後ろに「で」を置きます。",
            en: "Place + de + Verb. Place 'で' after the place.",
            zh: "地点＋で＋动词。在地点后面放置「で」。"
        },
        usage: {
            ja: "場所表現。動作を行う場所を説明する際に使用します。どこで何をするかを表します。",
            en: "Place expression. Used when explaining where an action is performed. Expresses where and what is done.",
            zh: "地点表达。用于说明进行动作的地点。表示在哪里做什么。"
        },
        examples: [
            "公園で走ります。",
            "教室で勉強します。",
            "家で寝ます。"
        ],
        videoParams: { classId: 321, chapterIndex: 5, unitIndex: 5 }
    },
    {
        id: 41,
        lesson: 5,
        pattern: "[名詞] が ほしいです",
        meaning: "欲しいもの",
        connection: "名詞",
        usage: "希望",
        examples: [
            "新しい本がほしいです。",
            "水がほしいです。",
            "友達がほしいです。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 5, 
            unitIndex: 6
        },
    },
    {
        id: 42,
        lesson: 5,
        pattern: "[動詞ます形] たいです",
        meaning: "したいこと",
        connection: "動詞ます形",
        usage: "希望",
        examples: [
            "日本に行きたいです。",
            "水が飲みたいです。",
            "勉強したいです。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 5, 
            unitIndex: 7
        },
    },
    {
        id: 43,
        lesson: 5,
        pattern: "でも",
        meaning: "例示",
        connection: "名詞",
        usage: "例示",
        examples: [
            "コーヒーでも飲みませんか。",
            "映画でも見ましょう。",
            "公園でも行きませんか。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 5, 
            unitIndex: 8
        },
    },
    // 第6課：形容詞の活用・理由・否定
    {
        id: 44,
        lesson: 6,
        pattern: "[名詞] は [な形容詞] ですか",
        meaning: {
            ja: "な形容詞の疑問文。この文型は、名詞がな形容詞で表される性質を持っているかどうかを尋ねるために使用します。な形容詞は「元気、静か、上手」などで、名詞の状態を表します。",
            en: "Na-adjective question. This sentence pattern is used to ask whether a noun has the quality expressed by a na-adjective. Na-adjectives like '元気、静か、上手' express the state of a noun.",
            zh: "な形容词疑问句。這个句型用于询问名词是否具有な形容词表示的性质。な形容词如「元気、静か、上手」表示名词的状态。"
        },
        connection: {
            ja: "名詞＋は＋な形容詞＋ですか。な形容詞の後ろに「ですか」を置きます。",
            en: "Noun + wa + Na-adjective + desu ka. Place 'ですか' after the na-adjective.",
            zh: "名词＋は＋な形容词＋ですか。在な形容词后面放置「ですか」。"
        },
        usage: {
            ja: "形容詞。人の状態や物の性質について尋ねる際に使用します。丁寧な質問の形です。",
            en: "Adjective. Used when asking about the state of a person or the quality of an object. A polite form of questioning.",
            zh: "形容词。用于询问人的状态或物品的性质。是禮貌的提问形式。"
        },
        examples: [
            "田中さんは元気ですか。",
            "この部屋は静かですか。",
            "日本語は上手ですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 1 }
    },
    {
        id: 45,
        lesson: 6,
        pattern: "どんな [名詞] ですか",
        meaning: {
            ja: "性質の質問。この文型は、物や人の性質や特徴について尋ねるために使用します。「どんな」は「どのような」の意味で、詳細な情報を求めます。",
            en: "Question about qualities. This sentence pattern is used to ask about the qualities or characteristics of objects or people. 'どんな' means 'what kind of' and seeks detailed information.",
            zh: "性质提问。這个句型用于询问物品或人的性质或特征。「どんな」意思是「什么样的」，寻求详细信息。"
        },
        connection: {
            ja: "どんな＋名詞＋ですか。名詞の前に「どんな」を置きます。",
            en: "Donna + Noun + desu ka. Place 'どんな' before the noun.",
            zh: "どんな＋名词＋ですか。在名词前面放置「どんな」。"
        },
        usage: {
            ja: "疑問文。物や人の特徴について詳しく尋ねる際に使用します。選択や説明を求める時に便利です。",
            en: "Question. Used when asking in detail about the characteristics of objects or people. Convenient when seeking choices or explanations.",
            zh: "疑问句。用于详细询问物品或人的特征。在寻求选择或说明时很方便。"
        },
        examples: [
            "どんな本が好きですか。",
            "どんな人が来ましたか。",
            "どんな部屋ですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 2 }
    },
    {
        id: 46,
        lesson: 6,
        pattern: "[行事] が あります",
        meaning: {
            ja: "行事の存在。この文型は、予定された行事やイベントがあることを表すために使用します。「が」は存在を示し、「あります」は予定や行事の的存在を表します。",
            en: "Existence of events. This sentence pattern is used to express that scheduled events or activities exist. 'が' indicates existence, and 'あります' expresses the existence of plans or events.",
            zh: "活动的存在。這个句型用于表示有预定的活动或事件。「が」表示存在，「あります」表示预定或活动的存在。"
        },
        connection: {
            ja: "行事＋が＋あります。行事の後ろに「が」を置きます。",
            en: "Event + ga + arimasu. Place 'が' after the event.",
            zh: "活动＋が＋あります。在活动后面放置「が」。"
        },
        usage: {
            ja: "存在表現。予定や行事について説明する際に使用します。スケジュールの確認や予定の共有に使われます。",
            en: "Existence expression. Used when explaining plans or events. Used for confirming schedules or sharing plans.",
            zh: "存在表达。用于说明预定或活动。用于确认日程或共享预定。"
        },
        examples: [
            "明日パーティーがあります。",
            "来週試験があります。",
            "今日会議があります。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 3 }
    },
    {
        id: 47,
        lesson: 6,
        pattern: "[い形容詞] かったです / くなかったです",
        meaning: {
            ja: "い形容詞の過去。これはい形容詞の過去形の活用で、「かったです」は過去肯定、「くなかったです」は過去否定を表します。い形容詞の語尾「い」を「かった」や「くなかった」に変えます。",
            en: "Past tense of i-adjectives. This is the past tense conjugation of i-adjectives, where 'かったです' indicates past affirmative and 'くなかったです' indicates past negative. Change the i-adjective ending 'い' to 'かった' or 'くなかった'.",
            zh: "い形容词的过去时。這是い形容词的过去时活用，「かったです」表示过去肯定，「くなかったです」表示过去否定。将い形容词的词尾「い」变为「かった」或「くなかった」。"
        },
        connection: {
            ja: "い形容詞（い→かった／い→くなかった）＋です。語尾を変化させて活用します。",
            en: "I-adjective (i→katta/i→kunakatta) + desu. Conjugate by changing the ending.",
            zh: "い形容词（い→かった／い→くなかった）＋です。通过变化词尾进行活用。"
        },
        usage: {
            ja: "形容詞。過去の状態や性質を表す際に使用します。天気、気分、状況などの過去を説明できます。",
            en: "Adjective. Used when expressing past states or qualities. Can explain past weather, feelings, situations, etc.",
            zh: "形容词。用于表示过去的状态或性质。可以说明过去的天气、心情、状况等。"
        },
        examples: [
            "昨日は暑かったです。",
            "昨日は暑くなかったです。",
            "天気はよかったです。",
            "天気はよくなかったです。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 4 }
    },
    {
        id: 48,
        lesson: 6,
        pattern: "[な形容詞] でした / じゃありませんでした",
        meaning: {
            ja: "な形容詞の過去。これはな形容詞の過去形の活用で、「でした」は過去肯定、「じゃありませんでした」は過去否定を表します。な形容詞の「だ」を「でした」や「じゃありませんでした」に変えます。",
            en: "Past tense of na-adjectives. This is the past tense conjugation of na-adjectives, where 'でした' indicates past affirmative and 'じゃありませんでした' indicates past negative. Change the na-adjective 'だ' to 'でした' or 'じゃありませんでした'.",
            zh: "な形容词的过去时。這是な形容词的过去时活用，「でした」表示过去肯定，「じゃありませんでした」表示过去否定。将な形容词的「だ」变为「でした」或「じゃありませんでした」。"
        },
        connection: {
            ja: "な形容詞（だ→でした／だ→じゃありませんでした）。語尾を変化させて活用します。",
            en: "Na-adjective (da→deshita/da→ja arimasen deshita). Conjugate by changing the ending.",
            zh: "な形容词（だ→でした／だ→じゃありませんでした）。通过变化词尾进行活用。"
        },
        usage: {
            ja: "形容詞。過去の状態や性質を表す際に使用します。人の状態や物の性質の過去を説明できます。",
            en: "Adjective. Used when expressing past states or qualities. Can explain past states of people or qualities of objects.",
            zh: "形容词。用于表示过去的状态或性质。可以说明人的状态或物品性质的过去。"
        },
        examples: [
            "昨日は元気でした。",
            "昨日は元気じゃありませんでした。",
            "部屋は静かでした。",
            "部屋は静かじゃありませんでした。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 5 }
    },
    {
        id: 49,
        lesson: 6,
        pattern: "名詞 でした / じゃありませんでした",
        meaning: {
            ja: "名詞の過去。これは名詞の過去形の活用で、「でした」は過去肯定、「じゃありませんでした」は過去否定を表します。「です」を「でした」や「じゃありませんでした」に変えます。",
            en: "Past tense of nouns. This is the past tense conjugation of nouns, where 'でした' indicates past affirmative and 'じゃありませんでした' indicates past negative. Change 'です' to 'でした' or 'じゃありませんでした'.",
            zh: "名词的过去时。這是名词的过去时活用，「でした」表示过去肯定，「じゃありませんでした」表示过去否定。将「です」变为「でした」或「じゃありませんでした」。"
        },
        connection: {
            ja: "名詞＋でした／じゃありませんでした。「です」を過去形に変えます。",
            en: "Noun + deshita/ja arimasen deshita. Change 'です' to past tense.",
            zh: "名词＋でした／じゃありませんでした。将「です」变为过去时。"
        },
        usage: {
            ja: "過去。過去の事実や状態を表す際に使用します。日付、曜日、身分などの過去を説明できます。",
            en: "Past. Used when expressing past facts or states. Can explain past dates, days of the week, status, etc.",
            zh: "过去。用于表示过去的事實或状态。可以说明过去的日期、星期、身份等。"
        },
        examples: [
            "昨日は日曜日でした。",
            "昨日は日曜日じゃありませんでした。",
            "田中さんでした。",
            "田中さんじゃありませんでした。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 6 }
    },
    {
        id: 50,
        lesson: 6,
        pattern: "[名詞] は どうですか / どうでしたか",
        meaning: {
            ja: "状態の質問。この文型は、物や事の状態や感想について尋ねるために使用します。「どう」は「どのように」の意味で、現在は「どうですか」、過去は「どうでしたか」を使います。",
            en: "Question about state. This sentence pattern is used to ask about the state or impression of things or events. 'どう' means 'how', using 'どうですか' for present and 'どうでしたか' for past.",
            zh: "状态提问。這个句型用于询问物品或事情的状态或感想。「どう」意思是「怎样」，現在用「どうですか」，过去用「どうでしたか」。"
        },
        connection: {
            ja: "名詞＋は＋どうですか／どうでしたか。名詞の後に「どうですか」や「どうでしたか」を置きます。",
            en: "Noun + wa + dou desu ka/dou deshita ka. Place 'どうですか' or 'どうでしたか' after the noun.",
            zh: "名词＋は＋どうですか／どうでしたか。在名词后面放置「どうですか」或「どうでしたか」。"
        },
        usage: {
            ja: "質問。物や事の状態、感想、評価について尋ねる際に使用します。経験や感想を聞く時に便利です。",
            en: "Question. Used when asking about the state, impression, or evaluation of things or events. Convenient when asking about experiences or impressions.",
            zh: "提问。用于询问物品或事情的状态、感想、评价。在询问经验或感想时很方便。"
        },
        examples: [
            "日本はどうですか。",
            "昨日の試験はどうでしたか。",
            "この部屋はどうですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 7 },
        pdfPath: 'pdf/初級1_7-2-1_【い形容詞】【な形容詞】【名詞】（普通形・過去）どうだった？.pdf'
    },
    {
        id: 51,
        lesson: 6,
        pattern: "[理由] ですから、～",
        meaning: {
            ja: "理由の表現。この文型は、理由や原因を説明するために使用します。「ですから」は「だから」の丁寧形で、前の文が理由であることを示します。",
            en: "Reason expression. This sentence pattern is used to explain reasons or causes. 'ですから' is the polite form of 'だから', indicating that the preceding sentence is the reason.",
            zh: "理由表达。這个句型用于说明理由或原因。「ですから」是「だから」的禮貌形式，表示前句是理由。"
        },
        connection: {
            ja: "名詞／形容詞＋ですから、～。理由の後に「ですから」を置きます。",
            en: "Noun/Adjective + desukara, ~. Place 'ですから' after the reason.",
            zh: "名词／形容词＋ですから、～。在理由后面放置「ですから」。"
        },
        usage: {
            ja: "理由。行動の理由や原因を説明する際に使用します。丁寧な理由の説明として使われます。",
            en: "Reason. Used when explaining the reason or cause of an action. Used as a polite explanation of reasons.",
            zh: "理由。用于说明行动的理由或原因。作为禮貌的理由说明使用。"
        },
        examples: [
            "病気ですから、学校へ行きません。",
            "忙しいですから、来ません。",
            "雨ですから、行きません。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 8 }
    },
    {
        id: 52,
        lesson: 6,
        pattern: "どうして ～か",
        meaning: {
            ja: "理由の質問。この文型は、行動の理由や原因を尋ねるために使用します。「どうして」は「なぜ」の意味で、丁寧に理由を尋ねます。",
            en: "Question about reason. This sentence pattern is used to ask about the reason or cause of an action. 'どうして' means 'why' and politely asks for the reason.",
            zh: "理由提问。這个句型用于询问行动的理由或原因。「どうして」意思是「为什么」，禮貌地询问理由。"
        },
        connection: {
            ja: "どうして＋～か。文の最初に「どうして」を置きます。",
            en: "Doushite + ~ka. Place 'どうして' at the beginning of the sentence.",
            zh: "どうして＋～か。在句首放置「どうして」。"
        },
        usage: {
            ja: "疑問文。行動の理由や原因を尋ねる際に使用します。相手の事情を知りたい時に使われます。",
            en: "Question. Used when asking about the reason or cause of an action. Used when wanting to know someone's circumstances.",
            zh: "疑问句。用于询问行动的理由或原因。想要了解對方情况时使用。"
        },
        examples: [
            "どうして来ませんか。",
            "どうして食べないんですか。",
            "どうして日本語を勉強しますか。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 9 }
    },
    {
        id: 53,
        lesson: 6,
        pattern: "[疑問詞] も [否定]",
        meaning: {
            ja: "全面否定。この文型は、完全に否定することを表すために使用します。「疑問詞＋も＋否定」の形で、「何も～ない」「誰も～ない」「どこも～ない」のように使います。",
            en: "Complete negation. This sentence pattern is used to express complete negation. In the form 'interrogative + mo + negative', it's used like '何も～ない', '誰も～ない', 'どこも～ない'.",
            zh: "全面否定。這个句型用于表示完全否定。用「疑问词＋も＋否定」的形式，如「何も～ない」「誰も～ない」「どこも～ない」。"
        },
        connection: {
            ja: "疑問詞＋も＋否定。疑問詞の後に「も」を置き、否定文にします。",
            en: "Interrogative + mo + Negative. Place 'も' after the interrogative word and make it negative.",
            zh: "疑问词＋も＋否定。在疑问词后面放置「も」，变成否定句。"
        },
        usage: {
            ja: "否定。完全に否定する際に使用します。「一つもない」「一人もいない」などの強い否定を表します。",
            en: "Negation. Used when expressing complete negation. Expresses strong negation like 'not even one', 'not even a person'.",
            zh: "否定。用于完全否定。表示「一个也没有」「一个人也没有」等强烈的否定。"
        },
        examples: [
            "何も食べません。",
            "誰も来ません。",
            "どこも行きません。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 10 }
    },
    {
        id: 54,
        lesson: 6,
        pattern: "とても / 少し / あまり / 全然",
        meaning: {
            ja: "程度の表現。これらは形容詞や動詞の程度を表す副詞です。「とても」は強い肯定、「少し」は弱い肯定、「あまり」は弱い否定（否定形と共に）、「全然」は強い否定（否定形と共に）を表します。",
            en: "Degree expression. These are adverbs expressing the degree of adjectives or verbs. 'とても' expresses strong affirmative, '少し' expresses weak affirmative, 'あまり' expresses weak negative (with negative form), and '全然' expresses strong negative (with negative form).",
            zh: "程度表达。這些是表示形容词或动词程度的副词。「とても」表示强烈肯定，「少し」表示微弱肯定，「あまり」表示微弱否定（与否定形一起使用），「全然」表示强烈否定（与否定形一起使用）。"
        },
        connection: {
            ja: "とても／少し／あまり／全然＋形容詞／動詞。副詞の後に形容詞や動詞を置きます。",
            en: "Totemo/Sukoshi/Amari/Zenzen + Adjective/Verb. Place adjectives or verbs after the adverb.",
            zh: "とても／少し／あまり／全然＋形容词／动词。在副词后面放置形容词或动词。"
        },
        usage: {
            ja: "程度。形容詞や動詞の程度を詳しく表す際に使用します。感情や状態の強さを表現できます。",
            en: "Degree. Used when expressing the degree of adjectives or adverbs in detail. Can express the strength of feelings or states.",
            zh: "程度。用于详细表示形容词或动词的程度。可以表示感情或状态的强弱。"
        },
        examples: [
            "とても暑いです。",
            "少し暑いです。",
            "あまり暑くないです。",
            "全然暑くないです。"
        ],
        videoParams: { classId: 321, chapterIndex: 6, unitIndex: 11 }
    },
    // 第7課：比較・普通形・動詞活用
    {
        id: 55,
        lesson: 7,
        pattern: "[名詞A] は [名詞B] より ～",
        meaning: {
            ja: "比較。この文型は、二つの物や人を比較するために使用します。「より」は比較の基準を示し、AがBと比べてどのような性質を持っているかを表します。",
            en: "Comparison. This sentence pattern is used to compare two objects or people. 'より' indicates the standard of comparison, expressing how A compares to B in terms of qualities.",
            zh: "比较。這个句型用于比较两个物品或人。「より」表示比较标准，表示A与B相比具有什么样的性质。"
        },
        connection: {
            ja: "名詞A＋は＋名詞B＋より＋形容詞。比較の基準「より」を名詞Bの後に置きます。",
            en: "Noun A + wa + Noun B + yori + Adjective. Place the comparison standard 'より' after Noun B.",
            zh: "名词A＋は＋名词B＋より＋形容词。在名词B后面放置比较标准「より」。"
        },
        usage: {
            ja: "比較。二つの物や人を比較する際に使用します。大きさ、高さ、美味しさなどの性質を比較できます。",
            en: "Comparison. Used when comparing two objects or people. Can compare qualities like size, height, taste, etc.",
            zh: "比较。用于比较两个物品或人。可以比较大小、高度、美味程度等性质。"
        },
        examples: [
            "日本は中国より小さいです。",
            "東京は大阪より大きいです。",
            "今日は昨日より暑いです。"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 1 }
    },
    {
        id: 56,
        lesson: 7,
        pattern: "[名詞A] と [名詞B] と どちらが ～",
        meaning: {
            ja: "比較の質問。この文型は、二つの物や人のどちらが優れているかを尋ねるために使用します。「と」で比較対象を並べ、「どちらが」でどちらかを尋ねます。",
            en: "Comparison question. This sentence pattern is used to ask which of two objects or people is superior. Use 'と' to list the comparison targets and 'どちらが' to ask which one.",
            zh: "比较提问。這个句型用于询问两个物品或人中哪一个更优秀。用「と」列举比较對象，用「どちらが」询问哪一个。"
        },
        connection: {
            ja: "名詞A＋と＋名詞B＋と＋どちらが＋形容詞。比較対象を「と」で接続します。",
            en: "Noun A + to + Noun B + to + dochira ga + Adjective. Connect comparison targets with 'と'.",
            zh: "名词A＋と＋名词B＋と＋どちらが＋形容词。用「と」连接比较對象。"
        },
        usage: {
            ja: "比較。二つの物や人のどちらが優れているかを尋ねる際に使用します。選択や好みを聞く時に便利です。",
            en: "Comparison. Used when asking which of two objects or people is superior. Convenient when asking about choices or preferences.",
            zh: "比较。用于询问两个物品或人中哪一个更优秀。在询问选择或喜好时很方便。"
        },
        examples: [
            "日本と中国とどちらが大きいですか。",
            "コーヒーと紅茶とどちらが好きですか。",
            "東京と大阪とどちらが大きいですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 2 }
    },
    {
        id: 57,
        lesson: 7,
        pattern: "[名詞A] より [名詞B] のほうが ～",
        meaning: {
            ja: "比較の回答。この文型は、比較の質問に答えるために使用します。「～のほうが」は「～の方がより～」の意味で、どちらが優れているかを答えます。",
            en: "Comparison answer. This sentence pattern is used to answer comparison questions. '～のほうが' means '~ is more ~', answering which one is superior.",
            zh: "比较回答。這个句型用于回答比较问题。「～のほうが」意思是「～更～」，回答哪一个更优秀。"
        },
        connection: {
            ja: "名詞A＋より＋名詞B＋のほうが＋形容詞。「のほうが」で優れている方を示します。",
            en: "Noun A + yori + Noun B + no hou ga + Adjective. Use 'のほうが' to indicate the superior one.",
            zh: "名词A＋より＋名词B＋のほうが＋形容词。用「のほうが」表示更优秀的一方。"
        },
        usage: {
            ja: "比較。比較の質問に答える際に使用します。どちらが優れているかを明確に示します。",
            en: "Comparison. Used when answering comparison questions. Clearly indicates which one is superior.",
            zh: "比较。用于回答比较问题。明确表示哪一个更优秀。"
        },
        examples: [
            "中国のほうが大きいです。",
            "紅茶のほうが好きです。",
            "大阪のほうが美味しいです。"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 3 }
    },
    {
        id: 58,
        lesson: 7,
        pattern: "[名詞A] で [名詞B] が 一番 ～",
        meaning: {
            ja: "最上級。この文型は、ある範囲の中で最も優れているものを表すために使用します。「で」は範囲を示し、「一番」は最上級を表します。",
            en: "Superlative. This sentence pattern is used to express the most superior thing within a certain range. 'で' indicates the range, and '一番' expresses the superlative.",
            zh: "最高级。這个句型用于表示某个范围内最优秀的东西。「で」表示范围，「一番」表示最高级。"
        },
        connection: {
            ja: "名詞A（範囲）＋で＋名詞B＋が＋一番＋形容詞。範囲を「で」で示します。",
            en: "Noun A (range) + de + Noun B + ga + ichiban + Adjective. Indicate the range with 'で'.",
            zh: "名词A（范围）＋で＋名词B＋が＋一番＋形容词。用「で」表示范围。"
        },
        usage: {
            ja: "比較。ある範囲の中で最も優れているものを表す際に使用します。場所、グループ、カテゴリーなどの範囲で使われます。",
            en: "Comparison. Used when expressing the most superior thing within a certain range. Used for ranges like places, groups, categories, etc.",
            zh: "比较。用于表示某个范围内最优秀的东西。用于地点、组别、类别等范围。"
        },
        examples: [
            "日本で東京が一番大きいです。",
            "果物でりんごが一番好きです。",
            "季節で春が一番いいです。"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 4 }
    },
    {
        id: 59,
        lesson: 7,
        pattern: "[い形容詞] 普通形・現在",
        meaning: {
            ja: "い形容詞の普通形。これはい形容詞の普通形（辞書形）の活用で、現在肯定は「い形容詞そのもの」、現在否定は「い形容詞（い→くない）」です。",
            en: "Plain form of i-adjectives. This is the plain form (dictionary form) conjugation of i-adjectives, where present affirmative is 'the i-adjective itself' and present negative is 'i-adjective (i→kunai)'.",
            zh: "い形容词的普通形。這是い形容词的普通形（字典形）活用，現在肯定是「い形容词本身」，現在否定是「い形容词（い→くない）」。"
        },
        connection: {
            ja: "い形容詞／い形容詞（い→くない）。語尾を変化させて活用します。",
            en: "I-adjective / I-adjective (i→kunai). Conjugate by changing the ending.",
            zh: "い形容词／い形容词（い→くない）。通过变化词尾进行活用。"
        },
        usage: {
            ja: "普通形。丁寧でない表現や、文の中で使う際に使用します。友人との会話や、文の一部として使われます。",
            en: "Plain form. Used in non-polite expressions or when used within sentences. Used in conversations with friends or as part of a sentence.",
            zh: "普通形。用于非禮貌表达或在句子中使用。在与朋友對話或作为句子一部分时使用。"
        },
        examples: [
            "暑い／暑くない",
            "大きい／大きくない",
            "いい／よくない"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 5 }
    },
    {
        id: 60,
        lesson: 7,
        pattern: "[な形容詞] 普通形・現在",
        meaning: {
            ja: "な形容詞の普通形。これはな形容詞の普通形の活用で、現在肯定は「な形容詞＋だ」、現在否定は「な形容詞＋じゃない」です。",
            en: "Plain form of na-adjectives. This is the plain form conjugation of na-adjectives, where present affirmative is 'na-adjective + だ' and present negative is 'na-adjective + じゃない'.",
            zh: "な形容词的普通形。這是な形容词的普通形活用，現在肯定是「な形容词＋だ」，現在否定是「な形容词＋じゃない」。"
        },
        connection: {
            ja: "な形容詞＋だ／な形容詞＋じゃない。語尾を変化させて活用します。",
            en: "Na-adjective + da / Na-adjective + ja nai. Conjugate by changing the ending.",
            zh: "な形容词＋だ／な形容词＋じゃない。通过变化词尾进行活用。"
        },
        usage: {
            ja: "普通形。丁寧でない表現や、文の中で使う際に使用します。友人との会話や、文の一部として使われます。",
            en: "Plain form. Used in non-polite expressions or when used within sentences. Used in conversations with friends or as part of a sentence.",
            zh: "普通形。用于非禮貌表达或在句子中使用。在与朋友對話或作为句子一部分时使用。"
        },
        examples: [
            "元気だ／元気じゃない",
            "静かだ／静かじゃない",
            "上手だ／上手じゃない"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 6 }
    },
    {
        id: 61,
        lesson: 7,
        pattern: "[名詞] 普通形・現在",
        meaning: {
            ja: "名詞の普通形。これは名詞の普通形の活用で、現在肯定は「名詞＋だ」、現在否定は「名詞＋じゃない」です。",
            en: "Plain form of nouns. This is the plain form conjugation of nouns, where present affirmative is 'noun + だ' and present negative is 'noun + じゃない'.",
            zh: "名词的普通形。這是名词的普通形活用，現在肯定是「名词＋だ」，現在否定是「名词＋じゃない」。"
        },
        connection: {
            ja: "名詞＋だ／名詞＋じゃない。語尾を変化させて活用します。",
            en: "Noun + da / Noun + ja nai. Conjugate by changing the ending.",
            zh: "名词＋だ／名词＋じゃない。通过变化词尾进行活用。"
        },
        usage: {
            ja: "普通形。丁寧でない表現や、文の中で使う際に使用します。友人との会話や、文の一部として使われます。",
            en: "Plain form. Used in non-polite expressions or when used within sentences. Used in conversations with friends or as part of a sentence.",
            zh: "普通形。用于非禮貌表达或在句子中使用。在与朋友對話或作为句子一部分时使用。"
        },
        examples: [
            "学生だ／学生じゃない",
            "日曜日だ／日曜日じゃない",
            "田中さんだ／田中さんじゃない"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 7 }
    },
    {
        id: 62,
        lesson: 7,
        pattern: "[名詞] は どう？",
        meaning: {
            ja: "カジュアルな質問。この文型は、物や事の状態や感想についてカジュアルに尋ねるために使用します。「どう」は「どのように」の意味で、「どうですか」のカジュアル形です。",
            en: "Casual question. This sentence pattern is used to casually ask about the state or impression of things or events. 'どう' means 'how', and this is the casual form of 'どうですか'.",
            zh: "随意提问。這个句型用于随意询问物品或事情的状态或感想。「どう」意思是「怎样」，這是「どうですか」的随意形式。"
        },
        connection: {
            ja: "名詞＋は＋どう？。名詞の後に「どう？」を置きます。",
            en: "Noun + wa + dou?. Place 'どう?' after the noun.",
            zh: "名词＋は＋どう？。在名词后面放置「どう？」。"
        },
        usage: {
            ja: "質問。友人や親しい人との会話で、物や事の状態や感想を尋ねる際に使用します。",
            en: "Question. Used when asking about the state or impression of things or events in conversations with friends or close acquaintances.",
            zh: "提问。在与朋友或亲近的人對話时，用于询问物品或事情的状态或感想。"
        },
        examples: [
            "日本はどう？",
            "田中さんはどう？",
            "この部屋はどう？"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 8 }
    },
    {
        id: 63,
        lesson: 7,
        pattern: "動詞辞書形（作り方）",
        meaning: {
            ja: "動詞の辞書形。これは動詞の基本形で、辞書に載っている形です。「ます」を取り除いて、グループ別に活用語尾を変えます。",
            en: "Dictionary form of verbs. This is the basic form of verbs, the form found in dictionaries. Remove 'ます' and change the conjugation ending according to the verb group.",
            zh: "动词的字典形。這是动词的基本形，即字典中收录的形式。去掉「ます」，根据动词组别变化活用词尾。"
        },
        connection: {
            ja: "動詞ます形→動詞辞書形。「ます」を取り除き、語尾を変化させます。",
            en: "Verb masu form → Dictionary form. Remove 'ます' and change the ending.",
            zh: "动词ます形→字典形。去掉「ます」，变化词尾。"
        },
        usage: {
            ja: "動詞活用。動詞の基本形として、辞書形や文の中で使う際に使用します。",
            en: "Verb conjugation. Used as the basic form of verbs, in dictionary forms or when used within sentences.",
            zh: "动词活用。作为动词的基本形，在字典形或句子中使用。"
        },
        examples: [
            "行きます → 行く",
            "食べます → 食べる",
            "勉強します → 勉強する"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 9 },
        pdfPath: 'pdf/初級1_7-3-1_【動詞】グループ（第2版）.pdf'
    },
    {
        id: 64,
        lesson: 7,
        pattern: "動詞ない形（作り方）",
        meaning: {
            ja: "動詞のない形。これは動詞の否定形で、「～ない」の形をとります。「ます」を取り除いて、グループ別に活用語尾を変えて「ない」を付けます。",
            en: "Nai form of verbs. This is the negative form of verbs, taking the form of '~nai'. Remove 'ます', change the conjugation ending according to the verb group, and add 'ない'.",
            zh: "动词的ない形。這是动词的否定形，采取「～ない」的形式。去掉「ます」，根据动词组别变化活用词尾并加上「ない」。"
        },
        connection: {
            ja: "動詞ます形→動詞ない形。「ます」を取り除き、語尾を変化させて「ない」を付けます。",
            en: "Verb masu form → Nai form. Remove 'ます', change the ending, and add 'ない'.",
            zh: "动词ます形→ない形。去掉「ます」，变化词尾并加上「ない」。"
        },
        usage: {
            ja: "動詞活用。否定の意味を表す際に使用します。",
            en: "Verb conjugation. Used when expressing negative meaning.",
            zh: "动词活用。用于表示否定意义。"
        },
        examples: [
            "行きます → 行かない",
            "食べます → 食べない",
            "勉強します → 勉強しない"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 10 },
        pdfPath: 'pdf/初級1_7-4-1_ない形（ます形から）★（第2版）.pdf'
    },
    {
        id: 65,
        lesson: 7,
        pattern: "～ない？",
        meaning: {
            ja: "カジュアルな勧誘。この文型は、友人や親しい人にカジュアルに勧誘するために使用します。「～ないですか」のカジュアル形で、相手に一緒に行動することを提案します。",
            en: "Casual invitation. This sentence pattern is used to casually invite friends or close acquaintances. This is the casual form of '~ないですか', proposing to do something together.",
            zh: "随意邀请。這个句型用于随意邀请朋友或亲近的人。這是「～ないですか」的随意形式，提议一起行动。"
        },
        connection: {
            ja: "動詞ない形＋ない？。動詞のない形の後に「ない？」を付けます。",
            en: "Verb nai form + nai?. Add 'ない?' after the verb nai form.",
            zh: "动词ない形＋ない？。在动词ない形后面加上「ない？」。"
        },
        usage: {
            ja: "勧誘。友人や親しい人にカジュアルに勧誘する際に使用します。",
            en: "Invitation. Used when casually inviting friends or close acquaintances.",
            zh: "邀请。用于随意邀请朋友或亲近的人。"
        },
        examples: [
            "行かない？",
            "食べない？",
            "勉強しない？"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 11 },
        pdfPath: 'pdf/初級1_7-4-2_〜ない？・どうして？・～から20220217★.pdf'
    },
    {
        id: 66,
        lesson: 7,
        pattern: "普通形 ＋ から",
        meaning: {
            ja: "理由の表現。この文型は、普通形を使って理由や原因を説明するために使用します。「から」は理由を示し、前の文が理由であることを表します。普通形なのでカジュアルな表現です。",
            en: "Reason expression. This sentence pattern is used to explain reasons or causes using the plain form. 'から' indicates the reason, expressing that the preceding sentence is the reason. Since it's plain form, it's a casual expression.",
            zh: "理由表达。這个句型用于使用普通形说明理由或原因。「から」表示理由，表示前句是理由。因为是普通形，所以是随意表达。"
        },
        connection: {
            ja: "普通形＋から。普通形の後に「から」を置きます。",
            en: "Plain form + kara. Place 'から' after the plain form.",
            zh: "普通形＋から。在普通形后面放置「から」。"
        },
        usage: {
            ja: "理由。カジュアルな理由の説明として使われます。友人との会話でよく使われます。",
            en: "Reason. Used as a casual explanation of reasons. Commonly used in conversations with friends.",
            zh: "理由。作为随意的理由说明使用。在与朋友對話中常用。"
        },
        examples: [
            "暑いから、行かない。",
            "忙しいから、来ない。",
            "雨だから、行かない。"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 12 }
    },
    {
        id: 67,
        lesson: 7,
        pattern: "動詞た形（作り方）",
        meaning: {
            ja: "動詞のた形。これは動詞の過去形で、「～た」の形をとります。「ます」を取り除いて、グループ別に活用語尾を変えて「た」を付けます。",
            en: "Ta form of verbs. This is the past tense form of verbs, taking the form of '~ta'. Remove 'ます', change the conjugation ending according to the verb group, and add 'た'.",
            zh: "动词的た形。這是动词的过去时形，采取「～た」的形式。去掉「ます」，根据动词组别变化活用词尾并加上「た」。"
        },
        connection: {
            ja: "動詞ます形→動詞た形。「ます」を取り除き、語尾を変化させて「た」を付けます。",
            en: "Verb masu form → Ta form. Remove 'ます', change the ending, and add 'た'.",
            zh: "动词ます形→た形。去掉「ます」，变化词尾并加上「た」。"
        },
        usage: {
            ja: "動詞活用。過去の動作や状態を表す際に使用します。",
            en: "Verb conjugation. Used when expressing past actions or states.",
            zh: "动词活用。用于表示过去的动作或状态。"
        },
        examples: [
            "行きます → 行った",
            "食べます → 食べた",
            "勉強します → 勉強した"
        ],
        videoParams: { classId: 321, chapterIndex: 7, unitIndex: 12 },
        pdfPath: 'pdf/初級1_7-5-1_た形（ます形から）new★（第2版）.pdf'
    },
    // 第8課：指示・許可・禁止・進行
    {
        id: 68,
        lesson: 8,
        pattern: "動詞て形（作り方）",
        meaning: {
            ja: "動詞のて形。これは動詞のて形で、様々な文型で使われる重要な形です。「ます」を取り除いて、グループ別に活用語尾を変えて「て」を付けます。",
            en: "Te form of verbs. This is the te form of verbs, an important form used in various sentence patterns. Remove 'ます', change the conjugation ending according to the verb group, and add 'て'.",
            zh: "动词的て形。這是动词的て形，是在各种句型中使用的重要形式。去掉「ます」，根据动词组别变化活用词尾并加上「て」。"
        },
        connection: {
            ja: "動詞ます形→動詞て形。「ます」を取り除き、語尾を変化させて「て」を付けます。",
            en: "Verb masu form → Te form. Remove 'ます', change the ending, and add 'て'.",
            zh: "动词ます形→て形。去掉「ます」，变化词尾并加上「て」。"
        },
        usage: {
            ja: "動詞活用。依頼、許可、禁止、進行形など、様々な文型で使われます。",
            en: "Verb conjugation. Used in various sentence patterns such as requests, permission, prohibition, progressive form, etc.",
            zh: "动词活用。用于请求、许可、禁止、进行形等各种句型。"
        },
        examples: [
            "行きます → 行って",
            "食べます → 食べて",
            "勉強します → 勉強して"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 1 },
        pdfPath: 'pdf/初級1_8-1-1_て形（ます形から）★第2版.pdf'
    },
    {
        id: 69,
        lesson: 8,
        pattern: "～てください",
        meaning: {
            ja: "依頼。この文型は、相手に何かをお願いするために使用します。「て形」に「ください」を付けて、丁寧に依頼します。",
            en: "Request. This sentence pattern is used to ask someone to do something. Add 'ください' to the te form to make a polite request.",
            zh: "请求。這个句型用于请求對方做某事。在て形后加上「ください」，禮貌地请求。"
        },
        connection: {
            ja: "動詞て形＋ください。動詞のて形の後に「ください」を付けます。",
            en: "Verb te form + kudasai. Add 'ください' after the verb te form.",
            zh: "动词て形＋ください。在动词て形后面加上「ください」。"
        },
        usage: {
            ja: "依頼。相手に何かをお願いする際に使用します。丁寧な依頼の形として広く使われます。",
            en: "Request. Used when asking someone to do something. Widely used as a polite form of request.",
            zh: "请求。用于请求對方做某事。作为禮貌的请求形式廣泛使用。"
        },
        examples: [
            "行ってください。",
            "食べてください。",
            "勉強してください。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 8, 
            unitIndex: 2
        },
        pdfPath: 'pdf/初級1_8-1-2～てください_0630★（確認待ち）.pdf'
    },
    {
        id: 70,
        lesson: 8,
        pattern: "[名詞] までに",
        meaning: {
            ja: "期限。この文型は、期限や締め切りを表すために使用します。「までに」は「その時までに」の意味で、ある時点までに完了することを表します。",
            en: "Deadline. This sentence pattern is used to express deadlines or cut-off times. 'までに' means 'by that time', expressing completion by a certain point in time.",
            zh: "期限。這个句型用于表示期限或截止时间。「までに」意思是「在那之前」，表示在某时间点之前完成。"
        },
        connection: {
            ja: "名詞＋までに。時間の後に「までに」を置きます。",
            en: "Noun + made ni. Place 'までに' after the time.",
            zh: "名词＋までに。在时间后面放置「までに」。"
        },
        usage: {
            ja: "時間表現。期限や締め切りを設定する際に使用します。予定やタスクの管理に役立ちます。",
            en: "Time expression. Used when setting deadlines or cut-off times. Useful for managing schedules and tasks.",
            zh: "时间表达。用于设定期限或截止时间。對管理预定和任务很有帮助。"
        },
        examples: [
            "5時までに来てください。",
            "明日までに宿題を出してください。",
            "来週までに本を返してください。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 8, 
            unitIndex: 3
        },
    },
    {
        id: 71,
        lesson: 8,
        pattern: "動詞ない形 ＋ でください",
        meaning: {
            ja: "禁止の依頼。この文型は、相手に何かをしないように依頼するために使用します。「ない形」に「でください」を付けて、丁寧に禁止を依頼します。",
            en: "Request for prohibition. This sentence pattern is used to politely ask someone not to do something. Add 'でください' to the nai form to politely request prohibition.",
            zh: "禁止请求。這个句型用于禮貌地请求對方不要做某事。在ない形后加上「でください」，禮貌地请求禁止。"
        },
        connection: {
            ja: "動詞ない形＋でください。動詞のない形の後に「でください」を付けます。",
            en: "Verb nai form + de kudasai. Add 'でください' after the verb nai form.",
            zh: "动词ない形＋でください。在动词ない形后面加上「でください」。"
        },
        usage: {
            ja: "依頼。相手に何かをしないように依頼する際に使用します。丁寧な禁止の依頼として使われます。",
            en: "Request. Used when politely asking someone not to do something. Used as a polite request for prohibition.",
            zh: "请求。用于禮貌地请求對方不要做某事。作为禮貌的禁止请求使用。"
        },
        examples: [
            "行かないでください。",
            "食べないでください。",
            "勉強しないでください。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 8, 
            unitIndex: 4
        },
        pdfPath: 'pdf/初級1_8-2-1～ないでください★（確認待ち）.pdf'
    },
    {
        id: 72,
        lesson: 8,
        pattern: "～てはいけません",
        meaning: {
            ja: "禁止。この文型は、強く禁止することを表すために使用します。「て形」に「はいけません」を付けて、許可されない行為を表します。",
            en: "Prohibition. This sentence pattern is used to express strong prohibition. Add 'はいけません' to the te form to express prohibited actions.",
            zh: "禁止。這个句型用于表示强烈禁止。在て形后加上「はいけません」，表示不被允许的行为。"
        },
        connection: {
            ja: "動詞て形＋はいけません。動詞のて形の後に「はいけません」を付けます。",
            en: "Verb te form + wa ikemasen. Add 'はいけません' after the verb te form.",
            zh: "动词て形＋はいけません。在动词て形后面加上「はいけません」。"
        },
        usage: {
            ja: "禁止。ルールや規則で禁止されている行為を表す際に使用します。強い禁止の表現です。",
            en: "Prohibition. Used when expressing actions prohibited by rules or regulations. A strong prohibition expression.",
            zh: "禁止。用于表示规则或规章禁止的行为。是强烈的禁止表达。"
        },
        examples: [
            "ここで写真を撮ってはいけません。",
            "部屋でタバコを吸ってはいけません。",
            "ここに入ってはいけません。"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 5 }
    },
    {
        id: 73,
        lesson: 8,
        pattern: "～てもいいです",
        meaning: {
            ja: "許可。この文型は、許可を与えるために使用します。「て形」に「もいいです」を付けて、許可される行為を表します。",
            en: "Permission. This sentence pattern is used to give permission. Add 'もいいです' to the te form to express permitted actions.",
            zh: "许可。這个句型用于给予许可。在て形后加上「もいいです」，表示被允许的行为。"
        },
        connection: {
            ja: "動詞て形＋もいいです。動詞のて形の後に「もいいです」を付けます。",
            en: "Verb te form + mo ii desu. Add 'もいいです' after the verb te form.",
            zh: "动词て形＋もいいです。在动词て形后面加上「もいいです」。"
        },
        usage: {
            ja: "許可。相手に許可を与える際に使用します。丁寧な許可の表現です。",
            en: "Permission. Used when giving permission to someone. A polite permission expression.",
            zh: "许可。用于给予對方许可。是禮貌的许可表达。"
        },
        examples: [
            "入ってもいいです。",
            "座ってもいいです。",
            "写真を撮ってもいいです。"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 6 }
    },
    {
        id: 74,
        lesson: 8,
        pattern: "[名詞] で 動詞",
        meaning: {
            ja: "道具・手段。この文型は、動作を行う道具や手段を表すために使用します。「で」は手段や道具を示し、何を使って動作を行うかを表します。",
            en: "Tool/Means. This sentence pattern is used to express the tool or means used to perform an action. 'で' indicates the means or tool, expressing what is used to perform the action.",
            zh: "工具・手段。這个句型用于表示进行动作的工具或手段。「で」表示手段或工具，表示用什么进行动作。"
        },
        connection: {
            ja: "名詞（道具・手段）＋で＋動詞。道具や手段の後に「で」を置きます。",
            en: "Noun (tool/means) + de + Verb. Place 'で' after the tool or means.",
            zh: "名词（工具・手段）＋で＋动词。在工具或手段后面放置「で」。"
        },
        usage: {
            ja: "手段。動作を行う道具や手段を説明する際に使用します。食事、書き物、会話などの手段を表します。",
            en: "Means. Used when explaining the tool or means used to perform an action. Expresses means for eating, writing, conversation, etc.",
            zh: "手段。用于说明进行动作的工具或手段。表示吃饭、写字、對話等的手段。"
        },
        examples: [
            "箸で食べます。",
            "ペンで書きます。",
            "日本語で話します。"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 7 },
        pdfPath: 'pdf/初級1_8-3-3_【名詞】で【動詞】.pdf'
    },
    {
        id: 75,
        lesson: 8,
        pattern: "～ています",
        meaning: {
            ja: "現在進行。この文型は、現在進行中の動作を表すために使用します。「て形」に「います」を付けて、今まさに行っている動作を表します。",
            en: "Present progressive. This sentence pattern is used to express actions currently in progress. Add 'います' to the te form to express actions happening right now.",
            zh: "現在进行。這个句型用于表示当前正在进行的动作。在て形后加上「います」，表示現在正在进行的动作。"
        },
        connection: {
            ja: "動詞て形＋います。動詞のて形の後に「います」を付けます。",
            en: "Verb te form + imasu. Add 'います' after the verb te form.",
            zh: "动词て形＋います。在动词て形后面加上「います」。"
        },
        usage: {
            ja: "進行形。現在進行中の動作を表す際に使用します。「今、～しています」の形で使われます。",
            en: "Progressive form. Used when expressing actions currently in progress. Used in the form '今、～しています'.",
            zh: "进行形。用于表示当前正在进行的动作。以「今、～しています」的形式使用。"
        },
        examples: [
            "今、食べています。",
            "今、勉強しています。",
            "今、走っています。"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 8 },
        pdfPath: 'pdf/初級1_8-4-1_（今）～ています（いますカード入）.pdf'
    },
    {
        id: 76,
        lesson: 8,
        pattern: "もう ～ / まだ ～",
        meaning: {
            ja: "完了・未完了。この文型は、動作の完了や未完了を表すために使用します。「もう」はすでに完了したことを、「まだ」はまだ完了していないことを表します。",
            en: "Completion/Incompletion. This sentence pattern is used to express completion or incompletion of actions. 'もう' expresses that something is already completed, while 'まだ' expresses that something is not yet completed.",
            zh: "完成・未完成。這个句型用于表示动作的完成或未完成。「もう」表示已经完成，「まだ」表示尚未完成。"
        },
        connection: {
            ja: "もう＋動詞た形／まだ＋動詞て形＋いません。「もう」は肯定、「まだ」は否定と共に使います。",
            en: "Mou + Verb ta form / Mada + Verb te form + imasen. 'もう' is used with affirmative, 'まだ' is used with negative.",
            zh: "もう＋动词た形／まだ＋动词て形＋いません。「もう」与肯定一起使用，「まだ」与否定一起使用。"
        },
        usage: {
            ja: "完了。動作の完了や未完了を表す際に使用します。日常会話で頻繁に使われます。",
            en: "Completion. Used when expressing completion or incompletion of actions. Frequently used in daily conversation.",
            zh: "完成。用于表示动作的完成或未完成。在日常對話中频繁使用。"
        },
        examples: [
            "もう食べました。",
            "まだ食べていません。",
            "もう来ました。",
            "まだ来ていません。"
        ],
        videoParams: { classId: 321, chapterIndex: 8, unitIndex: 9 },
        pdfPath: 'pdf/初級1_8-4-2_もう～・まだ～.pdf'
    },
    // 第9課：状態持続・名詞修飾
    {
        id: 77,
        lesson: 9,
        pattern: "～ています",
        meaning: {
            ja: "結果の持続。この文型は、過去の動作の結果が現在も続いている状態を表すために使用します。「て形」に「います」を付けて、状態の持続を表します。",
            en: "Resultant state. This sentence pattern is used to express that the result of a past action continues to the present. Add 'います' to the te form to express the continuation of a state.",
            zh: "结果的持续。這个句型用于表示过去动作的结果現在仍在持续。在て形后加上「います」，表示状态的持续。"
        },
        connection: {
            ja: "動詞て形＋います。動詞のて形の後に「います」を付けます。",
            en: "Verb te form + imasu. Add 'います' after the verb te form.",
            zh: "动词て形＋います。在动词て形后面加上「います」。"
        },
        usage: {
            ja: "状態の持続。過去の動作の結果が現在も続いている状態を表す際に使用します。結婚、居住、服装などの状態を表します。",
            en: "State continuation. Used when expressing that the result of a past action continues to the present. Expresses states like marriage, residence, clothing, etc.",
            zh: "状态的持续。用于表示过去动作的结果現在仍在持续。表示结婚、居住、服装等状态。"
        },
        examples: [
            "結婚しています。",
            "住んでいます。",
            "眼鏡をかけています。"
        ],
        videoParams: { classId: 321, chapterIndex: 9, unitIndex: 1 },
        pdfPath: 'pdf/初級1_9-1-1_～ています（状態）.pdf'
    },
    {
        id: 78,
        lesson: 9,
        pattern: "～ている [名詞]",
        meaning: {
            ja: "状態による名詞修飾。この文型は、動詞のて形を使って名詞を修飾するために使用します。「ている」で名詞の状態を説明します。",
            en: "Noun modification by state. This sentence pattern is used to modify nouns using the te form of verbs. Use 'ている' to explain the state of the noun.",
            zh: "状态修饰名词。這个句型用于使用动词的て形修饰名词。用「ている」说明名词的状态。"
        },
        connection: {
            ja: "動詞て形＋いる＋名詞。動詞のて形＋いるで名詞を修飾します。",
            en: "Verb te form + iru + Noun. Modify the noun with verb te form + iru.",
            zh: "动词て形＋いる＋名词。用动词て形＋いる修饰名词。"
        },
        usage: {
            ja: "名詞修飾。名詞の状態を説明する際に使用します。人の状態や特徴を表す時に便利です。",
            en: "Noun modification. Used when explaining the state of a noun. Convenient when expressing a person's state or characteristics.",
            zh: "名词修饰。用于说明名词的状态。在表示人的状态或特征时很方便。"
        },
        examples: [
            "結婚している人",
            "住んでいる人",
            "眼鏡をかけている人"
        ],
        videoParams: { classId: 321, chapterIndex: 9, unitIndex: 2 },
        pdfPath: 'pdf/初級1_9-1-2_【動詞て】いる【名詞】.pdf'
    },
    {
        id: 79,
        lesson: 9,
        pattern: "～ています",
        meaning: {
            ja: "居住・知得。この文型は、居住地や知識・知人を表すために使用します。「住んでいます」で居住地、「知っています」で知識や知人を表します。",
            en: "Residence/Knowledge. This sentence pattern is used to express place of residence, knowledge, or acquaintances. Use '住んでいます' for residence and '知っています' for knowledge or acquaintances.",
            zh: "居住・知识。這个句型用于表示居住地、知识或熟人。用「住んでいます」表示居住地，用「知っています」表示知识或熟人。"
        },
        connection: {
            ja: "動詞て形＋います。動詞のて形の後に「います」を付けます。",
            en: "Verb te form + imasu. Add 'います' after the verb te form.",
            zh: "动词て形＋います。在动词て形后面加上「います」。"
        },
        usage: {
            ja: "居住・知得。居住地や知識・知人を表す際に使用します。自己紹介や情報の共有に使われます。",
            en: "Residence/Knowledge. Used when expressing place of residence, knowledge, or acquaintances. Used in self-introductions or sharing information.",
            zh: "居住・知识。用于表示居住地、知识或熟人。用于自我介紹或信息共享。"
        },
        examples: [
            "東京に住んでいます。",
            "日本語を知っています。",
            "田中さんを知っています。"
        ],
        videoParams: { classId: 321, chapterIndex: 9, unitIndex: 3 },
        pdfPath: 'pdf/初級1_9-2-1_〜ています（居住地・職業など）.pdf'
    },
    {
        id: 80,
        lesson: 9,
        pattern: "[動詞普通形] [名詞]",
        meaning: {
            ja: "名詞修飾。この文型は、動詞の普通形を使って名詞を修飾するために使用します。動詞の普通形を名詞の前に置いて、その動作をする人や物を表します。",
            en: "Noun modification. This sentence pattern is used to modify nouns using the plain form of verbs. Place the plain form of the verb before the noun to express the person or thing that performs the action.",
            zh: "名词修饰。這个句型用于使用动词的普通形修饰名词。将动词的普通形放在名词前面，表示进行该动作的人或物。"
        },
        connection: {
            ja: "動詞普通形＋名詞。動詞の普通形を名詞の前に置きます。",
            en: "Verb plain form + Noun. Place the plain form of the verb before the noun.",
            zh: "动词普通形＋名词。将动词的普通形放在名词前面。"
        },
        usage: {
            ja: "名詞修飾。動作をする人や物を表す際に使用します。人の行動や特徴を説明する時に便利です。",
            en: "Noun modification. Used when expressing the person or thing that performs an action. Convenient when explaining a person's actions or characteristics.",
            zh: "名词修饰。用于表示进行动作的人或物。在说明人的行动或特征时很方便。"
        },
        examples: [
            "行く人",
            "食べる人",
            "勉強する人"
        ],
        videoParams: { classId: 321, chapterIndex: 9, unitIndex: 4 },
        pdfPath: 'pdf/初級1_9-2-2_【動詞】【名詞】.pdf'
    },
    {
        id: 81,
        lesson: 9,
        pattern: "形容詞の接続（～くて / ～で）",
        meaning: {
            ja: "形容詞の接続。この文型は、形容詞を接続するために使用します。い形容詞は「～くて」、な形容詞は「～で」の形で接続します。",
            en: "Adjective connection. This sentence pattern is used to connect adjectives. I-adjectives connect with the form '~くて', and na-adjectives connect with the form '~で'.",
            zh: "形容词连接。這个句型用于连接形容词。い形容词用「～くて」的形式连接，な形容词用「～で」的形式连接。"
        },
        connection: {
            ja: "い形容詞（い→くて）／な形容詞（だ→で）。語尾を変化させて接続します。",
            en: "I-adjective (i→kute) / Na-adjective (da→de). Change the ending to connect.",
            zh: "い形容词（い→くて）／な形容词（だ→で）。通过变化词尾进行连接。"
        },
        usage: {
            ja: "形容詞の接続。複数の形容詞を接続して、理由や並列を表す際に使用します。",
            en: "Adjective connection. Used when connecting multiple adjectives to express reasons or parallel relationships.",
            zh: "形容词连接。用于连接多个形容词，表示理由或并列关系。"
        },
        examples: [
            "暑くて、疲れました。",
            "静かで、いい部屋です。",
            "安くて、美味しいです。"
        ],
        videoParams: { classId: 321, chapterIndex: 9, unitIndex: 5 },
        pdfPath: 'pdf/初級1_9-2-3_【い形容詞】くて【な形容詞】で～【名詞】★.pdf'
    },
    // 第10課：思考・授受・提案
    {
        id: 82,
        lesson: 10,
        pattern: "[名詞] は [名詞] が [形容詞]",
        meaning: {
            ja: "好悪・能力の対象。この文型は、好悪や能力の対象を表すために使用します。「は」は主題を示し、「が」は好悪や能力の対象を示します。",
            en: "Object of likes/dislikes or abilities. This sentence pattern is used to express the object of likes, dislikes, or abilities. 'は' indicates the topic, and 'が' indicates the object of likes, dislikes, or abilities.",
            zh: "好恶・能力的對象。這个句型用于表示好恶或能力的對象。「は」表示主题，「が」表示好恶或能力的對象。"
        },
        connection: {
            ja: "名詞（主題）＋は＋名詞（対象）＋が＋形容詞。主題と対象を「は」と「が」で示します。",
            en: "Noun (topic) + wa + Noun (object) + ga + Adjective. Indicate the topic and object with 'は' and 'が'.",
            zh: "名词（主题）＋は＋名词（對象）＋が＋形容词。用「は」和「が」表示主题和對象。"
        },
        usage: {
            ja: "好悪・能力。好き、嫌い、上手、下手などの好悪や能力を表す際に使用します。",
            en: "Likes/Dislikes/Abilities. Used when expressing likes, dislikes, or abilities such as 好き, 嫌い, 上手, 下手.",
            zh: "好恶・能力。用于表示喜欢、讨厌、擅长、不擅长等好恶或能力。"
        },
        examples: [
            "私は水が好きです。",
            "田中さんは日本語が上手です。",
            "私は猫が嫌いです。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 1 },
        pdfPath: 'pdf/初級1_10-1-1_～は～が～です★.pdf'
    },
    {
        id: 83,
        lesson: 10,
        pattern: "～が",
        meaning: {
            ja: "逆接。この文型は、逆接（しかし、でも）を表すために使用します。「が」は「しかし」の意味で、前の文と逆の内容を表します。",
            en: "Contrast. This sentence pattern is used to express contrast (however, but). ' が' means 'however', expressing content contrary to the preceding sentence.",
            zh: "转折。這个句型用于表示转折（然而、但是）。「が」意思是「然而」，表示与前句相反的内容。"
        },
        connection: {
            ja: "普通形＋が。文の後に「が」を置きます。",
            en: "Plain form + ga. Place 'が' after the sentence.",
            zh: "普通形＋が。在句子后面放置「が」。"
        },
        usage: {
            ja: "逆接。前の文と逆の内容を表す際に使用します。丁寧な逆接の表現です。",
            en: "Contrast. Used when expressing content contrary to the preceding sentence. A polite contrast expression.",
            zh: "转折。用于表示与前句相反的内容。是禮貌的转折表达。"
        },
        examples: [
            "安いですが、美味しくないです。",
            "行きましたが、会えませんでした。",
            "勉強しましたが、できませんでした。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 2 },
        pdfPath: 'pdf/初級1_10-1-2_が（逆接）.pdf'
    },
    {
        id: 84,
        lesson: 10,
        pattern: "普通形 ＋ と思います",
        meaning: {
            ja: "意見・推量。この文型は、意見や推量を表すために使用します。「普通形」に「と思います」を付けて、自分の考えや予想を表します。",
            en: "Opinion/Conjecture. This sentence pattern is used to express opinions or conjectures. Add 'と思います' to the plain form to express one's thoughts or predictions.",
            zh: "意见・推测。這个句型用于表示意见或推测。在普通形后加上「と思います」，表示自己的想法或预测。"
        },
        connection: {
            ja: "普通形＋と思います。普通形の後に「と思います」を付けます。",
            en: "Plain form + to omoimasu. Add 'と思います' after the plain form.",
            zh: "普通形＋と思います。在普通形后面加上「と思います」。"
        },
        usage: {
            ja: "思考・推量。自分の意見や推量を表す際に使用します。丁寧な意見の表現です。",
            en: "Thought/Conjecture. Used when expressing one's opinions or conjectures. A polite expression of opinion.",
            zh: "思考・推测。用于表示自己的意见或推测。是禮貌的意见表达。"
        },
        examples: [
            "明日雨が降ると思います。",
            "田中さんは来ると思います。",
            "この本は面白いと思います。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 3 },
        pdfPath: 'pdf/初級1_10-1-3_～と思います★.pdf'
    },
    {
        id: 85,
        lesson: 10,
        pattern: "[人] に [物] を あげます",
        meaning: {
            ja: "授受（あげる）。この文型は、人に物をあげることを表すために使用します。「に」は相手を示し、「を」は物を示し、「あげます」は与える動作を表します。",
            en: "Giving (ageru). This sentence pattern is used to express giving something to someone. 'に' indicates the recipient, 'を' indicates the object, and 'あげます' expresses the action of giving.",
            zh: "给予（あげる）。這个句型用于表示给人某物。「に」表示對方，「を」表示物品，「あげます」表示给予的动作。"
        },
        connection: {
            ja: "人（相手）＋に＋物＋を＋あげます。相手と物を「に」と「を」で示します。",
            en: "Person (recipient) + ni + Object + o + agemasu. Indicate the recipient and object with 'に' and 'を'.",
            zh: "人（對方）＋に＋物品＋を＋あげます。用「に」和「を」表示對方和物品。"
        },
        usage: {
            ja: "授受表現。人に物をあげる際に使用します。プレゼントや手土産などをあげる時に使われます。",
            en: "Giving expression. Used when giving something to someone. Used when giving presents, souvenirs, etc.",
            zh: "给予表达。用于给人某物。在送禮物或土特产等时使用。"
        },
        examples: [
            "田中さんに本をあげます。",
            "母に花をあげます。",
            "友達にプレゼントをあげます。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 4 },
        pdfPath: 'pdf/初級1_10-2-1_あげます・もらいます.pdf'
    },
    {
        id: 86,
        lesson: 10,
        pattern: "[人] に [物] を もらいます",
        meaning: {
            ja: "授受（もらう）。この文型は、人から物をもらうことを表すために使用します。「に」は相手を示し、「を」は物を示し、「もらいます」は受け取る動作を表します。",
            en: "Receiving (morau). This sentence pattern is used to express receiving something from someone. 'に' indicates the giver, 'を' indicates the object, and 'もらいます' expresses the action of receiving.",
            zh: "接受（もらう）。這个句型用于表示从某人那里得到某物。「に」表示给予者，「を」表示物品，「もらいます」表示接受的动作。"
        },
        connection: {
            ja: "人（与え手）＋に＋物＋を＋もらいます。与え手と物を「に」と「を」で示します。",
            en: "Person (giver) + ni + Object + o + moraimasu. Indicate the giver and object with 'に' and 'を'.",
            zh: "人（给予者）＋に＋物品＋を＋もらいます。用「に」和「を」表示给予者和物品。"
        },
        usage: {
            ja: "授受表現。人から物をもらう際に使用します。プレゼントや手土産をもらう時に使われます。",
            en: "Receiving expression. Used when receiving something from someone. Used when receiving presents, souvenirs, etc.",
            zh: "接受表达。用于从某人那里得到某物。在收到禮物或土特产等时使用。"
        },
        examples: [
            "田中さんに本をもらいました。",
            "母に花をもらいました。",
            "友達にプレゼントをもらいました。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 5 }
    },
    {
        id: 87,
        lesson: 10,
        pattern: "[動詞ます形] ましょうか",
        meaning: {
            ja: "相談。この文型は、相手に相談したり、提案したりするために使用します。「ましょうか」は「～しましょうか」の意味で、相手の意向を尋ねます。",
            en: "Consultation. This sentence pattern is used to consult with or propose to someone. 'ましょうか' means 'shall we ~', asking for the other person's intention.",
            zh: "商量。這个句型用于与對方商量或提议。「ましょうか」意思是「～吧」，询问對方的意向。"
        },
        connection: {
            ja: "動詞ます形＋ましょうか。動詞のます形の後に「ましょうか」を付けます。",
            en: "Verb masu form + mashou ka. Add 'ましょうか' after the verb masu form.",
            zh: "动词ます形＋ましょうか。在动词ます形后面加上「ましょうか」。"
        },
        usage: {
            ja: "提案・相談。相手に提案や相談をする際に使用します。丁寧な提案の表現です。",
            en: "Proposal/Consultation. Used when making proposals or consulting with someone. A polite proposal expression.",
            zh: "提议・商量。用于向對方提议或商量。是禮貌的提议表达。"
        },
        examples: [
            "行きましょうか。",
            "食べましょうか。",
            "勉強しましょうか。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 6 },
        pdfPath: 'pdf/初級1_10-2-2_～ましょうか(相談）★.pdf'
    },
    {
        id: 88,
        lesson: 10,
        pattern: "[人] に [動詞て形] もらいます",
        meaning: {
            ja: "恩恵（もらう）。この文型は、人に何かをしてもらうことを表すために使用します。「に」は相手を示し、「て形＋もらいます」で恩恵を受けたことを表します。",
            en: "Benefaction (morau). This sentence pattern is used to express having someone do something for you. 'に' indicates the person, and 'て形＋もらいます' expresses receiving a favor.",
            zh: "恩惠（もらう）。這个句型用于表示让人为自己做某事。「に」表示對方，「て形＋もらいます」表示接受了恩惠。"
        },
        connection: {
            ja: "人（相手）＋に＋動詞て形＋もらいます。相手と動詞て形を「に」と「て形」で示します。",
            en: "Person (agent) + ni + Verb te form + moraimasu. Indicate the agent and verb te form with 'に' and 'て形'.",
            zh: "人（對方）＋に＋动词て形＋もらいます。用「に」和「て形」表示對方和动词て形。"
        },
        usage: {
            ja: "授受表現。人に何かをしてもらう際に使用します。感謝の気持ちを表す時に使われます。",
            en: "Giving/Receiving expression. Used when having someone do something for you. Used when expressing gratitude.",
            zh: "给予・接受表达。用于让人为自己做某事。在表示感谢时使用。"
        },
        examples: [
            "田中さんに本を買ってもらいました。",
            "母に料理を作ってもらいました。",
            "友達に日本語を教えてもらいました。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 7 },
        pdfPath: 'pdf/初級1_10-3-3_【名詞】に【動詞】てもらいます.pdf'
    },
    {
        id: 89,
        lesson: 10,
        pattern: "[人] に [動詞て形] あげます",
        meaning: {
            ja: "親切（あげる）。この文型は、人のために何かをしてあげることを表すために使用します。「に」は相手を示し、「て形＋あげます」で親切な行為を表します。",
            en: "Kindness (ageru). This sentence pattern is used to express doing something kind for someone. 'に' indicates the person, and 'て形＋あげます' expresses a kind action.",
            zh: "亲切（あげる）。這个句型用于表示为某人做某事。「に」表示對方，「て形＋あげます」表示亲切的行为。"
        },
        connection: {
            ja: "人（相手）＋に＋動詞て形＋あげます。相手と動詞て形を「に」と「て形」で示します。",
            en: "Person (beneficiary) + ni + Verb te form + agemasu. Indicate the beneficiary and verb te form with 'に' and 'て形'.",
            zh: "人（受益者）＋に＋动词て形＋あげます。用「に」和「て形」表示受益者和动词て形。"
        },
        usage: {
            ja: "授受表現。人のために何かをしてあげる際に使用します。親切な行為を表す時に使われます。",
            en: "Giving/Receiving expression. Used when doing something kind for someone. Used when expressing kind actions.",
            zh: "给予・接受表达。用于为某人做某事。在表示亲切行为时使用。"
        },
        examples: [
            "田中さんに本を買ってあげました。",
            "母に料理を作ってあげました。",
            "友達に日本語を教えてあげました。"
        ],
        videoParams: { classId: 321, chapterIndex: 10, unitIndex: 8 },
        pdfPath: 'pdf/初級1_10-3-4_〜てあげます.pdf'
    },
    // 第11課：原因・自分への恩恵
    {
        id: 90,
        lesson: 11,
        pattern: "[動詞ます形] ましょうか",
        meaning: {
            ja: "申し出。この文型は、相手に申し出をするために使用します。「ましょうか」は「～しましょうか」の意味で、自分から進んで申し出ます。",
            en: "Offer. This sentence pattern is used to make an offer to someone. 'ましょうか' means 'shall I ~', offering to do something proactively.",
            zh: "主动提议。這个句型用于向對方主动提议。「ましょうか」意思是「我来～吧」，主动提出做某事。"
        },
        connection: {
            ja: "動詞ます形＋ましょうか。動詞のます形の後に「ましょうか」を付けます。",
            en: "Verb masu form + mashou ka. Add 'ましょうか' after the verb masu form.",
            zh: "动词ます形＋ましょうか。在动词ます形后面加上「ましょうか」。"
        },
        usage: {
            ja: "提案・申し出。相手に申し出をする際に使用します。丁寧な申し出の表現です。",
            en: "Proposal/Offer. Used when making an offer to someone. A polite offer expression.",
            zh: "提议・主动提议。用于向對方主动提议。是禮貌的主动提议表达。"
        },
        examples: [
            "手伝いましょうか。",
            "持ちましょうか。",
            "開けましょうか。"
        ],
        videoParams: { classId: 321, chapterIndex: 11, unitIndex: 1 },
        pdfPath: 'pdf/初級1_11-1-1_【動詞】ましょうか（申し出）.pdf'
    },
    {
        id: 91,
        lesson: 11,
        pattern: "～て / ～なくて",
        meaning: {
            ja: "原因・理由。この文型は、原因や理由を表すために使用します。「て形」で肯定の理由、「ない形＋なくて」で否定の理由を表します。",
            en: "Cause/Reason. This sentence pattern is used to express causes or reasons. Use 'て形' for affirmative reasons and 'ない形＋なくて' for negative reasons.",
            zh: "原因・理由。這个句型用于表示原因或理由。用「て形」表示肯定理由，用「ない形＋なくて」表示否定理由。"
        },
        connection: {
            ja: "動詞て形／動詞ない形＋なくて。動詞のて形やない形＋なくてで理由を表します。",
            en: "Verb te form / Verb nai form + nakute. Express reasons with verb te form or nai form + nakute.",
            zh: "动词て形／动词ない形＋なくて。用动词て形或ない形＋なくて表示理由。"
        },
        usage: {
            ja: "原因・理由。動作の原因や理由を表す際に使用します。結果を説明する時に便利です。",
            en: "Cause/Reason. Used when expressing the cause or reason of an action. Convenient when explaining results.",
            zh: "原因・理由。用于表示动作的原因或理由。在说明结果时很方便。"
        },
        examples: [
            "遅れて、怒られました。",
            "勉強しなくて、失敗しました。",
            "雨が降って、行きませんでした。"
        ],
        videoParams: { classId: 321, chapterIndex: 11, unitIndex: 2 },
        pdfPath: 'pdf/初級1_11-1-2_ 【動詞て】～（理由）.pdf'
    },
    {
        id: 92,
        lesson: 11,
        pattern: "[人] が [物] を くれます",
        meaning: {
            ja: "授受（くれる）。この文型は、人が自分に物をくれることを表すために使用します。「が」は主語を示し、「を」は物を示し、「くれます」はくれる動作を表します。",
            en: "Giving (kureru). This sentence pattern is used to express someone giving something to you. 'が' indicates the subject, 'を' indicates the object, and 'くれます' expresses the action of giving.",
            zh: "给予（くれる）。這个句型用于表示某人给自己某物。「が」表示主语，「を」表示物品，「くれます」表示给予的动作。"
        },
        connection: {
            ja: "人（主語）＋が＋物＋を＋くれます。主語と物を「が」と「を」で示します。",
            en: "Person (subject) + ga + Object + o + kuremasu. Indicate the subject and object with 'が' and 'を'.",
            zh: "人（主语）＋が＋物品＋を＋くれます。用「が」和「を」表示主语和物品。"
        },
        usage: {
            ja: "授受表現。人が自分に物をくれる際に使用します。感謝の気持ちを表す時に使われます。",
            en: "Giving/Receiving expression. Used when someone gives something to you. Used when expressing gratitude.",
            zh: "给予・接受表达。用于某人给自己某物。在表示感谢时使用。"
        },
        examples: [
            "田中さんが本をくれました。",
            "母が花をくれました。",
            "友達がプレゼントをくれました。"
        ],
        videoParams: { classId: 321, chapterIndex: 11, unitIndex: 3 },
        pdfPath: 'pdf/初級1_11-2-1_【名詞】が【名詞】をくれます.pdf'
    },
    {
        id: 93,
        lesson: 11,
        pattern: "[人] が [動詞て形] くれます",
        meaning: {
            ja: "恩恵（くれる）。この文型は、人が自分のために何かしてくれることを表すために使用します。「が」は主語を示し、「て形＋くれます」で恩恵を受けたことを表します。",
            en: "Benefaction (kureru). This sentence pattern is used to express someone doing something kind for you. 'が' indicates the subject, and 'て形＋くれます' expresses receiving a favor.",
            zh: "恩惠（くれる）。這个句型用于表示某人为自己做某事。「が」表示主语，「て形＋くれます」表示接受了恩惠。"
        },
        connection: {
            ja: "人（主語）＋が＋動詞て形＋くれます。主語と動詞て形を「が」と「て形」で示します。",
            en: "Person (subject) + ga + Verb te form + kuremasu. Indicate the subject and verb te form with 'が' and 'て形'.",
            zh: "人（主语）＋が＋动词て形＋くれます。用「が」和「て形」表示主语和动词て形。"
        },
        usage: {
            ja: "授受表現。人が自分のために何かしてくれる際に使用します。感謝の気持ちを表す時に使われます。",
            en: "Giving/Receiving expression. Used when someone does something kind for you. Used when expressing gratitude.",
            zh: "给予・接受表达。用于某人为自己做某事。在表示感谢时使用。"
        },
        examples: [
            "田中さんが本を買ってくれました。",
            "母が料理を作ってくれました。",
            "友達が日本語を教えてくれました。"
        ],
        videoParams: { classId: 321, chapterIndex: 11, unitIndex: 4 },
        pdfPath: 'pdf/初級1_11-2-2_【名詞】が【動詞て形】くれます.pdf'
    },
    // 第12課：依頼・方法・順序・理由
    {
        id: 94,
        lesson: 12,
        pattern: "～てもらえませんか",
        meaning: {
            ja: "丁寧な依頼。この文型は、相手に丁寧に依頼するために使用します。「て形＋もらえませんか」で、相手に何かをしてもらえるか丁寧に尋ねます。",
            en: "Polite request. This sentence pattern is used to politely request someone to do something. Use 'て形＋もらえませんか' to politely ask if someone can do something for you.",
            zh: "禮貌请求。這个句型用于禮貌地请求對方做某事。用「て形＋もらえませんか」禮貌地询问對方能否为自己做某事。"
        },
        connection: {
            ja: "動詞て形＋もらえませんか。動詞のて形の後に「もらえませんか」を付けます。",
            en: "Verb te form + moraemasen ka. Add 'もらえませんか' after the verb te form.",
            zh: "动词て形＋もらえませんか。在动词て形后面加上「もらえませんか」。"
        },
        usage: {
            ja: "依頼。相手に丁寧に依頼する際に使用します。非常に丁寧な依頼の表現です。",
            en: "Request. Used when politely requesting someone to do something. A very polite request expression.",
            zh: "请求。用于禮貌地请求對方做某事。是非常禮貌的请求表达。"
        },
        examples: [
            "手伝ってもらえませんか。",
            "教えてもらえませんか。",
            "買ってもらえませんか。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 1 },
        pdfPath: 'pdf/初級1_12-1-1_【動詞て】いただけませんかもらえませんか.pdf'
    },
    {
        id: 95,
        lesson: 12,
        pattern: "[動詞ます形] ＋ 方",
        meaning: {
            ja: "方法。この文型は、動作の方法を表すために使用します。「ます形」に「方」を付けて、その動詞の方法を表す名詞を作ります。",
            en: "Method. This sentence pattern is used to express the method of an action. Add '方' to the masu form to create a noun expressing the method of that verb.",
            zh: "方法。這个句型用于表示动作的方法。在ます形后加上「方」，构成表示该动词方法的名词。"
        },
        connection: {
            ja: "動詞ます形＋方。動詞のます形の後に「方」を付けます。",
            en: "Verb masu form + kata. Add '方' after the verb masu form.",
            zh: "动词ます形＋方。在动词ます形后面加上「方」。"
        },
        usage: {
            ja: "方法。動作の方法を表す際に使用します。食べ方、行き方、使い方などの方法を表します。",
            en: "Method. Used when expressing the method of an action. Expresses methods like how to eat, how to go, how to use, etc.",
            zh: "方法。用于表示动作的方法。表示吃法、去法、用法等方法。"
        },
        examples: [
            "食べ方",
            "行き方",
            "使い方"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 2 },
        pdfPath: 'pdf/初級1_12-1-2_【動詞ます+方】★.pdf'
    },
    {
        id: 96,
        lesson: 12,
        pattern: "～て、～",
        meaning: {
            ja: "動作の順序。この文型は、動作の順序を表すために使用します。「て形」で動作を接続し、順序を表します。",
            en: "Sequence of actions. This sentence pattern is used to express the sequence of actions. Connect actions with the te form to express the order.",
            zh: "动作顺序。這个句型用于表示动作的顺序。用て形连接动作，表示顺序。"
        },
        connection: {
            ja: "動詞て形＋、＋動詞。動詞のて形で動作を接続します。",
            en: "Verb te form + , + Verb. Connect actions with the verb te form.",
            zh: "动词て形＋、＋动词。用动词て形连接动作。"
        },
        usage: {
            ja: "動作の順序。複数の動作を順序よく行う際に使用します。日常のルーチンや手順を表す時に便利です。",
            en: "Sequence of actions. Used when performing multiple actions in order. Convenient when expressing daily routines or procedures.",
            zh: "动作顺序。用于按顺序进行多个动作。在表示日常惯例或步骤时很方便。"
        },
        examples: [
            "起きて、勉強します。",
            "勉強して、寝ます。",
            "食べて、行きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 3 },
        pdfPath: 'pdf/初級1_12-1-3_【動詞て】、【動詞】★.pdf'
    },
    {
        id: 97,
        lesson: 12,
        pattern: "[名詞] の 前に",
        meaning: {
            ja: "時間的前後。この文型は、ある時点の前に行うことを表すために使用します。「名詞＋の前に」で、その時点の前に何かを行うことを表します。",
            en: "Before/After time. This sentence pattern is used to express doing something before a certain point in time. Use '名詞＋の前に' to express doing something before that point.",
            zh: "时间前后。這个句型用于表示在某时间点之前做某事。用「名词＋の前に」表示在该时间点之前做某事。"
        },
        connection: {
            ja: "名詞＋の前に。名詞の後に「の前に」を付けます。",
            en: "Noun + no mae ni. Add 'の前に' after the noun.",
            zh: "名词＋の前に。在名词后面加上「の前に」。"
        },
        usage: {
            ja: "順序。ある時点の前に行動する際に使用します。習慣やルーチンを表す時に便利です。",
            en: "Sequence. Used when taking action before a certain point in time. Convenient when expressing habits or routines.",
            zh: "顺序。用于在某时间点之前行动。在表示习惯或惯例时很方便。"
        },
        examples: [
            "食事の前に手を洗います。",
            "寝る前に歯を磨きます。",
            "試験の前に勉強します。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 4 },
        pdfPath: 'pdf/初級1_12-2-1、2【名詞,動詞】前に★（確認待ち）.pdf'
    },
    {
        id: 98,
        lesson: 12,
        pattern: "[動詞辞書形] 前に",
        meaning: {
            ja: "動作の前後。この文型は、ある動作の前に行うことを表すために使用します。「動詞辞書形＋前に」で、その動作の前に何かを行うことを表します。",
            en: "Before/After action. This sentence pattern is used to express doing something before a certain action. Use '動詞辞書形＋前に' to express doing something before that action.",
            zh: "动作前后。這个句型用于表示在某动作之前做某事。用「动词字典形＋前に」表示在该动作之前做某事。"
        },
        connection: {
            ja: "動詞辞書形＋前に。動詞の辞書形の後に「前に」を付けます。",
            en: "Verb dictionary form + mae ni. Add '前に' after the verb dictionary form.",
            zh: "动词字典形＋前に。在动词字典形后面加上「前に」。"
        },
        usage: {
            ja: "順序。ある動作の前に行動する際に使用します。準備や予防を表す時に便利です。",
            en: "Sequence. Used when taking action before a certain action. Convenient when expressing preparation or prevention.",
            zh: "顺序。用于在某动作之前行动。在表示准备或预防时很方便。"
        },
        examples: [
            "食べる前に手を洗います。",
            "寝る前に歯を磨きます。",
            "行く前に電話します。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 5 },
        pdfPath: 'pdf/初級1_12-2-1、2【名詞,動詞】前に★（確認待ち）.pdf'
    },
    {
        id: 99,
        lesson: 12,
        pattern: "～てみます",
        meaning: {
            ja: "試行。この文型は、試しに何かをすることを表すために使用します。「て形＋みます」で、試しにその動作をすることを表します。",
            en: "Trial. This sentence pattern is used to express trying something out. Use 'て形＋みます' to express trying that action.",
            zh: "尝试。這个句型用于表示尝试做某事。用「て形＋みます」表示尝试该动作。"
        },
        connection: {
            ja: "動詞て形＋みます。動詞のて形の後に「みます」を付けます。",
            en: "Verb te form + mimasu. Add 'みます' after the verb te form.",
            zh: "动词て形＋みます。在动词て形后面加上「みます」。"
        },
        usage: {
            ja: "試行。試しに何かをする際に使用します。新しいことを試す時に便利です。",
            en: "Trial. Used when trying something out. Convenient when trying new things.",
            zh: "尝试。用于尝试做某事。在尝试新事物时很方便。"
        },
        examples: [
            "食べてみます。",
            "行ってみます。",
            "使ってみます。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 6 },
        pdfPath: 'pdf/初級1_12-3-1_～ので★.pdf'
    },
    {
        id: 100,
        lesson: 12,
        pattern: "普通形 ＋ ので",
        meaning: {
            ja: "客観的な理由。この文型は、客観的な理由や原因を表すために使用します。「普通形＋ので」で、客観的な理由を丁寧に表します。",
            en: "Objective reason. This sentence pattern is used to express objective reasons or causes. Use '普通形＋ので' to politely express objective reasons.",
            zh: "客观理由。這个句型用于表示客观的理由或原因。用「普通形＋ので」禮貌地表示客观理由。"
        },
        connection: {
            ja: "普通形＋ので。普通形の後に「ので」を付けます。",
            en: "Plain form + node. Add 'ので' after the plain form.",
            zh: "普通形＋ので。在普通形后面加上「ので」。"
        },
        usage: {
            ja: "原因・理由。客観的な理由や原因を表す際に使用します。「から」よりも丁寧で客観的な表現です。",
            en: "Cause/Reason. Used when expressing objective reasons or causes. A more polite and objective expression than 'から'.",
            zh: "原因・理由。用于表示客观的理由或原因。是比「から」更禮貌、更客观的表达。"
        },
        examples: [
            "雨なので、行きません。",
            "忙しいので、来ません。",
            "病気なので、休みます。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 7 },
        pdfPath: 'pdf/初級1_12-3-2_なくてもいいです★.pdf'
    },
    {
        id: 101,
        lesson: 12,
        pattern: "[動詞ない形] なくてもいいですか",
        meaning: {
            ja: "許可の質問。この文型は、許可を尋ねるために使用します。「ない形＋なくてもいいですか」で、しなくてもいいか尋ねます。",
            en: "Permission question. This sentence pattern is used to ask for permission. Use 'ない形＋なくてもいいですか' to ask if it's okay not to do something.",
            zh: "许可提问。這个句型用于询问许可。用「ない形＋なくてもいいですか」询问是否可以不做某事。"
        },
        connection: {
            ja: "動詞ない形＋なくてもいいですか。動詞のない形の後に「なくてもいいですか」を付けます。",
            en: "Verb nai form + nakutemo ii desu ka. Add 'なくてもいいですか' after the verb nai form.",
            zh: "动词ない形＋なくてもいいですか。在动词ない形后面加上「なくてもいいですか」。"
        },
        usage: {
            ja: "許可。しなくてもいいか尋ねる際に使用します。免除の許可を求める時に便利です。",
            en: "Permission. Used when asking if it's okay not to do something. Convenient when asking for exemption from doing something.",
            zh: "许可。用于询问是否可以不做某事。在请求免除做某事时很方便。"
        },
        examples: [
            "行かなくてもいいですか。",
            "勉強しなくてもいいですか。",
            "書かなくてもいいですか。"
        ],
        videoParams: { classId: 321, chapterIndex: 12, unitIndex: 8 },
        pdfPath: 'pdf/初級1_12-3-2_なくてもいいです★.pdf'
    },
    {
        id: 102,
        lesson: 13,
        pattern: "[動詞た形] ら～",
        meaning: {
            ja: "条件。この文型は、条件を表すために使用します。「た形＋ら」で、ある条件が成立した場合の結果を表します。",
            en: "Condition. This sentence pattern is used to express conditions. Use 'た形＋ら' to express the result when a certain condition is met.",
            zh: "条件。這个句型用于表示条件。用「た形＋ら」表示某个条件成立时的结果。"
        },
        connection: {
            ja: "動詞た形＋ら。動詞のた形の後に「ら」を付けます。",
            en: "Verb ta form + ra. Add 'ら' after the verb ta form.",
            zh: "动词た形＋ら。在动词た形后面加上「ら」。"
        },
        usage: {
            ja: "条件。ある条件が成立した場合の結果を表す際に使用します。仮定や条件を表す時に便利です。",
            en: "Condition. Used when expressing the result when a certain condition is met. Convenient when expressing assumptions or conditions.",
            zh: "条件。用于表示某个条件成立时的结果。在表示假设或条件时很方便。"
        },
        examples: [
            "雨が降ったら、行きません。",
            "お金があったら、買います。",
            "時間があったら、来ます。"
        ],
        videoParams: { 
            classId: 321, 
            chapterIndex: 13, 
            unitIndex: 1
        },
        pdfPath: 'pdf/初級1_13-1-1_どうしたんですか・～んです・どうして～んですか・～んです0908★.pdf'
    },
    {
        id: 103,
        lesson: 13,
        pattern: "もし ～たら",
        meaning: {
            ja: "仮定条件。この文型は、仮定の条件を表すために使用します。「もし＋た形＋ら」で、仮定の条件とその結果を表します。",
            en: "Hypothetical condition. This sentence pattern is used to express hypothetical conditions. Use 'もし＋た形＋ら' to express hypothetical conditions and their results.",
            zh: "假设条件。這个句型用于表示假设条件。用「もし＋た形＋ら」表示假设条件及其结果。"
        },
        connection: {
            ja: "もし＋動詞た形＋ら。動詞のた形の前に「もし」を付け、後に「ら」を付けます。",
            en: "Moshi + Verb ta form + ra. Add 'もし' before the verb ta form and 'ら' after.",
            zh: "もし＋动词た形＋ら。在动词た形前面加上「もし」，后面加上「ら」。"
        },
        usage: {
            ja: "条件。仮定の条件とその結果を表す際に使用します。「もし」を使って仮定を強調します。",
            en: "Condition. Used when expressing hypothetical conditions and their results. Use 'もし' to emphasize the assumption.",
            zh: "条件。用于表示假设条件及其结果。用「もし」强调假设。"
        },
        examples: [
            "もし雨が降ったら、行きません。",
            "もし時間があったら、来ます。",
            "もしお金があったら、買います。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 2 },
        pdfPath: 'pdf/初級1_13-2-2_もし～たら(仮定条件)★.pdf'
    },
    {
        id: 104,
        lesson: 13,
        pattern: "～たり ～たり します",
        meaning: {
            ja: "例示。この文型は、例を挙げて表現するために使用します。「た形＋たり」で、複数の動作を例として挙げます。",
            en: "Example. This sentence pattern is used to give examples. Use 'た形＋たり' to give multiple actions as examples.",
            zh: "举例。這个句型用于举例说明。用「た形＋たり」举出多个动作作为例子。"
        },
        connection: {
            ja: "動詞た形＋たり、動詞た形＋たりします。動詞のた形で例を挙げます。",
            en: "Verb ta form + tari, verb ta form + tari shimasu. Give examples with the verb ta form.",
            zh: "动词た形＋たり，动词た形＋たりします。用动词た形举例。"
        },
        usage: {
            ja: "例示。複数の動作や状態を例として挙げる際に使用します。日常の活動や習慣を表す時に便利です。",
            en: "Example. Used when giving multiple actions or states as examples. Convenient when expressing daily activities or habits.",
            zh: "举例。用于举出多个动作或状态作为例子。在表示日常活动或习惯时很方便。"
        },
        examples: [
            "本を読んだり、音楽を聞いたりします。",
            "テレビを見たり、ゲームをしたりします。",
            "掃除をしたり、洗濯をしたりします。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 3 },
        pdfPath: 'pdf/初級1_13-3-1_～たり～たりします★.pdf'
    },
    {
        id: 105,
        lesson: 13,
        pattern: "[名詞/動詞] 後で",
        meaning: {
            ja: "順序。この文型は、ある時点や動作の後に行うことを表すために使用します。「名詞＋後で」や「動詞た形＋後で」で、その後に行うことを表します。",
            en: "Sequence. This sentence pattern is used to express doing something after a certain point or action. Use '名詞＋後で' or '動詞た形＋後で' to express doing something after.",
            zh: "顺序。這个句型用于表示在某时间点或动作之后做某事。用「名词＋後で」或「动词た形＋後で」表示之后做某事。"
        },
        connection: {
            ja: "名詞＋後で／動詞た形＋後で。名詞や動詞た形の後に「後で」を付けます。",
            en: "Noun + ato de / Verb ta form + ato de. Add '後で' after the noun or verb ta form.",
            zh: "名词＋後で／动词た形＋後で。在名词或动词た形后面加上「後で」。"
        },
        usage: {
            ja: "順序。ある時点や動作の後に行動する際に使用します。時間の経過や順序を表す時に便利です。",
            en: "Sequence. Used when taking action after a certain point or action. Convenient when expressing the passage of time or order.",
            zh: "顺序。用于在某时间点或动作之后行动。在表示时间经过或顺序时很方便。"
        },
        examples: [
            "食事の後で、勉強します。",
            "食べた後で、寝ます。",
            "仕事の後で、帰ります。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 4 },
        pdfPath: 'pdf/初級1_13-3-2,3【名詞,動詞】+後で_0708★（確認待ち）.pdf'
    },
    {
        id: 106,
        lesson: 13,
        pattern: "[名詞] か [名詞]",
        meaning: {
            ja: "選択。この文型は、選択肢を表すために使用します。「名詞＋か＋名詞」で、どちらかを選ぶことを表します。",
            en: "Choice. This sentence pattern is used to express choices. Use '名詞＋か＋名詞' to express choosing one of the options.",
            zh: "选择。這个句型用于表示选择项。用「名词＋か＋名词」表示选择其中之一。"
        },
        connection: {
            ja: "名詞＋か＋名詞。名詞と名詞を「か」で接続します。",
            en: "Noun + ka + Noun. Connect nouns with 'か'.",
            zh: "名词＋か＋名词。用「か」连接名词。"
        },
        usage: {
            ja: "選択。選択肢を表す際に使用します。どちらかを選ぶ時に便利です。",
            en: "Choice. Used when expressing choices. Convenient when choosing one of the options.",
            zh: "选择。用于表示选择项。在选择其中之一时很方便。"
        },
        examples: [
            "コーヒーか紅茶を飲みます。",
            "月曜日か火曜日に来ます。",
            "田中さんか山田さんに聞きます。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 5 },
        pdfPath: 'pdf/初級1_13-3-3_【名詞】か【名詞】★（確認待ち）.pdf'
    },
    {
        id: 107,
        lesson: 13,
        pattern: "意向形（作り方）",
        meaning: {
            ja: "意向形。これは動詞の意向形で、意思や勧誘を表します。「ます形」から意向形に活用します。",
            en: "Volitional form. This is the volitional form of verbs, expressing intention or invitation. Conjugate from the masu form to the volitional form.",
            zh: "意向形。這是动词的意向形，表示意志或劝诱。从ます形活用为意向形。"
        },
        connection: {
            ja: "動詞ます形→動詞意向形。「ます」を取り除き、語尾を変化させます。",
            en: "Verb masu form → Volitional form. Remove 'ます' and change the ending.",
            zh: "动词ます形→意向形。去掉「ます」，变化词尾。"
        },
        usage: {
            ja: "動詞活用。自分の意思や相手への勧誘を表す際に使用します。",
            en: "Verb conjugation. Used when expressing one's intention or inviting someone.",
            zh: "动词活用。用于表示自己的意志或劝诱對方。"
        },
        examples: [
            "行きます → 行こう",
            "食べます → 食べよう",
            "勉強します → 勉強しよう"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 6 },
        pdfPath: 'pdf/初級1_13-4-1_意向形（ます形から）.pdf'
    },
    {
        id: 108,
        lesson: 13,
        pattern: "意向形 ＋ と思います",
        meaning: {
            ja: "意志。この文型は、自分の意志を表すために使用します。「意向形＋と思います」で、これからしようと思うことを表します。",
            en: "Intention. This sentence pattern is used to express one's intention. Use '意向形＋と思います' to express what one intends to do.",
            zh: "意志。這个句型用于表示自己的意志。用「意向形＋と思います」表示打算要做的事情。"
        },
        connection: {
            ja: "動詞意向形＋と思います。動詞の意向形の後に「と思います」を付けます。",
            en: "Verb volitional form + to omoimasu. Add 'と思います' after the verb volitional form.",
            zh: "动词意向形＋と思います。在动词意向形后面加上「と思います」。"
        },
        usage: {
            ja: "意志。自分の意志や計画を表す際に使用します。未来の行動を表す時に便利です。",
            en: "Intention. Used when expressing one's intention or plan. Convenient when expressing future actions.",
            zh: "意志。用于表示自己的意志或计划。在表示未来行动时很方便。"
        },
        examples: [
            "日本に行こうと思います。",
            "勉強しようと思います。",
            "早く帰ろうと思います。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 7 },
        pdfPath: 'pdf/初級1_13-4-2_意向形と思う0712★.pdf'
    },
    {
        id: 109,
        lesson: 13,
        pattern: "[動詞た形/ない形] ほうがいいです",
        meaning: {
            ja: "勧告・忠告。この文型は、勧告や忠告を表すために使用します。「た形／ない形＋ほうがいいです」で、そうしたほうがいいことを勧めます。",
            en: "Advice/Warning. This sentence pattern is used to express advice or warnings. Use 'た形／ない形＋ほうがいいです' to recommend doing or not doing something.",
            zh: "劝告・忠告。這个句型用于表示劝告或忠告。用「た形／ない形＋ほうがいいです」建议做或不做某事。"
        },
        connection: {
            ja: "動詞た形／動詞ない形＋ほうがいいです。動詞のた形やない形の後に「ほうがいいです」を付けます。",
            en: "Verb ta form / Verb nai form + hou ga ii desu. Add 'ほうがいいです' after the verb ta form or nai form.",
            zh: "动词た形／动词ない形＋ほうがいいです。在动词た形或ない形后面加上「ほうがいいです」。"
        },
        usage: {
            ja: "勧告。相手に勧告や忠告をする際に使用します。丁寧な勧告の表現です。",
            en: "Advice. Used when giving advice or warnings to someone. A polite advice expression.",
            zh: "劝告。用于向對方提出劝告或忠告。是禮貌的劝告表达。"
        },
        examples: [
            "薬を飲んだほうがいいです。",
            "タバコを吸わないほうがいいです。",
            "早く寝たほうがいいです。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 8 },
        pdfPath: 'pdf/初級1_13-5-1_【動詞た形ない形】ほうがいいです★.pdf'
    },
    {
        id: 110,
        lesson: 13,
        pattern: "[形容詞/名詞] に なります",
        meaning: {
            ja: "変化。この文型は、変化を表すために使用します。「形容詞／名詞＋になります」で、状態が変化することを表します。",
            en: "Change. This sentence pattern is used to express change. Use '形容詞／名詞＋になります' to express a change in state.",
            zh: "变化。這个句型用于表示变化。用「形容词／名词＋になります」表示状态的变化。"
        },
        connection: {
            ja: "い形容詞（い→く）／な形容詞（だ→に）／名詞（だ→に）＋なります。語尾を変化させて「なります」を付けます。",
            en: "I-adjective (i→ku) / Na-adjective (da→ni) / Noun (da→ni) + narimasu. Change the ending and add 'なります'.",
            zh: "い形容词（い→く）／な形容词（だ→に）／名词（だ→に）＋なります。通过变化词尾加上「なります」。"
        },
        usage: {
            ja: "変化。状態が変化することを表す際に使用します。季節、天気、状況などの変化を表します。",
            en: "Change. Used when expressing a change in state. Expresses changes in seasons, weather, situations, etc.",
            zh: "变化。用于表示状态的变化。表示季节、天气、状况等的变化。"
        },
        examples: [
            "寒くなりました。",
            "静かになりました。",
            "春になりました。"
        ],
        videoParams: { classId: 321, chapterIndex: 13, unitIndex: 9 },
        pdfPath: 'pdf/初級1_13-5-2_～なります★.pdf'
    }
];
