class Player {
  constructor(name) {
    this.name = name;
    this.score = 0;
    this.choice = null;
  }
  choose(option) {
    this.choice = option;
  }
  addPoint() {
    this.score++;
  }
}

class Game {
  constructor() {
    this.p1 = new Player("Player 1");
    this.p2 = new Player("Player 2");
    this.round = 0;
    this.limit = 10;

    this.beatMap = {
      Gun: "Snake",
      Snake: "Water",
      Water: "Gun",
    };
  }

  playRound(c1, c2) {
    if (this.round >= this.limit) return null;

    this.round++;
    let winner = null;

    if (c1 === c2) winner = "Tie";
    else if (this.beatMap[c1] === c2) {
      this.p1.addPoint();
      winner = "Player 1";
    } else {
      this.p2.addPoint();
      winner = "Player 2";
    }

    return {
      round: this.round,
      p1: c1,
      p2: c2,
      winner,
    };
  }

  reset() {
    this.p1.score = 0;
    this.p2.score = 0;
    this.round = 0;
  }
}

// ------------ UI Handling --------------
const game = new Game();

// DOM Elements
const p1Buttons = document.querySelectorAll("#p1Choices button");
const p2Buttons = document.querySelectorAll("#p2Choices button");
const playBtn = document.getElementById("playRound");
const resetBtn = document.getElementById("resetBtn");

const score1 = document.getElementById("score1");
const score2 = document.getElementById("score2");
const roundCounter = document.getElementById("roundCounter");
const history = document.getElementById("history");
const lastRoundText = document.getElementById("lastRoundText");

let p1Choice = null;
let p2Choice = null;

// Selection Events
p1Buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    p1Choice = btn.dataset.choice;
    p1Buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  })
);

p2Buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    p2Choice = btn.dataset.choice;
    p2Buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  })
);

// Play Round
playBtn.addEventListener("click", () => {
  if (!p1Choice || !p2Choice) {
    alert("Select choices for both players!");
    return;
  }

  const result = game.playRound(p1Choice, p2Choice);

  if (!result) {
    alert("Game Over! Reset to play again.");
    return;
  }

  // Update UI
  score1.textContent = game.p1.score;
  score2.textContent = game.p2.score;
  roundCounter.textContent = `${game.round} / 10`;

  lastRoundText.textContent = `Round ${result.round}: ${result.p1} vs ${result.p2} → Winner: ${result.winner}`;

  // Add to history
  const div = document.createElement("div");
  div.className = "round-item";
  div.textContent = `Round ${result.round} → ${result.p1} vs ${result.p2} → ${result.winner}`;
  history.prepend(div);
});

// Reset Game
resetBtn.addEventListener("click", () => {
  game.reset();
  score1.textContent = "0";
  score2.textContent = "0";
  roundCounter.textContent = "0 / 10";
  lastRoundText.textContent = "No rounds yet";
  history.innerHTML = "";
  p1Buttons.forEach((b) => b.classList.remove("active"));
  p2Buttons.forEach((b) => b.classList.remove("active"));
  p1Choice = null;
  p2Choice = null;
});
