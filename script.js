// 화면 전환 함수
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    
    // 특정 화면으로 이동할 때 데이터 로드
    if (screenId === 'word-management-screen') {
        loadWordList();
    } else if (screenId === 'history-screen') {
        loadHistory();
    } else if (screenId === 'main-screen') {
        updateDashboardStats();
    }
}

// localStorage 키 상수
const STORAGE_KEY_WORDS = 'englishWords';
const STORAGE_KEY_HISTORY = 'testHistory';

// 초기 단어 데이터 (기본값)
const defaultWords = [
    { word: 'apple', meaning: '사과' },
    { word: 'banana', meaning: '바나나' },
    { word: 'cat', meaning: '고양이' },
    { word: 'dog', meaning: '개' },
    { word: 'elephant', meaning: '코끼리' },
    { word: 'flower', meaning: '꽃' },
    { word: 'guitar', meaning: '기타' },
    { word: 'house', meaning: '집' },
    { word: 'ice', meaning: '얼음' },
    { word: 'jungle', meaning: '정글' },
    { word: 'king', meaning: '왕' },
    { word: 'lion', meaning: '사자' },
    { word: 'moon', meaning: '달' },
    { word: 'night', meaning: '밤' },
    { word: 'ocean', meaning: '바다' },
    { word: 'book', meaning: '책' },
    { word: 'chair', meaning: '의자' },
    { word: 'table', meaning: '테이블' },
    { word: 'computer', meaning: '컴퓨터' },
    { word: 'phone', meaning: '전화기' },
    { word: 'water', meaning: '물' },
    { word: 'food', meaning: '음식' },
    { word: 'friend', meaning: '친구' },
    { word: 'school', meaning: '학교' },
    { word: 'teacher', meaning: '선생님' },
    { word: 'student', meaning: '학생' },
    { word: 'car', meaning: '자동차' },
    { word: 'bus', meaning: '버스' },
    { word: 'train', meaning: '기차' },
    { word: 'airplane', meaning: '비행기' },
    { word: 'sun', meaning: '태양' },
    { word: 'star', meaning: '별' },
    { word: 'tree', meaning: '나무' },
    { word: 'bird', meaning: '새' },
    { word: 'fish', meaning: '물고기' },
    { word: 'horse', meaning: '말' },
    { word: 'cow', meaning: '소' },
    { word: 'pig', meaning: '돼지' },
    { word: 'chicken', meaning: '닭' },
    { word: 'rabbit', meaning: '토끼' },
    { word: 'bear', meaning: '곰' },
    { word: 'tiger', meaning: '호랑이' },
    { word: 'monkey', meaning: '원숭이' },
    { word: 'snake', meaning: '뱀' },
    { word: 'butterfly', meaning: '나비' },
    { word: 'bee', meaning: '벌' },
    { word: 'spider', meaning: '거미' },
    { word: 'red', meaning: '빨간색' },
    { word: 'blue', meaning: '파란색' },
    { word: 'green', meaning: '초록색' },
    { word: 'yellow', meaning: '노란색' },
    { word: 'black', meaning: '검은색' },
    { word: 'white', meaning: '하얀색' },
    { word: 'orange', meaning: '주황색' },
    { word: 'purple', meaning: '보라색' },
    { word: 'pink', meaning: '분홍색' },
    { word: 'brown', meaning: '갈색' },
    { word: 'happy', meaning: '행복한' },
    { word: 'sad', meaning: '슬픈' },
    { word: 'angry', meaning: '화난' },
    { word: 'excited', meaning: '흥분한' },
    { word: 'tired', meaning: '피곤한' },
    { word: 'hungry', meaning: '배고픈' },
    { word: 'thirsty', meaning: '목마른' },
    { word: 'hot', meaning: '뜨거운' },
    { word: 'cold', meaning: '차가운' },
    { word: 'big', meaning: '큰' },
    { word: 'small', meaning: '작은' },
    { word: 'tall', meaning: '키가 큰' },
    { word: 'short', meaning: '짧은' },
    { word: 'fast', meaning: '빠른' },
    { word: 'slow', meaning: '느린' },
    { word: 'good', meaning: '좋은' },
    { word: 'bad', meaning: '나쁜' },
    { word: 'beautiful', meaning: '아름다운' },
    { word: 'ugly', meaning: '못생긴' },
    { word: 'easy', meaning: '쉬운' },
    { word: 'difficult', meaning: '어려운' },
    { word: 'new', meaning: '새로운' },
    { word: 'old', meaning: '오래된' },
    { word: 'young', meaning: '젊은' },
    { word: 'clean', meaning: '깨끗한' },
    { word: 'dirty', meaning: '더러운' },
    { word: 'rich', meaning: '부유한' },
    { word: 'poor', meaning: '가난한' },
    { word: 'strong', meaning: '강한' },
    { word: 'weak', meaning: '약한' },
    { word: 'smart', meaning: '똑똑한' },
    { word: 'stupid', meaning: '바보같은' },
    { word: 'kind', meaning: '친절한' },
    { word: 'mean', meaning: '심술궂은' },
    { word: 'brave', meaning: '용감한' },
    { word: 'afraid', meaning: '두려운' },
    { word: 'love', meaning: '사랑' },
    { word: 'hate', meaning: '미움' },
    { word: 'hope', meaning: '희망' },
    { word: 'dream', meaning: '꿈' },
    { word: 'success', meaning: '성공' },
    { word: 'failure', meaning: '실패' },
    { word: 'challenge', meaning: '도전' },
    { word: 'opportunity', meaning: '기회' }
];

