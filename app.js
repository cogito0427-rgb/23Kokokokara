// アプリケーションの状態管理
let currentLevel = null;
let currentTestType = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let correctCount = 0;
let incorrectCount = 0;
let answers = [];
let formPerformance = {
    te: { correct: 0, total: 0 },
    ta: { correct: 0, total: 0 },
    dictionary: { correct: 0, total: 0 },
    potential: { correct: 0, total: 0 },
    passive: { correct: 0, total: 0 },
    causative: { correct: 0, total: 0 },
    causativePassive: { correct: 0, total: 0 }
};
let categoryPerformance = {
    verb: { correct: 0, total: 0 },
    conversation: { correct: 0, total: 0 },
    // 会話問題のサブカテゴリ（タグベース）
    conversation_B1: { correct: 0, total: 0 }, // 質問理解
    conversation_C1: { correct: 0, total: 0 }, // 応答内容
    conversation_V_BASIC: { correct: 0, total: 0 }, // 基礎語彙
    conversation_V_INTERMEDIATE: { correct: 0, total: 0 }, // 中級語彙
    conversation_G_BASIC: { correct: 0, total: 0 }, // 基礎文法
    conversation_G_INTERMEDIATE: { correct: 0, total: 0 } // 中級文法
};
let currentStudent = null; // 現在の学生情報

// 学生データ管理
let students = JSON.parse(localStorage.getItem('japaneseTestStudents')) || [];

// カテゴリ名マッピング
const categoryNames = {
    verb: '動詞活用',
    vocabulary: '語彙',
    grammar: '文法',
    conversation: '会話',
    conversation_B1: '質問理解',
    conversation_C1: '応答内容',
    conversation_V_BASIC: '基礎語彙',
    conversation_V_INTERMEDIATE: '中級語彙',
    conversation_G_BASIC: '基礎文法',
    conversation_G_INTERMEDIATE: '中級文法'
};

// DOM要素
const testTypeSelection = document.getElementById('test-type-selection');
const levelSelection = document.getElementById('level-selection');
const testScreen = document.getElementById('test-screen');
const resultScreen = document.getElementById('result-screen');
const studentInfoScreen = document.getElementById('student-info-screen');
const studentManagementScreen = document.getElementById('student-management-screen');

// テストタイプ選択ボタン
document.querySelectorAll('.test-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentTestType = btn.dataset.type;
        testTypeSelection.classList.add('hidden');
        studentInfoScreen.classList.remove('hidden');
    });
});

// 学生情報入力画面のイベントハンドラー
document.getElementById('start-test-with-info').addEventListener('click', () => {
    const name = document.getElementById('student-name').value.trim();
    const history = document.getElementById('student-history').value.trim();
    const teacher = document.getElementById('teacher-name').value.trim();
    const studentId = document.getElementById('student-id').value.trim();

    if (!name) {
        alert('学生名を入力してください');
        return;
    }

    currentStudent = {
        id: studentId || generateStudentId(),
        name: name,
        history: history,
        teacher: teacher,
        testResults: []
    };

    studentInfoScreen.classList.add('hidden');
    levelSelection.classList.remove('hidden');
});

document.getElementById('skip-info').addEventListener('click', () => {
    currentStudent = null;
    studentInfoScreen.classList.add('hidden');
    levelSelection.classList.remove('hidden');
});

// 学生ID生成
function generateStudentId() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return 'S' + timestamp + random;
}

// 学生データ管理画面のイベントハンドラー
document.getElementById('management-link').addEventListener('click', () => {
    showManagementScreen();
});

document.getElementById('back-to-home').addEventListener('click', () => {
    studentManagementScreen.classList.add('hidden');
    testTypeSelection.classList.remove('hidden');
});

document.getElementById('add-student-btn').addEventListener('click', () => {
    currentStudent = null;
    studentManagementScreen.classList.add('hidden');
    studentInfoScreen.classList.remove('hidden');
});

// 学生データ管理画面を表示
function showManagementScreen() {
    testTypeSelection.classList.add('hidden');
    levelSelection.classList.add('hidden');
    testScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    studentInfoScreen.classList.add('hidden');
    studentManagementScreen.classList.remove('hidden');
    renderStudentList();
}

// 学生リストを表示
function renderStudentList() {
    const studentList = document.getElementById('student-list');
    
    if (students.length === 0) {
        studentList.innerHTML = `
            <div class="empty-state">
                <p>登録されている学生がいません</p>
                <button class="action-btn" onclick="document.getElementById('add-student-btn').click()">
                    新規学生を登録
                </button>
            </div>
        `;
        return;
    }

    studentList.innerHTML = students.map(student => `
        <div class="student-card">
            <div class="student-card-header">
                <span class="student-name">${escapeHtml(student.name)}</span>
                <span class="student-id">${escapeHtml(student.id)}</span>
            </div>
            <div class="student-info">
                <strong>担当教師:</strong> ${escapeHtml(student.teacher || '未設定')}
            </div>
            <div class="student-info">
                <strong>学習歴:</strong> ${escapeHtml(student.history || '未設定')}
            </div>
            <div class="student-info">
                <strong>テスト回数:</strong> ${student.testResults.length}回
            </div>
            <div class="student-actions">
                <button class="action-btn view-btn" onclick="viewStudentDetails('${student.id}')">
                    詳細を見る
                </button>
                <button class="action-btn delete-btn" onclick="deleteStudent('${student.id}')">
                    削除
                </button>
            </div>
        </div>
    `).join('');
}

// 学生詳細を表示
function viewStudentDetails(studentId) {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    let detailsHtml = `
        <div class="student-details">
            <h3>${escapeHtml(student.name)}の詳細</h3>
            <p><strong>学生ID:</strong> ${escapeHtml(student.id)}</p>
            <p><strong>担当教師:</strong> ${escapeHtml(student.teacher || '未設定')}</p>
            <p><strong>学習歴:</strong> ${escapeHtml(student.history || '未設定')}</p>
            <h4>テスト結果 (${student.testResults.length}回)</h4>
    `;

    if (student.testResults.length === 0) {
        detailsHtml += '<p>テスト結果がありません</p>';
    } else {
        student.testResults.forEach((result, index) => {
            detailsHtml += `
                <div class="test-result-item">
                    <p><strong>${index + 1}. ${result.date}</strong></p>
                    <p>レベル: ${result.level} | テストタイプ: ${result.testType}</p>
                    <p>スコア: ${result.score}% (${result.correct}/${result.total})</p>
                    <button class="action-btn" onclick="viewTestResult('${student.id}', ${index})">
                        詳細を見る
                    </button>
                </div>
            `;
        });
    }

    detailsHtml += `
            <button class="action-btn secondary" onclick="showManagementScreen()">戻る</button>
        </div>
    `;

    studentList.innerHTML = detailsHtml;
}

// テスト結果を表示
function viewTestResult(studentId, resultIndex) {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const result = student.testResults[resultIndex];
    
    let resultHtml = `
        <div class="test-result-details">
            <h3>テスト結果詳細</h3>
            <p><strong>日時:</strong> ${result.date}</p>
            <p><strong>レベル:</strong> ${result.level}</p>
            <p><strong>テストタイプ:</strong> ${result.testType}</p>
            <p><strong>スコア:</strong> ${result.score}% (${result.correct}/${result.total})</p>
    `;

    if (result.categoryPerformance) {
        resultHtml += '<h4>カテゴリ別正解率</h4>';
        for (const [category, perf] of Object.entries(result.categoryPerformance)) {
            const percentage = perf.total > 0 ? Math.round((perf.correct / perf.total) * 100) : 0;
            resultHtml += `<p>${category}: ${percentage}% (${perf.correct}/${perf.total})</p>`;
        }
    }

    if (result.formPerformance && Object.keys(result.formPerformance).length > 0) {
        resultHtml += '<h4>動詞形態別正解率</h4>';
        for (const [form, perf] of Object.entries(result.formPerformance)) {
            const percentage = perf.total > 0 ? Math.round((perf.correct / perf.total) * 100) : 0;
            resultHtml += `<p>${form}: ${percentage}% (${perf.correct}/${perf.total})</p>`;
        }
    }

    resultHtml += `
            <button class="action-btn secondary" onclick="viewStudentDetails('${studentId}')">戻る</button>
        </div>
    `;

    studentList.innerHTML = resultHtml;
}

