// Japanese Language Proficiency Test System
// Complete functionality for N5-N1 levels

// Question database for each level - 30 questions per level
// Categories: 動詞形, 文法, 語彙, 助詞, 読解, 聴解
const questionDatabase = {
    N5: [
        // 動詞形 (5 questions)
        { category: "動詞形", question: "「食べる」の辞書形は？", answer: ["食べる"], type: "text" },
        { category: "動詞形", question: "「食べる」のない形は？", answer: ["食べない"], type: "text" },
        { category: "動詞形", question: "「食べる」のた形は？", answer: ["食べた"], type: "text" },
        { category: "動詞形", question: "「食べる」のなかった形は？", answer: ["食べなかった"], type: "text" },
        { category: "動詞形", question: "「行く」の辞書形は？", answer: ["行く"], type: "text" },
        // 文法 (5 questions)
        { category: "文法", question: "私は学生___です。", answer: ["です"], type: "text" },
        { category: "文法", question: "日本語___勉強します。", answer: ["を"], type: "text" },
        { category: "文法", question: "学校___行きます。", answer: ["に"], type: "text" },
        { category: "文法", question: "東京___住んでいます。", answer: ["に"], type: "text" },
        { category: "文法", question: "友達___会いました。", answer: ["に"], type: "text" },
        // 語彙 (5 questions)
        { category: "語彙", question: "「あお」の漢字は？", answer: ["青"], type: "text" },
        { category: "語彙", question: "「くろ」の漢字は？", answer: ["黒"], type: "text" },
        { category: "語彙", question: "「しろ」の漢字は？", answer: ["白"], type: "text" },
        { category: "語彙", question: "「あか」の漢字は？", answer: ["赤"], type: "text" },
        { category: "語彙", question: "「みず」の漢字は？", answer: ["水"], type: "text" },
        // 助詞 (5 questions)
        { category: "助詞", question: "りんご___食べます。", answer: ["を"], type: "text" },
        { category: "助詞", question: "日本___来ました。", answer: ["に"], type: "text" },
        { category: "助詞", question: "バス___行きます。", answer: ["で"], type: "text" },
        { category: "助詞", question: "父___買いました。", answer: ["に"], type: "text" },
        { category: "助詞", question: "会社___働きます。", answer: ["で"], type: "text" },
        // 読解 (5 questions)
        { category: "読解", question: "「私は学生です」の意味は？", answer: ["I am a student", "私は学生", "学生です"], type: "text" },
        { category: "読解", question: "「東京に行きます」の意味は？", answer: ["Go to Tokyo", "東京へ行く", "東京に行く"], type: "text" },
        { category: "読解", question: "「本を読みます」の意味は？", answer: ["Read a book", "本を読む", "本を読みます"], type: "text" },
        { category: "読解", question: "「日本語を勉強します」の意味は？", answer: ["Study Japanese", "日本語を勉強する", "日本語を勉強します"], type: "text" },
        { category: "読解", question: "「水を飲みます」の意味は？", answer: ["Drink water", "水を飲む", "水を飲みます"], type: "text" },
        // 聴解 (5 questions)
        { category: "聴解", question: "「おはよう」の意味は？", answer: ["おはようございます", "Good morning", "おはよう"], type: "text" },
        { category: "聴解", question: "「ありがとう」の意味は？", answer: ["ありがとうございます", "Thank you", "ありがとう"], type: "text" },
        { category: "聴解", question: "「すみません」の意味は？", answer: ["Excuse me", "Sorry", "すみません"], type: "text" },
        { category: "聴解", question: "「こんばんは」の意味は？", answer: ["Good evening", "こんばんは"], type: "text" },
        { category: "聴解", question: "「さようなら」の意味は？", answer: ["Goodbye", "さようなら", "さよなら"], type: "text" }
    ],
    N4: [
        // 動詞形 (5 questions)
        { category: "動詞形", question: "「勉強する」の辞書形は？", answer: ["勉強する"], type: "text" },
        { category: "動詞形", question: "「勉強する」のない形は？", answer: ["勉強しない"], type: "text" },
        { category: "動詞形", question: "「勉強する」のた形は？", answer: ["勉強した"], type: "text" },
        { category: "動詞形", question: "「勉強する」のなかった形は？", answer: ["勉強しなかった"], type: "text" },
        { category: "動詞形", question: "「見る」の可能形は？", answer: ["見られる"], type: "text" },
        // 文法 (5 questions)
        { category: "文法", question: "雨___降っています。", answer: ["が"], type: "text" },
        { category: "文法", question: "日本___来ました。", answer: ["に"], type: "text" },
        { category: "文法", question: "本を読み___。", answer: ["ました"], type: "text" },
        { category: "文法", question: "行き___。", answer: ["ません"], type: "text" },
        { category: "文法", question: "勉強し___、試験に合格しました。", answer: ["て"], type: "text" },
        // 語彙 (5 questions)
        { category: "語彙", question: "「けんこう」の漢字は？", answer: ["健康"], type: "text" },
        { category: "語彙", question: "「べんきょう」の漢字は？", answer: ["勉強"], type: "text" },
        { category: "語彙", question: "「あんぜん」の漢字は？", answer: ["安全"], type: "text" },
        { category: "語彙", question: "「べんり」の漢字は？", answer: ["便利"], type: "text" },
        { category: "語彙", question: "「じゆう」の漢字は？", answer: ["自由"], type: "text" },
        // 助詞 (5 questions)
        { category: "助詞", question: "友達___会いたいです。", answer: ["に"], type: "text" },
        { category: "助詞", question: "電車___乗りました。", answer: ["に"], type: "text" },
        { category: "助詞", question: "公園___行きました。", answer: ["へ", "に"], type: "text" },
        { category: "助詞", question: "英語___話せます。", answer: ["が"], type: "text" },
        { category: "助詞", question: "何___食べましたか。", answer: ["を"], type: "text" },
        // 読解 (5 questions)
        { category: "読解", question: "「雨が降っています」の意味は？", answer: ["It is raining", "雨が降っている"], type: "text" },
        { category: "読解", question: "「日本に来ました」の意味は？", answer: ["Came to Japan", "日本に来た"], type: "text" },
        { category: "読解", question: "「本を読みました」の意味は？", answer: ["Read a book", "本を読んだ"], type: "text" },
        { category: "読解", question: "「行きません」の意味は？", answer: ["Don't go", "行かない"], type: "text" },
        { category: "読解", question: "「勉強して、試験に合格しました」の意味は？", answer: ["Studied and passed the exam", "勉強して試験に合格した"], type: "text" },
        // 聴解 (5 questions)
        { category: "聴解", question: "「しつれいします」の使い方は？", answer: ["入る時", "入室時"], type: "text" },
        { category: "聴解", question: "「いただきます」の使い方は？", answer: ["食べる前", "食事前"], type: "text" },
        { category: "聴解", question: "「ごちそうさまでした」の使い方は？", answer: ["食べた後", "食事後"], type: "text" },
        { category: "聴解", question: "「おやすみなさい」の使い方は？", answer: ["寝る前", "就寝前"], type: "text" },
        { category: "聴解", question: "「いらっしゃいませ」の使い方は？", answer: ["お客さん", "客"], type: "text" }
    ],
    N3: [
        // 動詞形 (5 questions)
        { category: "動詞形", question: "「書く」の受身形は？", answer: ["書かれる"], type: "text" },
        { category: "動詞形", question: "「食べる」の受身形は？", answer: ["食べられる"], type: "text" },
        { category: "動詞形", question: "「行く」の使役形は？", answer: ["行かせる"], type: "text" },
        { category: "動詞形", question: "「勉強する」の使役受身形は？", answer: ["勉強させられる"], type: "text" },
        { category: "動詞形", question: "「見る」の使役形は？", answer: ["見させる"], type: "text" },
        // 文法 (5 questions)
        { category: "文法", question: "雨___、出かけます。", answer: ["でも"], type: "text" },
        { category: "文法", question: "忙しい___、手伝います。", answer: ["ので"], type: "text" },
        { category: "文法", question: "日本語___話せます。", answer: ["が"], type: "text" },
        { category: "文法", question: "時間___、行けません。", answer: ["が"], type: "text" },
        { category: "文法", question: "お金___、買いたいです。", answer: ["が"], type: "text" },
        // 語彙 (5 questions)
        { category: "語彙", question: "「かんけい」の漢字は？", answer: ["関係"], type: "text" },
        { category: "語彙", question: "「かんきょう」の漢字は？", answer: ["環境"], type: "text" },
        { category: "語彙", question: "「かんこう」の漢字は？", answer: ["観光"], type: "text" },
        { category: "語彙", question: "「かんげい」の漢字は？", answer: ["歓迎"], type: "text" },
        { category: "語彙", question: "「けいけん」の漢字は？", answer: ["経験"], type: "text" },
        // 助詞 (5 questions)
        { category: "助詞", question: "彼___知っています。", answer: ["を"], type: "text" },
        { category: "助詞", question: "この店___有名です。", answer: ["は"], type: "text" },
        { category: "助詞", question: "東京___大阪___行きます。", answer: ["から", "に"], type: "text" },
        { category: "助詞", question: "3時___会いましょう。", answer: ["に"], type: "text" },
        { category: "助詞", question: "バス___電車___行きます。", answer: ["か", "で"], type: "text" },
        // 読解 (5 questions)
        { category: "読解", question: "「雨でも、出かけます」の意味は？", answer: ["Go out even if it rains", "雨でも出かける"], type: "text" },
        { category: "読解", question: "「忙しいので、手伝います」の意味は？", answer: ["Help because busy", "忙しいから手伝う"], type: "text" },
        { category: "読解", question: "「日本語が話せます」の意味は？", answer: ["Can speak Japanese", "日本語が話せる"], type: "text" },
        { category: "読解", question: "「時間が、行けません」の意味は？", answer: ["Can't go because no time", "時間がないから行けない"], type: "text" },
        { category: "読解", question: "「お金が、買いたいです」の意味は？", answer: ["Want to buy but no money", "お金がないから買いたい"], type: "text" },
        // 聴解 (5 questions)
        { category: "聴解", question: "「お疲れ様です」の使い方は？", answer: ["仕事の終わり", "仕事終了時"], type: "text" },
        { category: "聴解", question: "「よろしくお願いします」の使い方は？", answer: ["依頼の時", "依頼時"], type: "text" },
        { category: "聴解", question: "「お世話になります」の使い方は？", answer: ["初対面", "初めて会う時"], type: "text" },
        { category: "聴解", question: "「失礼します」の使い方は？", answer: ["退室時", "部屋を出る時"], type: "text" },
        { category: "聴解", question: "「お大事に」の使い方は？", answer: ["病気の人", "体調が悪い人"], type: "text" }
    ],
    N2: [
        // 動詞形 (5 questions)
        { category: "動詞形", question: "「作る」の使役受身形は？", answer: ["作らされる"], type: "text" },
        { category: "動詞形", question: "「持つ」の受身形は？", answer: ["持たれる"], type: "text" },
        { category: "動詞形", question: "「歌う」の使役形は？", answer: ["歌わせる"], type: "text" },
        { category: "動詞形", question: "「来る」の受身形は？", answer: ["来られる"], type: "text" },
        { category: "動詞形", question: "「する」の使役受身形は？", answer: ["させられる"], type: "text" },
        // 文法 (5 questions)
        { category: "文法", question: "彼は学者___言われている。", answer: ["として"], type: "text" },
        { category: "文法", question: "雨___降りそうだ。", answer: ["が"], type: "text" },
        { category: "文法", question: "彼___知っている。", answer: ["によって"], type: "text" },
        { category: "文法", question: "健康___大切だ。", answer: ["にとって"], type: "text" },
        { category: "文法", question: "この問題___難しい。", answer: "にとって", type: "text" },
        // 語彙 (5 questions)
        { category: "語彙", question: "「せいじ」の漢字は？", answer: ["政治"], type: "text" },
        { category: "語彙", question: "「せいせき」の漢字は？", answer: ["成績"], type: "text" },
        { category: "語彙", question: "「けいざい」の漢字は？", answer: ["経済"], type: "text" },
        { category: "語彙", question: "「ぶんか」の漢字は？", answer: ["文化"], type: "text" },
        { category: "語彙", question: "「しゃかい」の漢字は？", answer: ["社会"], type: "text" },
        // 助詞 (5 questions)
        { category: "助詞", question: "彼___意見が違う。", answer: ["と"], type: "text" },
        { category: "助詞", question: "彼___結婚しました。", answer: ["と"], type: "text" },
        { category: "助詞", question: "家族___住んでいます。", answer: ["と"], type: "text" },
        { category: "助詞", question: "友達___旅行しました。", answer: ["と"], type: "text" },
        { category: "助詞", question: "先生___相談しました。", answer: ["に"], type: "text" },
        // 読解 (5 questions)
        { category: "読解", question: "「彼は学者として言われている」の意味は？", answer: ["He is said to be a scholar", "彼は学者だと言われている"], type: "text" },
        { category: "読解", question: "「雨が降りそうだ」の意味は？", answer: ["It looks like it will rain", "雨が降るそうだ"], type: "text" },
        { category: "読解", question: "「彼によって知っている」の意味は？", answer: ["Known by him", "彼によって知られている"], type: "text" },
        { category: "読解", question: "「健康にとって大切だ」の意味は？", answer: ["Important for health", "健康に大切"], type: "text" },
        { category: "読解", question: "「この問題にとって難しい」の意味は？", answer: ["Difficult for this problem", "この問題に難しい"], type: "text" },
        // 聴解 (5 questions)
        { category: "聴解", question: "「恐れ入ります」の意味は？", answer: ["申し訳ない", "Excuse me", "すみません"], type: "text" },
        { category: "聴解", question: "「恐縮です」の意味は？", answer: ["申し訳ない", "Sorry", "申し訳ないです"], type: "text" },
        { category: "聴解", question: "「恐縮ですが」の使い方は？", answer: ["依頼の時", "Request"], type: "text" },
        { category: "聴解", question: "「恐れ入りますが」の使い方は？", answer: ["依頼の時", "Request"], type: "text" },
        { category: "聴解", question: "「申し訳ありません」の意味は？", answer: ["申し訳ない", "Sorry", "すみません"], type: "text" }
    ],
    N1: [
        // 動詞形 (5 questions)
        { category: "動詞形", question: "「言う」の使役受身形は？", answer: ["言わせられる"], type: "text" },
        { category: "動詞形", question: "「立つ」の受身形は？", answer: ["立たれる"], type: "text" },
        { category: "動詞形", question: "「走る」の使役形は？", answer: ["走らせる"], type: "text" },
        { category: "動詞形", question: "「死ぬ」の受身形は？", answer: ["死なれる"], type: "text" },
        { category: "動詞形", question: "「呼ぶ」の使役受身形は？", answer: ["呼ばされる"], type: "text" },
        // 文法 (5 questions)
        { category: "文法", question: "努力___成功した。", answer: ["のおかげで"], type: "text" },
        { category: "文法", question: "雨___遅れた。", answer: ["のせいで"], type: "text" },
        { category: "文法", question: "健康___運動する。", answer: ["のために"], type: "text" },
        { category: "文法", question: "分かる___説明する。", answer: ["ように"], type: "text" },
        { category: "文法", question: "雨___降らない。", answer: ["かどうか"], type: "text" },
        // 語彙 (5 questions)
        { category: "語彙", question: "「せいふ」の漢字は？", answer: ["政府"], type: "text" },
        { category: "語彙", question: "「ぎじゅつ」の漢字は？", answer: ["技術"], type: "text" },
        { category: "語彙", question: "「きょういく」の漢字は？", answer: ["教育"], type: "text" },
        { category: "語彙", question: "「けいざい」の漢字は？", answer: ["経済"], type: "text" },
        { category: "語彙", question: "「せいじ」の漢字は？", answer: ["政治"], type: "text" },
        // 助詞 (5 questions)
        { category: "助詞", question: "彼___意見が合う。", answer: ["と"], type: "text" },
        { category: "助詞", question: "彼___約束した。", answer: ["と"], type: "text" },
        { category: "助詞", question: "彼___相談した。", answer: ["に"], type: "text" },
        { category: "助詞", question: "彼___会った。", answer: ["に"], type: "text" },
        { category: "助詞", question: "彼___話した。", answer: ["と", "に"], type: "text" },
        // 読解 (5 questions)
        { category: "読解", question: "「努力のおかげで成功した」の意味は？", answer: ["Succeeded thanks to effort", "努力のおかげで成功した"], type: "text" },
        { category: "読解", question: "「雨のせいで遅れた」の意味は？", answer: ["Late because of rain", "雨のせいで遅れた"], type: "text" },
        { category: "読解", question: "「健康のために運動する」の意味は？", answer: ["Exercise for health", "健康のために運動する"], type: "text" },
        { category: "読解", question: "「分かるように説明する」の意味は？", answer: ["Explain so that understood", "分かるように説明する"], type: "text" },
        { category: "読解", question: "「雨かどうか降らない」の意味は？", answer: ["Whether it rains or not", "雨が降るかどうか"], type: "text" },
        // 聴解 (5 questions)
        { category: "聴解", question: "「恐縮ですが」の使い方は？", answer: ["依頼の時", "Request"], type: "text" },
        { category: "聴解", question: "「恐れ入りますが」の使い方は？", answer: ["依頼の時", "Request"], type: "text" },
        { category: "聴解", question: "「申し訳ございません」の意味は？", answer: ["申し訳ない", "Sorry"], type: "text" },
        { category: "聴解", question: "「恐縮です」の意味は？", answer: ["申し訳ない", "Sorry"], type: "text" },
        { category: "聴解", question: "「お手数ですが」の使い方は？", answer: ["依頼の時", "Request"], type: "text" }
    ]
};