// 2026년 2월 중 무작위 날짜 (등록일 없는 단어용)
function getRandomFeb2026() {
    const start = new Date('2026-02-01').getTime();
    const end = new Date('2026-02-28T23:59:59').getTime();
    return new Date(start + Math.random() * (end - start)).toISOString();
}

// 단어 객체에 정답 통계·등록일 필드 보장
function normalizeWord(w) {
    return {
        word: w.word,
        meaning: w.meaning,
        correctCount: w.correctCount ?? 0,
        totalCount: w.totalCount ?? 0,
        registeredAt: w.registeredAt || getRandomFeb2026()
    };
}

// 단어 목록 가져오기
function getWords() {
    const stored = localStorage.getItem(STORAGE_KEY_WORDS);
    let words;
    if (stored) {
        const raw = JSON.parse(stored);
        const needSave = raw.some(w => !w.registeredAt);
        words = raw.map(normalizeWord);
        if (needSave) saveWords(words);
    } else {
        words = defaultWords.map(normalizeWord);
        saveWords(words);
    }
    return words;
}

// 단어 목록 저장하기
function saveWords(words) {
    localStorage.setItem(STORAGE_KEY_WORDS, JSON.stringify(words));
}

// 단어 추가
function addWord() {
    const wordInput = document.getElementById('new-word');
    const meaningInput = document.getElementById('new-meaning');
    
    const word = wordInput.value.trim();
    const meaning = meaningInput.value.trim();
    
    if (!word || !meaning) {
        alert('영어 단어와 한국어 뜻을 모두 입력해주세요.');
        return;
    }
    
    const words = getWords();
    
    // 중복 확인
    if (words.some(w => w.word.toLowerCase() === word.toLowerCase())) {
        alert('이미 존재하는 단어입니다.');
        return;
    }
    
    // 최근 등록한 단어가 맨 위에 오도록 맨 앞에 추가
    words.unshift({
        word: word,
        meaning: meaning,
        correctCount: 0,
        totalCount: 0,
        registeredAt: new Date().toISOString()
    });
    saveWords(words);
    
    wordInput.value = '';
    meaningInput.value = '';
    loadWordList();
}

// 단어 목록 정렬 모드 및 방향
// wordListSortMode: 'registeredAt' | 'accuracy' | 'english'
// wordListSortDirection: 'asc' | 'desc'
let wordListSortMode = 'registeredAt';
let wordListSortDirection = 'desc'; // 기본: 등록일순↓