// 学生を削除
function deleteStudent(studentId) {
    if (!confirm('この学生とテスト結果を削除しますか？')) {
        return;
    }

    students = students.filter(s => s.id !== studentId);
    saveStudents();
    renderStudentList();
}

// 学生データを保存
function saveStudents() {
    localStorage.setItem('japaneseTestStudents', JSON.stringify(students));
}

// HTMLエスケープ
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// レベル選択ボタン
document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLevel = btn.dataset.level;
        startTest();
    });
});

// 試験開始
function startTest() {
    currentQuestionIndex = 0;
    correctCount = 0;
    incorrectCount = 0;
    answers = [];
    
    // パフォーマンス初期化
    Object.keys(formPerformance).forEach(key => {
        formPerformance[key] = { correct: 0, total: 0 };
    });
    Object.keys(categoryPerformance).forEach(key => {
        categoryPerformance[key] = { correct: 0, total: 0 };
    });
    
    // 問題を生成
    if (currentTestType === 'comprehensive') {
        currentQuestions = generateComprehensiveQuestions(currentLevel);
    } else {
        currentQuestions = generateVerbQuestions(currentLevel);
    }
    
    // 画面切り替え
    levelSelection.classList.add('hidden');
    testScreen.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    
    // 現在のレベルを表示
    document.getElementById('current-level').textContent = currentLevel;
    document.getElementById('total-questions').textContent = currentQuestions.length;
    
    // 最初の問題を表示
    displayQuestion();
}

// 動詞問題生成
function generateVerbQuestions(level) {
    const verbs = verbDatabase[level];
    const questions = [];
    const formTypes = ['dictionary', 'nai', 'te', 'ta', 'potential', 'passive', 'causative', 'causativePassive'];
    
    // 各動詞からランダムに形態を選んで問題を作成
    verbs.forEach(verb => {
        // 各動詞から2つの形態をテスト
        const shuffledForms = [...formTypes].sort(() => Math.random() - 0.5);
        const selectedForms = shuffledForms.slice(0, 2);
        
        selectedForms.forEach(form => {
            // nai形が動詞データベースにない場合は生成
            let correctAnswer = verb.forms[form];
            if (form === 'nai' && !correctAnswer) {
                // ない形の生成（辞書形の語尾を変換）
                const dictionary = verb.forms.dictionary;
                if (dictionary.endsWith('る')) {
                    correctAnswer = dictionary.slice(0, -1) + 'ない';
                } else if (dictionary.endsWith('く')) {
                    correctAnswer = dictionary.slice(0, -1) + 'かない';
                } else if (dictionary.endsWith('ぐ')) {
                    correctAnswer = dictionary.slice(0, -1) + 'がない';
                } else if (dictionary.endsWith('す')) {
                    correctAnswer = dictionary.slice(0, -1) + 'さない';
                } else if (dictionary.endsWith('つ')) {
                    correctAnswer = dictionary.slice(0, -1) + 'たない';
                } else if (dictionary.endsWith('ぬ') || dictionary.endsWith('ぶ') || dictionary.endsWith('む')) {
                    correctAnswer = dictionary.slice(0, -1) + 'ない';
                } else {
                    correctAnswer = dictionary + 'ない';
                }
            }
            
            questions.push({
                category: 'verb',
                verb: verb,
                form: form,
                formName: formNames[form],
                correctAnswer: correctAnswer
            });
        });
    });
    
    // 問題をシャッフル
    return questions.sort(() => Math.random() - 0.5);
}

// 動詞活用形に対応する自然な質問文（作り直し - より自然な文）
const verbFormQuestions = {
    dictionary: [
        "{verb}の辞書形は何ですか？",
        "{verb}を辞書形に変えてください",
        "{verb}の辞書形を教えてください",
        "{verb}の辞書形はどうなりますか？",
        "{verb}を辞書形にしてください"
    ],
    nai: [
        "{verb}のない形は何ですか？",
        "{verb}をない形に変えてください",
        "{verb}のない形を教えてください",
        "{verb}を使って、ない形で答えてください",
        "{verb}のない形はどうなりますか？",
        "{verb}をない形にしてください"
    ],
    te: [
        "{verb}のて形は何ですか？",
        "{verb}をて形に変えてください",
        "{verb}のて形を教えてください",
        "{verb}を使って、て形で答えてください",
        "{verb}のて形はどうなりますか？",
        "{verb}をて形にしてください",
        "{verb}のて形を作ってください"
    ],
    ta: [
        "{verb}のた形は何ですか？",
        "{verb}をた形に変えてください",
        "{verb}のた形を教えてください",
        "{verb}を使って、た形で答えてください",
        "{verb}のた形はどうなりますか？",
        "{verb}をた形にしてください",
        "{verb}のた形を作ってください"
    ],
    potential: [
        "{verb}の可能形は何ですか？",
        "{verb}を可能形に変えてください",
        "{verb}の可能形を教えてください",
        "{verb}を使って、可能形で答えてください",
        "{verb}の可能形はどうなりますか？",
        "{verb}を可能形にしてください"
    ],
    passive: [
        "{verb}の受身形は何ですか？",
        "{verb}を受身形に変えてください",
        "{verb}の受身形を教えてください",
        "{verb}を使って、受身形で答えてください",
        "{verb}の受身形はどうなりますか？",
        "{verb}を受身形にしてください"
    ],
    causative: [
        "{verb}の使役形は何ですか？",
        "{verb}を使役形に変えてください",
        "{verb}の使役形を教えてください",
        "{verb}を使って、使役形で答えてください",
        "{verb}の使役形はどうなりますか？",
        "{verb}を使役形にしてください"
    ],
    causativePassive: [
        "{verb}の使役受身形は何ですか？",
        "{verb}を使役受身形に変えてください",
        "{verb}の使役受身形を教えてください",
        "{verb}を使って、使役受身形で答えてください",
        "{verb}の使役受身形はどうなりますか？",
        "{verb}を使役受身形にしてください"
    ]
};

// 総合問題生成（会話試験質問バンクのみ使用）
function generateComprehensiveQuestions(level) {
    const questions = [];
    
    // 動詞問題（6問）- 自然な質問文を使用
    const verbs = verbDatabase[level];
    const formTypes = ['dictionary', 'nai', 'te', 'ta', 'potential', 'passive', 'causative', 'causativePassive'];
    const shuffledVerbs = [...verbs].sort(() => Math.random() - 0.5).slice(0, 3);
    
    shuffledVerbs.forEach(verb => {
        const shuffledForms = [...formTypes].sort(() => Math.random() - 0.5).slice(0, 2);
        shuffledForms.forEach(form => {
            // nai形が動詞データベースにない場合は生成
            let correctAnswer = verb.forms[form];
            if (form === 'nai' && !correctAnswer) {
                // ない形の生成（辞書形の語尾を変換）
                const dictionary = verb.forms.dictionary;
                if (dictionary.endsWith('る')) {
                    correctAnswer = dictionary.slice(0, -1) + 'ない';
                } else if (dictionary.endsWith('く')) {
                    correctAnswer = dictionary.slice(0, -1) + 'かない';
                } else if (dictionary.endsWith('ぐ')) {
                    correctAnswer = dictionary.slice(0, -1) + 'がない';
                } else if (dictionary.endsWith('す')) {
                    correctAnswer = dictionary.slice(0, -1) + 'さない';
                } else if (dictionary.endsWith('つ')) {
                    correctAnswer = dictionary.slice(0, -1) + 'たない';
                } else if (dictionary.endsWith('ぬ') || dictionary.endsWith('ぶ') || dictionary.endsWith('む')) {
                    correctAnswer = dictionary.slice(0, -1) + 'ない';
                } else {
                    correctAnswer = dictionary + 'ない';
                }
            }
            
            // 自然な質問文をランダムに選択
            const questionTemplates = verbFormQuestions[form];
            const selectedTemplate = questionTemplates[Math.floor(Math.random() * questionTemplates.length)];
            const naturalQuestion = selectedTemplate.replace('{verb}', verb.reading);
            
            questions.push({
                category: 'verb',
                verb: verb,
                form: form,
                formName: formNames[form],
                question: naturalQuestion, // 自然な質問文
                correctAnswer: correctAnswer
            });
        });
    });
    
    // 会話問題（14問）- conversation-database.jsのみ使用
    if (typeof conversationDatabase !== 'undefined' && conversationDatabase[currentLevel]) {
        const convData = conversationDatabase[currentLevel];
        const shuffledConversation = [...convData].sort(() => Math.random() - 0.5).slice(0, 14);
        shuffledConversation.forEach(conv => {
            questions.push({
                category: 'conversation',
                id: conv.id,
                situation: conv.situation,
                question: conv.question,
                target: conv.target,
                tags: conv.tags,
                correctAnswer: conv.expectedAnswer,
                alternatives: conv.alternatives || [],
                weaknessSign: conv.weaknessSign
            });
        });
    } else {
        // conversationDatabaseが利用できない場合のエラー処理
        console.error('conversationDatabaseが利用できません');
        return [];
    }
    
    // 問題をシャッフル
    return questions.sort(() => Math.random() - 0.5);
}

