// Global state
let currentGrammar = null;
let currentPracticeType = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing...');
    try {
        // Handle initial URL state
        handleInitialURL();
        renderGrammarList();
        setupEventListeners();
        setupHistoryManagement();
        console.log('Initialization complete');
    } catch (error) {
        console.error('Initialization error:', error);
    }
});

function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterChange);
    });

    // Search input
    document.getElementById('searchInput').addEventListener('input', handleSearch);

    // Connection filter
    document.getElementById('connectionSelect').addEventListener('change', handleFilterChange);

    // Usage filter
    document.getElementById('usageSelect').addEventListener('change', handleFilterChange);

    // Video modal close button
    document.getElementById('closeVideoModal').addEventListener('click', closeVideoModal);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('videoModal');
        if (e.target === modal) {
            closeVideoModal();
        }
    });

    // Back buttons
    document.getElementById('backToList').addEventListener('click', showGrammarList);
    document.getElementById('backToDetail').addEventListener('click', showGrammarDetail);
}

function setupHistoryManagement() {
    // Handle browser back button
    window.addEventListener('popstate', (event) => {
        if (event.state) {
            const { page, grammarId } = event.state;
            if (page === 'detail' && grammarId) {
                showGrammarDetail(grammarId, false);
            } else if (page === 'practice' && grammarId) {
                showGrammarDetail(grammarId, false);
                startPractice(currentPracticeType, false);
            } else {
                showGrammarList(false);
            }
        } else {
            showGrammarList(false);
        }
    });
}

function handleInitialURL() {
    const params = new URLSearchParams(window.location.search);
    const grammarId = params.get('id');
    const page = params.get('page');
    
    if (grammarId) {
        const id = parseInt(grammarId);
        if (page === 'practice') {
            // Will be handled after grammar is loaded
            setTimeout(() => {
                showGrammarDetail(id, false);
                startPractice('fill-blank', false);
            }, 100);
        } else {
            showGrammarDetail(id, false);
        }
    }
}

function renderGrammarList(filter = 'all', searchTerm = '', connectionFilter = 'all', usageFilter = 'all') {
    const container = document.getElementById('grammarList');
    let filteredData = grammarData;

    // Filter by lesson
    if (filter !== 'all') {
        filteredData = filteredData.filter(item => item.lesson === parseInt(filter));
    }

    // Filter by connection
    if (connectionFilter !== 'all') {
        filteredData = filteredData.filter(item => item.connection === connectionFilter);
    }

    // Filter by usage
    if (usageFilter !== 'all') {
        filteredData = filteredData.filter(item => item.usage === usageFilter);
    }

    // Filter by search term
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredData = filteredData.filter(item => 
            item.pattern.toLowerCase().includes(term) ||
            item.meaning.toLowerCase().includes(term) ||
            item.examples.some(ex => ex.toLowerCase().includes(term)) ||
            (item.connection && item.connection.toLowerCase().includes(term)) ||
            (item.usage && item.usage.toLowerCase().includes(term))
        );
    }

    // Group by lesson
    const groupedData = {};
    filteredData.forEach(item => {
        if (!groupedData[item.lesson]) {
            groupedData[item.lesson] = [];
        }
        groupedData[item.lesson].push(item);
    });

    let html = '';
    Object.keys(groupedData).sort((a, b) => a - b).forEach(lesson => {
        html += `<div class="lesson-group">
            <h3 class="lesson-title">第${lesson}課</h3>
            <div class="lesson-items">`;
        
        groupedData[lesson].forEach(item => {
            html += `
                <div class="grammar-card" data-id="${item.id}">
                    <span class="lesson-badge">文法 ${String(item.id).padStart(3, '0')}</span>
                    <div class="pattern">${item.pattern}</div>
                    <div class="meaning">${item.meaning}</div>
                </div>
            `;
        });

        html += `</div></div>`;
    });

    container.innerHTML = html;

    // Add click listeners to grammar cards
    document.querySelectorAll('.grammar-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            console.log('Card clicked with id:', id);
            showGrammarDetail(id);
        });
    });
    console.log('Grammar list rendered, cards:', document.querySelectorAll('.grammar-card').length);
}