function setWordListSortMode(mode) {
    if (wordListSortMode === mode) {
        // 같은 버튼을 다시 누르면 방향 토글
        wordListSortDirection = wordListSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        wordListSortMode = mode;
        // 모드 변경 시 기본 방향 설정
        if (mode === 'registeredAt') {
            wordListSortDirection = 'desc'; // 최신순
        } else {
            wordListSortDirection = 'asc'; // 정답률/영어단어는 오름차순이 기본
        }
    }
}

// 정렬된 단어 목록 반환 (표시 순서)
function getSortedWords() {
    const words = getWords();
    const arr = [...words];
    if (wordListSortMode === 'registeredAt') {
        // 등록일 기준 정렬
        arr.sort((a, b) => new Date(a.registeredAt) - new Date(b.registeredAt));
        if (wordListSortDirection === 'desc') {
            arr.reverse(); // 최신순(내림차순)
        }
    } else if (wordListSortMode === 'accuracy') {
        // 정답률 기준 정렬
        const withRate = [];
        const noRate = [];
        for (const w of arr) {
            if (w.totalCount && w.totalCount > 0) {
                withRate.push(w);
            } else {
                noRate.push(w);
            }
        }
        withRate.sort((a, b) => {
            const rateA = (a.correctCount || 0) / (a.totalCount || 0 || 1);
            const rateB = (b.correctCount || 0) / (b.totalCount || 0 || 1);
            return rateA - rateB; // 오름차순
        });
        if (wordListSortDirection === 'desc') {
            withRate.reverse(); // 내림차순
        }
        // 정답률이 없는 단어는 항상 맨 아래
        return [...withRate, ...noRate];
    } else if (wordListSortMode === 'english') {
        // 영어 단어 알파벳 순
        arr.sort((a, b) => a.word.localeCompare(b.word, 'en', { sensitivity: 'base' }));
        if (wordListSortDirection === 'desc') {
            arr.reverse();
        }
    }
    return arr;
}

// 표시 인덱스(정렬된 목록) → 실제 단어 객체
function getWordByDisplayIndex(displayIndex) {
    const sorted = getSortedWords();
    return sorted[displayIndex] || null;
}

// 단어 삭제 (displayIndex = 정렬된 목록에서의 인덱스)
function deleteWord(displayIndex) {
    if (confirm('이 단어를 삭제하시겠습니까?')) {
        const words = getWords();
        const target = getWordByDisplayIndex(displayIndex);
        if (!target) return;
        const realIndex = words.findIndex(w => w.word === target.word && w.meaning === target.meaning);
        if (realIndex === -1) return;
        words.splice(realIndex, 1);
        saveWords(words);
        currentEditIndex = -1;
        loadWordList();
    }
}

// 단어 관리 편집 중인 항목 인덱스 (-1이면 편집 없음)
let currentEditIndex = -1;

// 수정 모드 진입
function editWord(index) {
    currentEditIndex = index;
    loadWordList();
}

// 수정 저장 (index = 정렬된 목록에서의 표시 인덱스)
function saveEditWord(index) {
    const wordInput = document.getElementById('edit-word-' + index);
    const meaningInput = document.getElementById('edit-meaning-' + index);
    if (!wordInput || !meaningInput) return;
    
    const word = wordInput.value.trim();
    const meaning = meaningInput.value.trim();
    
    if (!word || !meaning) {
        alert('영어 단어와 한국어 뜻을 모두 입력해주세요.');
        return;
    }
    
    const words = getWords();
    const current = getWordByDisplayIndex(index);
    if (!current) return;
    const realIndex = words.findIndex(w => w.word === current.word && w.meaning === current.meaning);
    if (realIndex === -1) return;
    
    // 다른 항목과 중복 확인 (자기 자신 제외)
    const isDuplicate = words.some((w, i) => i !== realIndex && w.word.toLowerCase() === word.toLowerCase());
    if (isDuplicate) {
        alert('이미 존재하는 단어입니다.');
        return;
    }
    
    words[realIndex] = normalizeWord({
        word: word,
        meaning: meaning,
        correctCount: words[realIndex].correctCount,
        totalCount: words[realIndex].totalCount,
        registeredAt: words[realIndex].registeredAt
    });
    saveWords(words);
    currentEditIndex = -1;
    loadWordList();
}