// 問題表示
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    
    // カテゴリに応じて表示を変える
    if (question.category === 'verb') {
        document.getElementById('verb-kanji').textContent = question.verb.kanji;
        document.getElementById('verb-reading').textContent = question.verb.reading;
        document.getElementById('verb-type').textContent = question.verb.type;
        // 自然な質問文があれば使用、なければ従来の形式
        document.getElementById('question-text').textContent = question.question || `「${question.formName}」を答えてください`;
    } else if (question.category === 'vocabulary') {
        document.getElementById('verb-kanji').textContent = question.word;
        document.getElementById('verb-reading').textContent = question.type;
        document.getElementById('verb-type').textContent = '語彙';
        document.getElementById('question-text').textContent = question.question;
    } else if (question.category === 'grammar') {
        document.getElementById('verb-kanji').textContent = question.topic;
        document.getElementById('verb-reading').textContent = '文法';
        document.getElementById('verb-type').textContent = '文法';
        document.getElementById('question-text').textContent = question.question;
    } else if (question.category === 'conversation') {
        document.getElementById('verb-kanji').textContent = question.situation;
        document.getElementById('verb-reading').textContent = '会話';
        document.getElementById('verb-type').textContent = '会話';
        document.getElementById('question-text').textContent = question.question;
    }
    
    // 入力フィールドをクリア
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    
    // フィードバックをクリア
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('feedback').className = 'feedback';
    
    // 統計更新
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
}

