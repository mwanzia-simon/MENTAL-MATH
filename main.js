const startScreen = document.querySelector(".start-screen");
const gameScreen = document.querySelector(".game-screen");
const gameoverScreen = document.querySelector(".gameover-screen");

const finalScore = document.querySelector("#final-score");
const playAgainBtn = document.querySelector("#play-again-btn");

const clickToPlayBtn = document.querySelector("#click-to-play-btn");
const questionContainer = document.querySelector(".question-container");
const playerAnswerInput = document.querySelector("#player-answer");
const submitAnswerBtn = document.querySelector("#submit-answer");
const playerScore = document.querySelector("#player-score");
const playerLives = document.querySelector("#player-lives");

const answerStatusDiv = document.querySelector(".answer-status");
const answerIconDiv = document.querySelector(".answer-icon");
const answerStatusText = document.querySelector(".answer-status-text");
const timer = document.querySelector("#timer");

const clickSound = new Audio("./Assets/audio/click.wav");
const gameoverSound = new Audio("./Assets/audio/gameover.wav");
let feedbackAudioContext;

const gameLevel = document.querySelectorAll(".lvl");

let correctAnswer;
let score = 0;
let lives = 3;
let gameScreenActive = false;
let timerId;
const PLAYER_TIME_LIMIT = 15;
let timerCounter = PLAYER_TIME_LIMIT;
let selectedLevel = "easy";

getLives();

gameLevel.forEach((level) => {
  level.addEventListener("change", (e) => {
    selectedLevel = e.target.dataset.level;
  });
});

function getLives() {
  let count = 0;
  playerLives.textContent = "";
  while (count < lives) {
    playerLives.textContent += "💗";
    count++;
  }
}

function updateLives() {
  lives--;
  if (lives == 0) {
    gameOver();
  }
  getLives();
}

clickToPlayBtn.addEventListener("click", () => {
  clickSound.play();
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  playerAnswerInput.focus();
  startGame();
});

playAgainBtn.addEventListener("click", () => {
  clickSound.play();
  gameoverScreen.classList.remove("active");
  gameScreen.classList.add("active");
  playerAnswerInput.focus();
  resetGame();
});

document.addEventListener("keypress", (e) => {
  if (!gameScreenActive) return;
  if (e.keyCode == 13) {
    submitPlayerAnswer();
  }
});

function startGame() {
  gameScreenActive = true;
  getQuestion();
  startTimer();
  submitAnswerBtn.onclick = () => {
    submitPlayerAnswer();
  };
}

function getQuestion() {
  let a = Math.floor(Math.random() * getMultiplyer());
  let b = Math.floor(Math.random() * getMultiplyer());
  let answer = a + b;
  correctAnswer = answer;
  questionContainer.textContent = `${a} + ${b} = ?`;
}

function submitPlayerAnswer() {
  let playerAnswer = playerAnswerInput.value.trim();
  if (!playerAnswer) {
    alert("Please enter an answer!");
    playerAnswerInput.focus();
    return;
  }

  if (playerAnswer != correctAnswer) {
    playAnswerSound(false);
    updateLives();
    showAnswerStatus(false);
    playerAnswerInput.value = "";
    getQuestion();
    resetCounter();
  } else {
    playAnswerSound(true);
    showAnswerStatus(true);
    increaseScore();
    playerAnswerInput.value = "";
    getQuestion();
    resetCounter();
  }
}

function playAnswerSound(correct) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  feedbackAudioContext ??= new AudioContext();
  const context = feedbackAudioContext;
  if (context.state === "suspended") context.resume();
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = correct ? "sine" : "triangle";
  oscillator.frequency.setValueAtTime(correct ? 520 : 260, now);
  oscillator.frequency.exponentialRampToValueAtTime(correct ? 880 : 130, now + 0.18);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.21);
}

function increaseScore() {
  score += 10;
  playerScore.textContent = score;
}

function gameOver() {
  gameoverSound.play();
  clearInterval(timerId);
  gameScreenActive = false;
  gameScreen.classList.remove("active");
  gameoverScreen.classList.add("active");
  finalScore.textContent = score;
}

function resetGame() {
  score = 0;
  timerCounter = PLAYER_TIME_LIMIT;
  playerScore.textContent = score;
  lives = 3;
  getLives();
  gameScreenActive = true;
}

function showAnswerStatus(correct) {
  if (lives == 0) return;
  let icon = correct ? "✅" : "❌";
  let statusClass = correct ? "correct" : "incorrect";
  let statusText = correct ? "CORRECT" : "INCORRECT";

  console.log({ icon, statusClass, statusText });

  answerStatusDiv.classList.add("active");
  answerStatusDiv.classList.add(statusClass);

  answerIconDiv.textContent = icon;
  answerStatusText.textContent = statusText;

  setTimeout(() => {
    answerStatusDiv.classList.remove("active");
    answerStatusDiv.classList.remove(statusClass);
  }, 700);
}

function startTimer() {
  timerId = setInterval(() => {
    timerCounter--;
    timer.textContent = timerCounter;
    if (timerCounter == 0) {
      timerCounter = PLAYER_TIME_LIMIT;
      getQuestion();
      playerAnswerInput.value = "";
    }
  }, 1000);
}

function resetCounter() {
  timerCounter = PLAYER_TIME_LIMIT;
  clearInterval(timerId);
  startTimer();
}

function getMultiplyer() {
  if (selectedLevel == "easy") {
    return 10;
  } else if (selectedLevel == "medium") {
    return 100;
  } else {
    return 1000;
  }
}
