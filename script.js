"use strict";

// Questions with correct answers
const quizData = [
  {
    question: "What is the output of: console.log(typeof null)?",
    answers: ["null", "object", "undefined", "number"],
    correct: "object",
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answers: ["let", "var", "const", "define"],
    correct: "const",
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    answers: ["push()", "pop()", "shift()", "unshift()"],
    correct: "push()",
  },
  {
    question: "What will this return: Boolean('false')?",
    answers: ["false", "true", "undefined", "Error"],
    correct: "true",
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    answers: ["==", "!=", "===", "="],
    correct: "===",
  },
];

// Elements
const questionEl = document.querySelector(".question");
const answersEl = document.querySelector(".answers");
const nextBtn = document.querySelector(".next-btn");
const scoreEl = document.querySelector(".score");
const restartBtn = document.querySelector(".restart-btn");

let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

// Show a question
function showQuestion(index) {
  const current = quizData[index];
  questionEl.textContent = current.question;
  answersEl.innerHTML = "";
  selectedAnswer = null;

  current.answers.forEach((ans) => {
    const li = document.createElement("li");
    li.textContent = ans;
    li.style.cursor = "pointer";
    li.style.padding = "8px";
    li.style.border = "1px solid #ccc";
    li.style.marginBottom = "5px";
    li.style.borderRadius = "5px";
    li.style.listStyle = "none";

    li.addEventListener("click", () => {
      // Disable all
      [...answersEl.children].forEach((item) => {
        item.style.pointerEvents = "none";
        item.style.backgroundColor = "#eee";
      });
      // Highlight selected
      li.style.backgroundColor = "#c3f7c3";
      selectedAnswer = ans;
    });

    answersEl.appendChild(li);
  });

  nextBtn.textContent = index === quizData.length - 1 ? "Finish" : "Next";
}

// Show first question
showQuestion(currentIndex);

// Handle next button
nextBtn.addEventListener("click", () => {
  if (selectedAnswer === null) {
    alert("Please select an answer.");
    return;
  }

  // Check answer
  if (selectedAnswer === quizData[currentIndex].correct) {
    score++;
  }

  currentIndex++;

  if (currentIndex < quizData.length) {
    showQuestion(currentIndex);
  } else {
    // Quiz finished
    questionEl.textContent = "Quiz Completed!";
    answersEl.innerHTML = "";
    nextBtn.disabled = true;
    scoreEl.textContent = `Your score is ${score} out of ${quizData.length}.`;
    restartBtn.style.display = "inline-block";
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  selectedAnswer = null;
  scoreEl.textContent = "";
  nextBtn.disabled = false;
  restartBtn.style.display = "none";
  showQuestion(currentIndex);
});