// 回答チェック
document.getElementById('submit-answer').addEventListener('click', checkAnswer);
document.getElementById('answer-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

// 使役受身形の代替形生成（A段＋される）
function generateAlternativeCausativePassive(verb) {
    const dictionary = verb.reading;
    
    // 一段動詞の場合: 辞書形の語幹 + される
    if (verb.type === '一段動詞') {
        const stem = dictionary.slice(0, -1); // 最後の「る」を除去
        return stem + 'される';
    }
    
    // 五段動詞の場合: 未然形 + される
    if (verb.type === '五段動詞') {
        const lastChar = dictionary.slice(-1);
        const stem = dictionary.slice(0, -1);
        
        const aColumnMap = {
            'く': 'か',
            'ぐ': 'が',
            'す': 'さ',
            'つ': 'た',
            'ぬ': 'な',
            'ぶ': 'ば',
            'む': 'ま',
            'る': 'ら',
            'う': 'わ'
        };
        
        const aChar = aColumnMap[lastChar];
        if (aChar) {
            return stem + aChar + 'される';
        }
    }
    
    // 不規則動詞の場合
    if (verb.type === '不規 則動詞') {
        if (dictionary === 'する') {
            return 'せられる';
        }
        if (dictionary === 'くる') {
            return 'こられる';
        }
    }
    
    return null; // 代替形が生成できない場合
}

function checkAnswer() {
    const question = currentQuestions[currentQuestionIndex];
    const userAnswer = document.getElementById('answer-input').value.trim();
    const feedback = document.getElementById('feedback');
    
    // 回答チェック（ひらがな・漢字変換、意味ベース判定、代替案考慮）
    let isCorrect = false;
    
    // ひらがな・漢字変換関数（拡張版）
    const normalizeAnswer = (text) => {
        // 全角英数字を半角に変換
        let normalized = text.replace(/[Ａ-Ｚａ-ｚ０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0))
                            .toLowerCase();
        
        // ひらがなとカタカナの統一（ひらがなに統一）
        const kanaMap = {
            'ア': 'あ', 'イ': 'い', 'ウ': 'う', 'エ': 'え', 'オ': 'お',
            'カ': 'か', 'キ': 'き', 'ク': 'く', 'ケ': 'け', 'コ': 'こ',
            'サ': 'さ', 'シ': 'し', 'ス': 'す', 'セ': 'せ', 'ソ': 'そ',
            'タ': 'た', 'チ': 'ち', 'ツ': 'つ', 'テ': 'て', 'ト': 'と',
            'ナ': 'な', 'ニ': 'に', 'ヌ': 'ぬ', 'ネ': 'ね', 'ノ': 'の',
            'ハ': 'は', 'ヒ': 'ひ', 'フ': 'ふ', 'ヘ': 'へ', 'ホ': 'ほ',
            'マ': 'ま', 'ミ': 'み', 'ム': 'む', 'メ': 'め', 'モ': 'も',
            'ヤ': 'や', 'ユ': 'ゆ', 'ヨ': 'よ',
            'ラ': 'ら', 'リ': 'り', 'ル': 'る', 'レ': 'れ', 'ロ': 'ろ',
            'ワ': 'わ', 'ヲ': 'を', 'ン': 'ん',
            'ガ': 'が', 'ギ': 'ぎ', 'グ': 'ぐ', 'ゲ': 'げ', 'ゴ': 'ご',
            'ザ': 'ざ', 'ジ': 'じ', 'ズ': 'ず', 'ゼ': 'ぜ', 'ゾ': 'ぞ',
            'ダ': 'だ', 'ヂ': 'ぢ', 'ヅ': 'づ', 'デ': 'で', 'ド': 'ど',
            'バ': 'ば', 'ビ': 'び', 'ブ': 'ぶ', 'ベ': 'べ', 'ボ': 'ぼ',
            'パ': 'ぱ', 'ピ': 'ぴ', 'プ': 'ぷ', 'ペ': 'ぺ', 'ポ': 'ぽ',
            'ャ': 'ゃ', 'ュ': 'ゅ', 'ョ': 'ょ',
            'ァ': 'ぁ', 'ィ': 'ぃ', 'ゥ': 'ぅ', 'ェ': 'ぇ', 'ォ': 'ぉ',
            'ッ': 'っ', 'ー': 'ー'
        };
        
        for (const [katakana, hiragana] of Object.entries(kanaMap)) {
            normalized = normalized.replace(new RegExp(katakana, 'g'), hiragana);
        }
        
        return normalized;
    };
    
    const normalizedUserAnswer = normalizeAnswer(userAnswer);
    const normalizedCorrectAnswer = normalizeAnswer(question.correctAnswer);
    
    // 会話問題：代替案と意味ベース判定（大幅強化）
    if (question.category === 'conversation') {
        // 代替案チェック
        if (question.alternatives && question.alternatives.length > 0) {
            const normalizedAlternatives = question.alternatives.map(alt => normalizeAnswer(alt));
            if (normalizedAlternatives.includes(normalizedUserAnswer)) {
                isCorrect = true;
            }
        }
        
        // 日本語としての正しさをチェック
        const isValidJapanese = (text) => {
            // 空文字は無効
            if (text.length === 0) return false;
            
            // ひらがな・カタカナ・漢字・句読点の割合をチェック
            const japaneseChars = text.match(/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3000-\u303F]/g) || [];
            const japaneseRatio = japaneseChars.length / text.length;
            
            // 日本語文字が50%未満の場合は無効とみなす
            if (japaneseRatio < 0.5) return false;
            
            // 意味不明な文字列のチェック（同じ文字の連続）
            const repeatedChars = text.match(/(.)\1{3,}/g);
            if (repeatedChars) return false;
            
            // アルファベットのみの文字列は無効
            if (/^[a-zA-Z]+$/.test(text)) return false;
            
            // 記号のみの文字列は無効
            if (/^[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3000-\u303F]+$/.test(text)) return false;
            
            return true;
        };
        
        // 意味ベース判定（質問の種類に基づく柔軟な判定）
        if (!isCorrect && isValidJapanese(normalizedUserAnswer)) {
            const questionText = question.question;
            const userAnswerText = normalizedUserAnswer;
            
            // 質問の種類を識別
            const isWhatQuestion = /何|なに|なん/.test(questionText);
            const isWhereQuestion = /どこ/.test(questionText);
            const isWhenQuestion = /いつ|何時|なんじ/.test(questionText);
            const isWhoQuestion = /誰|だれ/.test(questionText);
            const isWhyQuestion = /なぜ|どうして/.test(questionText);
            const isHowQuestion = /どうやって|どのように/.test(questionText);
            const isYesNoQuestion = /ですか|ますか/.test(questionText);
            
            // 回答が空でないかチェック
            if (userAnswerText.length > 0) {
                // 「何」の質問：具体的な回答があれば正解
                if (isWhatQuestion && userAnswerText.length >= 2) {
                    isCorrect = true;
                }
                // 「どこ」の質問：場所を示す語が含まれていれば正解
                else if (isWhereQuestion && (userAnswerText.includes('に') || userAnswerText.includes('で') || userAnswerText.length >= 2)) {
                    isCorrect = true;
                }
                // 「いつ」の質問：時間を示す語が含まれていれば正解
                else if (isWhenQuestion && (userAnswerText.includes('時') || userAnswerText.includes('じ') || userAnswerText.includes('日') || userAnswerText.includes('曜') || userAnswerText.length >= 2)) {
                    isCorrect = true;
                }
                // 「誰」の質問：人を示す語が含まれていれば正解
                else if (isWhoQuestion && (userAnswerText.includes('人') || userAnswerText.includes('と') || userAnswerText.length >= 2)) {
                    isCorrect = true;
                }
                // 「なぜ」の質問：理由を示す語が含まれていれば正解
                else if (isWhyQuestion && (userAnswerText.includes('から') || userAnswerText.includes('ので') || userAnswerText.length >= 3)) {
                    isCorrect = true;
                }
                // 「どうやって」の質問：方法を示す語が含まれていれば正解
                else if (isHowQuestion && userAnswerText.length >= 3) {
                    isCorrect = true;
                }
                // はい/いいえの質問：肯定・否定の回答があれば正解
                else if (isYesNoQuestion && (userAnswerText.includes('はい') || userAnswerText.includes('いいえ') || userAnswerText.includes('うん') || userAnswerText.includes('いや'))) {
                    isCorrect = true;
                }
                // その他の質問：意味のある回答（2文字以上）であれば正解
                else if (userAnswerText.length >= 2) {
                    isCorrect = true;
                }
            }
        }
        
        // 完全一致チェック（最終確認）
        if (!isCorrect) {
            isCorrect = normalizedUserAnswer === normalizedCorrectAnswer;
        }
    } 
    // 動詞問題：意味ベース判定を含む拡張判定（漢字許容強化）
    else if (question.category === 'verb') {
        // 代替案チェック
        if (question.alternatives && question.alternatives.length > 0) {
            const normalizedAlternatives = question.alternatives.map(alt => normalizeAnswer(alt));
            if (normalizedAlternatives.includes(normalizedUserAnswer)) {
                isCorrect = true;
            }
        }
        
        // 漢字・ひらがな変換チェック（動詞データベースの情報を利用）
        if (!isCorrect && question.verb) {
            const verbKanji = question.verb.kanji;
            const verbReading = question.verb.reading;
            const correctAnswer = question.correctAnswer;
            
            // 正解に漢字が含まれている場合、ひらがなバージョンもチェック
            if (correctAnswer.includes(verbKanji)) {
                const hiraganaVersion = correctAnswer.replace(verbKanji, verbReading);
                if (normalizedUserAnswer === normalizeAnswer(hiraganaVersion)) {
                    isCorrect = true;
                }
            }
            // 正解にひらがなが含まれている場合、漢字バージョンもチェック
            else if (correctAnswer.includes(verbReading)) {
                const kanjiVersion = correctAnswer.replace(verbReading, verbKanji);
                if (normalizedUserAnswer === normalizeAnswer(kanjiVersion)) {
                    isCorrect = true;
                }
            }
        }
        
        // 活用形の漢字・ひらがな変換チェック（例：飛んで→とんで、とんで→飛んで）
        if (!isCorrect && question.verb) {
            const verbKanji = question.verb.kanji;
            const verbReading = question.verb.reading;
            const correctAnswer = question.correctAnswer;
            
            // 正解の文字列から動詞の読み方を漢字に変換（正規表現でグローバル置換）
            if (correctAnswer.includes(verbReading)) {
                const kanjiVersion = correctAnswer.split(verbReading).join(verbKanji);
                if (normalizedUserAnswer === normalizeAnswer(kanjiVersion)) {
                    isCorrect = true;
                }
            }
            // 正解の文字列から動詞の漢字を読み方に変換（正規表現でグローバル置換）
            if (correctAnswer.includes(verbKanji)) {
                const hiraganaVersion = correctAnswer.split(verbKanji).join(verbReading);
                if (normalizedUserAnswer === normalizeAnswer(hiraganaVersion)) {
                    isCorrect = true;
                }
            }
        }
        
        // 使役受身形の追加判定
        if (!isCorrect && question.form === 'causativePassive') {
            const standardForm = question.correctAnswer;
            const alternativeForm = generateAlternativeCausativePassive(question.verb);
            isCorrect = normalizedUserAnswer === normalizeAnswer(standardForm) || 
                       normalizedUserAnswer === normalizeAnswer(alternativeForm);
        }
        
        // 可能形のら抜き言葉許容（例：食べれる → 食べられる）
        if (!isCorrect && question.form === 'potential') {
            const rareruPattern = /(.+)れる$/;
            const rareruMatch = normalizedUserAnswer.match(rareruPattern);
            if (rareruMatch) {
                const standardPotential = rareruMatch[1] + 'られる';
                if (standardPotential === normalizedCorrectAnswer) {
                    isCorrect = true;
                }
            }
        }
        
        // 完全一致チェック
        if (!isCorrect) {
            isCorrect = normalizedUserAnswer === normalizedCorrectAnswer;
        }
    }
    // その他の問題：完全一致＋ひらがな・漢字変換
    else {
        isCorrect = normalizedUserAnswer === normalizedCorrectAnswer;
        
        // 代替案がある場合はチェック
        if (!isCorrect && question.alternatives && question.alternatives.length > 0) {
            const normalizedAlternatives = question.alternatives.map(alt => normalizeAnswer(alt));
            isCorrect = normalizedAlternatives.includes(normalizedUserAnswer);
        }
    }
    
    // カテゴリ別パフォーマンス記録
    categoryPerformance[question.category].total++;
    
    if (question.category === 'verb') {
        formPerformance[question.form].total++;
    } else if (question.category === 'conversation' && question.tags) {
        // 会話問題のタグに基づいてサブカテゴリを記録
        question.tags.forEach(tag => {
            const subCategoryKey = `conversation_${tag}`;
            if (categoryPerformance[subCategoryKey]) {
                categoryPerformance[subCategoryKey].total++;
            }
        });
    }
    
    if (isCorrect) {
        correctCount++;
        categoryPerformance[question.category].correct++;
        if (question.category === 'verb') {
            formPerformance[question.form].correct++;
        } else if (question.category === 'conversation' && question.tags) {
            // 会話問題のタグに基づいてサブカテゴリの正解を記録
            question.tags.forEach(tag => {
                const subCategoryKey = `conversation_${tag}`;
                if (categoryPerformance[subCategoryKey]) {
                    categoryPerformance[subCategoryKey].correct++;
                }
            });
        }
        feedback.innerHTML = '<span class="correct">○ 正解！</span>';
        feedback.classList.add('correct');
    } else {
        incorrectCount++;
        feedback.innerHTML = `<span class="incorrect">× 不正解<br>正解: ${question.correctAnswer}</span>`;
        feedback.classList.add('incorrect');
    }
    
    answers.push({
        question: question,
        userAnswer: userAnswer,
        correct: isCorrect
    });
    
    // 統計更新
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
    
    // 次の問題へ
    setTimeout(() => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

// 結果表示
function showResults() {
    testScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const totalQuestions = currentQuestions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-correct').textContent = correctCount;
    document.getElementById('final-total').textContent = totalQuestions;
    document.getElementById('final-level').textContent = currentLevel;
    
    // 学生がいる場合、テスト結果を保存
    if (currentStudent) {
        saveTestResult(score, totalQuestions);
    }
    
    // 総合テストの場合はロジックツリーを表示
    if (currentTestType === 'comprehensive') {
        document.getElementById('logic-tree-section').classList.remove('hidden');
        displayCategoryPerformance();
        displayRadarChart();
        displayLogicTree();
        generateComprehensiveLearningPlan();
    } else {
        document.getElementById('logic-tree-section').classList.add('hidden');
        displayFormPerformance();
        generateLearningPlan();
    }
}

// テスト結果を学生データに保存
function saveTestResult(score, totalQuestions) {
    const testResult = {
        date: new Date().toLocaleString('ja-JP'),
        level: currentLevel,
        testType: currentTestType,
        score: score,
        correct: correctCount,
        total: totalQuestions,
        categoryPerformance: JSON.parse(JSON.stringify(categoryPerformance)),
        formPerformance: JSON.parse(JSON.stringify(formPerformance)),
        answers: JSON.parse(JSON.stringify(answers))
    };
    
    // 既存の学生を探す
    let existingStudent = students.find(s => s.id === currentStudent.id);
    
    if (existingStudent) {
        // 既存の学生に結果を追加
        existingStudent.testResults.push(testResult);
        // 学生情報を更新
        existingStudent.name = currentStudent.name;
        existingStudent.history = currentStudent.history;
        existingStudent.teacher = currentStudent.teacher;
    } else {
        // 新しい学生として追加
        currentStudent.testResults.push(testResult);
        students.push(currentStudent);
    }
    
    saveStudents();
}

// 形態別パフォーマンス表示
function displayFormPerformance() {
    const container = document.getElementById('category-performance');
    container.innerHTML = '';
    
    Object.keys(formPerformance).forEach(form => {
        const perf = formPerformance[form];
        if (perf.total > 0) {
            const percentage = Math.round((perf.correct / perf.total) * 100);
            const div = document.createElement('div');
            div.className = 'form-performance-item';
            div.innerHTML = `
                <div class="form-name">${formNames[form]}</div>
                <div class="form-bar">
                    <div class="form-bar-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="form-percentage">${percentage}% (${perf.correct}/${perf.total})</div>
            `;
            container.appendChild(div);
        }
    });
}

// カテゴリ別パフォーマンス表示
function displayCategoryPerformance() {
    const container = document.getElementById('category-performance');
    container.innerHTML = '';
    
    // メインカテゴリのみを表示（サブカテゴリは除外）
    const mainCategories = ['verb', 'conversation'];
    
    mainCategories.forEach(category => {
        const perf = categoryPerformance[category];
        if (perf.total > 0) {
            const percentage = Math.round((perf.correct / perf.total) * 100);
            const div = document.createElement('div');
            div.className = 'form-performance-item';
            div.innerHTML = `
                <div class="form-name">${categoryNames[category]}</div>
                <div class="form-bar">
                    <div class="form-bar-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="form-percentage">${percentage}% (${perf.correct}/${perf.total})</div>
            `;
            container.appendChild(div);
        }
    });
    
    // 会話のサブカテゴリを表示
    const conversationSubCategories = ['conversation_B1', 'conversation_C1', 'conversation_V_BASIC', 'conversation_V_INTERMEDIATE', 'conversation_G_BASIC', 'conversation_G_INTERMEDIATE'];
    let hasSubCategories = false;
    
    conversationSubCategories.forEach(subCategory => {
        const perf = categoryPerformance[subCategory];
        if (perf.total > 0) {
            hasSubCategories = true;
            const percentage = Math.round((perf.correct / perf.total) * 100);
            const div = document.createElement('div');
            div.className = 'form-performance-item';
            div.innerHTML = `
                <div class="form-name" style="font-size: 0.9em; color: #666;">　${categoryNames[subCategory]}</div>
                <div class="form-bar">
                    <div class="form-bar-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="form-percentage">${percentage}% (${perf.correct}/${perf.total})</div>
            `;
            container.appendChild(div);
        }
    });
}

// レーダーチャート表示
function displayRadarChart() {
    const ctx = document.getElementById('radar-chart');
    if (!ctx) return;
    
    // 既存のチャートがあれば破棄
    if (window.radarChartInstance) {
        window.radarChartInstance.destroy();
    }
    
    // カテゴリ別正解率を計算（6つの主要項目）
    const data = [];
    const labels = [];
    
    // 6つの主要項目を定義
    const radarCategories = [
        { key: 'verb', name: '動詞活用' },
        { key: 'conversation', name: '会話' },
        { key: 'conversation_B1', name: '質問理解' },
        { key: 'conversation_C1', name: '応答内容' },
        { key: 'vocabulary', name: '語彙' },
        { key: 'grammar', name: '文法' }
    ];
    
    radarCategories.forEach(cat => {
        let percentage = 0;
        
        if (cat.key === 'vocabulary') {
            // 語彙：基礎語彙と中級語彙の平均
            const vBasic = categoryPerformance['conversation_V_BASIC'];
            const vInter = categoryPerformance['conversation_V_INTERMEDIATE'];
            if (vBasic.total > 0 || vInter.total > 0) {
                const basicRate = vBasic.total > 0 ? (vBasic.correct / vBasic.total) * 100 : 0;
                const interRate = vInter.total > 0 ? (vInter.correct / vInter.total) * 100 : 0;
                if (vBasic.total > 0 && vInter.total > 0) {
                    percentage = Math.round((basicRate + interRate) / 2);
                } else if (vBasic.total > 0) {
                    percentage = Math.round(basicRate);
                } else {
                    percentage = Math.round(interRate);
                }
            }
        } else if (cat.key === 'grammar') {
            // 文法：基礎文法と中級文法の平均
            const gBasic = categoryPerformance['conversation_G_BASIC'];
            const gInter = categoryPerformance['conversation_G_INTERMEDIATE'];
            if (gBasic.total > 0 || gInter.total > 0) {
                const basicRate = gBasic.total > 0 ? (gBasic.correct / gBasic.total) * 100 : 0;
                const interRate = gInter.total > 0 ? (gInter.correct / gInter.total) * 100 : 0;
                if (gBasic.total > 0 && gInter.total > 0) {
                    percentage = Math.round((basicRate + interRate) / 2);
                } else if (gBasic.total > 0) {
                    percentage = Math.round(basicRate);
                } else {
                    percentage = Math.round(interRate);
                }
            }
        } else {
            // その他のカテゴリ
            const perf = categoryPerformance[cat.key];
            if (perf.total > 0) {
                percentage = Math.round((perf.correct / perf.total) * 100);
            }
        }
        
        data.push(percentage);
        labels.push(cat.name);
    });
    
    window.radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: '正解率',
                data: data,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(102, 126, 234, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// 15日間学習プラン生成
function generateLearningPlan() {
    const container = document.getElementById('learning-plan-content');
    const weakForms = identifyWeakForms();
    
    let plan = '';
    
    // 弱点形態に基づいて学習プランを作成
    if (weakForms.length > 0) {
        plan += `<p class="plan-intro">特に以下の形態を重点的に練習しましょう：</p>`;
        plan += `<ul class="weak-forms">`;
        weakForms.forEach(form => {
            plan += `<li>${formNames[form]}</li>`;
        });
        plan += `</ul>`;
    } else {
        plan += `<p class="plan-intro">全体的に良好な成績です！バランスよく復習しましょう。</p>`;
    }
    
    // 15日間の詳細プラン
    plan += `<div class="daily-plan">`;
    
    const dailyTasks = generateDailyTasks(weakForms);
    
    for (let day = 1; day <= 15; day++) {
        const task = dailyTasks[day - 1];
        plan += `
            <div class="day-plan">
                <div class="day-number">Day ${day}</div>
                <div class="day-content">
                    <h4>${task.title}</h4>
                    <p>${task.description}</p>
                    <ul class="day-tasks">
                        ${task.tasks.map(t => `<li>${t}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }
    
    plan += `</div>`;
    
    container.innerHTML = plan;
}

// 弱点形態の特定
function identifyWeakForms() {
    const weakForms = [];
    const threshold = 0.7; // 70%以下を弱点とみなす
    
    Object.keys(formPerformance).forEach(form => {
        const perf = formPerformance[form];
        if (perf.total > 0 && (perf.correct / perf.total) < threshold) {
            weakForms.push(form);
        }
    });
    
    return weakForms;
}

// 日次タスク生成
function generateDailyTasks(weakForms) {
    const tasks = [];
    
    // Day 1-3: 基礎復習
    tasks.push({
        title: "基礎復習：て形・た形",
        description: "最も基本的な活用形から始めましょう",
        tasks: [
            "N5レベルの動詞10個のて形・た形を練習",
            "活用ルールの復習（五段動詞、一段動詞、不規則動詞）",
            "フラッシュカードで反復練習"
        ]
    });
    
    tasks.push({
        title: "辞書形・可能形の練習",
        description: "動詞の基本形と可能性を表す形",
        tasks: [
            "辞書形から可能形への変換練習",
            "日常会話で使える可能形の例文作成",
            "可能形の否定形も練習"
        ]
    });
    
    tasks.push({
        title: "復習と確認テスト",
        description: "3日間の学習成果を確認",
        tasks: [
            "これまで学んだ形態のミニテスト",
            "間違えた問題の復習",
            "弱点の洗い出し"
        ]
    });
    
    // Day 4-6: 受身形・使役形
    tasks.push({
        title: "受身形の導入",
        description: "受け身の表現を学びましょう",
        tasks: [
            "受身形の作り方ルール学習",
            "N4レベルの動詞で受身形練習",
            "受身文の例文作成"
        ]
    });
    
    tasks.push({
        title: "使役形の導入",
        description: "使役の表現を学びましょう",
        tasks: [
            "使役形の作り方ルール学習",
            "使役形の練習（させる、させる）",
            "使役文の意味理解"
        ]
    });
    
    tasks.push({
        title: "受身形・使役形の復習",
        description: "複雑な形態の定着",
        tasks: [
            "受身形と使役形の比較練習",
            "混合問題に挑戦",
            "実際の文章での使用確認"
        ]
    });
    
    // Day 7-9: 使役受身形と応用
    tasks.push({
        title: "使役受身形の導入",
        description: "最も複雑な活用形に挑戦",
        tasks: [
            "使役受身形の作り方学習",
            "段階的な練習（使役→使役受身）",
            "使役受身の使用場面理解"
        ]
    });
    
    tasks.push({
        title: "全形態の統合練習",
        description: "学んだ全ての形態を組み合わせて",
        tasks: [
            "7つの形態をランダムに出題",
            "形態間の変換練習",
            "スピードテストに挑戦"
        ]
    });
    
    tasks.push({
        title: "中間確認テスト",
        description: "ここまでの学習成果を確認",
        tasks: [
            "全形態を含む総合テスト",
            "弱点形態の特定",
            "学習計画の調整"
        ]
    });
    
    // Day 10-12: レベル別強化
    tasks.push({
        title: "弱点形態の集中練習",
        description: "テスト結果に基づいた強化",
        tasks: [
            `${weakForms.length > 0 ? weakForms.map(f => formNames[f]).join('、') + 'を重点的に' : '全形態をバランスよく'}練習`,
            "類似動詞での活用練習",
            "間違いやすいパターンの確認"
        ]
    });
    
    tasks.push({
        title: "文脈での活用練習",
        description: "実際の文章で動詞を使う",
        tasks: [
            "短文作成練習",
            "会話文での動詞活用",
            "自然な日本語表現の学習"
        ]
    });
    
    tasks.push({
        title: "上級レベル動詞に挑戦",
        description: currentLevel === "N5" || currentLevel === "N4" ? "N3レベルの動詞も練習" : "現在のレベルを深める",
        tasks: [
            currentLevel === "N5" || currentLevel === "N4" ? "N3レベル動詞の活用練習" : "同レベルの新しい動詞を学習",
            "複合動詞の活用",
            "慣用句での動詞使用"
        ]
    });
    
    // Day 13-15: 総仕上げ
    tasks.push({
        title: "総合復習",
        description: "全ての形態の最終確認",
        tasks: [
            "全形態の徹底復習",
            "過去の間違い問題の再挑戦",
            "タイムトライアル"
        ]
    });
    
    tasks.push({
        title: "実践模擬テスト",
        description: "本番形式のテストに挑戦",
        tasks: [
            "本番と同じ形式の模擬テスト",
            "時間内での解答練習",
            "自己採点と分析"
        ]
    });
    
    tasks.push({
        title: "最終確認と今後の計画",
        description: "学習成果の確認と次のステップ",
        tasks: [
            "最終テスト実施",
            "学習成果の振り返り",
            "次のレベルへの準備または現在のレベルの維持計画"
        ]
    });
    
    return tasks;
}

// 再挑戦ボタン
document.getElementById('retry-btn').addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startTest();
});

// レベル変更ボタン
document.getElementById('change-level-btn').addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    testTypeSelection.classList.remove('hidden');
    currentTestType = null;
});

