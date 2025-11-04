// ===== LOGIN / SIGN-UP =====
const authForm = document.getElementById('authForm');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const message = document.getElementById('message');

signupBtn?.addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        message.textContent = "Please enter username and password";
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username]) {
        message.textContent = "Username already exists";
        return;
    }

    users[username] = { password: password, highScore: 0 };
    localStorage.setItem('users', JSON.stringify(users));
    message.textContent = "Sign-up successful! You can now login.";
});

loginBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    let users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username] && users[username].password === password) {
        localStorage.setItem('currentUser', username);
        window.location.href = "quiz.html";
    } else {
        message.textContent = "Invalid username or password";
    }
});

// ===== QUIZ LOGIC =====
const quizContainer = document.getElementById('quizContainer');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreContainer = document.getElementById('scoreContainer');
const scoreEl = document.getElementById('score');
const playAgainBtn = document.getElementById('playAgain');
const userDisplay = document.getElementById('userDisplay');

const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Rome"],
        answer: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 1
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Shakespeare", "Hemingway", "Tolkien", "Rowling"],
        answer: 0
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timePerQuestion = 10; // optional timer

function startQuiz() {
    const currentUser = localStorage.getItem('currentUser') || 'Guest';
    if (userDisplay) userDisplay.textContent = currentUser;
    currentQuestion = 0;
    score = 0;
    scoreContainer?.classList.add('hidden');
    quizContainer?.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    clearTimeout(timer);
    const q = questions[currentQuestion];
    if (!q) return endQuiz();

    questionEl.textContent = q.question;
    optionsEl.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.classList.add('option-btn');
        btn.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(btn);
    });

    // Timer (optional)
    // let countdown = timePerQuestion;
    // timer = setInterval(() => {
    //     countdown--;
    //     if (countdown <= 0) {
    //         clearInterval(timer);
    //         nextQuestion();
    //     }
    // }, 1000);
}

function selectAnswer(index) {
    const correctIndex = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll('.option-btn');
    if (index === correctIndex) {
        buttons[index].classList.add('correct');
        score++;
    } else {
        buttons[index].classList.add('incorrect');
        buttons[correctIndex].classList.add('correct');
    }
    setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    quizContainer?.classList.add('hidden');
    scoreContainer?.classList.remove('hidden');
    scoreEl.textContent = `${score} / ${questions.length}`;

    // Save high score
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        let users = JSON.parse(localStorage.getItem('users'));
        if (score > (users[currentUser].highScore || 0)) {
            users[currentUser].highScore = score;
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
}

playAgainBtn?.addEventListener('click', startQuiz);

// Auto-start quiz if on quiz page
if (quizContainer) startQuiz();