// Global state
let currentLevel = null;
let currentStudent = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timerInterval = null;
let startTime = null;
let radarChart = null;

// DOM Elements
const studentInput = document.getElementById('studentInput');
const studentSelect = document.getElementById('studentSelect');
const levelSelection = document.getElementById('levelSelection');
const examSection = document.getElementById('examSection');
const resultsSection = document.getElementById('resultsSection');
const historySection = document.getElementById('historySection');
const studentNameInput = document.getElementById('studentName');
const existingStudentSelect = document.getElementById('existingStudent');
const questionsContainer = document.getElementById('questionsContainer');
const progressFill = document.getElementById('progressFill');
const questionCounter = document.getElementById('questionCounter');
const timeDisplay = document.getElementById('timeDisplay');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadExistingStudents();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('startBtn').addEventListener('click', handleStart);
    document.getElementById('showHistoryBtn').addEventListener('click', showHistory);
    document.getElementById('showAllHistoryBtn').addEventListener('click', showAllHistory);
    document.getElementById('selectStudentBtn').addEventListener('click', handleSelectStudent);
    document.getElementById('backToInputBtn').addEventListener('click', showStudentInput);
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.addEventListener('click', handleLevelSelect);
    });
    document.getElementById('submitBtn').addEventListener('click', submitExam);
    document.getElementById('restartBtn').addEventListener('click', restartExam);
    document.getElementById('backBtn').addEventListener('click', goBack);
}

