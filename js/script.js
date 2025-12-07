/* ---------- Question DB (use your original database or replace) ---------- */
const questionDatabase = {
  easy: [
    { q: "What is 2 + 2?", opts: ["3", "4", "5", "6"], correct: 1 },
    {
      q: "What color is the sky?",
      opts: ["Red", "Blue", "Green", "Yellow"],
      correct: 1,
    },
    { q: "How many days in a week?", opts: ["5", "6", "7", "8"], correct: 2 },
    {
      q: "What is the capital of USA?",
      opts: ["New York", "Washington DC", "Los Angeles", "Chicago"],
      correct: 1,
    },
    {
      q: "How many continents are there?",
      opts: ["5", "6", "7", "8"],
      correct: 2,
    },
    {
      q: "What is the capital of France?",
      opts: ["London", "Berlin", "Paris", "Madrid"],
      correct: 2,
    },
    {
      q: "Which planet is known as the Red Planet?",
      opts: ["Venus", "Mars", "Jupiter", "Saturn"],
      correct: 1,
    },
    {
      q: "Who painted the Mona Lisa?",
      opts: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
      correct: 2,
    },
    {
      q: "What is the largest ocean?",
      opts: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correct: 3,
    },
    {
      q: "In which year did WW2 end?",
      opts: ["1943", "1944", "1945", "1946"],
      correct: 2,
    },
  ],
  medium: [
    {
      q: "What is the capital of France?",
      opts: ["London", "Berlin", "Paris", "Madrid"],
      correct: 2,
    },
    {
      q: "Which planet is known as the Red Planet?",
      opts: ["Venus", "Mars", "Jupiter", "Saturn"],
      correct: 1,
    },
    {
      q: "Who painted the Mona Lisa?",
      opts: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
      correct: 2,
    },
    {
      q: "What is the largest ocean?",
      opts: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correct: 3,
    },
    {
      q: "In which year did WW2 end?",
      opts: ["1943", "1944", "1945", "1946"],
      correct: 2,
    },
  ],
  hard: [
    {
      q: "What is the speed of light in vacuum?",
      opts: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "99,792 km/s"],
      correct: 0,
    },
    {
      q: "What is the atomic number of Gold?",
      opts: ["47", "79", "92", "118"],
      correct: 1,
    },
    {
      q: "In what year did the Byzantine Empire fall?",
      opts: ["1453", "1492", "1066", "1215"],
      correct: 0,
    },
    {
      q: "Who wrote 'One Hundred Years of Solitude'?",
      opts: ["Borges", "Garcia Marquez", "Neruda", "Allende"],
      correct: 1,
    },
    {
      q: "What is the smallest country by area?",
      opts: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
      correct: 1,
    },
  ],
};

//the app states
let currentDifficulty = "easy";
let questions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;

//the timer and power ups
let questionTime = 15;
let timerInterval = null;
let timeLeft = questionTime;

let fiftyCount = "";
let addTimeCount = "";
let skipcount = "";
let currentMode = "";

const dashboard = document.querySelector(".dashboard-container");
const Levelval = document.getElementById("levelval");
const XP = document.getElementById("XP");
//const highScore = document.getElementById("high-score");

const Profile = document.querySelector(".view-profile-button");
const questionContainer = document.querySelector(".questions-container");
const Scores = document.getElementById("score");
const Streak = document.getElementById("streak");
const Progress = document.getElementById("progress");
const questionCard = document.getElementById("question-card");
const Title = document.getElementById("title");
const timer = document.getElementById("timer");
const question = document.getElementById("question");
const fiftybtn = document.getElementById("fifty");
const Addtimebtn = document.getElementById("addtime");
const Skipbtn = document.getElementById("skip");
const Answergrid = document.getElementById("answers-grid");
const Nextbtn = document.getElementById("next");
const endScreen = document.getElementById("end-screen");
const finalScore = document.getElementById("final-score");
const Accuracy = document.getElementById("final-accuracy");
const finalStreak = document.getElementById("final-streak");
const XPgained = document.getElementById("xp-gained");
const ScoreVal = document.getElementById("highval");

