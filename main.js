const startScreen = document.querySelector(".start-screen");
const gameScreen = document.querySelector(".game-screen");
const clickToPlayBtn = document.querySelector("#click-to-play-btn");
const questionContainer = document.querySelector(".question-container");
const playerAnswer = document.querySelector("#player-answer");
const submitAnswerBtn = document.querySelector("#submit-answer");
let correctAnswer;

clickToPlayBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  playerAnswer.focus();
  startGame();
});

// function to start game
function startGame() {
  getQuestion();
  
//   handle submitting user answer

}

function getQuestion() {
  let a = Math.floor(Math.random() * 100);
  let b = Math.floor(Math.random() * 100);
  let answer = a + b;
  correctAnswer = answer;
  questionContainer.textContent = `${a} + ${b} = ?`;
}
