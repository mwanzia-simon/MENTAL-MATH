const startScreen = document.querySelector(".start-screen");
const gameScreen = document.querySelector(".game-screen");
const clickToPlayBtn = document.querySelector("#click-to-play-btn");
const questionContainer = document.querySelector(".question-container");
const playerAnswerInput = document.querySelector("#player-answer");
const submitAnswerBtn = document.querySelector("#submit-answer");
const playerScore = document.querySelector("#player-score");
const playerLives = document.querySelector("#player-lives");
let correctAnswer;
let score = 0;
let lives = 3;
let gameOver = false;

getLives();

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
    gameOver = true;
  }
  getLives();
}

clickToPlayBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  playerAnswerInput.focus();
  startGame();
});

document.addEventListener("keypress", (e) => {
  if (e.keyCode == 13) {
    submitPlayerAnswer();
  }
});

// function to start game
function startGame() {
  getQuestion();
  //handle submitting user answer
  submitAnswerBtn.onclick = () => {
    submitPlayerAnswer();
  };
}

function getQuestion() {
  let a = Math.floor(Math.random() * 100);
  let b = Math.floor(Math.random() * 100);
  let answer = a + b;
  correctAnswer = answer;
  questionContainer.textContent = `${a} + ${b} = ?`;
}

function submitPlayerAnswer() {
  let playerAnswer = playerAnswerInput.value.trim();
  if (!playerAnswer) {
    alert("Please enter an answer!");
    return;
  }

  if (playerAnswer != correctAnswer) {
    alert("WRONG, TRY AGAIN!");
    updateLives();
    playerAnswerInput.value = "";
  } else {
    alert("CORRECT!");
    increaseScore();
    playerAnswerInput.value = "";
    getQuestion();
  }
}

function increaseScore() {
  score += 10;
  playerScore.textContent = score;
}