function handleFilterChange(e) {
    // Handle lesson filter buttons
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
    }
    
    const filter = document.querySelector('.filter-btn.active').dataset.lesson;
    const searchTerm = document.getElementById('searchInput').value;
    const connectionFilter = document.getElementById('connectionSelect').value;
    const usageFilter = document.getElementById('usageSelect').value;
    renderGrammarList(filter, searchTerm, connectionFilter, usageFilter);
}

function handleSearch(e) {
    const searchTerm = e.target.value;
    const activeFilter = document.querySelector('.filter-btn.active').dataset.lesson;
    const connectionFilter = document.getElementById('connectionSelect').value;
    const usageFilter = document.getElementById('usageSelect').value;
    renderGrammarList(activeFilter, searchTerm, connectionFilter, usageFilter);
}

function showGrammarList(pushHistory = true) {
    document.getElementById('grammarListPage').classList.add('active');
    document.getElementById('grammarDetailPage').classList.remove('active');
    document.getElementById('practicePage').classList.remove('active');
    
    if (pushHistory) {
        history.pushState({ page: 'list' }, '', window.location.pathname);
    }
}

function showGrammarDetail(id, pushHistory = true) {
    console.log('showGrammarDetail called with id:', id);
    currentGrammar = grammarData.find(item => item.id === id);
    if (!currentGrammar) {
        console.error('Grammar item not found for id:', id);
        return;
    }
    console.log('Current grammar:', currentGrammar);

    // Generate video URL if videoParams exist
    let videoUrl = 'https://online.jptip.com/tw/myClasses?page=1';
    let videoType = 'external';
    let embedUrl = null;
    
    if (currentGrammar.videoParams) {
        const { classId, chapterIndex, unitIndex, type, url } = currentGrammar.videoParams;
        videoUrl = `https://online.jptip.com/tw/class?id=${classId}&chapterIndex=${chapterIndex}&unitIndex=${unitIndex}`;
        
        if (type && url) {
            videoType = type;
            embedUrl = url;
        }
    }

    const container = document.getElementById('grammarDetail');
    
    let videoSection = '';
    if (embedUrl) {
        if (videoType === 'youtube') {
            videoSection = `
                <div class="section-title">🎥 動画</div>
                <div class="video-section">
                    <div class="video-embed">
                        <iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>
                    </div>
                    <button class="video-modal-btn" onclick="openVideoModal('${embedUrl}', 'youtube')">
                        🔳 ポップアップで再生
                    </button>
                    <a href="${videoUrl}" target="_blank" class="video-link">
                        動画サイトで見る ↗
                    </a>
                </div>
            `;
        } else if (videoType === 'mp4') {
            videoSection = `
                <div class="section-title">🎥 動画</div>
                <div class="video-section">
                    <div class="video-embed">
                        <video controls>
                            <source src="${embedUrl}" type="video/mp4">
                            お使いのブラウザは動画再生に対応していません。
                        </video>
                    </div>
                    <button class="video-modal-btn" onclick="openVideoModal('${embedUrl}', 'mp4')">
                        🔳 ポップアップで再生
                    </button>
                </div>
            `;
        }
    } else {
        videoSection = `
            <div class="section-title">🎥 動画</div>
            <div class="video-section">
                <a href="${videoUrl}" target="_blank" class="video-link">
                    動画を見る ↗
                </a>
            </div>
        `;
    }
    
    container.innerHTML = `
        <span class="lesson-badge">第${currentGrammar.lesson}課 - 文法 ${String(currentGrammar.id).padStart(3, '0')}</span>
        <div class="pattern">${currentGrammar.pattern}</div>
        
        <div class="section-title">📖 意味 / Meaning / 意义</div>
        <div class="meaning-multilingual">
            <div class="lang-ja">${typeof currentGrammar.meaning === 'object' ? currentGrammar.meaning.ja : currentGrammar.meaning}</div>
            <div class="lang-en">${typeof currentGrammar.meaning === 'object' ? currentGrammar.meaning.en : ''}</div>
            <div class="lang-zh">${typeof currentGrammar.meaning === 'object' ? currentGrammar.meaning.zh : ''}</div>
        </div>
        
        ${currentGrammar.connection ? `
        <div class="section-title">🔗 接続 / Connection / 连接</div>
        <div class="connection-multilingual">
            <div class="lang-ja">${typeof currentGrammar.connection === 'object' ? currentGrammar.connection.ja : currentGrammar.connection}</div>
            <div class="lang-en">${typeof currentGrammar.connection === 'object' ? currentGrammar.connection.en : ''}</div>
            <div class="lang-zh">${typeof currentGrammar.connection === 'object' ? currentGrammar.connection.zh : ''}</div>
        </div>
        ` : ''}
        
        ${currentGrammar.usage ? `
        <div class="section-title">📖 用法 / Usage / 用法</div>
        <div class="usage-multilingual">
            <div class="lang-ja">${typeof currentGrammar.usage === 'object' ? currentGrammar.usage.ja : currentGrammar.usage}</div>
            <div class="lang-en">${typeof currentGrammar.usage === 'object' ? currentGrammar.usage.en : ''}</div>
            <div class="lang-zh">${typeof currentGrammar.usage === 'object' ? currentGrammar.usage.zh : ''}</div>
        </div>
        ` : ''}
        
        <div class="section-title">📝 例文 / Examples / 例句</div>
        <div class="examples">
            ${currentGrammar.examples.map(ex => `<div class="example-item">${ex}</div>`).join('')}
        </div>
        
        ${currentGrammar.pdfText ? `
        <div class="section-title">📄 資料</div>
        <div class="pdf-section">
            <div class="pdf-text-content">
                ${currentGrammar.pdfText}
            </div>
        </div>
        ` : currentGrammar.pdfPath ? `
        <div class="section-title">📄 資料</div>
        <div class="pdf-section">
            <div class="pdf-upload-area">
                <p>PDFファイルを選択してテキストを表示してください：</p>
                <input type="file" id="pdfFileInput" accept=".pdf" onchange="handlePDFUpload(event)">
                <div id="pdfTextContent" class="pdf-text-content"></div>
            </div>
        </div>
        ` : ''}
        
        ${videoSection}
        
        <div class="practice-buttons">
            <button class="practice-btn" onclick="startPractice('fill-blank')">
                穴埋め練習
            </button>
            <button class="practice-btn secondary" onclick="startPractice('create-sentence')">
                例文作成
            </button>
        </div>
    `;

    // No need to load PDF text - it's already in the data

    document.getElementById('grammarListPage').classList.remove('active');
    document.getElementById('grammarDetailPage').classList.add('active');
    document.getElementById('practicePage').classList.remove('active');
    
    if (pushHistory) {
        const url = new URL(window.location);
        url.searchParams.set('id', id);
        url.searchParams.set('page', 'detail');
        history.pushState({ page: 'detail', grammarId: id }, '', url);
    }
}

