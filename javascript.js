const Player = (name, shape) => {
  const getName = () => name;
  const getShape = () => shape;
  return { getName, getShape };
};

let player;
let cpu;

let playing = false;
let playerFirst = false;
let cpuFirst = false;

function whoGoesFirst() {
  return playerFirst ? player.getName() + " goes first!" : "CPU goes first!";
}

function playRound() {
  if (cpuFirst) {
    cpuMove();
  }
}

function cpuMove() {
  const cells = Array.from(document.querySelectorAll(".cell"));
  const emptyCells = cells.filter(c => c.textContent === "");
  if (emptyCells.length === 0) return;

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  randomCell.textContent = cpu.getShape();

  checkGameOver();
  if (!playing) return;
  cpuFirst = false;
  playerFirst = true;
}

document.querySelectorAll(".cell").forEach(cell => {
  cell.addEventListener("click", function () {
    if (playerFirst && cell.textContent === "") {
      cell.textContent = player.getShape();
      checkGameOver();
      if (!playing) return;
      playerFirst = false;
      cpuFirst = true;
      playRound();
    }
  });
});

document.getElementById("playBtn").addEventListener("click", function () {
  playing = true;
  const nameInput = prompt("Enter your name:");

  const num = Math.floor(Math.random() * 2) + 1;
  const firstpos = Math.floor(Math.random() * 2) + 1;

  const playerShape = num === 1 ? "X" : "O";
  const cpuShape = playerShape === "X" ? "O" : "X";

  player = Player(nameInput, playerShape);
  cpu = Player("CPU", cpuShape);

  if (firstpos === 1) {
    playerFirst = true;
    cpuFirst = false;
  } else {
    playerFirst = false;
    cpuFirst = true;
  }

  alert(
    player.getName() + " is playing as " + player.getShape() +
    ". CPU will play as " + cpu.getShape() + ".\n" +
    whoGoesFirst()
  );

  playRound();
});

document.getElementById("resetBtn").addEventListener("click", function () {
  const cells = Array.from(document.querySelectorAll(".cell"));
  cells.forEach(cell => cell.textContent = "");
  playing = false;
  playerFirst = false;
  cpuFirst = false;
  player = null;
  cpu = null;
  document.getElementById("winnerid").textContent = "";
});

function boardFull() {
  const cells = Array.from(document.querySelectorAll(".cell"));
  return cells.every(c => c.textContent !== "");
}

function checkWinner(shape) {
  const c = Array.from(document.querySelectorAll(".cell")).map(c => c.textContent);

  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return wins.some(comb => comb.every(i => c[i] === shape));
}

function checkGameOver() {
  if (checkWinner(player.getShape())) {
    document.getElementById("winnerid").textContent = player.getName() + " wins!";
    playing = false;
  } else if (checkWinner(cpu.getShape())) {
    document.getElementById("winnerid").textContent = "CPU wins!";
    playing = false;
  } else if (boardFull()) {
    document.getElementById("winnerid").textContent = "Draw!";
    playing = false;
  }
}
