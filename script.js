// ------------------------
// DOM Elements
// ------------------------

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const usernameInput = document.getElementById("username");
const startBtn = document.getElementById("start-btn");

const welcome = document.getElementById("welcome");
const question = document.getElementById("question");
const options = document.getElementById("options");

const nextBtn = document.getElementById("next-btn");
const previousBtn = document.getElementById("previous-btn");

const timerText = document.getElementById("timer");
const scoreText = document.getElementById("score");

const progressBar = document.getElementById("progress-bar");
const currentQuestion = document.getElementById("current-question");
const totalQuestion = document.getElementById("total-question");

const resultName = document.getElementById("result-name");
const correctAnswer = document.getElementById("correct-answer");
const wrongAnswer = document.getElementById("wrong-answer");
const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const performance = document.getElementById("performance");

// ------------------------
// Variables
// ------------------------

let userName = "";
let currentIndex = 0;
let score = 0;
let timer = 30;
let interval;

let userAnswers = new Array(questions.length).fill(null);

totalQuestion.innerText = questions.length;

// ------------------------
// Start Quiz
// ------------------------

startBtn.addEventListener("click", () => {

    userName = usernameInput.value.trim();

    if (userName === "") {
        alert("Please enter your name.");
        return;
    }

    homeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    welcome.innerText = "Welcome, " + userName;

    loadQuestion();

});

// ------------------------
// Load Question
// ------------------------

function loadQuestion() {

    clearInterval(interval);

    timer = 30;
    timerText.innerText = timer;

    interval = setInterval(startTimer, 1000);

    const q = questions[currentIndex];

    currentQuestion.innerText = currentIndex + 1;

    progressBar.style.width =
        ((currentIndex + 1) / questions.length) * 100 + "%";

    question.innerText = q.question;

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        const div = document.createElement("div");

        div.classList.add("option");

        div.innerText = option;

        if (userAnswers[currentIndex] === index) {
            div.classList.add("selected");
        }

        div.onclick = () => selectOption(index);

        options.appendChild(div);

    });

    previousBtn.disabled = currentIndex === 0;

    if (currentIndex === questions.length - 1) {
        nextBtn.innerText = "Finish";
    } else {
        nextBtn.innerText = "Next";
    }

}

// ------------------------
// Select Option
// ------------------------

function selectOption(index) {

    userAnswers[currentIndex] = index;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.classList.remove("selected");
    });

    allOptions[index].classList.add("selected");

}

// ------------------------
// Timer
// ------------------------

function startTimer() {

    timer--;

    timerText.innerText = timer;

    if (timer <= 0) {

        clearInterval(interval);

        nextQuestion();

    }

}

// ------------------------
// Next Button
// ------------------------

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {

    if (currentIndex < questions.length - 1) {

        currentIndex++;

        loadQuestion();

    } else {

        showResult();

    }

}
// ------------------------
// Previous Button
// ------------------------

previousBtn.addEventListener("click", () => {

    if (currentIndex > 0) {

        currentIndex--;

        loadQuestion();

    }

});

// ------------------------
// Show Result
// ------------------------

function showResult() {

    clearInterval(interval);

    score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] === questions[i].answer) {

            score++;

        }

    }

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    resultName.innerText = "Congratulations, " + userName + " 🎉";

    correctAnswer.innerText = score;

    wrongAnswer.innerText = questions.length - score;

    finalScore.innerText = score;

    let percent = ((score / questions.length) * 100).toFixed(0);

    percentage.innerText = percent;

    if (percent >= 90) {

        performance.innerText = "🏆 Excellent! Outstanding Performance.";

    }
    else if (percent >= 75) {

        performance.innerText = "🎉 Very Good! Keep it up.";

    }
    else if (percent >= 50) {

        performance.innerText = "👍 Good Job! You can do even better.";

    }
    else {

        performance.innerText = "📚 Needs Improvement. Practice More.";

    }

}

// ------------------------
// Restart Quiz
// ------------------------

function restartQuiz() {

    currentIndex = 0;

    score = 0;

    timer = 30;

    userAnswers = new Array(questions.length).fill(null);

    scoreText.innerText = "0";

    usernameInput.value = "";

    resultScreen.classList.add("hidden");

    homeScreen.classList.remove("hidden");

}

// ------------------------
// Optional Keyboard Support
// ------------------------

document.addEventListener("keydown", function(event){

    if(event.key==="ArrowRight"){

        nextBtn.click();

    }

    if(event.key==="ArrowLeft"){

        previousBtn.click();

    }

});

// ------------------------
// Prevent Multiple Fast Clicks
// ------------------------

nextBtn.addEventListener("dblclick",function(e){

    e.preventDefault();

});

previousBtn.addEventListener("dblclick",function(e){

    e.preventDefault();

});