// 結果ダウンロードボタン
document.getElementById('download-report').addEventListener('click', () => {
    const report = generateReport();
    downloadReport(report);
});

// レポート生成
function generateReport() {
    const totalQuestions = currentQuestions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    
    let report = `日本語${currentTestType === 'comprehensive' ? '総合能力' : '動詞形態'}試験結果\n`;
    report += `====================\n\n`;
    report += `レベル: ${currentLevel}\n`;
    report += `テストタイプ: ${currentTestType === 'comprehensive' ? '総合テスト' : '動詞形態のみ'}\n`;
    report += `日時: ${new Date().toLocaleString('ja-JP')}\n\n`;
    report += `スコア: ${score}%\n`;
    report += `正解数: ${correctCount}/${totalQuestions}\n\n`;
    
    if (currentTestType === 'comprehensive') {
        report += `カテゴリ別正解率:\n`;
        Object.keys(categoryPerformance).forEach(category => {
            const perf = categoryPerformance[category];
            if (perf.total > 0) {
                const percentage = Math.round((perf.correct / perf.total) * 100);
                report += `  ${categoryNames[category]}: ${percentage}% (${perf.correct}/${perf.total})\n`;
            }
        });
    } else {
        report += `形態別正解率:\n`;
        Object.keys(formPerformance).forEach(form => {
            const perf = formPerformance[form];
            if (perf.total > 0) {
                const percentage = Math.round((perf.correct / perf.total) * 100);
                report += `  ${formNames[form]}: ${percentage}% (${perf.correct}/${perf.total})\n`;
            }
        });
    }
    
    report += `\n詳細回答:\n`;
    answers.forEach((answer, index) => {
        if (answer.question.category === 'verb') {
            report += `${index + 1}. ${answer.question.verb.kanji} (${answer.question.verb.reading}) - ${answer.question.formName}\n`;
        } else {
            report += `${index + 1}. [${categoryNames[answer.question.category]}] ${answer.question.question}\n`;
        }
        report += `   回答: ${answer.userAnswer}\n`;
        report += `   正解: ${answer.question.correctAnswer}\n`;
        report += `   結果: ${answer.correct ? '○' : '×'}\n\n`;
    });
    
    return report;
}

