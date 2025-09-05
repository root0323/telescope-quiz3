const startButton = document.getElementById('start-btn');
const restartButton = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const timerElement = document.getElementById('timer');
const scoreElement = document.getElementById('score');

let shuffledQuestions, currentQuestionIndex;
let score = 0;
let timer;
let timeLeft = 30;

// =================================================
// 여기서부터 퀴즈 문제를 수정하시면 됩니다.
// =================================================
const questions = [
    {
        question: '반사망원경에서 쓰이는 렌즈로 옳은 것은?',
        answers: [
            { text: '오목 렌즈', correct: false },
            { text: '볼록 렌즈', correct: false },
            { text: '아포크로매틱 렌즈', correct: false },
            { text: '거울만 존재', correct: true }
        ]
    },
    {
        question: '항성을 찾아라',
        answers: [
            { text: '베가', correct: true },
            { text: '알타이르', correct: false },
            { text: '알데바란', correct: false },
            { text: '스피카', correct: false }
        ]
    },
    {
        question: '다음 중 천체망원경의 성능에 속하지 않는 것은 무엇일까?',
        answers: [
            { text: '분해능', correct: false },
            { text: '집광력', correct: false },
            { text: '배율', correct: false },
            { text: '적도 좌표계', correct: true }
        ]
    },
    {
        question: '다음 중 우리가 천체망원경을 써서 별을 관측하는 이유로 올바르지 않은 것은?',
        answers: [
            { text: '더 많은 빛을 모아서 어두운 천체를 보려고', correct: false },
            { text: '분해능이 작은 망원경을 통해 더 세밀한 구조를 관측하려고', correct: false },
            { text: '자외선, X선 대역으로 천체를 관측하려고', correct: true },
            { text: '멀리 있는 천체를 확대해서 보려고', correct: false }
        ]
    },
    {
        question: '적도의식 망원경의 가대는 지구의 자전축과 나란하게 정렬된 상태를 기본으로 관측에 사용된다. 이러한 정렬 상태를 유지하여 관측에 임하는 가장 큰 이유는 무엇인가?',
        answers: [
            { text: '망원경을 튼튼히 고정하여 관측을 수행하기 위해', correct: false },
            { text: '별의 일주 운동을 한 축의 회전으로 추적하기 위해', correct: true },
            { text: '별의 사진을 흔들림이나 초점의 이탈 없이 찍기 위해', correct: false },
            { text: '경위대식 가대보다 관측에 필요한 조작을 단순화하기 위해', correct: false }
        ]
    }
];
// =================================================
// 여기까지 퀴즈 문제입니다.
// =================================================


startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

function startGame() {
    score = 0;
    startScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
        timeLeft = 30;
        timerElement.innerText = timeLeft;
        startTimer();
    } else {
        showResult();
    }
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer({ target: null });
        }
    }, 1000);
}

function resetState() {
    clearInterval(timer);
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedButton = e.target;
    const correct = selectedButton && selectedButton.dataset.correct === 'true';

    if (correct) {
        score++;
    }

    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct);
    });

    setTimeout(() => {
        currentQuestionIndex++;
        setNextQuestion();
    }, 1500);
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('incorrect');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('incorrect');
}

function showResult() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    scoreElement.innerText = `총 ${questions.length}문제 중 ${score}문제를 맞혔습니다!`;
}
