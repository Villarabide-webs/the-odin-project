// ===============================
// GAMEBOARD (MÓDULO)
// ===============================

const Gameboard = (function () {

  // Array privado del tablero (9 posiciones)
  const board = ["", "", "", "", "", "", "", "", ""];

  // Devuelve el tablero (referencia)
  const getBoard = () => board;

  // Coloca una marca si la celda está vacía
  const setMark = (index, mark) => {
    if (board[index] === "") {
      board[index] = mark;
      return true;
    }
    return false;
  };

  // Resetea el tablero
  const reset = () => {
    board.fill("");
  };

  // Exponemos solo lo necesario
  return { getBoard, setMark, reset };
})();


// ===============================
// PLAYER (FACTORY FUNCTION)
// ===============================

function createPlayer(name, mark) {
  return { name, mark };
}


// ===============================
// GAME CONTROLLER (MÓDULO)
// ===============================

const GameController = (function () {

  // Creamos jugadores
  const playerX = createPlayer("Jugador X", "X");
  const playerO = createPlayer("Jugador O", "O");

  // Jugador actual
  let currentPlayer = playerX;

  // Estado del juego
  let gameOver = false;

  // Combinaciones ganadoras
  const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8], // filas
    [0,3,6], [1,4,7], [2,5,8], // columnas
    [0,4,8], [2,4,6]           // diagonales
  ];

  // Cambia el jugador
  const switchPlayer = () => {
    currentPlayer = currentPlayer === playerX ? playerO : playerX;
  };

  // Comprueba victoria
  const checkWinner = () => {
    const board = Gameboard.getBoard();
    return winningCombinations.some(combo =>
      combo.every(index => board[index] === currentPlayer.mark)
    );
  };

  // Comprueba empate
  const checkTie = () => {
    return Gameboard.getBoard().every(cell => cell !== "");
  };

  // Jugar una ronda
  const playRound = (index) => {
    if (gameOver) return;

    const success = Gameboard.setMark(index, currentPlayer.mark);
    if (!success) return;

    if (checkWinner()) {
      gameOver = true;
      DisplayController.setMessage(`${currentPlayer.name} gana 🎉`);
      return;
    }

    if (checkTie()) {
      gameOver = true;
      DisplayController.setMessage("Empate 🤝");
      return;
    }

    switchPlayer();
    DisplayController.setMessage(`Turno del jugador ${currentPlayer.mark}`);
  };

  // Reiniciar juego
  const resetGame = () => {
    Gameboard.reset();
    currentPlayer = playerX;
    gameOver = false;
    DisplayController.setMessage("Turno del jugador X");
    DisplayController.render();
  };

  return { playRound, resetGame };
})();


// ===============================
// DISPLAY CONTROLLER (DOM)
// ===============================

const DisplayController = (function () {

  // Referencias al DOM
  const boardDiv = document.getElementById("board");
  const message = document.getElementById("message");
  const restartBtn = document.getElementById("restart-btn");

  // Renderiza el tablero
  const render = () => {
    boardDiv.innerHTML = "";

    Gameboard.getBoard().forEach((value, index) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.textContent = value;

      cell.addEventListener("click", () => {
        GameController.playRound(index);
        render();
      });

      boardDiv.appendChild(cell);
    });
  };

  // Cambia el mensaje
  const setMessage = (text) => {
    message.textContent = text;
  };

  // Reiniciar
  restartBtn.addEventListener("click", () => {
    GameController.resetGame();
  });

  // Render inicial
  render();

  return { render, setMessage };
})();