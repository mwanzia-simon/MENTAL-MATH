# Mental Math

Mental Math is a lightweight browser game that helps players practise quick addition. Choose a difficulty, solve as many questions as possible, and try to reach a high score before you run out of lives.

## Live Demo

Play the game online at [mental-math-game.onrender.com](https://mental-math-game.onrender.com/).

## Features

- Three difficulty levels with different number ranges
- 15-second timer for each question
- Three lives per game
- Score tracking with 10 points for every correct answer
- Immediate correct and incorrect answer feedback
- Animated arcade-style interface with neon gradients and glass panels
- Keyboard support with the Enter key for submitting answers
- Click and game-over sound effects
- Distinct synthesized tones for correct and incorrect answers
- Play-again flow that resets the score, lives, and timer

## Difficulty levels

| Level | Generated numbers |
| --- | ---: |
| Easy | 0–9 |
| Medium | 0–99 |
| Hard | 0–999 |

Each question asks the player to add two randomly generated numbers from the selected range.

## How to play

1. Open the game and select Easy, Medium, or Hard.
2. Select **Click to play**.
3. Enter the answer to the displayed addition question.
4. Submit the answer with the button or by pressing **Enter**.
5. Correct answers add 10 points. Incorrect answers remove one life.
6. A new question appears after every submission. If the timer reaches zero, the current question is replaced and the timer starts again.
7. The game ends when all three lives are lost. Select **Play again** to start a new round.

## Run locally

No build tools or dependencies are required.

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

For a local development server, serve the project directory with any static file server. For example, with Python installed:

```bash
python -m http.server
```

Then visit `http://localhost:8000` in your browser.

## Project structure

```text
.
├── index.html              # Game screens and controls
├── main.js                 # Game logic, scoring, timer, and interactions
├── style.css               # Layout, styling, and screen states
└── Assets/
    └── audio/
        ├── click.wav      # Button and answer submission sound
        └── gameover.wav   # Game-over sound
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser audio playback through the `Audio` element

## License

No license has been specified for this project yet.