function loadExistingStudents() {
    const students = JSON.parse(localStorage.getItem('japaneseExamStudents') || '[]');
    existingStudentSelect.innerHTML = '<option value="">新しい学生を追加</option>';
    students.forEach(student => {
        const option = document.createElement('option');
        option.value = student;
        option.textContent = student;
        existingStudentSelect.appendChild(option);
    });
}

function handleStart() {
    const name = studentNameInput.value.trim();
    if (!name) {
        alert('学生名を入力してください');
        return;
    }
    currentStudent = name;
    saveStudent(name);
    showLevelSelection();
}

function handleSelectStudent() {
    const selected = existingStudentSelect.value;
    if (selected) {
        currentStudent = selected;
        showLevelSelection();
    } else {
        showStudentInput();
    }
}

function saveStudent(name) {
    const students = JSON.parse(localStorage.getItem('japaneseExamStudents') || '[]');
    if (!students.includes(name)) {
        students.push(name);
        localStorage.setItem('japaneseExamStudents', JSON.stringify(students));
    }
}

function showStudentInput() {
    studentInput.style.display = 'block';
    studentSelect.style.display = 'none';
    levelSelection.style.display = 'none';
    examSection.classList.remove('active');
    resultsSection.classList.remove('active');
    historySection.classList.remove('active');
}