// レポートダウンロード
function downloadReport(content) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const testType = currentTestType === 'comprehensive' ? 'comprehensive' : 'verb';
    a.download = `japanese_test_${testType}_${currentLevel}_${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ロジックツリー表示
function displayLogicTree() {
    const container = document.getElementById('logic-tree');
    container.innerHTML = '';
    
    const treeData = buildLogicTree();
    container.appendChild(renderLogicTreeNode(treeData));
}

// ロジックツリーデータ構築
function buildLogicTree() {
    const threshold = 0.7;
    const weakCategories = [];
    const strongCategories = [];
    
    // メインカテゴリのみを対象にする
    const mainCategories = ['verb', 'conversation'];
    
    mainCategories.forEach(category => {
        const perf = categoryPerformance[category];
        if (perf.total > 0) {
            const percentage = perf.correct / perf.total;
            if (percentage < threshold) {
                weakCategories.push({
                    name: categoryNames[category],
                    percentage: Math.round(percentage * 100),
                    details: getCategoryDetails(category)
                });
            } else {
                strongCategories.push({
                    name: categoryNames[category],
                    percentage: Math.round(percentage * 100)
                });
            }
        }
    });
    
    return {
        name: '日本語能力',
        percentage: Math.round((correctCount / currentQuestions.length) * 100),
        children: [
            {
                name: '強み',
                children: strongCategories
            },
            {
                name: '改善が必要',
                children: weakCategories
            }
        ]
    };
}

// カテゴリ詳細取得
function getCategoryDetails(category) {
    const details = [];
    
    if (category === 'verb') {
        Object.keys(formPerformance).forEach(form => {
            const perf = formPerformance[form];
            if (perf.total > 0) {
                const percentage = Math.round((perf.correct / perf.total) * 100);
                if (percentage < 70) {
                    details.push({
                        name: formNames[form],
                        percentage: percentage
                    });
                }
            }
        });
    }
    
    return details;
}

// ロジックツリーノード描画
function renderLogicTreeNode(node) {
    const div = document.createElement('div');
    div.className = 'tree-node';
    
    const percentage = node.percentage !== undefined ? node.percentage : 0;
    const colorClass = percentage >= 80 ? 'strong' : percentage >= 60 ? 'medium' : 'weak';
    
    div.innerHTML = `
        <div class="node-content ${colorClass}">
            <span class="node-name">${node.name}</span>
            ${percentage > 0 ? `<span class="node-percentage">${percentage}%</span>` : ''}
        </div>
    `;
    
    if (node.children && node.children.length > 0) {
        const childrenContainer = document.createElement('div');
        childrenContainer.className = 'node-children';
        
        node.children.forEach(child => {
            childrenContainer.appendChild(renderLogicTreeNode(child));
        });
        
        div.appendChild(childrenContainer);
    }
    
    return div;
}

// 総合学習プラン生成
function generateComprehensiveLearningPlan() {
    const container = document.getElementById('learning-plan-content');
    const weakCategories = identifyWeakCategories();
    
    let plan = '';
    
    if (weakCategories.length > 0) {
        plan += `<p class="plan-intro">特に以下のカテゴリを重点的に練習しましょう：</p>`;
        plan += `<ul class="weak-forms">`;
        weakCategories.forEach(cat => {
            plan += `<li>${categoryNames[cat]}</li>`;
        });
        plan += `</ul>`;
    } else {
        plan += `<p class="plan-intro">全体的に良好な成績です！バランスよく復習しましょう。</p>`;
    }
    
    // 15日間の詳細プラン
    plan += `<div class="daily-plan">`;
    
    const dailyTasks = generateComprehensiveDailyTasks(weakCategories);
    
    for (let day = 1; day <= 15; day++) {
        const task = dailyTasks[day - 1];
        plan += `
            <div class="day-plan">
                <div class="day-number">Day ${day}</div>
                <div class="day-content">
                    <h4>${task.title}</h4>
                    <p>${task.description}</p>
                    <ul class="day-tasks">
                        ${task.tasks.map(t => `<li>${t}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }
    
    plan += `</div>`;
    
    container.innerHTML = plan;
}

// 弱点カテゴリの特定
function identifyWeakCategories() {
    const weakCategories = [];
    const threshold = 0.7;
    
    // メインカテゴリのみを対象にする
    const mainCategories = ['verb', 'conversation'];
    
    mainCategories.forEach(category => {
        const perf = categoryPerformance[category];
        if (perf.total > 0 && (perf.correct / perf.total) < threshold) {
            weakCategories.push(category);
        }
    });
    
    return weakCategories;
}

// 総合日次タスク生成（より具体的に何が必要かを提示）
function generateComprehensiveDailyTasks(weakCategories) {
    const tasks = [];
    
    // 会話のサブカテゴリ弱点を特定
    const weakConversationSubCategories = [];
    const conversationSubCategories = ['conversation_B1', 'conversation_C1', 'conversation_V_BASIC', 'conversation_V_INTERMEDIATE', 'conversation_G_BASIC', 'conversation_G_INTERMEDIATE'];
    
    conversationSubCategories.forEach(subCat => {
        const perf = categoryPerformance[subCat];
        if (perf.total > 0 && (perf.correct / perf.total) < 0.7) {
            weakConversationSubCategories.push(subCat);
        }
    });
    
    // Day 1-3: 基礎強化
    tasks.push({
        title: "基礎力の確認",
        description: "全カテゴリの基礎を確認",
        estimatedTime: "30分",
        resources: "動詞活用表、基礎語彙リスト",
        tasks: [
            weakCategories.includes('verb') ? "動詞活用：基本形（辞書形・て形・た形）の徹底復習 - 具体的には「食べる→たべて→たべた」「見る→みて→みた」など10個の動詞を練習" : "動詞活用：基本形の確認 - 辞書形・て形・た形の変換を5個復習",
            weakCategories.includes('conversation') ? "会話表現：日常挨拶と基本フレーズの復習 - 「おはようございます」「ありがとうございます」「すみません」など10個のフレーズを覚える" : "会話表現：基本フレーズの確認 - 日常挨拶5個を復習",
            weakConversationSubCategories.includes('conversation_V_BASIC') ? "語彙：N5レベルの基本動詞・形容詞の復習 - 「食べる」「飲む」「行く」「来る」「大きい」「小さい」など20個の単語を覚える" : "語彙：基本語彙の確認 - 基本動詞5個を復習"
        ],
        successCriteria: "基本形の変換がスムーズにできる、基本フレーズを即座に言える"
    });
    
    tasks.push({
        title: "会話力の強化",
        description: "日常会話で使える表現を学ぶ",
        estimatedTime: "45分",
        resources: "会話例文集、音声教材",
        tasks: [
            weakConversationSubCategories.includes('conversation_B1') ? "質問理解：基本的な質問文（何、どこ、いつ、誰）の練習 - 「何をしますか？」「どこに行きますか？」「いつ来ますか？」「誰と行きますか？」など10個の質問に即答できるようにする" : "質問理解：質問文の確認 - 基本的な質問5個を復習",
            weakConversationSubCategories.includes('conversation_C1') ? "応答内容：基本的な応答パターン（肯定・否定）の練習 - 「はい、〜です」「いいえ、〜じゃありません」などのパターンを10個練習" : "応答内容：応答パターンの確認 - 肯定・否定のパターン5個を復習",
            "ロールプレイング：日常シチュエーション（買い物、道案内、自己紹介） - 友達とペアになって実際に会話を練習",
            "自然な日本語表現：あいづち、フィラー（えっと、その〜）の使用 - 自然な会話の流れを作るために、適切なあいづちを覚える"
        ],
        successCriteria: "質問に対して適切に応答できる、自然なあいづちが使える"
    });
    
    tasks.push({
        title: "復習と確認",
        description: "3日間の学習成果を確認",
        estimatedTime: "20分",
        resources: "ミニテスト問題集",
        tasks: [
            "ミニテスト：動詞活用10問＋会話表現10問 - 時間制限なしで実施",
            "間違えた問題の復習と原因分析 - なぜ間違えたのかをノートに書き出す",
            "弱点の再確認と学習計画の調整 - 次の3日間の重点項目を決める"
        ],
        successCriteria: "ミニテストで70%以上の正解率、間違いの原因が明確になっている"
    });
    
    // Day 4-6: 弱点集中
    tasks.push({
        title: "弱点カテゴリ集中トレーニング",
        description: weakCategories.length > 0 ? weakCategories.map(c => categoryNames[c]).join('・') + "を集中強化" : "バランス強化",
        estimatedTime: "60分",
        resources: "弱点カテゴリ別問題集",
        tasks: weakCategories.map(cat => {
            const catTasks = {
                verb: "動詞活用形の徹底練習：間違いやすい形態（使役受身、可能形）の反復練習、活用ルールの再確認 - 具体的には「食べる→たべさせられる」「見る→みられる」など15個の動詞を練習、活用ルールをノートにまとめる",
                conversation: "会話表現の実践練習：シチュエーション別フレーズの暗記、実際の場面を想定した練習 - 買い物、道案内、自己紹介、電話など5つのシチュエーションのフレーズを各10個覚える"
            };
            return catTasks[cat] || `${categoryNames[cat]}の強化練習`;
        }),
        successCriteria: "弱点カテゴリの問題で80%以上の正解率"
    });
    
    tasks.push({
        title: "統合練習",
        description: "学んだ要素を組み合わせて練習",
        estimatedTime: "45分",
        resources: "作文用紙、会話例文集",
        tasks: [
            "動詞活用を含む会話文作成（例：「昨日、友達と映画を見に行きました」） - 5つの異なるシチュエーションで会話文を作成",
            "自然な日本語表現の練習（丁寧語、普通体の使い分け） - 友達との会話と先生との会話で適切に使い分ける練習",
            "総合問題：動詞活用6問＋会話表現14問の模擬テスト - 時間制限なしで実施し、弱点を特定"
        ],
        successCriteria: "会話文が自然に作成できる、丁寧語と普通体を適切に使い分けられる"
    });
    
    tasks.push({
        title: "中間チェック",
        description: "学習進捗の確認",
        estimatedTime: "30分",
        resources: "進捗記録シート",
        tasks: [
            "総合模擬テスト：時間制限なしで実施 - 20問の総合テストを実施",
            "学習計画の調整：弱点カテゴリの再評価 - 正解率が低いカテゴリを特定し、学習時間を調整",
            "達成度の可視化：スコアの記録と比較 - 前回のスコアと比較して進捗を確認"
        ],
        successCriteria: "総合スコアが前回より5%以上向上している"
    });
    
    // Day 7-9: 応用力養成
    tasks.push({
        title: "実践的な日本語使用",
        description: "実際の場面を想定した練習",
        estimatedTime: "60分",
        resources: "メール例文、電話会話スクリプト",
        tasks: [
            "メール作成練習：友人へのメール、先生へのメール - 各1通ずつ実際に書いてみる",
            "電話対応シミュレーション：アポイントメント、問い合わせ - 友達とペアになって電話会話を練習",
            "プレゼンテーション準備：自己紹介、趣味の説明 - 3分間のプレゼンテーションを準備し、実際に発表する"
        ],
        successCriteria: "メールが自然に書ける、電話会話で適切に応答できる、プレゼンテーションがスムーズにできる"
    });
    
    tasks.push({
        title: "読解・聴解強化",
        description: "インプット力の向上",
        estimatedTime: "45分",
        resources: "レベル別読解教材、YouTube日本語動画",
        tasks: [
            weakConversationSubCategories.includes('conversation_V_INTERMEDIATE') ? "読解練習：中級レベルの短文読解 - 200字程度の短文を5つ読み、内容を理解する" : "読解練習：レベルに合わせた読解 - 100字程度の短文を3つ読み、内容を理解する",
            "聴解練習：YouTube日本語動画、NHKニュース（レベルに合わせて） - 5分間の動画を1つ見て、内容を理解する",
            "内容理解の確認：要約の作成、質問への回答 - 読んだり聞いたりした内容を自分の言葉で要約する"
        ],
        successCriteria: "読んだ内容の80%以上を理解できる、聞いた内容の要点を把握できる"
    });
    
    tasks.push({
        title: "表現の幅を広げる",
        description: "多様な日本語表現を学ぶ",
        estimatedTime: "40分",
        resources: "敬語表現集、慣用句集",
        tasks: [
            weakConversationSubCategories.includes('conversation_G_INTERMEDIATE') ? "文法：中級文法項目（〜てみる、〜ておく、〜てある）の練習 - 各文法項目を5つの例文で練習" : "文法：基礎文法の確認 - 助詞（は、が、を、に、で）の使い分けを5つの例文で復習",
            "敬語の基礎：丁寧語（です・ます）、謙譲語（お〜する）、尊敬語（お〜になる） - 各敬語を5つの例文で練習",
            "慣用句・ことわざ：日常で使える表現10個 - 「猫の手も借りたい」「七転び八起き」など日常で使える慣用句を覚える",
            "書き言葉と話し言葉の違い：論文と会話の違い - 同じ内容を書き言葉と話し言葉で表現し、違いを理解する"
        ],
        successCriteria: "敬語を適切に使える、慣用句を会話で使える"
    });
    
    // Day 10-12: レベル別強化
    tasks.push({
        title: "弱点カテゴリの集中練習",
        description: "テスト結果に基づいた強化",
        estimatedTime: "60分",
        resources: "弱点カテゴリ別問題集",
        tasks: weakCategories.map(cat => {
            const catTasks = {
                verb: "動詞活用形の徹底練習：間違いやすいパターンの確認、類似動詞での活用練習、例外動詞の暗記 - 20個の動詞で活用練習、例外動詞（する、くる、行く）を重点的に練習",
                conversation: "会話表現の実践練習：弱点タグに基づいた強化（質問理解、応答内容、語彙、文法） - 弱点タグごとに10個の例文を練習"
            };
            return catTasks[cat] || `${categoryNames[cat]}の強化練習`;
        }),
        successCriteria: "弱点カテゴリの問題で85%以上の正解率"
    });
    
    tasks.push({
        title: "文脈での活用練習",
        description: "実際の文章で表現を使う",
        estimatedTime: "45分",
        resources: "作文用紙、日記テemplates",
        tasks: [
            "短文作成練習：日記、感想文 - 毎日の日記を100字程度で書く、読んだ本や見た映画の感想を100字程度で書く",
            "会話文での動詞活用：自然な会話文の作成 - 友達との会話を想定し、動詞活用を含む会話文を5つ作成",
            "自然な日本語表現の学習：ネイティブスピーカーの表現を模倣 - YouTubeやドラマで使われている自然な表現を10個覚える"
        ],
        successCriteria: "日記がスムーズに書ける、自然な会話文が作成できる"
    });
    
    tasks.push({
        title: "上級レベルに挑戦",
        description: currentLevel === "N5" || currentLevel === "N4" ? "N3レベルの表現も練習" : "現在のレベルを深める",
        estimatedTime: "50分",
        resources: "上級レベル問題集",
        tasks: [
            currentLevel === "N5" || currentLevel === "N4" ? "N3レベル動詞の活用練習：複合動詞、不規則動詞 - 「立ち上がる」「持ち上げる」などの複合動詞を10個練習" : "同レベルの新しい表現を学習 - 新しい動詞10個、新しい会話表現10個を覚える",
            "複合的な会話表現：複数の文法項目を組み合わせた表現 - 「〜て、〜から、〜ので」など複数の文法項目を組み合わせた文を5つ作成",
            "慣用句での動詞使用：日常で使える慣用句10個 - 「目が覚める」「口が軽い」など動詞を含む慣用句を覚える"
        ],
        successCriteria: "上級レベルの表現を理解し、使える"
    });
    
    // Day 13-15: 仕上げと今後
    tasks.push({
        title: "総仕上げ",
        description: "全てのカテゴリの最終確認",
        estimatedTime: "60分",
        resources: "総合問題集",
        tasks: [
            "動詞活用の徹底復習：全活用形の総チェック - すべての活用形（辞書形、て形、た形、可能形、受身形、使役形、使役受身形）を10個の動詞で確認",
            "会話表現の復習：全シチュエーションのフレーズ確認 - 買い物、道案内、自己紹介、電話、メールなどすべてのシチュエーションのフレーズを復習",
            "過去の間違い問題の再挑戦：間違えた問題の徹底克服 - 過去のテストで間違えた問題をすべて解き直す"
        ],
        successCriteria: "全活用形がスムーズにできる、すべてのシチュエーションのフレーズを即座に言える"
    });
    
    tasks.push({
        title: "実践模擬テスト",
        description: "本番形式のテストに挑戦",
        estimatedTime: "30分",
        resources: "模擬試験問題",
        tasks: [
            "本番と同じ形式の模擬テスト：時間制限あり（20問/30分） - 実際の試験と同じ条件でテストを実施",
            "時間内での解答練習：時間配分の確認 - 1問あたり1分30秒のペースで解答できるように練習",
            "自己採点と分析：弱点の最終確認 - 間違えた問題の原因を分析し、最終的な弱点を特定"
        ],
        successCriteria: "模擬テストで80%以上の正解率、時間内にすべての問題を解答できる"
    });
    
    tasks.push({
        title: "最終確認と今後の計画",
        description: "学習成果の確認と次のステップ",
        estimatedTime: "30分",
        resources: "学習記録シート",
        tasks: [
            "最終テスト実施：学習成果の確認 - 15日間の学習成果を確認するための最終テストを実施",
            "学習成果の振り返り：改善点の確認 - 15日間でどの程度改善したかをノートにまとめる",
            "次のレベルへの準備または現在のレベルの維持計画：継続的な学習スケジュールの作成 - 次の15日間の学習計画を作成"
        ],
        successCriteria: "最終テストで85%以上の正解率、次の学習計画が明確になっている"
    });
    
    return tasks;
}
