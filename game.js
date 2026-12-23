
const questions = [
  {
    category: "MEMES",
    question: "What does 'NPC' usually mean in internet slang?",
    options: ["New Player Challenge", "Non-Player Character", "Next Popular Creator", "No Personal Content"],
    answer: 1
  },
  {
    category: "MEMES",
    question: "What does 'Rizz' mean?",
    options: ["Confidence or charm", "Anger", "Intelligence", "Money"],
    answer: 0
  },
  {
    category: "POP CULTURE",
    question: "Which movie features the character Jack Dawson?",
    options: ["Avatar", "Titanic", "Inception", "The Notebook"],
    answer: 1
  },
  {
    category: "KNOWLEDGE",
    question: "What does CPU stand for?",
    options: ["Computer Power Unit", "Central Processing Unit", "Core Program Utility", "Central Power Utility"],
    answer: 1
  },
  {
    category: "MEMES",
    question: "What does 'GOAT' stand for?",
    options: ["Greatest Of All Time", "Game Of Another Team", "Great Online Adventure", "Go On And Try"],
    answer: 0
  },
  {
    category: "POP CULTURE",
    question: "Which artist released the album 1989?",
    options: ["Adele", "Taylor Swift", "Dua Lipa", "Billie Eilish"],
    answer: 1
  },
  {
    category: "KNOWLEDGE",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: 2
  },
  {
    category: "MEMES",
    question: "What does 'POV' stand for?",
    options: ["Point Of View", "Power Of Video", "Picture On View", "Personal Online Version"],
    answer: 0
  },
  {
    category: "POP CULTURE",
    question: "Which series features the Upside Down?",
    options: ["Dark", "Wednesday", "Stranger Things", "The Witcher"],
    answer: 2
  },
  {
    category: "KNOWLEDGE",
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Go", "Gd"],
    answer: 1
  }
];

let current = 0;
let score = 0;
let correctCount = 0;
let timeLeft = 15;
let timerInterval;
let locked = false;

const $ = id => document.getElementById(id);

function startGame() {
  clearInterval(timerInterval);

  current = 0;
  score = 0;
  correctCount = 0;

  $("home").classList.add("hidden");
  $("result").classList.add("hidden");
  $("quiz").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  locked = false;
  timeLeft = 15;

  const q = questions[current];

  $("questionNo").textContent = `${current + 1}/10`;
  $("score").textContent = score;
  $("timer").textContent = timeLeft;
  $("category").textContent = q.category;
  $("question").textContent = q.question;
  $("feedback").textContent = "";
  $("progressBar").style.width = `${(current + 1) * 10}%`;

  const answerBox = $("answers");
  answerBox.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => checkAnswer(index);
    answerBox.appendChild(button);
  });

  timerInterval = setInterval(() => {
    timeLeft--;
    $("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      checkAnswer(-1);
    }
  }, 1000);
}

function checkAnswer(selected) {
  if (locked) return;

  locked = true;
  clearInterval(timerInterval);

  const q = questions[current];
  const buttons = $("answers").querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.answer) {
      button.classList.add("correct");
    } else if (index === selected) {
      button.classList.add("wrong");
    }
  });

  if (selected === q.answer) {
    correctCount++;
    score += 100 + timeLeft * 10;
    $("feedback").textContent = "🔥 Correct! Nice one!";
  } else {
    $("feedback").textContent = selected === -1
      ? "⏰ Time's up!"
      : "❌ Not quite!";
  }

  $("score").textContent = score;

  setTimeout(() => {
    current++;

    if (current < questions.length) {
      showQuestion();
    } else {
      finishGame();
    }
  }, 1100);
}

function finishGame() {
  $("quiz").classList.add("hidden");
  $("result").classList.remove("hidden");

  const best = Number(localStorage.getItem("brainrotBest") || 0);

  if (score > best) {
    localStorage.setItem("brainrotBest", score);
  }

  $("best").textContent = Math.max(score, best);
  $("finalScore").textContent = `${score} POINTS`;

  const rank = correctCount >= 9 ? "🧠 INTERNET LEGEND"
    : correctCount >= 7 ? "🔥 BRAINROT MASTER"
    : correctCount >= 5 ? "😎 CHRONICALLY ONLINE"
    : "📱 TOUCH SOME GRASS!";

  $("rank").textContent = rank;
  $("accuracy").textContent =
    `Correct answers: ${correctCount}/10 | Accuracy: ${correctCount * 10}%`;
}

function shareScore() {
  const message =
    `🧠 I scored ${score} in BRAINROT BATTLE!\n` +
    `My accuracy: ${correctCount * 10}%\n` +
    `Can you beat me? Play here: ${location.href}`;

  if (navigator.share) {
    navigator.share({
      title: "Brainrot Battle",
      text: message
    }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(message)
      .then(() => alert("Score copied! Share it with friends."));
  } else {
    alert(message);
  }
}

function goHome() {
  clearInterval(timerInterval);
  $("quiz").classList.add("hidden");
  $("result").classList.add("hidden");
  $("home").classList.remove("hidden");
  $("best").textContent =
    localStorage.getItem("brainrotBest") || 0;
}

goHome();