function showLevelSelection() {
    studentInput.style.display = 'none';
    studentSelect.style.display = 'none';
    levelSelection.style.display = 'flex';
}

function handleLevelSelect(e) {
    document.querySelectorAll('.level-btn').forEach(btn => btn.classList.remove('selected'));
    e.target.classList.add('selected');
    currentLevel = e.target.dataset.level;
    startExam();
}

function startExam() {
    levelSelection.style.display = 'none';
    examSection.classList.add('active');
    
    currentQuestions = [...questionDatabase[currentLevel]];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    
    shuffleArray(currentQuestions);
    
    startTime = new Date();
    startTimer();
    renderQuestion();
}

function renderQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = `問題 ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
    
    let html = `
        <div class="question-card" id="question-${currentQuestionIndex}">
            <span class="question-category">${question.category}</span>
            <p class="question-text">${question.question}</p>
            <p class="question-hint">※複数の回答が可能です。正解となる回答をすべて入力してください（カンマ区切り）</p>
            <div class="answer-container">
                <input type="text" 
                       class="answer-input" 
                       id="answer-${currentQuestionIndex}"
                       placeholder="回答を入力してください"
                       value="${userAnswers[currentQuestionIndex] || ''}">
            </div>
            <div class="navigation-buttons">
                <button class="nav-btn" id="prevBtn" ${currentQuestionIndex === 0 ? 'disabled' : ''}>前の問題</button>
                <button class="nav-btn" id="nextBtn">${currentQuestionIndex === currentQuestions.length - 1 ? '回答を送信' : '次の問題'}</button>
            </div>
        </div>
    `;
    
    questionsContainer.innerHTML = html;
    
    const answerInput = document.getElementById(`answer-${currentQuestionIndex}`);
    answerInput.addEventListener('input', (e) => {
        userAnswers[currentQuestionIndex] = e.target.value;
    });
    
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderQuestion();
        }
    });
    
    document.getElementById('nextBtn').addEventListener('click', () => {
        if (currentQuestionIndex === currentQuestions.length - 1) {
            submitExam();
        } else {
            currentQuestionIndex++;
            renderQuestion();
        }
    });
    
    answerInput.focus();
}


function startTimer() {
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const elapsed = Math.floor((new Date() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    timeDisplay.textContent = `経過時間: ${minutes}分${seconds}秒`;
}

function submitExam() {
    clearInterval(timerInterval);
    
    const unanswered = userAnswers.filter(a => a === null).length;
    if (unanswered > 0) {
        if (!confirm(`${unanswered}問未回答です。本当に提出しますか？`)) {
            startTimer();
            return;
        }
    }
    
    calculateResults();
}

function calculateResults() {
    let correct = 0;
    const categoryScores = {};
    
    currentQuestions.forEach((q, i) => {
        const userAnswer = userAnswers[i] || '';
        const userAnswersArray = userAnswer.split(',').map(a => a.trim()).filter(a => a);
        const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];
        
        // Check if any user answer matches any correct answer
        const isCorrect = userAnswersArray.some(ua => 
            correctAnswers.some(ca => ca.toLowerCase() === ua.toLowerCase())
        );
        
        if (isCorrect) correct++;
        
        if (!categoryScores[q.category]) {
            categoryScores[q.category] = { correct: 0, total: 0 };
        }
        categoryScores[q.category].total++;
        if (isCorrect) categoryScores[q.category].correct++;
    });
    
    const score = Math.round((correct / currentQuestions.length) * 100);
    const elapsed = Math.floor((new Date() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    
    // Save to history
    const history = JSON.parse(localStorage.getItem('japaneseExamHistory') || '[]');
    const result = {
        student: currentStudent,
        level: currentLevel,
        score: score,
        correct: correct,
        total: currentQuestions.length,
        time: `${minutes}分${seconds}秒`,
        date: new Date().toLocaleString('ja-JP'),
        categoryScores: categoryScores,
        answers: currentQuestions.map((q, i) => {
            const userAnswer = userAnswers[i] || '';
            const userAnswersArray = userAnswer.split(',').map(a => a.trim()).filter(a => a);
            const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];
            const isCorrect = userAnswersArray.some(ua => 
                correctAnswers.some(ca => ca.toLowerCase() === ua.toLowerCase())
            );
            return {
                question: q.question,
                category: q.category,
                userAnswer: userAnswer,
                correctAnswer: correctAnswers.join(', '),
                isCorrect: isCorrect
            };
        })
    };
    history.push(result);
    localStorage.setItem('japaneseExamHistory', JSON.stringify(history));
    
    displayResults(result);
}

function displayResults(result) {
    examSection.classList.remove('active');
    resultsSection.classList.add('active');
    
    document.getElementById('totalScore').textContent = result.score + '%';
    document.getElementById('studentNameDisplay').textContent = result.student;
    document.getElementById('levelDisplay').textContent = result.level + 'レベル';
    document.getElementById('finalTimeDisplay').textContent = '所要時間: ' + result.time;
    
    // Radar chart
    displayRadarChart(result.categoryScores);
    
    // Answer review
    displayAnswerReview(result.answers);
    
    // Weakness analysis
    displayWeaknessAnalysis(result.categoryScores);
    
    // Study plan
    displayStudyPlan(result.categoryScores, result.level);
}

function displayRadarChart(categoryScores) {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    if (radarChart) {
        radarChart.destroy();
    }
    
    // Fixed 6 categories for hexagonal radar chart
    const fixedCategories = ['動詞形', '文法', '語彙', '助詞', '読解', '聴解'];
    const data = fixedCategories.map(label => {
        if (categoryScores[label]) {
            return Math.round((categoryScores[label].correct / categoryScores[label].total) * 100);
        }
        return 0; // If category doesn't exist in this exam
    });
    
    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: fixedCategories,
            datasets: [{
                label: '正答率 (%)',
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
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        backdropColor: 'transparent'
                    },
                    pointLabels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });
}

function displayAnswerReview(answers) {
    const container = document.getElementById('answerReviewList');
    let html = '';
    
    answers.forEach((a, i) => {
        html += `
            <div class="answer-review-item ${a.isCorrect ? 'correct' : 'incorrect'}">
                <div class="answer-review-question">${i + 1}. ${a.question}</div>
                <div class="answer-review-response">あなたの回答: ${a.userAnswer || '未回答'}</div>
                ${a.isCorrect 
                    ? '<div class="answer-review-correct">✓ 正解</div>'
                    : `<div class="answer-review-incorrect">✗ 不正解</div>
                       <div class="answer-review-expected">正解: ${a.correctAnswer}</div>`
                }
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function displayWeaknessAnalysis(categoryScores) {
    const container = document.getElementById('weaknessList');
    let html = '';
    
    const fixedCategories = ['動詞形', '文法', '語彙', '助詞', '読解', '聴解'];
    const weaknesses = fixedCategories
        .map(category => {
            if (categoryScores[category]) {
                return {
                    category,
                    percentage: Math.round((categoryScores[category].correct / categoryScores[category].total) * 100),
                    correct: categoryScores[category].correct,
                    total: categoryScores[category].total
                };
            }
            return null;
        })
        .filter(item => item !== null)
        .filter(item => item.percentage < 70)
        .sort((a, b) => a.percentage - b.percentage);
    
    if (weaknesses.length === 0) {
        html = '<p>🎉 素晴らしい！苦手分野はありません。全ての分野で良好な成績です。</p>';
    } else {
        html += '<p>以下の分野で改善の余地があります：</p>';
        weaknesses.forEach(item => {
            const severity = item.percentage < 40 ? '🔴 重点的に改善が必要' : item.percentage < 60 ? '🟡 改善が必要' : '🟢 軽微な改善';
            html += `
                <div class="weakness-item">
                    <div><strong>${item.category}</strong>: ${item.percentage}% 正答率 (${item.correct}/${item.total}問正解)</div>
                    <div class="weakness-severity">${severity}</div>
                </div>
            `;
        });
    }
    
    container.innerHTML = html;
}