// 수정 취소
function cancelEditWord() {
    currentEditIndex = -1;
    loadWordList();
}

// 정답율 문자열 (맞은개수/총회수)
function getRateText(w) {
    const total = w.totalCount ?? 0;
    const correct = w.correctCount ?? 0;
    if (total === 0) return '정답율: -';
    const pct = Math.round((correct / total) * 100);
    return '정답율: ' + pct + '% (' + correct + '/' + total + ')';
}

// 등록일 표시용 날짜 문자열 (YYYY-MM-DD)
function getDateText(w) {
    if (!w.registeredAt) return '';
    const d = new Date(w.registeredAt);
    if (isNaN(d.getTime())) return '';
    return d.toISOString().slice(0, 10);
}

// 단어 목록 로드 및 표시 (정렬 모드에 따라 표시)
function loadWordList() {
    const sorted = getSortedWords();
    const wordListContainer = document.getElementById('word-list');
    
    if (sorted.length === 0) {
        wordListContainer.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">등록된 단어가 없습니다.</p>';
        updateSortButtons();
        return;
    }
    
    wordListContainer.innerHTML = sorted.map((w, index) => {
        const isEditing = index === currentEditIndex;
        if (isEditing) {
            return `
                <div class="word-item word-item-edit">
                    <div class="word-info">
                        <input type="text" id="edit-word-${index}" class="input-field edit-field" value="${escapeHtml(w.word)}" placeholder="영어 단어">
                        <input type="text" id="edit-meaning-${index}" class="input-field edit-field" value="${escapeHtml(w.meaning)}" placeholder="한국어 뜻">
                    </div>
                    <div class="word-actions">
                        <button class="btn-save" onclick="saveEditWord(${index})">저장</button>
                        <button class="btn-cancel" onclick="cancelEditWord()">취소</button>
                    </div>
                </div>
            `;
        }
        const rateText = getRateText(w);
        const dateText = getDateText(w);
        return `
            <div class="word-item">
                <div class="word-info">
                    <div class="word-text">${escapeHtml(w.word)}</div>
                    <div class="word-meaning-wrap">
                        <span class="word-meaning">${escapeHtml(w.meaning)}</span>
                        <span class="word-rate">${rateText}</span>
                        <span class="word-date">${dateText}</span>
                    </div>
                </div>
                <div class="word-actions">
                    <button class="btn-edit" onclick="editWord(${index})">수정</button>
                    <button class="btn-delete" onclick="deleteWord(${index})">삭제</button>
                </div>
            </div>
        `;
    }).join('');
    
    updateSortButtons();
}

