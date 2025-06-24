const board = document.getElementById("board");
const squares = document.getElementsByClassName("square");
const players = ["X", "O"];
let currentPlayer = players[0];

// Create and insert status message
const endMessage = document.createElement("h2");
endMessage.textContent = `X's turn!`;
endMessage.style.marginTop = "30px";
endMessage.style.textAlign = "center";
board.after(endMessage);

// Create and insert Restart button
const restartBtn = document.createElement("button");
restartBtn.textContent = "Restart Game";
restartBtn.style.marginTop = "20px";
restartBtn.style.display = "block";
restartBtn.style.margin = "20px auto";
restartBtn.style.padding = "10px 20px";
restartBtn.style.fontSize = "16px";
restartBtn.style.cursor = "pointer";
restartBtn.addEventListener("click", restartButton);
endMessage.after(restartBtn);

// Winning combinations
const winning_combinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Disable all squares
const disbtn = () => {
  for (let square of squares) {
    square.disabled = true;
  }
};

// Add click event to each square
for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", () => {
    if (squares[i].textContent !== "") {
      return;
    }

    squares[i].textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
      endMessage.textContent = `Game over! ${currentPlayer} wins!`;
      disbtn();
      return;
    }

    if (checkTie()) {
      endMessage.textContent = `Game is tied!`;
      return;
    }

    // Switch turn
    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    endMessage.textContent = `${currentPlayer}'s turn!`;
  });
}

// Check for win
function checkWin(currentPlayer) {
  for (let combo of winning_combinations) {
    const [a, b, c] = combo;
    if (
      squares[a].textContent === currentPlayer &&
      squares[b].textContent === currentPlayer &&
      squares[c].textContent === currentPlayer
    ) {
      // Optional: highlight winning squares
      squares[a].style.backgroundColor = squares[b].style.backgroundColor = squares[c].style.backgroundColor = "#d4edda";
      return true;
    }
  }
  return false;
}

// Check for tie
function checkTie() {
  for (let i = 0; i < squares.length; i++) {
    if (squares[i].textContent === "") {
      return false;
    }
  }
  return true;
}

// Restart game
function restartButton() {
  for (let i = 0; i < squares.length; i++) {
    squares[i].textContent = "";
    squares[i].disabled = false;
    squares[i].style.backgroundColor = ""; // reset highlight
  }
  endMessage.textContent = `X's turn!`;
  currentPlayer = players[0];
}
