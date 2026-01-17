// Quiz questions database
const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Paris", correct: true },
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Jupiter", correct: false },
            { text: "Mars", correct: true },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ]
    },
    {
        question: "Who painted the Mona Lisa?",
        answers: [
            { text: "Vincent van Gogh", correct: false },
            { text: "Leonardo da Vinci", correct: true },
            { text: "Pablo Picasso", correct: false },
            { text: "Michelangelo", correct: false }
        ]
    },
    {
        question: "What is the smallest prime number?",
        answers: [
            { text: "0", correct: false },
            { text: "1", correct: false },
            { text: "2", correct: true },
            { text: "3", correct: false }
        ]
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        answers: [
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "What year did World War II end?",
        answers: [
            { text: "1943", correct: false },
            { text: "1944", correct: false },
            { text: "1945", correct: true },
            { text: "1946", correct: false }
        ]
    },
    {
        question: "What is the largest mammal in the world?",
        answers: [
            { text: "African Elephant", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Giraffe", correct: false },
            { text: "Polar Bear", correct: false }
        ]
    },
    {
        question: "Which element has the chemical symbol 'Au'?",
        answers: [
            { text: "Silver", correct: false },
            { text: "Aluminum", correct: false },
            { text: "Gold", correct: true },
            { text: "Copper", correct: false }
        ]
    },
    {
        question: "How many continents are there on Earth?",
        answers: [
            { text: "5", correct: false },
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "8", correct: false }
        ]
    }
];

// DOM elements
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const quizElement = document.querySelector(".quiz");
const resultElement = document.getElementById("result");
const scoreElement = document.getElementById("score");
const totalScoreElement = document.getElementById("total-score");
const scoreMessageElement = document.getElementById("score-message");
const restartButton = document.getElementById("restart-btn");
const reviewButton = document.getElementById("review-btn");
const currentQuestionElement = document.getElementById("current-question");
const totalQuestionsElement = document.getElementById("total-questions");
const progressBar = document.getElementById("progress");

// Quiz state
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let isReviewMode = false;

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialize quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    isReviewMode = false;
    nextButton.innerHTML = "Next";
    totalQuestionsElement.textContent = questions.length;
    currentQuestionElement.parentElement.style.display = "block";
    resultElement.classList.add("hidden");
    quizElement.classList.remove("hidden");
    showQuestion();
}

// Display current question
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;
    currentQuestionElement.textContent = questionNo;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Shuffle and display answers
    const shuffledAnswers = shuffleArray(currentQuestion.answers);
    shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtonsElement.appendChild(button);
        
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        
        button.addEventListener("click", selectAnswer);
    });
}

// Reset state for new question
function resetState() {
    nextButton.style.display = "none";
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Handle answer selection
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    // Store user's answer
    userAnswers.push({
        question: questions[currentQuestionIndex].question,
        selectedAnswer: selectedBtn.innerHTML,
        correctAnswer: questions[currentQuestionIndex].answers.find(a => a.correct).text,
        isCorrect: isCorrect
    });
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    
    // Disable all buttons and show correct answer
    Array.from(answerButtonsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    
    nextButton.style.display = "block";
}

// Show score and results
function showScore() {
    quizElement.classList.add("hidden");
    resultElement.classList.remove("hidden");
    
    scoreElement.textContent = score;
    totalScoreElement.textContent = questions.length;
    
    // Calculate percentage
    const percentage = (score / questions.length) * 100;
    
    // Display message based on score
    if (percentage === 100) {
        scoreMessageElement.textContent = "Perfect! You're a genius! 🎉";
        scoreMessageElement.style.color = "#22c55e";
    } else if (percentage >= 80) {
        scoreMessageElement.textContent = "Excellent work! 👏";
        scoreMessageElement.style.color = "#22c55e";
    } else if (percentage >= 60) {
        scoreMessageElement.textContent = "Good job! Keep learning! 👍";
        scoreMessageElement.style.color = "#3b82f6";
    } else if (percentage >= 40) {
        scoreMessageElement.textContent = "Not bad! Room for improvement! 📚";
        scoreMessageElement.style.color = "#f59e0b";
    } else {
        scoreMessageElement.textContent = "Keep practicing! You'll do better next time! 💪";
        scoreMessageElement.style.color = "#ef4444";
    }
}

// Handle next button click
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Review answers functionality
function reviewAnswers() {
    isReviewMode = true;
    resultElement.classList.add("hidden");
    quizElement.classList.remove("hidden");
    
    // Create review interface
    questionElement.innerHTML = "Review Your Answers";
    currentQuestionElement.parentElement.style.display = "none";
    answerButtonsElement.innerHTML = "";
    
    userAnswers.forEach((answer, index) => {
        const reviewItem = document.createElement("div");
        reviewItem.classList.add("review-item");
        reviewItem.innerHTML = `
            <div class="review-question">
                <strong>Q${index + 1}:</strong> ${answer.question}
            </div>
            <div class="review-answer ${answer.isCorrect ? 'review-correct' : 'review-incorrect'}">
                <strong>Your answer:</strong> ${answer.selectedAnswer}
                ${!answer.isCorrect ? `<br><strong>Correct answer:</strong> ${answer.correctAnswer}` : ''}
            </div>
        `;
        answerButtonsElement.appendChild(reviewItem);
    });
    
    nextButton.innerHTML = "Back to Results";
    nextButton.style.display = "block";
}

// Event listeners
nextButton.addEventListener("click", () => {
    if (isReviewMode) {
        // Going back from review to results
        isReviewMode = false;
        currentQuestionElement.parentElement.style.display = "block";
        showScore();
    } else if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

restartButton.addEventListener("click", startQuiz);
reviewButton.addEventListener("click", reviewAnswers);

// Start the quiz when page loads
startQuiz();