//mode buttons
document.getElementById("classic").addEventListener("click", () => {
  currentMode = "classic";
  startQuiz("easy");
});
document.getElementById("timeattack").addEventListener("click", () => {
  currentMode = "timeattack";
  startQuiz("medium");
});
document.getElementById("survival").addEventListener("click", () => {
  currentMode = "survival";
  startQuiz("hard");
});
document.getElementById("daily").addEventListener("click", () => {
  currentMode = "daily";
  startQuiz("easy");
});

//completed Screen buttons
document.getElementById("play-again").addEventListener("click", () => {
  endScreen.style.display = "none";
  questionContainer.style.display = "block";
});

document.getElementById("back-menu").addEventListener("click", () => {
  endScreen.style.display = "none";
  dashboard.style.display = "block";
  Levelval.textContent = levelnum;
});

//startQuiz

function startQuiz(level) {
  currentDifficulty = level;
  questions = shuffleArray([...questionDatabase[currentDifficulty]]);
  currentIndex = 0;
  score = 0;
  streak = 0;

  bestStreak = 0;

  if (currentMode === "classic" || currentMode === "timeattack") {
    fiftyCount = 2;
    addTimeCount = 3;
    skipcount = 2;
  }

  if (currentMode === "survival") {
    fiftyCount = 1;
    addTimeCount = 1;
    skipcount = 1;
  }
  if (currentMode === "daily") {
    fiftyCount = 3;
    addTimeCount = 3;
    skipcount = 2;
  }
  document.getElementById("fifty-count").textContent = fiftyCount;
  document.getElementById("addtime-count").textContent = addTimeCount;
  document.getElementById("skip-count").textContent = skipcount;
  dashboard.style.display = "none";
  questionContainer.style.display = "block";
  questionContainer.setAttribute("aria-hidden", "false");
  questionCard.classList.remove("question-animation");
  void questionCard.offsetWidth;
  questionCard.classList.add("question-animation");
  if (currentMode === "classic") {
    currentDifficulty = "easy";
    questionTime = 15;
    questions = shuffleArray(questionDatabase.easy).slice(0, 10);
  }

  if (currentMode === "timeattack") {
    const allquestions = [
      ...questionDatabase.easy,
      ...questionDatabase.medium,
      ...questionDatabase.hard,
    ];

    questions = shuffleArray(allquestions);

    questionTime = 10;
  }

  updatedisplay();
  showQuestion();
}

function showQuestion() {
  clearInterval(timerInterval);
  const quests = questions[currentIndex];
  if (!quests) return endQuiz();
  question.textContent = quests.q;
  Title.textContent = `Questions ${currentIndex + 1} of ${questions.length}`;

  //progress bar
  const progresswidth = Math.round(
    ((currentIndex + 1) / questions.length) * 100
  );
  Progress.style.width = `${progresswidth}%`;

  Answergrid.innerHTML = "";

  quests.opts.forEach((opt, i) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = `${String.fromCharCode(65 + i)}.${opt}`;
    button.dataset.index = i;
    button.style.animationDelay = `${i * 55}ms`;
    button.addEventListener("click", () => handleAnswers(i, button));
    Answergrid.appendChild(button);
  });
  Nextbtn.style.display = "none";

  //start timer
  timeLeft = questionTime;
  timer.textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeUp();
    }
  }, 1000);
}

function handleAnswers(selectedIndex, clickedbtn) {
  clearInterval(timerInterval);

  const correct = questions[currentIndex].correct;
  const allbtns = Answergrid.querySelectorAll(".answer-button");
  allbtns.forEach((b) => (b.disabled = true));

  if (selectedIndex == correct) {
    clickedbtn.classList.add("correct");
    score += 10;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    checkAchievement();
  } else {
    clickedbtn.classList.add("wrong");
    const correctbtn = Answergrid.querySelector(`[data-index='${correct}']`);
    if (correctbtn) correctbtn.classList.add("correct");
    streak = 0;
  }

  updatedisplay();
  Nextbtn.style.display = "inline-block";

  if (currentMode === "timeattack") {
    setTimeout(() => {
      currentIndex++;
      if (currentIndex < questions.length) {
        showQuestion();
      } else endQuiz();
    }, 500);
    Nextbtn.style.display = "none";
  }
}

//next

Nextbtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }

  //high score
  let high = localStorage.getItem("highScore");

  if (!high || score > high) {
    localStorage.setItem("highScore", score);
    ScoreVal.textContent = finalScore;
  }
});

function handleTimeUp() {
  const correct = questions[currentIndex].correct;
  const correctbtn = Answergrid.querySelector(`[data-index = '${correct}']`);
  if (correctbtn) correctbtn.classList.add("correct");

  const allbtns = Answergrid.querySelectorAll(".answer-button");
  allbtns.forEach((b) => (b.disabled = true));
  streak = 0;
  updatedisplay();
  Nextbtn.style.display = "inline-block";
}

//power buttons
fiftybtn.addEventListener("click", usefifty);
Addtimebtn.addEventListener("click", useAddtime);
Skipbtn.addEventListener("click", useSkip);

function usefifty() {
  if (fiftyCount <= 0) return;

  const q = questions[currentIndex];
  const correct = q.correct;
  const allIndex = [0, 1, 2, 3];

  let removable = allIndex.filter((i) => i !== correct);
  removable = shuffleArray(removable).slice(0, 2);

  const Answergrid = document.getElementById("answers-grid");

  removable.forEach((i) => {
    const btn = Answergrid.querySelector(`[data-index='${i}']`);
    if (btn) {
      btn.disabled = true;
      btn.style.visibility = "hidden";
      btn.style.pointerEvents = "none";
    }
  });

  fiftyCount--;
  document.getElementById("fifty-count").textContent = fiftyCount;

  if (fiftyCount <= 0) fiftybtn.disabled = true;
}

function useAddtime() {
  if (addTimeCount <= 0) return;
  timeLeft += 10;
  timer.textContent = timeLeft;
  addTimeCount--;
  document.getElementById("addtime-count").textContent = addTimeCount;
  if (addTimeCount <= 0) Addtimebtn.disabled = true;
}

function useSkip() {
  if (skipcount <= 0) return;
  skipcount--;
  document.getElementById("skip-count").textContent = skipcount;
  if (skipcount <= 0) Skipbtn.disabled = true;

  clearInterval(timerInterval);
  currentIndex++;
  if (currentIndex < questions.length) showQuestion();
  else endQuiz();
}

//end the quiz
//level update
let levelnum = Number(localStorage.getItem("value") || 1);
ScoreVal.textContent = localStorage.getItem("highScore") || 0;
Levelval.textContent = levelnum;
function endQuiz() {
  clearInterval(timerInterval);
  levelnum++;
  localStorage.setItem("value", levelnum);
  Levelval.textContent = levelnum;

  questionContainer.style.display = "none";
  endScreen.style.display = "block";
  const totalanswered = questions.length * 10;
  finalScore.textContent = score;
  const accuracy = totalanswered
    ? Math.round((score / totalanswered) * 100)
    : 0;

  Accuracy.textContent = `${accuracy}%`;
  finalStreak.textContent = bestStreak;
  document.activeElement.blur();
  endScreen.setAttribute("aria-hidden", "true");
}

function updatedisplay() {
  Scores.textContent = score;
  Streak.textContent = `${streak} streak`;
}

let achievementUnlock = localStorage.getItem("achieve") === "true";
let achievementCount = Number(localStorage.getItem("count") || 0);
const Achievement = document.getElementById("achieve");
if (Achievement) Achievement.textContent = achievementCount;

//achievements
function checkAchievement() {
  if (streak == 5 && !achievementUnlock) {
    const AchievementBadge = document.getElementById("achievement-popup");
    const AchievementInfo = document.getElementById("achievement-info");

    AchievementInfo.textContent = "answered 5 questions in a row";
    AchievementBadge.style.display = "block";

    achievementUnlock = true;
    achievementCount++;
    localStorage.setItem("achieve", "true");
    localStorage.setItem("count", achievementCount);
    if (Achievement) Achievement.textContent = achievementCount;
    streak = 0;

    setTimeout(() => {
      AchievementBadge.style.display = "none";
    }, 3000);
  }
}

function shuffleArray(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
Profile.addEventListener("click", () => {
  window.alert(
    ` 📊Profile Stat\n finalStreak: ${bestStreak}\nfinalScore: ${score}`
  );
});
