const question = [
    {
        question: "what does HTML stand for ?",
        options: ["Creative Style Sheet", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hypertext Markup Language"],
        answer: 3
    },
    {
        question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Syntax", "Computer Style Sheets"],
    answer: 1 
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "<!-- -->", "#"],
    answer: 0  
    },
    {
        question: "Which company developed JavaScript?",
    options: ["Microsoft", "Sun Microsystems", "Netscape", "Oracle"],
    answer: 2 
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options : ["<link", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which attribute is to open a link in a new tab ?",
        options: ['target="_blank"', 'newtab="true"', 'href="_new"', 'window="_blank"'],
        answer: 0
    },
    {
        question: "Which property is used to change the text color in CSS ?",
        options:["font-color", "text-style", "color", "font"],
        answer: 2
    },
    {
        question: "Which CSS property controls the text size ?",
        options: ["font-size", "text-size", "size", "font"],
        answer: 0
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript ?",
        options: ["var", "let", "const", "all off the above"],
        answer: 3
    },
    {
        question: "Which operator is used for comparision in JavaScript ?",
        options: [ "=",  "==",  "===",  "Both b and c"],
        answer: 3
    }
];

let shuffledQuestions = question.sort(() => Math.random() - 0.5);

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");
const timeEl = document.getElementById("time");
const liveScoreEl = document.getElementById("live-score");

function startQuiz() {
    showQuestion();
}

function showQuestion(){
  clearInterval(timer);
  timeLeft = 10;
  timeEl.textContent = timeLeft;
  startTimer();

  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  questionEl.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  questionEl.classList.add("fade-in");
  setTimeout(() => questionEl.classList.remove("fade-in"), 500);

  optionsEl.innerHTML = "";

  const optionLabels = ["a)", "b)", "c)", "d)"];

  currentQuestion.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = `${optionLabels[index]} ${option}`;
    btn.onclick = () => selectAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            feedbackEl.textContent = "⏰ Time’s up!";
            disableOptions();
            nextBtn.classList.remove("hidden");
        }
    }, 1000);
}

function selectAnswer(index) {
    clearInterval(timer);
    const question = shuffledQuestions[currentQuestionIndex];

    if (index === question.answer) {
        score++;
        feedbackEl.textContent = "✅ Correct!";
    }
    else {
        feedbackEl.textContent =  "❌ Incorrect!";
    }

    liveScoreEl.textContent = `🏆 Score: ${score}`;

    // document.getElementById("live-score").textContent = `🏆 Score: ${score}`;
    disableOptions();

    if (currentQuestionIndex === shuffledQuestions.length -1){
        nextBtn.textContent = "✅ Done";
    }
    else{
        nextBtn.textContent = "Next Question ➜ ;"
    }
    nextBtn.classList.remove("hidden");
}

function disableOptions() {
    const buttons = optionsEl.querySelectorAll("button");
    buttons.forEach(btn => (btn.disabled =true));
}

nextBtn.addEventListener("click", () => {

    if(currentQuestionIndex === shuffledQuestions.length -1){
        endQuiz();
    }
    else{
        currentQuestionIndex++;
        showQuestion();
    }
    // currentQuestionIndex++;
    // if (currentQuestionIndex < shuffledQuestions.length){
    //     showQuestion();
    // }else{
    //     endQuiz();
    // }
});

function endQuiz() {
    questionEl.textContent = "🎉 Quiz Completed!";
    optionsEl.innerHTML = "";
    feedbackEl.textContent ="";
    nextBtn.classList.add("hidden");
    scoreContainer.classList.remove("hidden");
    scoreContainer.innerHTML = `
    <h2>Your Score: ${score}/${shuffledQuestions.length}</h2> 
    <p>💖 Thank you for playing the Quiz Game!</p>
    `;
    colorfulConfetti();   

//     blackConfetti();

}

// function blackConfetti() {
//   const duration = 3 * 1000; // 3 seconds
//   const animationEnd = Date.now() + duration;
//   const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, colors: ["#000000", "#333333", "#555555"] };

//   function randomInRange(min, max) {
//     return Math.random() * (max - min) + min;
//   }

//   const interval = setInterval(function() {
//     const timeLeft = animationEnd - Date.now();

//     if (timeLeft <= 0) {
//       return clearInterval(interval);
//     }

//     const particleCount = 50 * (timeLeft / duration);
//     // launch confetti from two sides
//     confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
//     confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
//   }, 250);
// }


function colorfulConfetti(){
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 0,
        colors: ["#FF0000", "#FF7F00", "#FFFF00", "#00FF00", "#0000FF", "#4B0082", "#EE82EE"]
    };
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
            return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: {x: randomInRange(0.1, 0.3), y: Math.random() - 0.2}
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: {x: randomInRange(0.7, 0.9), y: Math.random() - 0.2}
        }));
    }, 250);
}


startQuiz();