function startPractice(type, pushHistory = true) {
    currentPracticeType = type;
    const container = document.getElementById('practiceContent');
    
    if (type === 'fill-blank') {
        renderFillBlankPractice(container);
    } else if (type === 'create-sentence') {
        renderCreateSentencePractice(container);
    }

    document.getElementById('grammarDetailPage').classList.remove('active');
    document.getElementById('practicePage').classList.add('active');
    
    if (pushHistory && currentGrammar) {
        const url = new URL(window.location);
        url.searchParams.set('id', currentGrammar.id);
        url.searchParams.set('page', 'practice');
        history.pushState({ page: 'practice', grammarId: currentGrammar.id }, '', url);
    }
}

function renderFillBlankPractice(container) {
    const example = currentGrammar.examples[Math.floor(Math.random() * currentGrammar.examples.length)];
    const words = example.split(' ');
    const blankIndex = Math.floor(Math.random() * words.length);
    
    let questionHtml = '';
    words.forEach((word, index) => {
        if (index === blankIndex) {
            questionHtml += `<span class="blank">______</span> `;
        } else {
            questionHtml += `${word} `;
        }
    });

    container.innerHTML = `
        <h2>穴埋め練習</h2>
        <span class="practice-type">文法 ${String(currentGrammar.id).padStart(3, '0')} - ${currentGrammar.pattern}</span>
        
        <div class="question">
            <p><strong>問題：</strong></p>
            <p>${questionHtml}</p>
        </div>
        
        <input type="text" class="answer-input" id="answerInput" placeholder="空欄に入る言葉を入力してください">
        
        <button class="submit-btn" onclick="checkFillBlankAnswer('${words[blankIndex]}')">回答を送信</button>
        
        <div class="result" id="result"></div>
    `;
}