function displayStudyPlan(categoryScores, level) {
    const container = document.getElementById('studyPlanList');
    const fixedCategories = ['動詞形', '文法', '語彙', '助詞', '読解', '聴解'];
    const weaknesses = fixedCategories
        .map(category => {
            if (categoryScores[category]) {
                return {
                    category,
                    percentage: Math.round((categoryScores[category].correct / categoryScores[category].total) * 100)
                };
            }
            return null;
        })
        .filter(item => item !== null)
        .filter(item => item.percentage < 70)
        .sort((a, b) => a.percentage - b.percentage);
    
    const studyPlans = generateStudyPlan(weaknesses, level);
    let html = '';
    
    studyPlans.forEach((plan, i) => {
        html += `
            <div class="day-plan">
                <strong>Day ${i + 1}</strong>
                <div class="day-plan-details">${plan}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function generateStudyPlan(weaknesses, level) {
    const plans = [];
    const focusAreas = weaknesses.length > 0 
        ? weaknesses.map(w => w.category) 
        : ['動詞形', '文法', '語彙', '助詞', '読解', '聴解'];
    
    const levelSpecificContent = {
        N5: {
            動詞形: [
                '「食べる」「行く」などの基本動詞の辞書形・ない形・た形・なかった形を練習する',
                '動詞フラッシュカードを作成し、毎日10個ずつ覚える',
                '日常動詞（食べる、飲む、見る、聞く、行く、来る）の活用をマスターする',
                '動詞の活用表を作成し、暗記する',
                '動詞を使った簡単な文を作成する練習'
            ],
            文法: [
                '基本助詞（は、が、を、に、で、へ）の使い分けを練習する',
                '「～ます」「～です」の丁寧体をマスターする',
                '「～たい」「～ません」などの基本表現を学ぶ',
                '助詞を使った文を作成する練習',
                '日常会話で使える基本文法を復習する'
            ],
            語彙: [
                'N5レベルの漢字50個を覚える（色、数字、曜日など）',
                '基本的な名詞・形容詞を20個ずつ覚える',
                'フラッシュカードで単語を復習する',
                '日常語彙（食べ物、場所、家族）を学ぶ',
                'ひらがな・カタカナの復習'
            ],
            助詞: [
                '主格助詞「は」と「が」の違いを理解する',
                '目的格助詞「を」の使い方をマスターする',
                '場所を表す助詞「に」「で」「へ」の使い分け',
                '助詞の穴埋め問題を解く',
                '日常会話での助詞使用を意識する'
            ],
            読解: [
                '簡単な日本語の文章を読む練習',
                'ひらがな・カタカナのみの文章を読む',
                '基本的な挨拶や標識を読む',
                '短いストーリーを読んで理解する',
                '日本語のニュースサイト（初級向け）を読む'
            ],
            聴解: [
                '日本語の挨拶を聞き取る練習',
                '簡単な会話を聞く（YouTubeやポッドキャスト）',
                '数字や曜日を聞き取る練習',
                '日常会話のリスニング',
                '日本語の歌を聞いて発音を学ぶ'
            ]
        },
        N4: {
            動詞形: [
                '可能形（見られる、行けるなど）をマスターする',
                '動詞のて形・た形の使い分けを練習する',
                'グループ別動詞の活用を復習する',
                '可能動詞を使った文を作成する',
                '動詞の活用テストを解く'
            ],
            文法: [
                '「～てみる」「～ておく」などのテ形の応用を学ぶ',
                '「～たい」「～つもり」などの意思表現',
                '条件形「～ば」「～たら」の使い方',
                '引用「～と言う」の練習',
                'N4文法ポイントの復習テスト'
            ],
            語彙: [
                'N4レベルの漢字100個を覚える',
                '動詞・形容詞の語彙を増やす',
                '慣用句や四字熟語を学ぶ',
                '分野別語彙（仕事、学校、生活）',
                '語彙テストを定期的に行う'
            ],
            助詞: [
                '複合助詞（～について、～によって）を学ぶ',
                '助詞のニュアンスの違いを理解する',
                '「は」と「が」の高度な使い分け',
                '助詞の省略と強調',
                '長文での助詞使用練習'
            ],
            読解: [
                'N4レベルの長文を読む練習',
                '新聞の簡単な記事を読む',
                'メールや手紙の書き方を学ぶ',
                '情報を探す読解スキル',
                '読解問題を解く'
            ],
            聴解: [
                'N4レベルの会話を聞く',
                'ニュースの簡単な内容を聞き取る',
                'インタビューや講義を聞く',
                'ディクテーション練習',
                '日本語のラジオを聞く'
            ]
        },
        N3: {
            動詞形: [
                '受身形（書かれる、食べられる）をマスターする',
                '使役形（行かせる、勉強させる）を学ぶ',
                '使役受身形（行かせられる）を理解する',
                '敬語動詞（いらっしゃる、おっしゃる）',
                '動詞の高度な活用練習'
            ],
            文法: [
                '受身・使役・使役受身の使い分け',
                '「～ようとする」「～ことになる」などの表現',
                '「～わけだ」「～はずだ」などの推量表現',
                '条件表現の復習と応用',
                'N3文法の総復習'
            ],
            語彙: [
                'N3レベルの漢字300個を覚える',
                '抽象的な語彙を学ぶ',
                '類義語・対義語の整理',
                'ビジネス語彙の基礎',
                '語彙力テスト'
            ],
            助詞: [
                '「～にしては」「～わりに」などの複合助詞',
                '助詞の省略と強調の効果',
                '文体による助詞の違い',
                '助詞の使い分け練習',
                '長文での助詞分析'
            ],
            読解: [
                'N3レベルの長文読解',
                '意見文や論説文を読む',
                '要約スキルを身につける',
                '図表やグラフの読み取り',
                '速読スキルの練習'
            ],
            聴解: [
                'N3レベルの講義を聞く',
                'ニュースの詳細を聞き取る',
                '会話の意図を理解する',
                'メモを取りながら聞く',
                '日本語のドラマを見る'
            ]
        },
        N2: {
            動詞形: [
                '高レベル動詞の活用を完全にマスターする',
                '複合動詞（取り上げる、言い出す）を学ぶ',
                '動詞のニュアンスの違いを理解する',
                '文語体の動詞活用',
                '動詞の高度な使い分け'
            ],
            文法: [
                '「～に違いない」「～に決まっている」などの強調表現',
                '「～ものだ」「～ものではない」などの一般論',
                '「～かねない」「～かねる」などの可能性表現',
                '「～を皮切りに」「～を限りに」などの慣用表現',
                'N2文法の総合練習'
            ],
            語彙: [
                'N2レベルの漢字500個を覚える',
                '学術語彙・専門用語を学ぶ',
                '熟語の構造を理解する',
                'オノマトペをマスターする',
                '語彙の深い理解'
            ],
            助詞: [
                '高度な複合助詞の使い分け',
                '助詞の修辞的効果',
                '文体による助詞の選択',
                '助詞の省略と意味の変化',
                '助詞の総合的理解'
            ],
            読解: [
                'N2レベルの学術論文を読む',
                '評論やエッセイを読む',
                '批判的読解スキル',
                '情報の整理と分析',
                '速読と精読の使い分け'
            ],
            聴解: [
                '学術講義を聞く',
                '討論やディベートを聞く',
                'ニュースの分析',
                'メモ取りスキルの向上',
                '日本語のドキュメンタリーを見る'
            ]
        },
        N1: {
            動詞形: [
                '全ての動詞活用を完全にマスターする',
                '古語の動詞活用を理解する',
                '動詞の語源的知識',
                '動詞の修辞的使用',
                '動詞の最高レベルの使い分け'
            ],
            文法: [
                '「～までもない」「～にあたらない」などの省略表現',
                '「～極まりない」「～といったらない」などの強調表現',
                '「～べく」「～ごとし」などの文語表現',
                '高度な慣用句と諺',
                'N1文法の完全マスター'
            ],
            語彙: [
                'N1レベルの漢字1000個を覚える',
                '専門分野の語彙を深める',
                '古典語彙の基礎',
                '語彙の語源的知識',
                '語彙の完全な習得'
            ],
            助詞: [
                '助詞の完全な理解',
                '古典助詞の基礎知識',
                '助詞の修辞的効果の分析',
                '文体と助詞の関係',
                '助詞の学術的理解'
            ],
            読解: [
                '専門書や学術論文を読む',
                '古典文学の基礎',
                '高度な批判的読解',
                '情報の統合と分析',
                '読解スキルの完成'
            ],
            聴解: [
                '専門講義を聞く',
                '討論の分析と理解',
                'ニュンスの深い理解',
                'メモ取りの完成',
                '日本語の完全な理解'
            ]
        }
    };
    
    for (let i = 0; i < 15; i++) {
        const focus = focusAreas[i % focusAreas.length];
        const day = i + 1;
        const levelContent = levelSpecificContent[level] || levelSpecificContent['N5'];
        const contentList = levelContent[focus] || levelContent['文法'];
        const content = contentList[i % contentList.length];
        
        plans.push(`${focus}の強化: ${content}`);
    }
    
    return plans;
}

function showHistory() {
    const history = JSON.parse(localStorage.getItem('japaneseExamHistory') || '[]');
    const studentHistory = history.filter(h => h.student === currentStudent);
    displayHistory(studentHistory);
}

function showAllHistory() {
    const history = JSON.parse(localStorage.getItem('japaneseExamHistory') || '[]');
    displayHistory(history);
}

function displayHistory(history) {
    studentInput.style.display = 'none';
    studentSelect.style.display = 'none';
    levelSelection.style.display = 'none';
    examSection.classList.remove('active');
    resultsSection.classList.remove('active');
    historySection.classList.add('active');
    
    const container = document.getElementById('historyList');
    
    if (history.length === 0) {
        container.innerHTML = '<p>履歴がありません。</p>';
        return;
    }
    
    let html = '';
    history.forEach((h, i) => {
        html += `
            <div class="history-item" data-index="${i}">
                <div class="history-item-header">
                    <div>
                        <div class="history-item-score">${h.score}%</div>
                        <div class="history-item-date">${h.date}</div>
                    </div>
                    <button class="delete-btn" onclick="deleteHistory(${i})">削除</button>
                </div>
                <div class="history-item-details">
                    学生: ${h.student} | レベル: ${h.level} | 時間: ${h.time}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function deleteHistory(index) {
    if (!confirm('本当に削除しますか？')) return;
    
    const history = JSON.parse(localStorage.getItem('japaneseExamHistory') || '[]');
    history.splice(index, 1);
    localStorage.setItem('japaneseExamHistory', JSON.stringify(history));
    
    showAllHistory();
}

function restartExam() {
    resultsSection.classList.remove('active');
    showLevelSelection();
}

function goBack() {
    historySection.classList.remove('active');
    showStudentInput();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