function updateSortButtons() {
    const btnRegistered = document.getElementById('sort-registered');
    const btnAccuracy = document.getElementById('sort-accuracy');
    const btnEnglish = document.getElementById('sort-english');

    if (btnRegistered) {
        const isActive = wordListSortMode === 'registeredAt';
        btnRegistered.classList.toggle('active', isActive);
        const isDesc = isActive && wordListSortDirection === 'desc';
        btnRegistered.textContent = isDesc ? '등록일순↓' : '등록일순↑';
    }

    if (btnAccuracy) {
        const isActive = wordListSortMode === 'accuracy';
        btnAccuracy.classList.toggle('active', isActive);
        const isDesc = isActive && wordListSortDirection === 'desc';
        btnAccuracy.textContent = isDesc ? '정답률순↓' : '정답률순↑';
    }

    if (btnEnglish) {
        const isActive = wordListSortMode === 'english';
        btnEnglish.classList.toggle('active', isActive);
        const isDesc = isActive && wordListSortDirection === 'desc';
        btnEnglish.textContent = isDesc ? '영어단어순↓' : '영어단어순↑';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 시험 관련 변수
let currentTest = {
    questions: [],
    currentIndex: 0,
    answers: []
};

// 시험 시작
function startTest() {
    const words = getWords();
    
    if (words.length < 10) {
        alert('시험을 시작하려면 최소 10개의 단어가 필요합니다. 현재 ' + words.length + '개의 단어가 있습니다.');
        return;
    }
    
    // 랜덤하게 10개 선택
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selectedWords = shuffled.slice(0, 10);
    
    currentTest = {
        questions: selectedWords,
        currentIndex: 0,
        answers: []
    };
    
    showScreen('test-screen');
    displayQuestion();
}

// 문제 표시
function displayQuestion() {
    const question = currentTest.questions[currentTest.currentIndex];
    const wordDisplay = document.getElementById('word-display');
    const meaningDisplay = document.getElementById('meaning-display');
    const showMeaningBtn = document.getElementById('show-meaning-btn');
    const answerButtons = document.getElementById('answer-buttons');
    
    wordDisplay.textContent = question.word;
    meaningDisplay.textContent = question.meaning;
    meaningDisplay.style.display = 'none';
    showMeaningBtn.style.display = 'block';
    answerButtons.style.display = 'none';
    
    // 진행률 업데이트
    const progress = ((currentTest.currentIndex + 1) / 10) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('current-question').textContent = currentTest.currentIndex + 1;
}

// 뜻 보기
function showMeaning() {
    const meaningDisplay = document.getElementById('meaning-display');
    const showMeaningBtn = document.getElementById('show-meaning-btn');
    const answerButtons = document.getElementById('answer-buttons');
    
    meaningDisplay.style.display = 'block';
    showMeaningBtn.style.display = 'none';
    answerButtons.style.display = 'flex';
}

// 답변 처리
function answerQuestion(isCorrect) {
    const question = currentTest.questions[currentTest.currentIndex];
    currentTest.answers.push({
        word: question.word,
        meaning: question.meaning,
        isCorrect: isCorrect
    });
    
    currentTest.currentIndex++;
    
    if (currentTest.currentIndex < 10) {
        displayQuestion();
    } else {
        showResult();
    }
}

// 결과 표시
function showResult() {
    const answers = currentTest.answers;
    const correctCount = answers.filter(a => a.isCorrect).length;
    const score = correctCount;
    const percentage = Math.round((score / 10) * 100);
    
    // 점수 표시
    document.getElementById('score-number').textContent = score;
    document.getElementById('score-percentage').textContent = percentage + '%';
    
    // 결과 테이블 생성
    const tableBody = document.getElementById('result-table-body');
    tableBody.innerHTML = answers.map((answer, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${answer.word}</td>
            <td>${answer.meaning}</td>
            <td class="${answer.isCorrect ? 'correct' : 'incorrect'}">
                ${answer.isCorrect ? '✓ 맞음' : '✗ 틀림'}
            </td>
        </tr>
    `).join('');
    
    // 기록 저장
    saveTestHistory(score, percentage, answers);
    
    // 단어별 정답 통계 반영 (맞은 개수/총 회수)
    updateWordStats(answers);
    
    showScreen('result-screen');
}

// 시험 결과로 단어별 정답률 업데이트
function updateWordStats(answers) {
    const words = getWords();
    for (const a of answers) {
        const idx = words.findIndex(w => w.word === a.word && w.meaning === a.meaning);
        if (idx === -1) continue;
        words[idx].totalCount = (words[idx].totalCount || 0) + 1;
        words[idx].correctCount = (words[idx].correctCount || 0) + (a.isCorrect ? 1 : 0);
    }
    saveWords(words);
}

// 새로운 시험 시작
function startNewTest() {
    startTest();
}

// 시험 기록 저장
function saveTestHistory(score, percentage, answers) {
    const history = getHistory();
    const newRecord = {
        date: new Date().toLocaleString('ko-KR'),
        score: score,
        percentage: percentage,
        answers: answers
    };
    history.unshift(newRecord); // 최신 기록이 위에 오도록
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
}

// 시험 기록 가져오기
function getHistory() {
    const stored = localStorage.getItem(STORAGE_KEY_HISTORY);
    return stored ? JSON.parse(stored) : [];
}

// 메인 화면 상단 대시보드(총 단어 수, 총 시험 횟수, 평균 정답률) 업데이트
function updateDashboardStats() {
    const totalWordsEl = document.getElementById('stat-total-words');
    const totalTestsEl = document.getElementById('stat-total-tests');
    const avgAccuracyEl = document.getElementById('stat-avg-accuracy');

    if (!totalWordsEl || !totalTestsEl || !avgAccuracyEl) return;

    const words = getWords();
    const history = getHistory();

    totalWordsEl.textContent = words.length.toString();
    totalTestsEl.textContent = history.length.toString();

    if (history.length === 0) {
        avgAccuracyEl.textContent = '-';
    } else {
        const sum = history.reduce((acc, record) => {
            const p = typeof record.percentage === 'number' ? record.percentage : 0;
            return acc + p;
        }, 0);
        const avg = Math.round(sum / history.length);
        avgAccuracyEl.textContent = avg + '%';
    }
}

// 시험 기록에서 정오표 펼침/접힘 (클릭한 항목이면 접기, 아니면 해당 항목 펼치기)
let openHistorySheetIndex = -1;

function toggleHistorySheet(index) {
    openHistorySheetIndex = openHistorySheetIndex === index ? -1 : index;
    loadHistory();
}

// 시험 기록 로드 및 표시
function loadHistory() {
    const history = getHistory();
    const historyListContainer = document.getElementById('history-list');
    const noHistoryMessage = document.getElementById('no-history-message');
    
    if (history.length === 0) {
        historyListContainer.style.display = 'none';
        noHistoryMessage.style.display = 'block';
        return;
    }
    
    historyListContainer.style.display = 'grid';
    noHistoryMessage.style.display = 'none';
    
    historyListContainer.innerHTML = history.map((record, index) => {
        const isOpen = openHistorySheetIndex === index;
        const answers = record.answers || [];
        const tableRows = answers.map((answer, i) => `
            <tr>
                <td>${i + 1}</td>
                <td>${escapeHtml(answer.word)}</td>
                <td>${escapeHtml(answer.meaning)}</td>
                <td class="${answer.isCorrect ? 'correct' : 'incorrect'}">
                    ${answer.isCorrect ? '✓ 맞음' : '✗ 틀림'}
                </td>
            </tr>
        `).join('');
        
        return `
        <div class="history-item" onclick="toggleHistorySheet(${index})">
            <div class="history-item-main">
                <div class="history-header">
                    <div class="history-date">${escapeHtml(record.date)}</div>
                    <div class="history-score">${record.score} / 10 (${record.percentage}%)</div>
                </div>
                <div class="history-details">
                    맞은 문제: ${answers.filter(a => a.isCorrect).length}개 | 
                    틀린 문제: ${answers.filter(a => !a.isCorrect).length}개
                </div>
                <button type="button" class="btn-history-sheet" onclick="event.stopPropagation(); toggleHistorySheet(${index})">시험 결과 보기</button>
            </div>
            <div class="history-sheet" style="display: ${isOpen ? 'block' : 'none'}">
                <div class="history-sheet-title">정오표</div>
                <div class="result-table-container">
                    <table class="result-table">
                        <thead>
                            <tr>
                                <th>번호</th>
                                <th>단어</th>
                                <th>뜻</th>
                                <th>결과</th>
                            </tr>
                        </thead>
                        <tbody>${tableRows}</tbody>
                    </table>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 시험 시작 버튼에 이벤트 연결
    const startTestBtn = document.querySelector('.btn-primary[onclick*="test-screen"]');
    if (startTestBtn) {
        startTestBtn.setAttribute('onclick', 'startTest()');
    }
    
    // 메인 화면 대시보드 초기값 세팅
    updateDashboardStats();
});
