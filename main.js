const startScreen = document.querySelector(".start-screen");
const gameScreen = document.querySelector(".game-screen");
const clickToPlayBtn = document.querySelector("#click-to-play-btn");
const questionContainer = document.querySelector(".question-container");
const playerAnswer = document.querySelector("#player-answer");
const submitAnswerBtn = document.querySelector("#submit-answer");

clickToPlayBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  playerAnswer.focus();
  startGame();
});

// function to start game
function startGame() {
  let { a, b, correctAnswer } = getQuestion();
  console.log({ a, b, correctAnswer });
}

function getQuestion() {
  let a = Math.floor(Math.random() * 100);
  let b = Math.floor(Math.random() * 100);
  let correctAnswer = a + b;
  questionContainer.textContent = `${a} + ${b} = ?`;

  return {
    a,
    b,
    correctAnswer,
  };
}
