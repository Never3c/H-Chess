const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

const pieces = {
  r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
  R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
};

let board = [
  ["r","n","b","q","k","b","n","r"],
  ["p","p","p","p","p","p","p","p"],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["P","P","P","P","P","P","P","P"],
  ["R","N","B","Q","K","B","N","R"]
];

let turn = "white";
let selected = null;

function drawBoard() {
  boardEl.innerHTML = "";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const square = document.createElement("div");

      square.className =
        "square " + ((r + c) % 2 === 0 ? "light" : "dark");

      if (selected && selected.r === r && selected.c === c) {
        square.classList.add("selected");
      }

      square.textContent = pieces[board[r][c]] || "";

      square.addEventListener("click", () => clickSquare(r, c));

      boardEl.appendChild(square);
    }
  }
}

function isWhite(piece) {
  return piece && piece === piece.toUpperCase();
}

function isBlack(piece) {
  return piece && piece === piece.toLowerCase();
}

function clickSquare(r, c) {
  const piece = board[r][c];

  if (selected) {
    movePiece(selected.r, selected.c, r, c);
    selected = null;
    drawBoard();
    return;
  }

  if (piece) {
    if (turn === "white" && isWhite(piece)) selected = { r, c };
    if (turn === "black" && isBlack(piece)) selected = { r, c };
  }

  drawBoard();
}

function movePiece(fr, fc, tr, tc) {
  const piece = board[fr][fc];
  const target = board[tr][tc];

  if (turn === "white" && isWhite(target)) return;
  if (turn === "black" && isBlack(target)) return;

  board[tr][tc] = piece;
  board[fr][fc] = "";

  turn = turn === "white" ? "black" : "white";

  statusEl.textContent =
    turn.charAt(0).toUpperCase() + turn.slice(1) + "'s Turn";
}

drawBoard();