function checkFillBlankAnswer(correctAnswer) {
    const userAnswer = document.getElementById('answerInput').value.trim();
    const resultDiv = document.getElementById('result');
    
    const isCorrect = userAnswer === correctAnswer;
    
    resultDiv.style.display = 'block';
    resultDiv.className = `result ${isCorrect ? 'correct' : 'incorrect'}`;
    
    if (isCorrect) {
        resultDiv.innerHTML = `
            <div class="result-title">🎉 正解！</div>
            <p>あなたの回答: ${userAnswer}</p>
            <div class="ai-feedback">
                <h4>🤖 AIフィードバック</h4>
                <p>素晴らしい！正解です。この文法ポイントをしっかり理解していますね。</p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="result-title">❌ 不正解</div>
            <p>あなたの回答: ${userAnswer}</p>
            <p>正解: ${correctAnswer}</p>
            <div class="ai-feedback">
                <h4>🤖 AIフィードバック</h4>
                <p>惜しい！正解は「${correctAnswer}」です。この文法の使い方をもう一度復習してみましょう。</p>
            </div>
        `;
    }
}

function renderCreateSentencePractice(container) {
    container.innerHTML = `
        <h2>例文作成</h2>
        <span class="practice-type">文法 ${String(currentGrammar.id).padStart(3, '0')} - ${currentGrammar.pattern}</span>
        
        <div class="question">
            <p><strong>文法：</strong>${currentGrammar.pattern}</p>
            <p><strong>意味：</strong>${currentGrammar.meaning}</p>
            <p><strong>この文法を使って、自分で例文を作ってください：</strong></p>
        </div>
        
        <textarea class="answer-input" id="answerInput" rows="4" placeholder="例文を入力してください"></textarea>
        
        <button class="submit-btn" onclick="checkCreateSentenceAnswer()">回答を送信</button>
        
        <div class="result" id="result"></div>
    `;
}

function checkCreateSentenceAnswer() {
    const userAnswer = document.getElementById('answerInput').value.trim();
    const resultDiv = document.getElementById('result');
    
    if (!userAnswer) {
        alert('例文を入力してください');
        return;
    }

    // Simple AI-like feedback based on pattern matching
    const pattern = currentGrammar.pattern;
    let feedback = '';
    let isCorrect = true;

    // Check if the sentence contains key grammar elements
    if (pattern.includes('は') && !userAnswer.includes('は')) {
        feedback += '「は」を使ってみましょう。';
        isCorrect = false;
    }
    if (pattern.includes('を') && !userAnswer.includes('を')) {
        feedback += '「を」を使ってみましょう。';
        isCorrect = false;
    }
    if (pattern.includes('に') && !userAnswer.includes('に')) {
        feedback += '「に」を使ってみましょう。';
        isCorrect = false;
    }
    if (pattern.includes('で') && !userAnswer.includes('で')) {
        feedback += '「で」を使ってみましょう。';
        isCorrect = false;
    }

    resultDiv.style.display = 'block';
    resultDiv.className = `result ${isCorrect ? 'correct' : 'incorrect'}`;
    
    if (isCorrect && feedback === '') {
        resultDiv.innerHTML = `
            <div class="result-title">🎉 素晴らしい例文！</div>
            <p>あなたの例文: ${userAnswer}</p>
            <div class="ai-feedback">
                <h4>🤖 AIフィードバック</h4>
                <p>素晴らしい例文です！文法「${currentGrammar.pattern}」を正しく使っています。この文法の意味をしっかり理解していますね。</p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="result-title">💡 改善の余地があります</div>
            <p>あなたの例文: ${userAnswer}</p>
            <div class="ai-feedback">
                <h4>🤖 AIフィードバック</h4>
                <p>${feedback || '良い例文ですが、文法「' + currentGrammar.pattern + '」の使い方をもう一度確認してみましょう。例文を参考にして、助詞の使い方に注意してください。'}</p>
            </div>
        `;
    }
}

// Video Modal Functions
function openVideoModal(url, type) {
    const modal = document.getElementById('videoModal');
    const container = document.getElementById('videoContainer');
    
    if (type === 'youtube') {
        container.innerHTML = `<iframe src="${url}" frameborder="0" allowfullscreen></iframe>`;
    } else if (type === 'mp4') {
        container.innerHTML = `
            <video controls autoplay>
                <source src="${url}" type="video/mp4">
                お使いのブラウザは動画再生に対応していません。
            </video>
        `;
    }
    
    modal.style.display = 'block';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const container = document.getElementById('videoContainer');
    
    container.innerHTML = '';
    modal.style.display = 'none';
}

// PDF text extraction using File API and PDF.js
function extractTextFromPDF(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const typedarray = new Uint8Array(e.target.result);
            
            // Load PDF.js dynamically
            if (typeof pdfjsLib === 'undefined') {
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
                script.onload = function() {
                    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                    processPDF(typedarray, resolve, reject);
                };
                document.head.appendChild(script);
            } else {
                processPDF(typedarray, resolve, reject);
            }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

function processPDF(typedarray, resolve, reject) {
    pdfjsLib.getDocument(typedarray).promise.then(function(pdfDoc) {
        let fullText = '';
        
        const promises = [];
        for (let i = 1; i <= pdfDoc.numPages; i++) {
            promises.push(pdfDoc.getPage(i).then(function(page) {
                return page.getTextContent().then(function(textContent) {
                    const pageText = textContent.items.map(item => item.str).join(' ');
                    return pageText;
                });
            }));
        }
        
        Promise.all(promises).then(function(texts) {
            fullText = texts.join('\n\n--- ページ区切り ---\n\n');
            resolve(fullText);
        }).catch(reject);
    }).catch(reject);
}

function handlePDFUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const pdfTextContent = document.getElementById('pdfTextContent');
    if (pdfTextContent) {
        pdfTextContent.innerHTML = 'テキストを抽出中...';
    }
    
    extractTextFromPDF(file).then(function(text) {
        if (pdfTextContent) {
            pdfTextContent.innerHTML = text.replace(/\n/g, '<br>');
        }
    }).catch(function(error) {
        console.error('PDF extraction error:', error);
        if (pdfTextContent) {
            pdfTextContent.innerHTML = 'PDFテキストの抽出に失敗しました。';
        }
    });
}

// Make functions globally accessible
window.startPractice = startPractice;
window.checkFillBlankAnswer = checkFillBlankAnswer;
window.checkCreateSentenceAnswer = checkCreateSentenceAnswer;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.handlePDFUpload = handlePDFUpload;
window.showGrammarDetail = showGrammarDetail;
